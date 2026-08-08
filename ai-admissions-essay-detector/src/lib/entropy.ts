/**
 * Shannon Entropy and Character / Word Information Density Calculator
 */

export interface EntropyResult {
  charEntropy: number; // Shannon entropy over character frequencies
  wordEntropy: number; // Shannon entropy over word frequencies
  normalizedCharEntropy: number; // 0 to 1
}

/**
 * Calculates Shannon Entropy for text.
 */
export function calculateEntropy(text: string, words: string[]): EntropyResult {
  if (!text || text.length === 0) {
    return { charEntropy: 0, wordEntropy: 0, normalizedCharEntropy: 0 };
  }

  // Character Entropy
  const charMap = new Map<string, number>();
  const totalChars = text.length;

  for (let i = 0; i < totalChars; i++) {
    const char = text[i].toLowerCase();
    charMap.set(char, (charMap.get(char) || 0) + 1);
  }

  let charEntropy = 0;
  for (const count of charMap.values()) {
    const p = count / totalChars;
    charEntropy -= p * Math.log2(p);
  }

  // Maximum possible entropy for character set found
  const maxPossibleCharEntropy = Math.log2(Math.max(1, charMap.size));
  const normalizedCharEntropy = maxPossibleCharEntropy > 0 ? charEntropy / maxPossibleCharEntropy : 0;

  // Word Entropy
  let wordEntropy = 0;
  if (words.length > 0) {
    const wordMap = new Map<string, number>();
    for (const w of words) {
      wordMap.set(w, (wordMap.get(w) || 0) + 1);
    }

    for (const count of wordMap.values()) {
      const p = count / words.length;
      wordEntropy -= p * Math.log2(p);
    }
  }

  return {
    charEntropy: Number(charEntropy.toFixed(3)),
    wordEntropy: Number(wordEntropy.toFixed(3)),
    normalizedCharEntropy: Number(normalizedCharEntropy.toFixed(3)),
  };
}
