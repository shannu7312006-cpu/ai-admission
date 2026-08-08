/**
 * Grammar & Syntactic Parallelism Consistency Evaluator
 */

export interface GrammarConsistencyResult {
  grammarConsistencyScore: number; // 0.0 (Irregular/Human) to 1.0 (Flawless uniform parallel AI structure)
  hasParallelList: boolean;
  punctuationRegularity: number;
}

/**
 * Measures syntactic consistency and parallel structure uniformity in a sentence.
 */
export function evaluateGrammarConsistency(sentenceText: string, words: string[]): GrammarConsistencyResult {
  if (!sentenceText || words.length === 0) {
    return { grammarConsistencyScore: 0.5, hasParallelList: false, punctuationRegularity: 0.5 };
  }

  // Check for three-item parallel lists ("by reading books, analyzing data, and writing reports")
  const tripleGerundPattern = /\b([a-z]+ing)\b.+?,\s+\b([a-z]+ing)\b.+?,\s+and\s+\b([a-z]+ing)\b/i;
  const tripleNounPattern = /\bthe\s+([a-z]+)\b.+?,\s+the\s+([a-z]+)\b.+?,\s+and\s+the\s+([a-z]+)\b/i;

  const hasParallelList = tripleGerundPattern.test(sentenceText) || tripleNounPattern.test(sentenceText);

  // Measure clause length symmetry (e.g., clauses separated by commas, semicolons)
  const clauses = sentenceText.split(/[,;:]+/).filter(c => c.trim().length > 0);
  let clauseLengthStdDev = 10;

  if (clauses.length > 1) {
    const clauseLengths = clauses.map(c => c.trim().split(/\s+/).length);
    const mean = clauseLengths.reduce((a, b) => a + b, 0) / clauseLengths.length;
    const variance = clauseLengths.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / clauseLengths.length;
    clauseLengthStdDev = Math.sqrt(variance);
  }

  // Low std dev in clause length + parallel list = high synthetic consistency score
  let grammarConsistencyScore = 0.5;

  if (clauses.length >= 2 && clauseLengthStdDev < 2.5) {
    grammarConsistencyScore += 0.3; // Uniform clause length
  }
  if (hasParallelList) {
    grammarConsistencyScore += 0.3; // Symmetrical parallel listing
  }

  // Deduct for informal punctuation like dashes or multiple exclamation points
  if (/(\.\.\.|--|!!|\?!)/.test(sentenceText)) {
    grammarConsistencyScore -= 0.25;
  }

  grammarConsistencyScore = Math.max(0.0, Math.min(1.0, grammarConsistencyScore));

  return {
    grammarConsistencyScore: Number(grammarConsistencyScore.toFixed(3)),
    hasParallelList,
    punctuationRegularity: Number((1.0 - Math.min(1.0, clauseLengthStdDev / 8.0)).toFixed(3)),
  };
}
