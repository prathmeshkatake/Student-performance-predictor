# Backend API Reference

Base URL (local): `http://127.0.0.1:8000`  
Base URL (live): `https://student-performance-predictor-k2u9.onrender.com`  
Interactive docs: `/docs` (Swagger UI)

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Welcome message and status |
| `GET` | `/health` | Returns service health, `modelLoaded`, and `modelVersion` |
| `GET` | `/api/v1/model-info` | Returns active model version, features, training ranges, and metrics |
| `POST` | `/api/v1/predict` | Validates student inputs and returns the full prediction object |

## `POST /api/v1/predict`

### Request Body

```json
{
  "studyHours": 22,
  "attendance": 88,
  "previousScore": 79,
  "practiceTestScore": 82
}
```

### Input Validation Rules (Pydantic)

| Field | Type | Range | Notes |
| --- | --- | --- | --- |
| `studyHours` | float | `0` to `60` | Weekly study hours; NaN/Inf rejected |
| `attendance` | float | `0` to `100` | Class/lab attendance percentage |
| `previousScore` | float | `0` to `100` | Prior term percentage |
| `practiceTestScore` | float | `0` to `100` | Collected for UI/tips; not fed into the current ML model |

Missing fields, wrong types, or out-of-range numbers return HTTP **`422 Unprocessable Entity`**.

### Response Fields (`200 OK`)

```json
{
  "id": "PRD-A1B2C3",
  "timestamp": "2026-12-26T12:00:00+00:00",
  "modelVersion": "linear-1.0",
  "isSampleDemo": false,
  "inputs": {
    "studyHours": 22,
    "attendance": 88,
    "previousScore": 79,
    "practiceTestScore": 82
  },
  "predictedScore": 70,
  "range": { "min": 67, "max": 72 },
  "synergyBonus": 0.0,
  "category": { "key": "good", "label": "Good", "description": "...", "color": "#2563eb", "...": "..." },
  "breakdown": [],
  "comparison": [],
  "recommendations": [],
  "encouragement": "You're doing well and heading in the right direction...",
  "fact": "Fact: Reviewing material in short sessions spread over several days...",
  "warnings": [
    "Practice test score is not used by this model: the training dataset has no such column."
  ]
}
```

- When an input falls outside the model's training range (for example, `attendance = 20` when the dataset minimum is `60`), the backend clamps the value used for prediction and adds a note inside `warnings`.
- If `model.joblib` is not found, the API responds with `modelVersion: "demo-fallback-1.0"` and `isSampleDemo: true`.

## Automated Tests

Tests live in `backend/tests/test_predict.py` and run with `pytest -v` (21 checks covering status endpoints, valid predictions, encouragement/fact presence, `422` validation errors, and tier edge values for both demo and dataset cutoffs).
