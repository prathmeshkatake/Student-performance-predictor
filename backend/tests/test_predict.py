"""Automated tests for the Student Performance Predictor backend API.

Run from inside backend/ with:
    pytest
"""
import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.tiers import get_tier

VALID_INPUT = {
    "studyHours": 22,
    "attendance": 88,
    "previousScore": 79,
    "practiceTestScore": 82,
}


@pytest.fixture(scope="module")
def client():
    # Using "with" triggers FastAPI's lifespan startup so app.state is populated.
    with TestClient(app) as c:
        yield c


def test_home(client):
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "Backend is running"


def test_health(client):
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "healthy"
    assert "modelVersion" in body
    assert "modelLoaded" in body


def test_model_info(client):
    res = client.get("/api/v1/model-info")
    assert res.status_code == 200
    body = res.json()
    assert "features" in body
    assert "version" in body


def test_valid_prediction(client):
    res = client.post("/api/v1/predict", json=VALID_INPUT)
    assert res.status_code == 200
    body = res.json()
    assert 0 <= body["predictedScore"] <= 100
    assert body["range"]["min"] <= body["predictedScore"] <= body["range"]["max"]
    assert len(body["recommendations"]) == 3
    assert len(body["comparison"]) == 4
    assert len(body["breakdown"]) >= 3
    assert body["category"]["key"] in {"excellent", "good", "average", "support"}
    assert body["encouragement"].strip() != ""
    assert body["fact"].startswith("Fact:")


@pytest.mark.parametrize(
    "bad_change",
    [
        {"attendance": 120},
        {"attendance": -5},
        {"studyHours": -1},
        {"studyHours": 80},
        {"previousScore": "abc"},
        {"practiceTestScore": 105},
    ],
)
def test_bad_values_rejected(client, bad_change):
    res = client.post("/api/v1/predict", json={**VALID_INPUT, **bad_change})
    assert res.status_code == 422


def test_missing_field_rejected(client):
    res = client.post("/api/v1/predict", json={"studyHours": 10})
    assert res.status_code == 422


@pytest.mark.parametrize(
    "score,expected_key",
    [(90, "excellent"), (75, "good"), (55, "average"), (30, "support")],
)
def test_demo_tier_edges(score, expected_key):
    assert get_tier(score, use_dataset_tiers=False)["key"] == expected_key


@pytest.mark.parametrize(
    "score,expected_key",
    [(71, "excellent"), (70, "good"), (68, "good"), (67, "average"), (64, "average"), (63, "support")],
)
def test_dataset_tier_edges(score, expected_key):
    assert get_tier(score, use_dataset_tiers=True)["key"] == expected_key
