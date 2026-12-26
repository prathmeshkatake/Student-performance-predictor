"""Loads the trained ML model from ml-model/artifacts/ once at startup.

If the trained model files don't exist yet (because ml-model/ hasn't been
trained yet), the backend gracefully starts in clearly labeled DEMO fallback
mode instead of crashing. As soon as you train and save model.joblib + meta.json,
restart the server and it automatically switches to real ML predictions.
"""
import json

from app.config import ARTIFACTS_DIR

DEMO_META = {
    "version": "demo-fallback-1.0",
    "isSampleDemo": True,
    "features": ["studyHours", "attendance", "previousScore", "practiceTestScore"],
    "min": {"studyHours": 0.0, "attendance": 0.0, "previousScore": 0.0, "practiceTestScore": 0.0},
    "max": {"studyHours": 60.0, "attendance": 100.0, "previousScore": 100.0, "practiceTestScore": 100.0},
    "means": {"studyHours": 20.0, "attendance": 86.0, "previousScore": 76.0, "practiceTestScore": 74.0},
    "error90": 4.0,
    "metrics": None,
}


def load_model():
    """Return (model_or_none, meta_dict)."""
    model_file = ARTIFACTS_DIR / "model.joblib"
    meta_file = ARTIFACTS_DIR / "meta.json"

    if model_file.exists() and meta_file.exists():
        import joblib  # Imported lazily so demo mode works even before ML setup

        meta = json.loads(meta_file.read_text(encoding="utf-8"))
        meta.setdefault("isSampleDemo", False)
        return joblib.load(model_file), meta

    return None, dict(DEMO_META)
