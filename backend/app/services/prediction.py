"""Core prediction logic returning the exact JSON shape the React app expects.

Supports TWO modes seamlessly:
1. Real ML mode (when ml-model/artifacts/model.joblib + meta.json are present)
2. Demo fallback mode (matches your frontend's transparent weighted formula)
"""
import uuid
from datetime import datetime, timezone

from app.services.tiers import get_tier
from app.services.tips import get_tips

LOOK = {
    "practiceTestScore": ("Practice Test Score", "%", "#6366f1", "#818cf8"),
    "previousScore": ("Previous Academic Score", "%", "#7c3aed", "#a78bfa"),
    "studyHours": ("Study Hours / Week", " hrs/wk", "#0891b2", "#22d3ee"),
    "attendance": ("Attendance Rate", "%", "#059669", "#34d399"),
}

DEMO_WEIGHTS = {
    "studyHours": 0.22,
    "attendance": 0.18,
    "previousScore": 0.30,
    "practiceTestScore": 0.30,
}

PRACTICE_BENCHMARK = 74  # Sample cohort benchmark used when dataset lacks this column

# Short, practical, encouraging learning facts returned with every prediction.
LEARNING_FACTS = {
    "excellent": "Fact: Explaining a concept out loud to someone else (the Feynman Technique) helps cement long-term mastery and exposes subtle gaps.",
    "good": "Fact: Reviewing material in short sessions spread over several days (spaced repetition) outperforms cramming for long-term exam retention.",
    "average": "Fact: Self-testing with practice questions improves recall significantly more than passively re-reading notes or highlighting chapters.",
    "support": "Fact: Consistency beats marathon sessions—just 30–45 focused minutes a day with fewer distractions builds stronger momentum than occasional cramming.",
}

ENCOURAGEMENT_MESSAGES = {
    "excellent": "Outstanding effort! Protect your rest and share what works for you—teaching others deepens your own skill.",
    "good": "You're doing well and heading in the right direction. Focus on one small habit this week to level up.",
    "average": "Keep going—your foundation is real. Small, steady improvements in practice tests and attendance add up quickly.",
    "support": "Don't be discouraged by a single number. This estimate is a guide to help you pick one easy win to start with today!",
}


def _clamp(value: float, low: float, high: float) -> float:
    return min(high, max(low, value))


def _normalize_study_hours_demo(hours: float) -> float:
    """Matches frontend/src/utils/samplePredictor.js (diminishing returns past 30 hrs/wk)."""
    safe = _clamp(hours, 0.0, 60.0)
    if safe <= 30.0:
        return (safe / 30.0) * 88.0
    return _clamp(88.0 + ((safe - 30.0) / 30.0) * 12.0, 0.0, 100.0)


def _predict_demo(inputs: dict, meta: dict) -> dict:
    norm_hours = _normalize_study_hours_demo(inputs["studyHours"])
    study_pts = norm_hours * DEMO_WEIGHTS["studyHours"]
    att_pts = inputs["attendance"] * DEMO_WEIGHTS["attendance"]
    prev_pts = inputs["previousScore"] * DEMO_WEIGHTS["previousScore"]
    prac_pts = inputs["practiceTestScore"] * DEMO_WEIGHTS["practiceTestScore"]

    synergy = (
        2.2
        if norm_hours >= 65 and inputs["practiceTestScore"] >= 75
        else -2.0
        if norm_hours < 30 and inputs["attendance"] < 65
        else 0.0
    )

    raw_score = study_pts + att_pts + prev_pts + prac_pts + synergy
    score = round(_clamp(raw_score, 0, 100))

    breakdown = [
        {
            "key": "practiceTestScore",
            "label": LOOK["practiceTestScore"][0],
            "rawValue": f"{inputs['practiceTestScore']:g}%",
            "normalized": round(inputs["practiceTestScore"]),
            "weight": 30.0,
            "points": round(prac_pts, 1),
            "color": LOOK["practiceTestScore"][2],
            "brightColor": LOOK["practiceTestScore"][3],
        },
        {
            "key": "previousScore",
            "label": LOOK["previousScore"][0],
            "rawValue": f"{inputs['previousScore']:g}%",
            "normalized": round(inputs["previousScore"]),
            "weight": 30.0,
            "points": round(prev_pts, 1),
            "color": LOOK["previousScore"][2],
            "brightColor": LOOK["previousScore"][3],
        },
        {
            "key": "studyHours",
            "label": LOOK["studyHours"][0],
            "rawValue": f"{inputs['studyHours']:g} hrs/wk",
            "normalized": round(norm_hours),
            "weight": 22.0,
            "points": round(study_pts, 1),
            "color": LOOK["studyHours"][2],
            "brightColor": LOOK["studyHours"][3],
        },
        {
            "key": "attendance",
            "label": LOOK["attendance"][0],
            "rawValue": f"{inputs['attendance']:g}%",
            "normalized": round(inputs["attendance"]),
            "weight": 18.0,
            "points": round(att_pts, 1),
            "color": LOOK["attendance"][2],
            "brightColor": LOOK["attendance"][3],
        },
    ]

    means = meta["means"]
    comparison = [
        {
            "metric": "Study Hrs*",
            "student": round(norm_hours),
            "cohort": round(_normalize_study_hours_demo(means["studyHours"])),
        },
        {"metric": "Attendance", "student": inputs["attendance"], "cohort": round(means["attendance"])},
        {"metric": "Previous", "student": inputs["previousScore"], "cohort": round(means["previousScore"])},
        {"metric": "Practice", "student": inputs["practiceTestScore"], "cohort": round(means["practiceTestScore"])},
    ]

    error = meta["error90"]
    tier = get_tier(score, use_dataset_tiers=False)
    return {
        "id": f"DEMO-{uuid.uuid4().hex[:6].upper()}",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "modelVersion": meta["version"],
        "isSampleDemo": True,
        "inputs": inputs,
        "predictedScore": score,
        "range": {"min": max(0, round(score - error)), "max": min(100, round(score + error))},
        "synergyBonus": synergy,
        "category": tier,
        "breakdown": breakdown,
        "comparison": comparison,
        "recommendations": get_tips(inputs),
        "encouragement": ENCOURAGEMENT_MESSAGES[tier["key"]],
        "fact": LEARNING_FACTS[tier["key"]],
        "warnings": [
            "ML model artifact not trained yet—returning a backend demo estimate. "
            "Train ml-model/train.py to switch to real ML predictions automatically."
        ],
    }


def _predict_ml(inputs: dict, model, meta: dict) -> dict:
    import pandas as pd

    features = meta["features"]
    low, high = meta["min"], meta["max"]
    warnings: list[str] = []

    if "practiceTestScore" not in features:
        warnings.append(
            "Practice test score is not used by this model: the training dataset has no such column."
        )

    # Clamp values to the range the model actually saw during training
    used = {}
    for name in features:
        used[name] = _clamp(inputs[name], low[name], high[name])
        if used[name] != inputs[name]:
            label = LOOK[name][0]
            warnings.append(
                f"{label} is outside the training range "
                f"({low[name]:g} to {high[name]:g}), so {used[name]:g} was used."
            )

    raw = float(model.predict(pd.DataFrame([used])[features])[0])
    score = round(_clamp(raw, 0, 100))

    breakdown = []
    coefs = getattr(model, "coef_", [0.0] * len(features))
    for name, coef in zip(features, coefs):
        label, unit, color, bright = LOOK[name]
        span = max(1e-6, high[name] - low[name])
        breakdown.append({
            "key": name,
            "label": label,
            "rawValue": f"{inputs[name]:g}{unit}",
            "normalized": round(100 * (used[name] - low[name]) / span),
            "weight": round(float(coef) * span, 1),
            "points": round(float(coef) * (used[name] - low[name]), 1),
            "color": color,
            "brightColor": bright,
        })

    def study_percent(hours: float) -> int:
        return round(_clamp(100 * hours / max(1.0, high["studyHours"]), 0, 100))

    means = meta["means"]
    comparison = [
        {
            "metric": "Study Hrs*",
            "student": study_percent(inputs["studyHours"]),
            "cohort": study_percent(means["studyHours"]),
        },
        {"metric": "Attendance", "student": inputs["attendance"], "cohort": round(means["attendance"])},
        {"metric": "Previous", "student": inputs["previousScore"], "cohort": round(means["previousScore"])},
        {"metric": "Practice", "student": inputs["practiceTestScore"], "cohort": PRACTICE_BENCHMARK},
    ]

    error = meta["error90"]
    tier = get_tier(score, use_dataset_tiers=True)
    return {
        "id": f"PRD-{uuid.uuid4().hex[:6].upper()}",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "modelVersion": meta["version"],
        "isSampleDemo": False,
        "inputs": inputs,
        "predictedScore": score,
        "range": {"min": max(0, round(raw - error)), "max": min(100, round(raw + error))},
        "synergyBonus": 0.0,
        "category": tier,
        "breakdown": breakdown,
        "comparison": comparison,
        "recommendations": get_tips(inputs),
        "encouragement": ENCOURAGEMENT_MESSAGES[tier["key"]],
        "fact": LEARNING_FACTS[tier["key"]],
        "warnings": warnings,
    }


def make_prediction(inputs: dict, model, meta: dict) -> dict:
    """Dispatch to the real trained ML model when loaded, else demo fallback."""
    if model is None or meta.get("isSampleDemo"):
        return _predict_demo(inputs, meta)
    return _predict_ml(inputs, model, meta)
