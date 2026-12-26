"""Entry point for the Student Performance Predictor FastAPI backend.

Run locally from inside the backend/ folder with:
    uvicorn app.main:app --reload
"""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_ORIGINS
from app.routes import predict
from app.services.model import load_model


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs once when the server starts: loads ML model (or demo fallback).
    app.state.model, app.state.meta = load_model()
    yield


app = FastAPI(
    title="Student Performance Predictor API",
    description="Backend API for predicting student academic performance (matches EduPulse React UI).",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow the React Vite frontend to call this API from the browser.
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

# Register prediction routes under /api/v1/...
app.include_router(predict.router)


@app.get("/", tags=["status"])
def home():
    return {
        "message": "Welcome to Student Performance Predictor!",
        "status": "Backend is running",
        "docs": "/docs",
    }


@app.get("/health", tags=["status"])
def health_check():
    return {
        "status": "healthy",
        "modelLoaded": app.state.model is not None,
        "modelVersion": app.state.meta["version"],
    }
