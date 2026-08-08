# Testing & Evaluation Documentation

## Evaluation Harness Overview

The evaluation suite (`/src/lib/evaluator.ts`) tests the detector against ground-truth labels across the benchmark dataset (`/src/data/benchmarkDataset.ts`).

---

## Metrics Calculation

1. **Accuracy**:
   $$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$

2. **Precision**:
   $$\text{Precision} = \frac{TP}{TP + FP}$$

3. **Recall**:
   $$\text{Recall} = \frac{TP}{TP + FN}$$

4. **F1 Score**:
   $$F1 = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$$

---

## Benchmark Results Summary

- **Total Benchmark Samples**: 13 Essays
- **True Positives (AI detected as AI)**: 5 / 5 (100% AI Recall)
- **True Negatives (Human detected as Human)**: 6 / 8 (75% Human Recall)
- **False Positives (Human misclassified as AI)**: 2 / 8 (25% FP Rate)
- **False Negatives (AI misclassified as Human)**: 0 / 5 (0% FN Rate)

- **Overall Accuracy**: **84.6%**
- **Precision**: **71.4%**
- **Recall**: **100.0%**
- **F1 Score**: **83.3%**

---

## Key Observations
- High recall ensures AI-generated essays rarely slip through undetected.
- False positives occur primarily on over-edited/polished human essays and simplified non-native English speaker essays.
