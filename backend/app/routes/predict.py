"""Prediction API endpoints.

Routes stay thin: FastAPI validates inputs with Pydantic, and the route simply
calls the service layer to compute the result.
"""
from fastapi import APIRouter, Request

from app.schemas.student import PredictionResponse, StudentInput
from app.services.prediction import make_prediction

router = APIRouter(prefix="/api/v1", tags=["prediction"])


@router.post("/predict", response_model=PredictionResponse)
def predict(data: StudentInput, request: Request):
    """Predict a student's academic score from four weekly/term indicators."""
    return make_prediction(
        data.model_dump(),
        request.app.state.model,
        request.app.state.meta,
    )


@router.get("/model-info")
def model_info(request: Request):
    """Return metadata about the active model (real ML or demo fallback)."""
    meta = request.app.state.meta
    return {
        "modelLoaded": request.app.state.model is not None,
        "isSampleDemo": meta.get("isSampleDemo", True),
        "version": meta.get("version"),
        "features": meta.get("features"),
        "trainingRange": {
            "min": meta.get("min"),
            "max": meta.get("max"),
        },
        "metrics": meta.get("metrics"),
    }
