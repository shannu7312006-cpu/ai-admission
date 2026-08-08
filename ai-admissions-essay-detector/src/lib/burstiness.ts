/**
 * Burstiness and Sentence Rhythm Variance Calculator
 */

export interface BurstinessResult {
  localBurstiness: number; // Coefficient of variation for window (0 = perfectly uniform/robotic, >0.5 = human-like variable)
  rhythmVariance: number;  // Relative difference in word count vs immediately preceding/following sentence
  windowMeanLength: number;
  windowStdDev: number;
}

/**
 * Calculates burstiness across a window of sentences surrounding sentenceIndex.
 */
export function calculateBurstiness(
  sentenceLengths: number[],
  targetIndex: number,
  windowSize: number = 5
): BurstinessResult {
  if (!sentenceLengths || sentenceLengths.length === 0) {
    return { localBurstiness: 0.5, rhythmVariance: 0.5, windowMeanLength: 15, windowStdDev: 5 };
  }

  // Define window boundaries around targetIndex
  const half = Math.floor(windowSize / 2);
  const start = Math.max(0, targetIndex - half);
  const end = Math.min(sentenceLengths.length, targetIndex + half + 1);
  const window = sentenceLengths.slice(start, end);

  if (window.length < 2) {
    return { localBurstiness: 0.5, rhythmVariance: 0.5, windowMeanLength: sentenceLengths[targetIndex] || 15, windowStdDev: 0 };
  }

  const sum = window.reduce((acc, len) => acc + len, 0);
  const mean = sum / window.length;

  const variance = window.reduce((acc, len) => acc + Math.pow(len - mean, 2), 0) / window.length;
  const stdDev = Math.sqrt(variance);

  // Coefficient of Variation (CV) = stdDev / mean
  // CV < 0.20 indicates unnaturally uniform sentence length (AI signature)
  const localBurstiness = mean > 0 ? stdDev / mean : 0;

  // Rhythm variance relative to immediate neighbor sentence
  let rhythmVariance = 0;
  const currentLen = sentenceLengths[targetIndex] || mean;
  const prevLen = targetIndex > 0 ? sentenceLengths[targetIndex - 1] : currentLen;
  const nextLen = targetIndex < sentenceLengths.length - 1 ? sentenceLengths[targetIndex + 1] : currentLen;

  const diffPrev = Math.abs(currentLen - prevLen);
  const diffNext = Math.abs(currentLen - nextLen);
  rhythmVariance = (diffPrev + diffNext) / (2 * Math.max(1, currentLen));

  return {
    localBurstiness: Number(localBurstiness.toFixed(3)),
    rhythmVariance: Number(rhythmVariance.toFixed(3)),
    windowMeanLength: Number(mean.toFixed(1)),
    windowStdDev: Number(stdDev.toFixed(1)),
  };
}

/**
 * Overall document-level burstiness score.
 */
export function calculateOverallBurstiness(sentenceLengths: number[]): number {
  if (sentenceLengths.length < 2) return 0.5;

  const sum = sentenceLengths.reduce((a, b) => a + b, 0);
  const mean = sum / sentenceLengths.length;

  const variance = sentenceLengths.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / sentenceLengths.length;
  const stdDev = Math.sqrt(variance);

  // Normalized burstiness metric B = (stdDev - mean) / (stdDev + mean)
  // or simple Coefficient of Variation stdDev / mean
  return mean > 0 ? Number((stdDev / mean).toFixed(3)) : 0.5;
}
