# System Architecture

The project is split into separate folders so the UI, API, model training, and data stay easy to read and change independently.

## Request Flow

```mermaid
flowchart LR
    U["User Browser"] --> F["React + Vite Frontend (Vercel)"]
    F -->|"POST /api/v1/predict"| B["FastAPI Backend (Render)"]
    B --> V["Pydantic Validation (schemas/student.py)"]
    V --> S["Prediction Service (services/prediction.py)"]
    S --> M["Linear Regression (ml-model/artifacts/model.joblib)"]
    M --> S
    S -->|"JSON: score, tier, tips, fact, warnings"| F
```

## Folder Responsibilities

- **`frontend/`** — React 18 interface built with Vite. Handles navigation (`react-router-dom`), form validation, dashboard charts (`recharts` plus custom Canvas/SVG 3D visuals), What-If sliders, local history, and demo auth (`localStorage`).
- **`backend/`** — Thin FastAPI layer.
  - `config.py` holds CORS origins, artifact paths, and tier cutoffs in one place.
  - `routes/predict.py` defines HTTP paths and passes validated inputs to services.
  - `schemas/student.py` checks request types and ranges, returning `422` for bad values.
  - `services/model.py` loads `model.joblib` and `meta.json` once at startup via FastAPI `lifespan`.
  - `services/prediction.py` builds the score, factor points, cohort comparison, warnings, encouragement message, and learning fact.
  - `services/tiers.py` and `services/tips.py` handle tier labels/colors and rule-based study tips.
- **`ml-model/`** — Offline training (`train.py`) and terminal sanity check (`test_model.py`). Exports `artifacts/model.joblib` and `artifacts/meta.json` so the backend does not need to retrain on startup.
- **`dataset/`** — Stores `StudentPerformanceFactors.csv` (6,607 synthetic rows, CC BY 4.0).

## Key Design Decisions

- **Graceful fallback:** If the backend is unreachable or model artifacts are missing, both frontend and backend clearly label fallback predictions with `isSampleDemo: true` instead of crashing.
- **CORS configuration:** `ALLOWED_ORIGINS` controls which browser domains can call the API (configured for `localhost:5173` during development and the Vercel URL in production).
- **Consistent units:** Study hours are always treated as **hours per week** (`0–60`) across the React form, backend schema, and ML dataset.
- **Clean deployment separation:** Only `frontend/` is built on Vercel, and only `backend/` runs on Render (reading model artifacts from `ml-model/artifacts/` in the cloned repo).
