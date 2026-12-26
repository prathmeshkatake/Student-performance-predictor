"""Train and evaluate the Student Performance Predictor regression model.

Author: Prathmesh
Matches the Student Performance Predictor ML PRD and backend contract.

Run manually from the project root in PowerShell:
    python ml-model/train.py

What this script does (step by step):
1. Loads dataset/StudentPerformanceFactors.csv (6,607 synthetic rows, 20 cols).
2. Keeps ONLY the 3 fair, form-collected features:
      - Hours_Studied   -> studyHours (hours per week)
      - Attendance      -> attendance (%)
      - Previous_Scores -> previousScore (%)
   (Other columns like Gender and Family_Income are excluded for fairness,
    and there is no practiceTestScore column in this dataset.)
3. Removes impossible rows where Exam_Score > 100 (1 row in this dataset).
4. Splits data into 80% training and 20% testing (fixed random_state=42 so
   your results are repeatable every time you run it).
5. Compares 4 models using Cross-Validation MAE, Test MAE, RMSE, and R^2:
      - DummyRegressor (always guesses the average)
      - LinearRegression (chosen: lowest error + easiest to explain!)
      - GradientBoostingRegressor
      - RandomForestRegressor
6. Saves the trained LinearRegression model and metadata into:
      ml-model/artifacts/model.joblib
      ml-model/artifacts/meta.json
   Your FastAPI backend (backend/app/services/model.py) loads these two files
   automatically the next time you restart the server.
"""
import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score, root_mean_squared_error
from sklearn.model_selection import cross_val_score, train_test_split

# Map dataset CSV column names -> camelCase names used by React & FastAPI
COLUMN_MAP = {
    "Hours_Studied": "studyHours",
    "Attendance": "attendance",
    "Previous_Scores": "previousScore",
}
FEATURES = list(COLUMN_MAP.values())
TARGET = "Exam_Score"

HERE = Path(__file__).resolve().parent
CSV_PATH = HERE.parent / "dataset" / "StudentPerformanceFactors.csv"
ARTIFACTS_DIR = HERE / "artifacts"


def main():
    if not CSV_PATH.exists():
        raise FileNotFoundError(f"Dataset not found at: {CSV_PATH}")

    print("=" * 68)
    print("Student Performance Predictor — ML Training Pipeline (by Prathmesh)")
    print("=" * 68)

    # Step 1: Load raw dataset
    df_raw = pd.read_csv(CSV_PATH)
    print(f"\n[1] Loaded dataset: {len(df_raw)} rows x {len(df_raw.columns)} columns")

    # Step 2: Rename selected columns & clean impossible target values (> 100)
    df = df_raw.rename(columns=COLUMN_MAP)[FEATURES + [TARGET]].dropna()
    removed_rows = int((df[TARGET] > 100).sum())
    df = df[df[TARGET] <= 100].copy()
    print(f"[2] Cleaned data: removed {removed_rows} row(s) with {TARGET} > 100")
    print(f"    Usable rows: {len(df)} | Target mean: {df[TARGET].mean():.2f}")

    # Step 3: Show feature ranges & correlation with Exam_Score
    print("\n[3] Feature summary (correlation with Exam_Score):")
    corrs = df.corr(numeric_only=True)[TARGET]
    for col in FEATURES:
        print(
            f"    - {col:<14} range: {df[col].min():>4.0f} to {df[col].max():<4.0f} "
            f"| corr: {corrs[col]:.2f}"
        )

    # Step 4: Train / test split (80% learn, 20% evaluate unseen data)
    X = df[FEATURES]
    y = df[TARGET]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    print(f"\n[4] Split complete: {len(X_train)} train rows / {len(X_test)} test rows")

    # Step 5: Compare 4 regression models side-by-side
    candidates = {
        "Guess the average": DummyRegressor(strategy="mean"),
        "Linear regression": LinearRegression(),
        "Gradient boosting": GradientBoostingRegressor(random_state=42),
        "Random forest": RandomForestRegressor(n_estimators=100, random_state=42),
    }

    print("\n[5] Model comparison (lower MAE/RMSE is better, higher R^2 is better):")
    print(f"    {'Model':<20} {'CV MAE':>8} {'Test MAE':>10} {'RMSE':>8} {'R^2':>8}")
    print("    " + "-" * 58)

    trained_models = {}
    all_metrics = {}
    for name, estimator in candidates.items():
        cv_mae = -cross_val_score(
            estimator, X_train, y_train, cv=5, scoring="neg_mean_absolute_error"
        ).mean()
        estimator.fit(X_train, y_train)
        preds = estimator.predict(X_test)
        test_mae = mean_absolute_error(y_test, preds)
        rmse = root_mean_squared_error(y_test, preds)
        r2 = r2_score(y_test, preds)

        trained_models[name] = estimator
        all_metrics[name] = {
            "cvMae": round(float(cv_mae), 4),
            "mae": round(float(test_mae), 4),
            "rmse": round(float(rmse), 4),
            "r2": round(float(r2), 4),
        }
        print(f"    {name:<20} {cv_mae:>8.2f} {test_mae:>10.2f} {rmse:>8.2f} {r2:>8.2f}")

    # Step 6: Choose Linear Regression (lowest error + fully explainable formula)
    model = trained_models["Linear regression"]
    chosen_metrics = all_metrics["Linear regression"]
    test_preds = model.predict(X_test)

    # 90th percentile absolute error -> ~9 out of 10 predictions fall within +/- error90
    error90 = float((y_test - test_preds).abs().quantile(0.9))

    coefs = dict(zip(FEATURES, [round(float(c), 4) for c in model.coef_]))
    print("\n[6] Chosen model: Linear regression")
    print(
        f"    score = {model.intercept_:.2f} "
        f"+ {model.coef_[0]:.3f} x studyHours "
        f"+ {model.coef_[1]:.3f} x attendance "
        f"+ {model.coef_[2]:.3f} x previousScore"
    )
    print(
        f"    Final metrics -> MAE: {chosen_metrics['mae']:.2f} | "
        f"RMSE: {chosen_metrics['rmse']:.2f} | R^2: {chosen_metrics['r2']:.2f} | "
        f"90% error band: +/-{error90:.2f}"
    )

    # Step 7: Save artifacts for FastAPI backend
    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)
    model_path = ARTIFACTS_DIR / "model.joblib"
    meta_path = ARTIFACTS_DIR / "meta.json"

    joblib.dump(model, model_path)

    meta = {
        "version": "linear-1.0",
        "author": "Prathmesh",
        "dataset": "StudentPerformanceFactors.csv (synthetic, CC BY 4.0)",
        "isSampleDemo": False,
        "features": FEATURES,
        "min": X_train.min().astype(float).to_dict(),
        "max": X_train.max().astype(float).to_dict(),
        "means": {k: round(float(v), 4) for k, v in X_train.mean().to_dict().items()},
        "intercept": round(float(model.intercept_), 4),
        "coefficients": coefs,
        "error90": round(error90, 4),
        "metrics": {
            "mae": chosen_metrics["mae"],
            "rmse": chosen_metrics["rmse"],
            "r2": chosen_metrics["r2"],
            "cvMae": chosen_metrics["cvMae"],
        },
        "note": (
            "Practice test score is excluded because this dataset has no such column. "
            "Synthetic dataset: for learning and demo purposes only."
        ),
    }
    meta_path.write_text(json.dumps(meta, indent=2), encoding="utf-8")

    print(f"\n[7] Saved artifacts successfully:")
    print(f"    - {model_path}")
    print(f"    - {meta_path}")
    print("\nRestart your FastAPI backend to switch automatically from demo mode to real ML!")


if __name__ == "__main__":
    main()
