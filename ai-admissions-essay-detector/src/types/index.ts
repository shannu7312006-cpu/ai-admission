/**
 * Types for AI Admissions Essay Detector
 */

export type FlagLevel = 'human' | 'review' | 'ai';

export interface EvidenceTrigger {
  id: string;
  label: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  type: 'ai_signal' | 'human_signal';
  metricValue: number | string;
  benchmarkValue?: number | string;
}

export interface SentenceMetrics {
  index: number;
  text: string;
  wordCount: number;
  charCount: number;
  avgWordLength: number;
  lexicalDiversity: number; // Type-Token Ratio
  vocabularyRichness: number; // Rare / academic word ratio
  readabilityGrade: number; // Flesch-Kincaid Grade
  readabilityEase: number; // Flesch Reading Ease
  passiveVoiceRatio: number; // Passive construct ratio
  passiveConstructs: string[]; // List of passive phrases
  punctuationDensity: number; // Punctuation per word
  transitionPhrases: string[]; // Detected AI cliché transitions
  transitionDensity: number;
  burstiness: number; // Local length variance vs window
  rhythmVariance: number; // Rhythm variance vs neighbors
  entropyScore: number; // Shannon entropy
  perplexityScore: number; // N-Gram Language Model Perplexity
  grammarConsistencyScore: number; // Syntactic parallelism & uniformity
}

export interface SentenceAnalysis extends SentenceMetrics {
  aiProbability: number; // 0.0 to 1.0
  flag: FlagLevel; // 'human' | 'review' | 'ai'
  confidence: number; // 0.0 to 1.0
  evidence: EvidenceTrigger[];
}

export interface FeatureWeights {
  perplexityWeight: number; // Default 0.20
  burstinessWeight: number; // Default 0.18
  lexicalDiversityWeight: number; // Default 0.12
  transitionPhraseWeight: number; // Default 0.15
  rhythmVarianceWeight: number; // Default 0.12
  entropyWeight: number; // Default 0.08
  passiveVoiceWeight: number; // Default 0.07
  grammarConsistencyWeight: number; // Default 0.08
}

export interface EssaySummaryStats {
  totalSentences: number;
  totalWords: number;
  totalCharacters: number;
  readingTimeMinutes: number;
  humanSentenceCount: number;
  reviewSentenceCount: number;
  aiSentenceCount: number;
  overallAiProbability: number; // Weighted average or geometric score
  overallFlag: FlagLevel;
  overallConfidence: number;
  avgReadabilityGrade: number;
  avgReadabilityEase: number;
  avgPerplexity: number;
  overallBurstiness: number;
  avgLexicalDiversity: number;
  overallVocabularyRichness: number;
  detectedClichéCount: number;
}

export interface EssayAnalysisReport {
  id: string;
  title?: string;
  essayText: string;
  analyzedAt: string;
  summary: EssaySummaryStats;
  sentences: SentenceAnalysis[];
  weightsUsed: FeatureWeights;
}

export interface DatasetEntry {
  id: string;
  title: string;
  authorType: 'human' | 'ai' | 'mixed';
  source: string;
  topic: string;
  wordCount: number;
  content: string;
  groundTruthLabel: 'human' | 'ai';
  notes?: string;
  tags: string[];
}

export interface EvaluationResult {
  totalSamples: number;
  truePositives: number;  // AI correctly flagged as AI
  falsePositives: number; // Human incorrectly flagged as AI
  trueNegatives: number;  // Human correctly flagged as Human
  falseNegatives: number; // AI incorrectly flagged as Human
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  confusionMatrix: {
    predictedAI: { actualAI: number; actualHuman: number };
    predictedHuman: { actualAI: number; actualHuman: number };
  };
  sampleDetails: Array<{
    id: string;
    title: string;
    groundTruth: 'human' | 'ai';
    predicted: 'human' | 'ai' | 'review';
    score: number;
    correct: boolean;
  }>;
}

export interface ConfidentlyWrongCaseStudy {
  id: string;
  title: string;
  category: 'ESL Bias' | 'Polished Ivy League' | 'Adversarial Prompting';
  groundTruth: 'human' | 'ai';
  predictedLabel: 'human' | 'ai';
  confidence: number;
  essayExcerpt: string;
  detectorMistakeReason: string;
  linguisticExplanation: string;
  mitigationStrategy: string;
}
