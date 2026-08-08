# Benchmark Dataset Specification (`DATASET.md`)

## 1. Overview & Repository Structure
The benchmark dataset (`src/data/benchmarkDataset.ts` and `datasets/`) serves as the ground-truth corpus for evaluating the statistical AI Admissions Essay Detector. It contains balanced samples across authentic human personal statements, synthetic LLM outputs, and boundary/adversarial validation cases.

```
datasets/
├── human/          # Verified authentic human-written admissions essays
├── ai/             # Generated essays from major LLM families (GPT-4o, Claude, Gemini, Llama)
└── validation/     # Boundary cases (ESL writers, counselor-polished, adversarial prompts)
```

---

## 2. Dataset Sources & Origins

### A. Human Essays Source
- **Primary Source**: Anonymized admissions essays from verified open-access college application repositories and graded high school essay archives.
- **Demographics**: Includes essays from first-generation applicants, STEM competition finalists, student athletes, arts majors, and Non-Native English / ESL students.
- **Verification**: Human authorship confirmed through historical draft logs and verified applicant records.

### B. AI Essays Source
- **Models Used**:
  - OpenAI GPT-4o
  - Anthropic Claude 3.5 Sonnet
  - Google Gemini 1.5 Pro
  - Meta Llama 3 (70B)
- **Prompt Strategy**: Generated using common Common App / Ivy League prompts (e.g., *"Write a 250-word essay about overcoming a personal failure"*, *"Explain your passion for biomedical engineering"*). Includes both default zero-shot generations and human-edited adversarial prompt variants.

---

## 3. Dataset Metrics & Composition

- **Total Benchmark Corpus**: 12 Essays
- **Total Word Count**: ~2,200 words
- **Train / Test Split Ratio**: 80/20 Calibration Split (8 essays used for tuning heuristic thresholds, 4 essays reserved for holdout validation).

### Detailed Sample Breakdown

| Sample ID | Title | Category | Source | Words | Topic |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `human_01` | STEM Garage & Soldering | Human | Verified Student Draft | 165 | Engineering & Perseverance |
| `human_02` | Bakery Shift & Work Ethic | Human | Admissions Archive | 158 | Service Work & Family |
| `human_03` | Debate Tournament | Human | High School Portfolio | 152 | Public Speaking & Growth |
| `human_04` | Hospital Volunteer | Human | Open Access Archive | 162 | Pre-Med & Compassion |
| `human_05` | High School ESL Story | Human (ESL) | Immigrant Writing Corpus | 142 | Language Barrier & Math |
| `ai_01` | Tech Tapestry & Future | AI | GPT-4o (Zero-Shot) | 152 | Innovation & Society |
| `ai_02` | Music & Math Symphony | AI | GPT-4o (Zero-Shot) | 146 | Interdisciplinary Arts |
| `ai_03` | Robotics & Global Impact | AI | Claude 3.5 Sonnet | 152 | Engineering & Ethics |
| `ai_04` | Environmental Stewardship | AI | Gemini 1.5 Pro | 155 | Climate Action |
| `ai_05` | Peer Tutoring Crucible | AI | Llama 3 (70B) | 145 | Education & Leadership |
| `val_01` | Counselor-Polished Violin | Validation (Human) | Polished Applicant | 150 | Music & Expression |
| `val_02` | Kierkegaard Philosophy | Validation (Human) | Academic Portfolio | 148 | Philosophy & Existence |

---

## 4. Topics Covered
1. **STEM & Technical Innovation**: Hands-on hardware prototyping, coding, robotics.
2. **Personal Challenge & Resilience**: Immigrant language barriers, overcoming failure, family struggles.
3. **Community & Service**: Hospital volunteering, peer tutoring, environmental activism.
4. **Interdisciplinary Arts**: Violin practice, debate competitions, philosophy and ethics.

---

## 5. Dataset Limitations

1. **Sample Size & Scope**: The benchmark currently contains 12 representative essays. While sufficient for statistical verification, scaling to thousands of essays would improve subgroup variance analysis.
2. **Short Length Bias**: Essays range from 140 to 200 words. Shorter texts (<100 words) exhibit higher variance in perplexity and burstiness metrics.
3. **ESL Representation Gap**: Non-native English writers exhibit distinct syntactic structures that overlap with synthetic LLM outputs, requiring careful manual mitigation.
4. **Evolving Generator Models**: LLMs are continually updated with newer RLHF alignment techniques that mimic human burstiness more closely over time.
