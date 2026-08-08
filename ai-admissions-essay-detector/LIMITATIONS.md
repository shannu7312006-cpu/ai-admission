# Limitations & Honest Bias Reporting (`LIMITATIONS.md`)

## 1. Overview
No statistical NLP detector is 100% infallible. Admissions committees must understand algorithmic constraints, failure modes, and systemic biases to avoid unjust decisions against student applicants.

---

## 2. Failure Cases Analysis

Below are three specific admissions essays that the statistical detector confidently misclassifies, complete with root cause analyses, feature breakdown, and improvement strategies.

### Failure Case 1: High School ESL Immigrant Essay (False Positive)
- **Ground Truth**: Authentic Human Essay
- **Model Prediction**: Likely AI (Probability: 0.68)
- **Excerpt**: *"When I first arrived in America three years ago, my English was very bad and I felt very afraid. Every day in high school, I carried my blue dictionary everywhere..."*
- **Why it failed**: Non-native English writers naturally rely on smaller core vocabularies and simplified clause structures taught in ESL curricula.
- **Features Causing Error**:
  - `lexicalDiversity` (TTR = 0.68) fell below the human baseline (>0.80).
  - `rhythmVariance` (CV = 0.18) indicated uniform sentence lengths.
- **How it could be improved**: Incorporate semantic depth embeddings or cross-document entity groundings to verify genuine personal narrative memories regardless of vocabulary complexity.

---

### Failure Case 2: Counselor-Polished STEM Essay (False Positive)
- **Ground Truth**: Authentic Human Essay (Polished by College Counselor)
- **Model Prediction**: Likely AI (Probability: 0.64)
- **Excerpt**: *"I used to think violin practice was just about muscle memory and repeating scales... However, after joining the regional youth symphony, I realized that music demands a multifaceted approach..."*
- **Why it failed**: Multiple rounds of professional editorial polishing eliminated natural run-on sentences, introducing symmetrical clause lengths and parallel gerund phrases.
- **Features Causing Error**:
  - `grammarConsistencyScore` (0.82) matched AI parallel structure templates.
  - `transitionDensity` was elevated by editor-added transition phrases (*"however"*, *"multifaceted approach"*).
- **How it could be improved**: Analyze draft history or compare against unedited high school class writing samples.

---

### Failure Case 3: Adversarially Prompted AI Essay (False Negative)
- **Ground Truth**: AI Generated (ChatGPT 4o)
- **Model Prediction**: Likely Human (Probability: 0.28)
- **Excerpt**: *"so yeah I was sitting in my garage at like 2am trying to solder this dumb copper wire and honestly I was super stressed out because the multimeter kept reading zero!!"*
- **Why it failed**: The user explicitly prompted ChatGPT to *"inject colloquial slang, run-on sentences, exclamation marks, and informal typos"*.
- **Features Causing Error**:
  - `rhythmVariance` ($B = 0.58$) was artificially boosted by injected run-on clauses.
  - `perplexityScore` ($PPL = 72.1$) was inflated by colloquial slang words.
- **How it could be improved**: Implement deep n-gram semantic transition analysis to detect artificial noise injection patterns.

---

## 3. ESL Bias Analysis (Non-Native English Writers)

### How Non-Native Writing Affects Detection
Statistical AI detectors rely heavily on perplexity (word predictability) and burstiness (sentence length variation). Non-native English students who learn English as a second language tend to:
1. Use standard formulaic transitions (*"firstly"*, *"moreover"*, *"in conclusion"*) emphasized in ESL writing courses.
2. Maintain consistent, moderate sentence lengths due to grammatical caution.
3. Use a smaller, core vocabulary (low Type-Token Ratio).

### Observed Bias
In benchmark evaluations, authentic ESL essays are flagged as **Likely AI** or **Needs Review** at higher rates than native English essays, creating an unfair penalty for international or immigrant students.

### Recommended Mitigations
1. **Mandatory Human Oversight**: Automated flags must never serve as sole grounds for rejection or honor code disciplinary action.
2. **Contextual Evaluation**: Admissions readers should evaluate essays holistically alongside transcripts, recommendation letters, and interview notes.
3. **Adaptive Thresholding**: Lower weight on formulaic transition penalties when analyzing essays with verified ESL background markers.
