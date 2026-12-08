from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_locations_are_labeled_sample():
    response = client.get("/api/v1/locations")
    assert response.status_code == 200
    assert response.json()["data_type"] == "SAMPLE"


def test_route_search_does_not_claim_live_tracking():
    response = client.get("/api/v1/routes")
    assert response.status_code == 200
    assert response.json()["items"] == []
    assert response.json()["tracking_status"] == "LIVE TRACKING NOT AVAILABLE"


def test_district_search_is_labeled_sample():
    response = client.get("/api/v1/districts", params={"search": "Mysuru"})
    assert response.status_code == 200
    assert response.json()["data_type"] == "SAMPLE"
    assert response.json()["items"][0]["name"] == "Mysuru"


def test_bus_stop_search_supports_city_filter():
    response = client.get("/api/v1/stops", params={"city": "Mysuru"})
    assert response.status_code == 200
    assert len(response.json()["items"]) == 1
    assert "SAMPLE" in response.json()["items"][0]["name"]


def test_operator_search_supports_type_filter():
    response = client.get("/api/v1/operators", params={"operator_type": "private"})
    assert response.status_code == 200
    assert response.json()["items"][0]["operator_type"] == "private"
