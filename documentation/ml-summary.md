# Machine Learning Summary

**Author:** Prathmesh Katake

## Problem Statement

Predict a student's numeric exam score (`Exam_Score`) from study habits and prior performance. Because the target is a continuous number, this is a **regression** problem. The predicted score is then mapped into a tier (`Excellent`, `Good`, `Average`, or `Needs Support`).

## Dataset

- **File:** `dataset/StudentPerformanceFactors.csv`
- **Size:** 6,607 rows, 20 columns (synthetic, CC BY 4.0)
- **Cleaning:** Removed 1 invalid row with `Exam_Score > 100`, leaving **6,606 rows** (target mean: `67.23`).
- **Split:** 80% training (`5,284` rows) / 20% testing (`1,322` rows) with `random_state=42` so results repeat identically.

## Features Used

Only three features were selected to match the web form and avoid sensitive demographic attributes such as gender or family income:

| App Field | CSV Column | Range in Data | Correlation with `Exam_Score` |
| --- | --- | --- | --- |
| `studyHours` (hrs/wk) | `Hours_Studied` | `1` to `44` | `0.45` |
| `attendance` (%) | `Attendance` | `60` to `100` | `0.58` |
| `previousScore` (%) | `Previous_Scores` | `50` to `100` | `0.17` |

`practiceTestScore` is not present in this CSV, so it is excluded from model training and only used for UI comparison and rule-based tips.

## Model Comparison

Four models were evaluated with 5-fold cross-validation MAE on the training set and MAE, RMSE, and R² on the unseen test set:

| Model | CV MAE | Test MAE | RMSE | R² |
| --- | ---: | ---: | ---: | ---: |
| Guess the average (`DummyRegressor`) | 2.87 | 2.76 | 3.64 | -0.00 |
| **Linear regression (`LinearRegression`)** | **1.44** | **1.33** | **2.13** | **0.66** |
| Gradient boosting (`GradientBoostingRegressor`) | 1.50 | 1.36 | 2.16 | 0.65 |
| Random forest (`RandomForestRegressor`) | 1.71 | 1.58 | 2.49 | 0.53 |

### Why Linear Regression Was Chosen

1. Lowest error on both cross-validation (`1.44`) and test data (`1.33`).
2. Highest R² (`0.66`), clearly beating the average-guessing baseline.
3. Easy to explain — each input contributes a direct, transparent point value:

```text
score = 42.03 + 0.287 * studyHours + 0.199 * attendance + 0.047 * previousScore
```

### Metrics in Plain English

- **MAE (`1.33`):** Average absolute mistake in exam marks. Lower is better.
- **RMSE (`2.13`):** Similar to MAE, but penalizes larger errors more heavily.
- **R² (`0.66`):** Share of score variation explained by the three inputs (`0` = guessing the mean, `1` = exact fit).
- **90% error band (`±2.54`):** About 9 out of 10 test predictions landed within 2.54 marks of the true value.

## Score Tier Thresholds

Because real scores in this dataset cluster around 62–73, using 85/70/50 would hide the `Excellent` and `Needs Support` tiers. The backend switches thresholds automatically:

- **Trained dataset model (`linear-1.0`):** `71+` Excellent, `68–70` Good, `64–67` Average, `< 64` Needs Support.
- **Demo fallback mode:** `85+` Excellent, `70–84` Good, `50–69` Average, `< 50` Needs Support.

## Limitations & Future Improvements

- **Synthetic data:** Accuracy on this CSV does not prove how the model performs on real students.
- **Compressed score range:** Predictions stay fairly close to the dataset average (~67).
- **Correlation vs. causation:** A positive coefficient means two values move together in the dataset; it does not guarantee exact score gains from changing one habit.
- **Next step:** Collect anonymized, consented data that includes practice test scores, retrain, and check prediction error across student groups.
