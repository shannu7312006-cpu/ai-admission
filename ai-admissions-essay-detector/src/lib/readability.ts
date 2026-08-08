/**
 * Readability Metrics Module
 * Calculates Flesch Reading Ease and Flesch-Kincaid Grade Level.
 */

import { countSyllables, tokenizeWords } from './tokenizer';

export interface ReadabilityMetrics {
  fleschReadingEase: number; // 0 to 100 (Higher = easier to read)
  fleschKincaidGrade: number; // e.g. 11.5 grade level
}

/**
 * Calculates Flesch-Kincaid Grade Level & Flesch Reading Ease for a sentence or text block.
 */
export function calculateReadability(text: string, words?: string[]): ReadabilityMetrics {
  const tokenList = words || tokenizeWords(text);
  const wordCount = tokenList.length;

  if (wordCount === 0) {
    return { fleschReadingEase: 70, fleschKincaidGrade: 8 };
  }

  let totalSyllables = 0;
  for (const word of tokenList) {
    totalSyllables += countSyllables(word);
  }

  // Number of sentences is at least 1 for a sentence-level calculation
  const sentenceCount = 1;

  // Formulas:
  // Flesch Reading Ease = 206.835 - (1.015 * (words / sentences)) - (84.6 * (syllables / words))
  // Flesch-Kincaid Grade = (0.39 * (words / sentences)) + (11.8 * (syllables / words)) - 15.59

  const wordsPerSentence = wordCount / sentenceCount;
  const syllablesPerWord = totalSyllables / wordCount;

  const fleschReadingEase = Math.max(
    0,
    Math.min(100, 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord)
  );

  const fleschKincaidGrade = Math.max(
    1,
    Math.min(20, 0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59)
  );

  return {
    fleschReadingEase: Number(fleschReadingEase.toFixed(1)),
    fleschKincaidGrade: Number(fleschKincaidGrade.toFixed(1)),
  };
}
