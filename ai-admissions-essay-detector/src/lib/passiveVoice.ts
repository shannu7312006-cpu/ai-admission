/**
 * Passive Voice Frequency & Syntactic Pattern Detector
 */

// Regex patterns matching auxiliary verbs followed by past participle verbs
const PASSIVE_PATTERNS = [
  /\b(am|is|are|was|were|be|been|being)\s+([a-z]+ed|[a-z]+en)\b/i,
  /\b(am|is|are|was|were|be|been|being)\s+([a-z]+\s+)?(built|caught|chosen|done|drawn|driven|eaten|felt|found|given|known|made|seen|shown|taken|thought|written)\b/i,
  /\b(has|have|had)\s+been\s+([a-z]+ed|[a-z]+en|done|made|given|seen|chosen)\b/i,
];

export interface PassiveVoiceResult {
  hasPassive: boolean;
  passiveConstructs: string[];
  passiveCount: number;
  passiveRatio: number; // passive clauses relative to estimated total clauses
}

/**
 * Detects passive voice constructions in a sentence.
 */
export function detectPassiveVoice(sentenceText: string, wordCount: number): PassiveVoiceResult {
  if (!sentenceText) {
    return { hasPassive: false, passiveConstructs: [], passiveCount: 0, passiveRatio: 0 };
  }

  const passiveConstructs: string[] = [];
  const text = sentenceText.trim();

  for (const pattern of PASSIVE_PATTERNS) {
    const globalRegex = new RegExp(pattern.source, 'gi');
    let match: RegExpExecArray | null;
    while ((match = globalRegex.exec(text)) !== null) {
      if (!passiveConstructs.includes(match[0].toLowerCase())) {
        passiveConstructs.push(match[0].toLowerCase());
      }
    }
  }

  const passiveCount = passiveConstructs.length;
  // Estimate clauses (rough estimate: 1 clause per 8-10 words)
  const estimatedClauses = Math.max(1, Math.round(wordCount / 8));
  const passiveRatio = Math.min(1.0, passiveCount / estimatedClauses);

  return {
    hasPassive: passiveCount > 0,
    passiveConstructs,
    passiveCount,
    passiveRatio: Number(passiveRatio.toFixed(3)),
  };
}
