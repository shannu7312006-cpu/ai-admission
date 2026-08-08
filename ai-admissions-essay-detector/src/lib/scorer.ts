/**
 * Modular AI Detection Scoring Engine
 * Combines extracted linguistic features into an evidence-based classification decision.
 * No LLM API calls are used for the decision making.
 */

import {
  SentenceAnalysis,
  SentenceMetrics,
  FeatureWeights,
  EssaySummaryStats,
  EssayAnalysisReport,
  EvidenceTrigger,
  FlagLevel,
} from '../types';
import { splitSentences, tokenizeWords } from './tokenizer';
import { calculateReadability } from './readability';
import { calculateLexicalMetrics } from './lexical';
import { detectPassiveVoice } from './passiveVoice';
import { analyzeTransitions } from './transitionPhrases';
import { calculateBurstiness, calculateOverallBurstiness } from './burstiness';
import { calculateEntropy } from './entropy';
import { calculatePerplexity } from './perplexity';
import { evaluateGrammarConsistency } from './grammarConsistency';

export const DEFAULT_WEIGHTS: FeatureWeights = {
  perplexityWeight: 0.20,
  burstinessWeight: 0.18,
  transitionPhraseWeight: 0.15,
  lexicalDiversityWeight: 0.12,
  rhythmVarianceWeight: 0.12,
  entropyWeight: 0.08,
  grammarConsistencyWeight: 0.08,
  passiveVoiceWeight: 0.07,
};

/**
 * Calculates sentence-level AI probability based on modular weighted linguistic features.
 */
export function analyzeSentence(
  text: string,
  index: number,
  allSentenceLengths: number[],
  weights: FeatureWeights = DEFAULT_WEIGHTS
): SentenceAnalysis {
  const words = tokenizeWords(text);
  const wordCount = words.length;
  const charCount = text.length;

  const avgWordLength = wordCount > 0 ? charCount / wordCount : 0;
  const readability = calculateReadability(text, words);
  const lexical = calculateLexicalMetrics(words);
  const passive = detectPassiveVoice(text, wordCount);
  const transition = analyzeTransitions(text, wordCount);
  const burstiness = calculateBurstiness(allSentenceLengths, index);
  const entropy = calculateEntropy(text, words);
  const perplexity = calculatePerplexity(words);
  const grammar = evaluateGrammarConsistency(text, words);

  // Punctuation density
  const punctuationCount = (text.match(/[,;:.!?"'—–-]/g) || []).length;
  const punctuationDensity = wordCount > 0 ? punctuationCount / wordCount : 0;

  // Compile raw sentence metrics
  const metrics: SentenceMetrics = {
    index,
    text,
    wordCount,
    charCount,
    avgWordLength: Number(avgWordLength.toFixed(2)),
    lexicalDiversity: lexical.typeTokenRatio,
    vocabularyRichness: lexical.vocabularyRichness,
    readabilityGrade: readability.fleschKincaidGrade,
    readabilityEase: readability.fleschReadingEase,
    passiveVoiceRatio: passive.passiveRatio,
    passiveConstructs: passive.passiveConstructs,
    punctuationDensity: Number(punctuationDensity.toFixed(3)),
    transitionPhrases: transition.foundPhrases,
    transitionDensity: transition.density,
    burstiness: burstiness.localBurstiness,
    rhythmVariance: burstiness.rhythmVariance,
    entropyScore: entropy.charEntropy,
    perplexityScore: perplexity.perplexityScore,
    grammarConsistencyScore: grammar.grammarConsistencyScore,
  };

  // Convert individual metrics into 0.0 (Human) to 1.0 (AI) sub-scores

  // 1. Perplexity: Low score (<25) = AI, High score (>60) = Human
  let perplexitySubScore = 0.5;
  if (perplexity.perplexityScore < 20) perplexitySubScore = 0.95;
  else if (perplexity.perplexityScore < 30) perplexitySubScore = 0.80;
  else if (perplexity.perplexityScore < 45) perplexitySubScore = 0.50;
  else if (perplexity.perplexityScore < 65) perplexitySubScore = 0.25;
  else perplexitySubScore = 0.05;

  // 2. Burstiness: Low local burstiness (<0.18) = AI, High (>0.45) = Human
  let burstinessSubScore = 0.5;
  if (burstiness.localBurstiness < 0.15) burstinessSubScore = 0.90;
  else if (burstiness.localBurstiness < 0.25) burstinessSubScore = 0.70;
  else if (burstiness.localBurstiness < 0.40) burstinessSubScore = 0.40;
  else burstinessSubScore = 0.10;

  // 3. Transition phrases & Clichés
  let transitionSubScore = Math.min(1.0, transition.clicheScore * 1.2);

  // 4. Lexical diversity: Extremely high TTR on short sentences can be human, but overly uniform moderate TTR is AI
  let lexicalSubScore = 0.5;
  if (lexical.typeTokenRatio > 0.92) lexicalSubScore = 0.2; // High uniqueness = human
  else if (lexical.typeTokenRatio < 0.70 && wordCount > 10) lexicalSubScore = 0.75; // Low diversity = AI
  else lexicalSubScore = 0.45;

  // 5. Rhythm variance: Low variance = AI
  let rhythmSubScore = burstiness.rhythmVariance < 0.2 ? 0.85 : burstiness.rhythmVariance > 0.5 ? 0.15 : 0.45;

  // 6. Entropy: Moderate predictable entropy = AI
  let entropySubScore = entropy.normalizedCharEntropy > 0.88 && entropy.normalizedCharEntropy < 0.96 ? 0.65 : 0.35;

  // 7. Grammar consistency: High parallel uniformity = AI
  let grammarSubScore = grammar.grammarConsistencyScore;

  // 8. Passive voice
  let passiveSubScore = passive.passiveRatio > 0.3 ? 0.75 : 0.25;

  // Weighted Combination
  const aiProbability =
    weights.perplexityWeight * perplexitySubScore +
    weights.burstinessWeight * burstinessSubScore +
    weights.transitionPhraseWeight * transitionSubScore +
    weights.lexicalDiversityWeight * lexicalSubScore +
    weights.rhythmVarianceWeight * rhythmSubScore +
    weights.entropyWeight * entropySubScore +
    weights.grammarConsistencyWeight * grammarSubScore +
    weights.passiveVoiceWeight * passiveSubScore;

  const normalizedAiProbability = Number(Math.max(0.02, Math.min(0.98, aiProbability)).toFixed(3));

  // Flag Assignment
  let flag: FlagLevel = 'human';
  if (normalizedAiProbability >= 0.62) {
    flag = 'ai';
  } else if (normalizedAiProbability >= 0.38) {
    flag = 'review';
  } else {
    flag = 'human';
  }

  // Confidence Calculation (Distance from 0.5 boundary)
  const confidence = Number((Math.abs(normalizedAiProbability - 0.5) * 2).toFixed(2));

  // Generate Evidence Triggers
  const evidence: EvidenceTrigger[] = [];

  if (perplexity.perplexityScore < 30) {
    evidence.push({
      id: 'low_ppl',
      label: 'Low Perplexity',
      description: `Perplexity score of ${perplexity.perplexityScore} indicates highly predictable word transitions typical of language models.`,
      severity: 'high',
      type: 'ai_signal',
      metricValue: perplexity.perplexityScore,
      benchmarkValue: '> 50.0 (Human Avg)',
    });
  } else if (perplexity.perplexityScore > 65) {
    evidence.push({
      id: 'high_ppl',
      label: 'High Surprisal & Perplexity',
      description: `Perplexity score of ${perplexity.perplexityScore} demonstrates creative, non-repetitive word choices.`,
      severity: 'low',
      type: 'human_signal',
      metricValue: perplexity.perplexityScore,
      benchmarkValue: '< 35.0 (AI Avg)',
    });
  }

  if (burstiness.localBurstiness < 0.22) {
    evidence.push({
      id: 'low_burstiness',
      label: 'Uniform Sentence Rhythm',
      description: `Local length burstiness of ${burstiness.localBurstiness} shows robotic, unvarying sentence length relative to context.`,
      severity: 'high',
      type: 'ai_signal',
      metricValue: burstiness.localBurstiness,
      benchmarkValue: '> 0.40 (Human Avg)',
    });
  } else if (burstiness.localBurstiness > 0.45) {
    evidence.push({
      id: 'high_burstiness',
      label: 'Dynamic Rhythm Burstiness',
      description: `Burstiness coefficient of ${burstiness.localBurstiness} reflects human-like length variation.`,
      severity: 'low',
      type: 'human_signal',
      metricValue: burstiness.localBurstiness,
      benchmarkValue: '< 0.25 (AI Avg)',
    });
  }

  if (transition.foundPhrases.length > 0) {
    evidence.push({
      id: 'ai_cliche',
      label: 'AI Cliché Phrases Detected',
      description: `Found formulaic expressions: "${transition.foundPhrases.join('", "')}".`,
      severity: 'high',
      type: 'ai_signal',
      metricValue: transition.foundPhrases.length,
      benchmarkValue: '0 (Human Ideal)',
    });
  }

  if (grammar.grammarConsistencyScore > 0.7) {
    evidence.push({
      id: 'high_parallelism',
      label: 'Unusually Consistent Grammar & Parallelism',
      description: 'Sentence features rigid, highly symmetrical clause length or parallel triple-list structures.',
      severity: 'medium',
      type: 'ai_signal',
      metricValue: grammar.grammarConsistencyScore,
      benchmarkValue: '< 0.50 (Human Avg)',
    });
  }

  if (passive.passiveCount > 0) {
    evidence.push({
      id: 'passive_voice',
      label: 'Passive Voice Usage',
      description: `Contains passive structures: "${passive.passiveConstructs.join('", "')}".`,
      severity: 'medium',
      type: 'ai_signal',
      metricValue: `${passive.passiveCount} construct(s)`,
      benchmarkValue: 'Active Voice Preferred',
    });
  }

  if (lexical.typeTokenRatio < 0.70 && wordCount > 10) {
    evidence.push({
      id: 'low_ttr',
      label: 'Low Lexical Diversity',
      description: `Type-Token Ratio of ${lexical.typeTokenRatio} shows repetitive word usage.`,
      severity: 'medium',
      type: 'ai_signal',
      metricValue: lexical.typeTokenRatio,
      benchmarkValue: '> 0.80 (Human Avg)',
    });
  }

  return {
    ...metrics,
    aiProbability: normalizedAiProbability,
    flag,
    confidence,
    evidence,
  };
}

/**
 * Analyzes a full essay and produces sentence-level breakdowns and summary statistics.
 */
export function analyzeEssay(
  essayText: string,
  weights: FeatureWeights = DEFAULT_WEIGHTS
): EssayAnalysisReport {
  const rawSentences = splitSentences(essayText);
  const sentenceLengths = rawSentences.map(s => tokenizeWords(s).length);

  const sentenceAnalyses: SentenceAnalysis[] = rawSentences.map((s, i) =>
    analyzeSentence(s, i, sentenceLengths, weights)
  );

  const totalSentences = sentenceAnalyses.length;
  const totalWords = sentenceLengths.reduce((a, b) => a + b, 0);
  const totalCharacters = essayText.length;
  const readingTimeMinutes = Number((totalWords / 200).toFixed(1)); // ~200 wpm

  let humanCount = 0;
  let reviewCount = 0;
  let aiCount = 0;
  let totalAiProbSum = 0;
  let totalReadabilityGradeSum = 0;
  let totalReadabilityEaseSum = 0;
  let totalPerplexitySum = 0;
  let totalLexicalSum = 0;
  let totalClichés = 0;

  for (const s of sentenceAnalyses) {
    if (s.flag === 'ai') aiCount++;
    else if (s.flag === 'review') reviewCount++;
    else humanCount++;

    totalAiProbSum += s.aiProbability;
    totalReadabilityGradeSum += s.readabilityGrade;
    totalReadabilityEaseSum += s.readabilityEase;
    totalPerplexitySum += s.perplexityScore;
    totalLexicalSum += s.lexicalDiversity;
    totalClichés += s.transitionPhrases.length;
  }

  const overallAiProbability = totalSentences > 0 ? Number((totalAiProbSum / totalSentences).toFixed(3)) : 0.1;

  let overallFlag: FlagLevel = 'human';
  if (overallAiProbability >= 0.58) {
    overallFlag = 'ai';
  } else if (overallAiProbability >= 0.38 || (aiCount > 0 && aiCount >= totalSentences * 0.25)) {
    overallFlag = 'review';
  } else {
    overallFlag = 'human';
  }

  const overallConfidence = Number((Math.abs(overallAiProbability - 0.5) * 2).toFixed(2));
  const overallBurstiness = calculateOverallBurstiness(sentenceLengths);

  // Overall vocabulary richness
  const allWords = tokenizeWords(essayText);
  const essayLexical = calculateLexicalMetrics(allWords);

  const summary: EssaySummaryStats = {
    totalSentences,
    totalWords,
    totalCharacters,
    readingTimeMinutes,
    humanSentenceCount: humanCount,
    reviewSentenceCount: reviewCount,
    aiSentenceCount: aiCount,
    overallAiProbability,
    overallFlag,
    overallConfidence,
    avgReadabilityGrade: totalSentences > 0 ? Number((totalReadabilityGradeSum / totalSentences).toFixed(1)) : 10,
    avgReadabilityEase: totalSentences > 0 ? Number((totalReadabilityEaseSum / totalSentences).toFixed(1)) : 65,
    avgPerplexity: totalSentences > 0 ? Number((totalPerplexitySum / totalSentences).toFixed(1)) : 45,
    overallBurstiness,
    avgLexicalDiversity: totalSentences > 0 ? Number((totalLexicalSum / totalSentences).toFixed(3)) : 0.8,
    overallVocabularyRichness: essayLexical.vocabularyRichness,
    detectedClichéCount: totalClichés,
  };

  return {
    id: `essay_${Date.now()}`,
    essayText,
    analyzedAt: new Date().toISOString(),
    summary,
    sentences: sentenceAnalyses,
    weightsUsed: weights,
  };
}
