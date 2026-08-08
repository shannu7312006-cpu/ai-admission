# Architecture Documentation

## System Overview

The AI Admissions Essay Detector processes raw text through a 5-stage NLP pipeline:

```
[ Raw Essay Text ]
       │
       ▼
[ 1. Sentence Segmentation & Tokenization ]
       │
       ▼
[ 2. Feature Extraction Engine (8 Parallel Signals) ]
       ├── Perplexity (N-Gram Trigram Model)
       ├── Burstiness (Sentence Length Variance Coefficient)
       ├── Lexical Diversity (Type-Token Ratio / Honore's R)
       ├── AI Cliché & Transition Phrases
       ├── Shannon Character & Word Entropy
       ├── Passive Voice Ratio
       ├── Syntactic Parallelism & Grammar Consistency
       └── Readability Metrics (Flesch-Kincaid)
       │
       ▼
[ 3. Modular Weighted Scoring Engine ]
       │
       ▼
[ 4. Evidence Trigger Generation ]
       │
       ▼
[ 5. Interactive Dashboard & Sentence Inspector ]
```

---

## 1. Segmentation & Tokenization
Text is split into discrete sentences using an abbreviation-aware regex parser (`/src/lib/tokenizer.ts`) that prevents artificial splits on common honorifics (`Dr.`, `Mr.`, `U.S.`, `e.g.`, `i.e.`). Each sentence retains its relative position index and surrounding context window for local burstiness calculations.

---

## 2. Feature Extraction Layer
Features are extracted mathematically:
- **Perplexity Engine (`/src/lib/perplexity.ts`)**: Evaluates token transition surprisal $PPL = \exp(-\frac{1}{N} \sum \ln P(w_i | w_{i-1}))$. Low surprisal (< 25.0) signals predictable LLM text generation.
- **Rhythm Burstiness (`/src/lib/burstiness.ts`)**: Measures local standard deviation of sentence lengths normalized by mean length ($CV = \frac{\sigma}{\mu}$). Human writing exhibits high $CV$ (> 0.40), while LLMs exhibit uniform $CV$ (< 0.20).
- **AI Clichés (`/src/lib/transitionPhrases.ts`)**: Scans for 25+ characteristic LLM vocabulary tokens ("rich tapestry", "delve into", "beacon of hope", "testament to", "spearhead", "multifaceted").
- **Grammar Symmetrical Uniformity (`/src/lib/grammarConsistency.ts`)**: Detects rigid triple parallel lists and symmetrical clause lengths.

---

## 3. Scoring Engine & Modular Weights
The overall AI probability is calculated as a linear combination of normalized sub-scores:

$$S_{AI} = \sum_{i=1}^k w_i \cdot f_i(x)$$

Default weights:
- Perplexity Weight ($w_1 = 0.20$)
- Burstiness Weight ($w_2 = 0.18$)
- Transition Cliché Weight ($w_3 = 0.15$)
- Lexical Diversity Weight ($w_4 = 0.12$)
- Rhythm Variance Weight ($w_5 = 0.12$)
- Grammar Parallelism Weight ($w_6 = 0.08$)
- Shannon Entropy Weight ($w_7 = 0.08$)
- Passive Voice Weight ($w_8 = 0.07$)

---

## 4. Evidence Trigger Generation
When a sentence score crosses threshold boundaries, evidence objects are appended to the sentence report with exact metric values and benchmark comparisons for full user explainability.
