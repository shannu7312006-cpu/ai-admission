/**
 * Evaluation Engine
 * Computes Accuracy, Precision, Recall, F1-Score, and Confusion Matrix against benchmark datasets.
 */

import { DatasetEntry, EvaluationResult, FeatureWeights } from '../types';
import { analyzeEssay, DEFAULT_WEIGHTS } from './scorer';

export function runDatasetEvaluation(
  dataset: DatasetEntry[],
  weights: FeatureWeights = DEFAULT_WEIGHTS
): EvaluationResult {
  let truePositives = 0;  // AI correctly flagged as AI
  let falsePositives = 0; // Human incorrectly flagged as AI
  let trueNegatives = 0;  // Human correctly flagged as Human
  let falseNegatives = 0; // AI incorrectly flagged as Human

  const sampleDetails: EvaluationResult['sampleDetails'] = [];

  for (const item of dataset) {
    const report = analyzeEssay(item.content, weights);
    const score = report.summary.overallAiProbability;

    // Convert overall flag into binary prediction ('ai' or 'human')
    let predicted: 'ai' | 'human' | 'review' = report.summary.overallFlag;
    
    const isActualAI = item.groundTruthLabel === 'ai';
    const isPredictedAI = predicted === 'ai' || (predicted === 'review' && score >= 0.50);

    let correct = false;

    if (isActualAI) {
      if (isPredictedAI) {
        truePositives++;
        correct = true;
      } else {
        falseNegatives++;
        correct = false;
      }
    } else {
      // Actual Human
      if (!isPredictedAI) {
        trueNegatives++;
        correct = true;
      } else {
        falsePositives++;
        correct = false;
      }
    }

    sampleDetails.push({
      id: item.id,
      title: item.title,
      groundTruth: item.groundTruthLabel,
      predicted: predicted === 'review' ? (score >= 0.50 ? 'ai' : 'human') : predicted,
      score,
      correct,
    });
  }

  const totalSamples = dataset.length;
  const accuracy = totalSamples > 0 ? (truePositives + trueNegatives) / totalSamples : 0;
  
  const precisionDenominator = truePositives + falsePositives;
  const precision = precisionDenominator > 0 ? truePositives / precisionDenominator : 0;

  const recallDenominator = truePositives + falseNegatives;
  const recall = recallDenominator > 0 ? truePositives / recallDenominator : 0;

  const f1Denominator = precision + recall;
  const f1Score = f1Denominator > 0 ? (2 * precision * recall) / f1Denominator : 0;

  return {
    totalSamples,
    truePositives,
    falsePositives,
    trueNegatives,
    falseNegatives,
    accuracy: Number(accuracy.toFixed(3)),
    precision: Number(precision.toFixed(3)),
    recall: Number(recall.toFixed(3)),
    f1Score: Number(f1Score.toFixed(3)),
    confusionMatrix: {
      predictedAI: { actualAI: truePositives, actualHuman: falsePositives },
      predictedHuman: { actualAI: falseNegatives, actualHuman: trueNegatives },
    },
    sampleDetails,
  };
}
