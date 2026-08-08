/**
 * Robust Sentence Splitter and Word Tokenizer
 */

// Common abbreviations that shouldn't trigger sentence splits
const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'vs', 'etc', 'eg', 'ie', 'st',
  'ave', 'blvd', 'dept', 'univ', 'co', 'inc', 'ltd', 'gen', 'rep', 'sen', 'no',
  'vol', 'pp', 'ed', 'approx', 'est', 'u.s', 'u.k', 'e.g', 'i.e'
]);

export interface TokenizedSentence {
  index: number;
  text: string;
  words: string[];
  cleanWords: string[];
  charCount: number;
  wordCount: number;
}

/**
 * Splits input text into sentences accurately while respecting abbreviations and quotes.
 */
export function splitSentences(text: string): string[] {
  if (!text || !text.trim()) return [];

  const raw = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const paragraphBlocks = raw.split(/\n+/);
  const sentences: string[] = [];

  for (const block of paragraphBlocks) {
    if (!block.trim()) continue;

    // Look for sentence boundaries (. ! ?) followed by whitespace or quotes
    const regex = /([^.!?]+[.!?]+(?:\s+|["'”’]|$))/g;
    let match: RegExpExecArray | null;
    let lastIndex = 0;

    while ((match = regex.exec(block)) !== null) {
      const candidate = match[1].trim();
      if (!candidate) continue;

      // Check if ends with a single-letter or known abbreviation
      const words = candidate.split(/\s+/);
      const lastWord = words[words.length - 1].toLowerCase().replace(/[^a-z.]/g, '');

      if (ABBREVIATIONS.has(lastWord) || ABBREVIATIONS.has(lastWord.replace(/\.$/, '')) || /^[a-z]\.$/i.test(lastWord)) {
        // Continue appending
        const nextMatch = regex.exec(block);
        if (nextMatch) {
          const combined = candidate + ' ' + nextMatch[1].trim();
          sentences.push(combined);
          lastIndex = regex.lastIndex;
          continue;
        }
      }

      sentences.push(candidate);
      lastIndex = regex.lastIndex;
    }

    // Handle any trailing text without trailing punctuation
    const remainder = block.slice(lastIndex).trim();
    if (remainder) {
      // If sentences exist, attach or push
      if (sentences.length > 0 && remainder.length < 15 && !/[.!?]$/.test(sentences[sentences.length - 1])) {
        sentences[sentences.length - 1] += ' ' + remainder;
      } else {
        sentences.push(remainder);
      }
    }
  }

  return sentences.filter(s => s.trim().length > 0);
}

/**
 * Tokenizes text into lowercase words without punctuation.
 */
export function tokenizeWords(text: string): string[] {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 0);
}

/**
 * Counts syllables in a word accurately.
 */
export function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;

  let count = 0;
  const vowels = 'aeiouy';
  let prevIsVowel = false;

  for (let i = 0; i < clean.length; i++) {
    const isVowel = vowels.includes(clean[i]);
    if (isVowel && !prevIsVowel) {
      count++;
    }
    prevIsVowel = isVowel;
  }

  // Adjust for silent 'e' at end
  if (clean.endsWith('e') && !clean.endsWith('le') && !clean.endsWith('ee') && count > 1) {
    count--;
  }
  // Adjust for '-ed', '-es'
  if ((clean.endsWith('ed') || clean.endsWith('es')) && count > 1 && !clean.endsWith('ted') && !clean.endsWith('ded')) {
    count--;
  }

  return Math.max(1, count);
}
