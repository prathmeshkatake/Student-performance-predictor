"""Central configuration for the Student Performance Predictor backend.

All tunable settings live here so you only ever change them in one place.
"""
import os
from pathlib import Path

from dotenv import load_dotenv

# Load variables from backend/.env if the file exists (never commit .env to Git).
BACKEND_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BACKEND_DIR / ".env")

ROOT_DIR = BACKEND_DIR.parent
ARTIFACTS_DIR = ROOT_DIR / "ml-model" / "artifacts"

# Which frontend URLs are allowed to talk to this backend (CORS security).
_raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)
ALLOWED_ORIGINS = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]

# Score tier thresholds (checked from highest score down).
# Demo fallback uses standard 0-100 academic tiers (matches your React frontend).
DEMO_TIERS = [
    (85, "excellent"),
    (70, "good"),
    (50, "average"),
    (0, "support"),
]

# When the real StudentPerformanceFactors.csv model is loaded, most real scores
# cluster around 62-73, so we use tighter thresholds so every tier can appear.
DATASET_TIERS = [
    (71, "excellent"),
    (68, "good"),
    (64, "average"),
    (0, "support"),
]
