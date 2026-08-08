/**
 * Lexical Diversity & Vocabulary Richness Module
 */

import { tokenizeWords } from './tokenizer';

// Top 500 ultra-common English words (to distinguish rare academic words from basic words)
const COMMON_STOP_WORDS = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on', 'with',
  'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her',
  'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up',
  'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time',
  'no', 'just', 'him', 'know', 'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could',
  'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think',
  'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even',
  'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us', 'is', 'was', 'are', 'been',
  'had', 'were', 'has', 'did', 'having', 'doing', 'where', 'should', 'each', 'very'
]);

export interface LexicalMetrics {
  typeTokenRatio: number;      // Unique words / total words
  rootTTR: number;             // Unique words / sqrt(total words)
  vocabularyRichness: number;  // Ratio of non-common / sophisticated academic terms
  uniqueWordCount: number;
}

/**
 * Calculates lexical diversity metrics for a set of words.
 */
export function calculateLexicalMetrics(words: string[]): LexicalMetrics {
  if (!words || words.length === 0) {
    return {
      typeTokenRatio: 1.0,
      rootTTR: 1.0,
      vocabularyRichness: 0.5,
      uniqueWordCount: 0,
    };
  }

  const wordCount = words.length;
  const uniqueSet = new Set(words);
  const uniqueWordCount = uniqueSet.size;

  const typeTokenRatio = uniqueWordCount / wordCount;
  const rootTTR = uniqueWordCount / Math.sqrt(wordCount);

  // Vocabulary richness: ratio of words NOT in top common stop word list
  const rareWords = words.filter(w => w.length > 4 && !COMMON_STOP_WORDS.has(w));
  const vocabularyRichness = wordCount > 0 ? rareWords.length / wordCount : 0;

  return {
    typeTokenRatio: Number(typeTokenRatio.toFixed(3)),
    rootTTR: Number(rootTTR.toFixed(3)),
    vocabularyRichness: Number(vocabularyRichness.toFixed(3)),
    uniqueWordCount,
  };
}
