/**
 * AI Cliché & Transition Phrase Detector
 * Detects formulaic phrases, vocabulary flags, and transition overuses common in LLM admissions essays.
 */

export interface TransitionAnalysis {
  foundPhrases: string[];
  phraseCount: number;
  density: number; // phrases per word count
  clicheScore: number; // 0.0 (None) to 1.0 (Heavy LLM cliché concentration)
}

const AI_CLICHE_PATTERNS = [
  // Cliché Vocabulary
  { pattern: /\b(delve|delving|delves)\s+into\b/i, phrase: 'delve into' },
  { pattern: /\b(rich|intricate|vibrant|broader)\s+tapestry\b/i, phrase: 'tapestry' },
  { pattern: /\b(stand|stands|stood|serves)\s+as\s+a\s+testament\b/i, phrase: 'testament to' },
  { pattern: /\b(guiding\s+)?beacon(\s+of\s+\w+)?\b/i, phrase: 'beacon' },
  { pattern: /\b(foster|fostering|fostered)\s+a\s+(deep\s+)?sense\s+of\b/i, phrase: 'fostered a sense of' },
  { pattern: /\b(spearhead|spearheading|spearheaded)\b/i, phrase: 'spearhead' },
  { pattern: /\bof\s+paramount\s+importance\b/i, phrase: 'paramount importance' },
  { pattern: /\bmultifaceted(\s+\w+)?\b/i, phrase: 'multifaceted' },
  { pattern: /\b(underscores|underscoring)\s+the\s+importance\b/i, phrase: 'underscores importance' },
  { pattern: /\bpivotal\s+role\b/i, phrase: 'pivotal role' },
  { pattern: /\bvibrant\s+(community|tapestry|environment)\b/i, phrase: 'vibrant community/tapestry' },
  { pattern: /\binvaluable\s+(lesson|experience|insight)\b/i, phrase: 'invaluable lesson' },
  { pattern: /\bresonates?\s+deeply\b/i, phrase: 'resonates deeply' },
  { pattern: /\bembark(ing|ed)?\s+on\s+a\s+(transformative\s+)?journey\b/i, phrase: 'embark on a journey' },
  { pattern: /\bin\s+the\s+realm\s+of\b/i, phrase: 'in the realm of' },
  { pattern: /\bcrucible\s+of\b/i, phrase: 'crucible of' },
  { pattern: /\bseamlessly\s+(integrate|blends|weaves)\b/i, phrase: 'seamlessly integrate' },
  
  // Formulaic Transitions
  { pattern: /\b(furthermore|moreover|additionally|in\s+conclusion|to\s+conclude)\b/i, phrase: 'formulaic transition' },
  { pattern: /\bit\s+is\s+(essential|important|crucial|imperative)\s+to\s+(note|remember|recognize)\b/i, phrase: 'it is essential to note' },
  { pattern: /\bserves?\s+as\s+a\s+(reminder|bridge|testament|catalyst)\b/i, phrase: 'serves as a...' },
  { pattern: /\bnot\s+only\s+.+?\s+but\s+also\b/i, phrase: 'not only ... but also' },
  { pattern: /\breflecting\s+upon\s+my\s+journey\b/i, phrase: 'reflecting upon my journey' },
];

/**
 * Analyzes sentence for AI cliché words and robotic transitions.
 */
export function analyzeTransitions(sentenceText: string, wordCount: number): TransitionAnalysis {
  if (!sentenceText || wordCount === 0) {
    return { foundPhrases: [], phraseCount: 0, density: 0, clicheScore: 0 };
  }

  const foundPhrases: string[] = [];

  for (const item of AI_CLICHE_PATTERNS) {
    if (item.pattern.test(sentenceText)) {
      foundPhrases.push(item.phrase);
    }
  }

  const phraseCount = foundPhrases.length;
  const density = wordCount > 0 ? phraseCount / wordCount : 0;
  
  // Cliché score scaled 0 to 1 based on count & density
  const clicheScore = Math.min(1.0, phraseCount * 0.4 + density * 5.0);

  return {
    foundPhrases,
    phraseCount,
    density: Number(density.toFixed(3)),
    clicheScore: Number(clicheScore.toFixed(3)),
  };
}
