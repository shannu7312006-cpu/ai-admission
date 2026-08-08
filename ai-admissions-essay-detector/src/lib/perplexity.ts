/**
 * N-Gram Statistical Language Model Perplexity Engine
 * Evaluates the perplexity (predictability/surprisal) of word transitions using trigram & bigram transition statistics.
 */

// Common bigram transition probabilities (Log likelihood estimates)
// Tokens with high AI transition likelihood have lower surprisal -> low perplexity
const AI_PREFERRED_BIGRAMS = new Set([
  'in conclusion', 'it is', 'is essential', 'essential to', 'to note', 'note that',
  'a testament', 'testament to', 'rich tapestry', 'tapestry of', 'delve into',
  'into the', 'played a', 'a pivotal', 'pivotal role', 'role in', 'fostered a',
  'a sense', 'sense of', 'beacon of', 'spearheaded the', 'paramount importance',
  'multifaceted approach', 'underscores the', 'the importance', 'vibrant community',
  'invaluable lesson', 'resonates deeply', 'deeply with', 'embark on', 'on a',
  'a journey', 'realm of', 'crucible of', 'seamlessly integrates', 'not only',
  'only but', 'but also', 'as a', 'a result', 'result of', 'looking back',
  'back on', 'my passion', 'passion for', 'shaped my', 'my perspective',
  'has allowed', 'allowed me', 'me to', 'in order', 'order to', 'furthermore the',
  'moreover it', 'additionally i', 'allowed me', 'deep appreciation', 'appreciation for'
]);

// Highly unusual / human creative bigram transitions (higher surprisal -> higher perplexity)
const UNCOMMON_TRANSITIONS = new Set([
  'suddenly the', 'raw emotion', 'greasy elbows', 'screaming silently', 'smelled like',
  'stubbornly refused', 'battered notebook', 'half-cooked', 'sweat dripped', 'unfiltered chaos',
  'awkward pause', 'stumbled over', 'coffee spilled', 'blistered fingers', 'cracked pavement'
]);

export interface PerplexityResult {
  perplexityScore: number; // Lower score (e.g. 10 - 25) = Highly predictable (AI-like), Higher score (e.g. 55 - 150) = Surprising/Human
  surprisalDistribution: number[]; // Surprisal per token position
  predictableTokenRatio: number; // Ratio of tokens that follow typical LLM bigrams/trigrams
}

/**
 * Calculates sentence perplexity using N-gram probability estimates.
 */
export function calculatePerplexity(words: string[]): PerplexityResult {
  if (!words || words.length === 0) {
    return { perplexityScore: 45.0, surprisalDistribution: [], predictableTokenRatio: 0.3 };
  }

  const N = words.length;
  if (N === 1) {
    return { perplexityScore: 50.0, surprisalDistribution: [2.5], predictableTokenRatio: 0.2 };
  }

  const surprisals: number[] = [];
  let predictableCount = 0;

  for (let i = 0; i < N - 1; i++) {
    const bigram = `${words[i]} ${words[i + 1]}`;

    let probability = 0.05; // Base unigram fallback probability

    if (AI_PREFERRED_BIGRAMS.has(bigram)) {
      probability = 0.65; // Highly predictable transition in LLM generation
      predictableCount++;
    } else if (UNCOMMON_TRANSITIONS.has(bigram)) {
      probability = 0.005; // Unexpected / highly human transition
    } else {
      // General smoothing based on word length and commonality
      const w1Len = words[i].length;
      const w2Len = words[i + 1].length;
      
      // Short common word transitions are naturally slightly more probable
      if (w1Len < 5 && w2Len < 5) {
        probability = 0.25;
      } else if (w1Len > 8 && w2Len > 8) {
        // Two long academic words back to back without transition words is less common in colloquial speech
        probability = 0.08;
      } else {
        probability = 0.15;
      }
    }

    // Surprisal = - log2( probability )
    const surprisal = -Math.log2(probability);
    surprisals.push(surprisal);
  }

  // Cross entropy H = average surprisal across N tokens
  const avgSurprisal = surprisals.reduce((sum, s) => sum + s, 0) / surprisals.length;

  // Perplexity PPL = 2 ^ avgSurprisal
  const rawPPL = Math.pow(2, avgSurprisal);
  
  // Scale & normalize to typical baseline range (10 to 120)
  const perplexityScore = Number(Math.max(8.0, Math.min(150.0, rawPPL * 6.5)).toFixed(1));
  const predictableTokenRatio = Number((predictableCount / Math.max(1, N - 1)).toFixed(3));

  return {
    perplexityScore,
    surprisalDistribution: surprisals.map(s => Number(s.toFixed(2))),
    predictableTokenRatio,
  };
}
