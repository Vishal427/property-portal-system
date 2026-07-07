from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoint():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok"}


def test_model_info_endpoint():
    with TestClient(app) as client:
        response = client.get("/model-info")
        assert response.status_code == 200
        data = response.json()
        assert "model_name" in data
        assert "feature_names" in data
        assert "r2_score" in data


def test_predict_endpoint():
    with TestClient(app) as client:
        response = client.post(
            "/predict",
            json={
                "houses": [
                    {
                        "square_footage": 1800,
                        "bedrooms": 3,
                        "bathrooms": 2,
                        "year_built": 2001,
                        "lot_size": 7500,
                        "distance_to_city_center": 5.6,
                        "school_rating": 8.2,
                    }
                ]
            },
        )
        assert response.status_code == 200
        payload = response.json()
        assert "predictions" in payload
        assert len(payload["predictions"]) == 1
        assert payload["predictions"][0] > 0
