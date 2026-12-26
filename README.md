# Student Performance Predictor (EduPulse)

A full-stack web app that predicts a student's exam score from weekly study habits, explains how each input affects the result, and shares practical study tips. Built by **Prathmesh Katake** as a machine learning and web development project.

> Note: The model is trained on a public synthetic dataset (`StudentPerformanceFactors.csv`). It is strictly for learning and demonstration — do not use it to grade, rank, or evaluate real students.

## Live Links

| Part | URL |
| --- | --- |
| Website (Frontend) | https://student-performance-predictor-umber-alpha.vercel.app |
| Prediction Form | https://student-performance-predictor-umber-alpha.vercel.app/predict |
| API Health Check | https://student-performance-predictor-k2u9.onrender.com/health |
| Interactive API Docs | https://student-performance-predictor-k2u9.onrender.com/docs |

The backend runs on Render's free tier, so if nobody has used it for about 15 minutes the first prediction can take around 30 seconds while the server wakes up.

## What the App Includes

- **Home page** — project overview, sample trajectory preview, and mixed light/dark layout with 3D tilt cards.
- **Dashboard** — sample cohort analytics with track filters, KPI cards, trend chart, a 3D isometric bar chart, a draggable 3D scatter cube (`Study Hours/Week x Score x Attendance`), and a searchable CSV-exportable table.
- **Prediction form** — validated inputs (numeric boxes paired with sliders) for study hours per week (`0–60`), attendance (`0–100%`), previous academic score (`0–100%`), and practice test score (`0–100%`), plus quick presets and a live preview card.
- **Prediction results** — animated score gauge, `90%` error band, performance tier badge, live What-If sliders, weighted factor breakdown, balance radar chart, cohort comparison chart, encouragement note, learning fact, study recommendations, copy/JSON export, and local browser history.
- **Sign in & create account** — client-side demo auth stored in `localStorage` with an 8-digit numeric password check.
- **About page** — project purpose, planned ML pipeline overview, and roadmap.
- **FastAPI backend** — Pydantic validation (`422` on invalid values), CORS setup, `/health` and `/api/v1/model-info` status routes, automated pytest tests (`21` tests), and automatic fallback to a demo formula if model artifacts are missing.

## Project Structure

```text
Student-Performance-Predictor/
├── frontend/               # React 18 + Vite + Recharts + custom 3D visuals
│   ├── src/
│   │   ├── components/     # Navbar, Footer, UI primitives, charts, 3D visuals
│   │   ├── context/        # Client-side demo auth context
│   │   ├── data/           # Sample dashboard data and About content
│   │   ├── pages/          # Home, Dashboard, Predict, Results, About, Auth
│   │   ├── services/       # FastAPI client (api.js)
│   │   ├── styles/         # Design tokens, global styles, layout rules
│   │   └── utils/          # Validation and demo fallback predictor
│   ├── .env.example        # VITE_API_URL template
│   └── vercel.json         # SPA route rewrite for Vercel
├── backend/                # FastAPI REST API
│   ├── app/
│   │   ├── config.py       # CORS origins, artifact paths, tier thresholds
│   │   ├── main.py         # App creation, lifespan loader, /, /health
│   │   ├── routes/         # POST /api/v1/predict, GET /api/v1/model-info
│   │   ├── schemas/        # Pydantic request and response models
│   │   └── services/       # Model loader, prediction logic, tiers, tips
│   ├── tests/              # pytest API and tier boundary tests
│   └── requirements.txt
├── ml-model/               # Training and evaluation scripts
│   ├── train.py            # Cleans CSV, compares 4 models, saves artifacts
│   ├── test_model.py       # Quick sample checks from the terminal
│   ├── artifacts/          # model.joblib and meta.json (loaded by backend)
│   └── README.md
├── dataset/
│   └── StudentPerformanceFactors.csv   # 6,607 rows, 20 columns (CC BY 4.0)
└── documentation/          # Brief technical notes for demo and viva review
```

## Model Summary

After removing 1 invalid row (`Exam_Score > 100`), the dataset has **6,606 usable rows** split 80% for training (`5,284`) and 20% for testing (`1,322`) with `random_state=42`. Only three fair, form-friendly features are used: `Hours_Studied` (weekly), `Attendance`, and `Previous_Scores`.

| Model | 5-Fold CV MAE | Test MAE | RMSE | R² |
| --- | ---: | ---: | ---: | ---: |
| Guess the average (baseline) | 2.87 | 2.76 | 3.64 | -0.00 |
| **Linear regression (chosen)** | **1.44** | **1.33** | **2.13** | **0.66** |
| Gradient boosting | 1.50 | 1.36 | 2.16 | 0.65 |
| Random forest | 1.71 | 1.58 | 2.49 | 0.53 |

Learned equation:

```text
score = 42.03 + 0.287 * studyHours + 0.199 * attendance + 0.047 * previousScore
```

90% error band on the test set: **±2.54 marks**.

## Running Locally (Windows PowerShell)

### 1. Start the Backend (Terminal 1)

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Backend runs at `http://127.0.0.1:8000` (Swagger docs at `/docs`).

### 2. Start the Frontend (Terminal 2)

```powershell
cd frontend
npm install
npm run dev -- --port 5173
```

Open `http://localhost:5173/`. By default, `frontend/src/services/api.js` connects to `http://127.0.0.1:8000` (override using `VITE_API_URL` in `frontend/.env`).

### 3. Run Tests

```powershell
cd backend
.\.venv\Scripts\pytest.exe -v
```

### 4. Retrain the Model (optional)

```powershell
.\backend\.venv\Scripts\Activate.ps1
python ml-model\train.py
python ml-model\test_model.py
```

Restart the backend after retraining so it loads the new `model.joblib` and `meta.json`.

## Deployment Setup

- **Frontend (Vercel):** Root Directory set to `frontend`, Framework Preset `Vite`, environment variable `VITE_API_URL` set as a `Config` variable pointing to the Render URL.
- **Backend (Render):** Root Directory set to `backend`, Build Command `pip install -r requirements.txt`, Start Command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, with `ALLOWED_ORIGINS` and `PYTHON_VERSION=3.12.12`.

## Documentation

Short notes explaining how each part works:

- [documentation/README.md](documentation/README.md) — overview and index
- [documentation/architecture.md](documentation/architecture.md) — how frontend, backend, and ML connect
- [documentation/api-reference.md](documentation/api-reference.md) — API routes, inputs, and responses
- [documentation/ml-summary.md](documentation/ml-summary.md) — dataset details, model comparison, and limitations

## Known Limitations

- The training CSV is synthetic, so model accuracy does not reflect real classroom performance.
- Most target scores in the dataset sit around 62–73 (mean `67.23`), so predictions for very strong or very weak profiles are compressed.
- `StudentPerformanceFactors.csv` has no `practiceTestScore` column. The form still collects it for display and rule-based study tips, and the API adds a clear warning explaining that the ML model ignores it.
- Sign in and Create Account currently use browser `localStorage` only (no server database or password hashing).

## Author

**Prathmesh Katake** — [GitHub](https://github.com/prathmeshkatake/Student-performance-predictor)
