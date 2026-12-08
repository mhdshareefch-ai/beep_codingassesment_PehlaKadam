from pathlib import Path
from unittest.mock import Mock

import pytest
from fastapi.testclient import TestClient

from jobfeed import api
from jobfeed.feed import search


@pytest.fixture
def client():
    with TestClient(api.app) as client:
        yield client


def test_get_jobs_defaults(client, monkeypatch):
    search_spy = Mock(wraps=search)
    monkeypatch.setattr(api, "search", search_spy)
    response = client.get("/jobs")
    assert response.status_code == 200
    assert response.headers["content-type"] == "application/json"
    assert response.json() == search(api.app.state.jobs)
    assert response.json()
    search_spy.assert_called_once_with(
        api.app.state.jobs, city=None, role_contains=None, fresher_only=True,
    )


@pytest.mark.parametrize("fresher_only", [True, False])
def test_combined_query_parameters(client, monkeypatch, fresher_only):
    search_spy = Mock(wraps=search)
    monkeypatch.setattr(api, "search", search_spy)
    response = client.get("/jobs", params={
        "city": "Pune", "q": "analyst", "fresher_only": str(fresher_only).lower(),
    })
    assert response.status_code == 200
    assert response.json() == search(
        api.app.state.jobs, city="Pune", role_contains="analyst", fresher_only=fresher_only,
    )
    assert response.json()
    search_spy.assert_called_once_with(
        api.app.state.jobs, city="Pune", role_contains="analyst", fresher_only=fresher_only,
    )


@pytest.mark.parametrize("value", ["invalid", "2", ""])
def test_invalid_boolean(client, monkeypatch, value):
    search_spy = Mock(wraps=search)
    monkeypatch.setattr(api, "search", search_spy)
    response = client.get("/jobs", params={"fresher_only": value})
    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "fresher_only"]
    search_spy.assert_not_called()


def test_empty_results(client):
    response = client.get("/jobs", params={"q": "nonexistent-role-12345"})
    assert response.status_code == 200
    assert response.json() == []


def test_load_once_at_startup_from_another_directory(monkeypatch, tmp_path):
    load_spy = Mock(wraps=api.load)
    monkeypatch.setattr(api, "load", load_spy)
    monkeypatch.chdir(tmp_path)
    with TestClient(api.app) as client:
        load_spy.assert_called_once_with(
            Path(api.__file__).resolve().parent.parent / "data" / "jobs.json",
        )
        assert len(api.app.state.jobs) == 325
        assert client.get("/jobs").status_code == 200
        assert client.get("/jobs", params={"city": "Pune"}).status_code == 200
        assert load_spy.call_count == 1
