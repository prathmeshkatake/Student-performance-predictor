# Student Performance Predictor — ML Module

**Author:** Prathmesh  
**Goal:** Predict a student's exam score (regression) from 3 fair, user-provided indicators and explain each factor clearly.

> **Important disclaimer:** This uses a synthetic public dataset (`StudentPerformanceFactors.csv`, CC BY 4.0) for learning and project demonstration only. Do not use predictions to grade, rank, or select real students.

---

## Folder Contents

```text
ml-model/
├── .gitignore         # Ignores __pycache__/, *.py[cod], .venv/
├── README.md          # This guide
├── requirements.txt   # pandas, scikit-learn, joblib
├── train.py           # Cleans data, compares 4 models, saves artifacts
├── test_model.py      # Quick check script to run sample predictions
└── artifacts/         # Generated when you run train.py
    ├── model.joblib   # Saved Linear Regression model
    └── meta.json      # Features, min/max ranges, means, metrics & error band
```

## Features Used (3 of 4 Form Fields)

| App Input | CSV Column | Dataset Range | Correlation with Score |
| --- | --- | --- | --- |
| `studyHours` (hrs/week) | `Hours_Studied` | `1` to `44` | `0.45` |
| `attendance` (%) | `Attendance` | `60` to `100` | `0.58` |
| `previousScore` (%) | `Previous_Scores` | `50` to `100` | `0.18` |

- Target: `Exam_Score` (average `~67`; 1 invalid row `> 100` is removed).
- `practiceTestScore` is **not** in this dataset, so the backend adds a clear warning when serving this model.
- Columns like `Gender` and `Family_Income` are intentionally excluded for fairness.

## How to Run Manually (PowerShell)

```powershell
# 1. Activate backend's virtual environment (or create one for ml-model)
backend\.venv\Scripts\Activate.ps1

# 2. Install ML packages
pip install -r ml-model\requirements.txt

# 3. Train & compare all 4 models, then save model.joblib + meta.json
python ml-model\train.py

# 4. Run quick sample predictions
python ml-model\test_model.py
```

## Key ML Terms (Plain English)
- **Regression:** Predicting a number (e.g., `71.4`) rather than a yes/no label.
- **Train / Test Split (`80/20`):** Learn from 80% of students, test honestly on the remaining 20% the model never saw.
- **Cross-Validation (`cv=5`):** Splits training data into 5 slices and averages the error for a fairer comparison.
- **MAE (Mean Absolute Error):** Average mistake size in marks (lower is better).
- **RMSE:** Like MAE, but penalizes big mistakes harder (lower is better).
- **R²:** Share of score differences the model explains (`0.00` = guessing average, `1.00` = perfect).
