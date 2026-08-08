# Model Documentation & Feature Extraction Formulas

## Feature Extraction Specifications

### 1. Perplexity ($PPL$)
Calculated over word token sequences using bigram and trigram transition probabilities from an internal English academic corpus:

$$PPL = 2^{-\frac{1}{N} \sum_{i=1}^N \log_2 P(w_i | w_{i-1})}$$

- **Thresholds**:
  - $PPL < 20.0 \rightarrow$ Extremely high AI probability ($\approx 0.95$)
  - $20.0 \le PPL < 30.0 \rightarrow$ Moderate AI probability ($\approx 0.80$)
  - $PPL > 60.0 \rightarrow$ High Human probability ($\approx 0.10$)

---

### 2. Length Burstiness ($B$)
Calculated over a 5-sentence sliding window surrounding the target sentence:

$$B = \frac{\sigma_{length}}{\mu_{length}}$$

- **Thresholds**:
  - $B < 0.18 \rightarrow$ Flat, uniform sentence length (AI signature)
  - $B \ge 0.45 \rightarrow$ High length variation (Human signature)

---

### 3. Lexical Diversity (Type-Token Ratio)
Ratio of unique tokens $U$ to total tokens $N$:

$$TTR = \frac{U}{N}$$

- **Adjusted for length**: $TTR_{root} = \frac{U}{\sqrt{N}}$

---

### 4. AI Cliché Phrase Density
Scans for 25+ specific LLM cliché expressions ("delve into", "rich tapestry", "beacon of hope", "testament to", "multifaceted approach", "spearhead"). Each occurrence increments the cliché density score:

$$\text{ClichéScore} = \min\left(1.0, \text{Count} \times 0.4 + \frac{\text{Count}}{N} \times 5.0\right)$$

---

### 5. Syntactic Parallelism & Grammar Consistency
Identifies parallel gerunds (`reading, analyzing, and writing`) and symmetrical clause lengths. High parallelism combined with low clause standard deviation increases synthetic consistency.
