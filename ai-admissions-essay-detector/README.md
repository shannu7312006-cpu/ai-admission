# AI Admissions Essay Detector

An evidence-based, sentence-level AI admissions essay detection engine and analytics suite built with React, TypeScript, and Express.

Unlike black-box detectors that query a language model and return a single arbitrary percentage (e.g. "73% AI"), this system extracts **measurable linguistic signals** (perplexity, burstiness, type-token ratio, Shannon entropy, passive voice frequency, grammar consistency, and AI cliché phrase overuses) and classifies each sentence deterministically using a modular mathematical scoring model.

---

## 🌟 Key Features

1. **Sentence-Level Highlighting**: Every sentence is evaluated independently and color-coded:
   - 🟢 **Likely Human** (< 35% AI score)
   - 🟡 **Needs Review** (35% - 65% AI score)
   - 🔴 **Likely AI** (> 65% AI score)
2. **Evidence-Based Explanation Engine**: Clicking any highlighted sentence reveals explicit mathematical and linguistic triggers explaining *why* it was flagged.
3. **No LLM Decision Making**: The decision is made strictly by statistical NLP calculations—never by asking ChatGPT or another LLM whether the essay is AI.
4. **Rich Dashboard Analytics**: Interactive sentence length flow charts, feature profile radar graphs, sentence classification distribution donuts, and reading ease metrics.
5. **Custom Feature Weight Tuner**: Allows admissions officers to adjust feature weights (e.g., increase perplexity weight or decrease transition phrase penalty).
6. **Benchmark Dataset & Evaluation Suite**: Includes curated human, AI (GPT-4o, Claude 3.5, Gemini 1.5), and ESL student essays, complete with precision, recall, F1 score, and confusion matrix evaluation.
7. **Honest Reporting & ESL Bias Analysis (`/results`)**: Dedicated page highlighting detector limitations, false positive risks, non-native English speaker bias, and 3 case studies where the detector is confidently wrong.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 📂 Project Structure

```
├── server.ts                    # Express backend with /api/analyze, /api/evaluate
├── src/
│   ├── lib/                     # Statistical NLP feature extraction modules
│   │   ├── tokenizer.ts         # Sentence splitter & word tokenizer
│   │   ├── readability.ts       # Flesch-Kincaid & Reading Ease metrics
│   │   ├── lexical.ts           # Type-Token Ratio & vocabulary richness
│   │   ├── perplexity.ts        # N-Gram Language Model Perplexity engine
│   │   ├── burstiness.ts        # Sentence length variance & rhythm burstiness
│   │   ├── entropy.ts           # Shannon character/word entropy
│   │   ├── passiveVoice.ts      # Passive voice regex & pattern matcher
│   │   ├── transitionPhrases.ts # AI cliché vocabulary & transition detector
│   │   ├── grammarConsistency.ts# Syntactic parallel structure evaluator
│   │   └── scorer.ts            # Modular weighted scoring engine
│   ├── features/                # Feature-based UI components
│   │   ├── analyzer/            # Input, Highlighter, Evidence Inspector Drawer
│   │   ├── dashboard/           # KPI Cards, Burstiness Chart, Radar Profile, Donut
│   │   ├── evaluation/          # Benchmark Evaluator & Confusion Matrix
│   │   ├── dataset/             # Dataset Explorer
│   │   ├── results/             # Honest Reporting, Limitations, Case Studies
│   │   └── docs/                # Markdown Documentation Viewer
│   └── data/                    # Pre-packaged sample essays & benchmark dataset
```
