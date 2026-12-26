"""Pydantic models describing the exact shape of API requests and responses.

If a client sends invalid data (e.g., attendance=120, negative studyHours, or
missing fields), FastAPI automatically rejects it with HTTP 422 and explains why.
"""
from pydantic import BaseModel, Field


class StudentInput(BaseModel):
    studyHours: float = Field(
        ...,
        ge=0,
        le=60,
        allow_inf_nan=False,
        description="Total focused study hours per week (0 to 60 hrs/wk).",
        examples=[22],
    )
    attendance: float = Field(
        ...,
        ge=0,
        le=100,
        allow_inf_nan=False,
        description="Class and lab attendance percentage (0 to 100%).",
        examples=[88],
    )
    previousScore: float = Field(
        ...,
        ge=0,
        le=100,
        allow_inf_nan=False,
        description="Previous term or midterm overall percentage (0 to 100%).",
        examples=[79],
    )
    practiceTestScore: float = Field(
        ...,
        ge=0,
        le=100,
        allow_inf_nan=False,
        description="Average mock quiz or practice test score (0 to 100%).",
        examples=[82],
    )


class ScoreRange(BaseModel):
    min: int
    max: int


class CategoryInfo(BaseModel):
    key: str
    label: str
    description: str
    color: str
    brightColor: str
    bg: str
    border: str


class FactorBreakdown(BaseModel):
    key: str
    label: str
    rawValue: str
    normalized: int
    weight: float
    points: float
    color: str
    brightColor: str


class ComparisonPoint(BaseModel):
    metric: str
    student: float
    cohort: float


class Recommendation(BaseModel):
    title: str
    detail: str
    impact: str
    metric: str


class PredictionResponse(BaseModel):
    id: str
    timestamp: str
    modelVersion: str
    isSampleDemo: bool
    inputs: StudentInput
    predictedScore: int
    range: ScoreRange
    synergyBonus: float
    category: CategoryInfo
    breakdown: list[FactorBreakdown]
    comparison: list[ComparisonPoint]
    recommendations: list[Recommendation]
    encouragement: str
    fact: str
    warnings: list[str]
