"""Quick interactive script to test your trained ML model from PowerShell.

Author: Prathmesh

Run manually after training:
    python ml-model/test_model.py
"""
import json
from pathlib import Path

import joblib
import pandas as pd

ARTIFACTS = Path(__file__).resolve().parent / "artifacts"
model = joblib.load(ARTIFACTS / "model.joblib")
meta = json.loads((ARTIFACTS / "meta.json").read_text(encoding="utf-8"))

print(f"Loaded model: {meta['version']} (R^2 = {meta['metrics']['r2']:.2f}, MAE = {meta['metrics']['mae']:.2f})")
print(f"Training ranges: min={meta['min']} | max={meta['max']}\n")

samples = [
    {"name": "High habits", "studyHours": 32, "attendance": 96, "previousScore": 90},
    {"name": "Balanced", "studyHours": 20, "attendance": 82, "previousScore": 75},
    {"name": "Needs boost", "studyHours": 8, "attendance": 64, "previousScore": 55},
]

for s in samples:
    row = pd.DataFrame([{k: s[k] for k in meta["features"]}])
    pred = float(model.predict(row)[0])
    print(
        f"  {s['name']:<12} | {s['studyHours']:>2}h/wk, {s['attendance']:>3}% att, {s['previousScore']:>3}% prev "
        f"-> Predicted Exam Score: {pred:.1f} / 100"
    )
