"""Other websites can't use this local server.

Two rules in app/main.py: the server only answers to its own host names (localhost, 127.0.0.1), and
a request that changes something is refused when it comes from another website's page. The routes run
in-process (FastAPI's TestClient) against a temporary projects folder. No ffmpeg, no API key, no real
AI call.

Run from the repo root:  python -m pytest -q
"""
import pytest
from fastapi.testclient import TestClient

from app import main

EVIL = {"origin": "https://evil.example"}


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(main, "PROJECTS", tmp_path)
    return TestClient(main.app, base_url="http://localhost:8000")


def test_a_foreign_host_name_is_refused(client):
    """DNS rebinding: a website that points its own name at 127.0.0.1 gets 400, not the projects."""
    assert client.get("/api/projects", headers={"host": "evil.example:8000"}).status_code == 400
    assert client.get("/", headers={"host": "evil.example:8000"}).status_code == 400
    assert client.get("/api/projects").status_code == 200
    assert client.get("/api/projects", headers={"host": "127.0.0.1:8000"}).status_code == 200


def test_other_websites_cannot_change_anything(client):
    pid = client.post("/api/projects").json()["id"]
    client.put(f"/api/projects/{pid}/name", json={"name": "My trip"})

    r = client.put(f"/api/projects/{pid}/name", json={"name": "planted"}, headers=EVIL)
    assert r.status_code == 403
    assert r.json()["detail"] == "requests from other websites are not accepted"
    assert client.post("/api/projects", headers=EVIL).status_code == 403
    assert client.delete(f"/api/projects/{pid}/media/clip.mp4", headers=EVIL).status_code == 403

    projects = client.get("/api/projects").json()
    assert [(p["id"], p["name"]) for p in projects] == [(pid, "My trip")]


def test_other_websites_cannot_start_an_ai_plan(client, monkeypatch):
    """A bodiless POST needs no preflight; without the check it would spend the Anthropic credits."""
    monkeypatch.setenv("ANTHROPIC_API_KEY", "test-not-a-real-key")
    started = []
    monkeypatch.setattr(main, "run_job", lambda *a, **k: started.append(a) or "job")
    pid = client.post("/api/projects").json()["id"]

    assert client.post(f"/api/projects/{pid}/plan", headers=EVIL).status_code == 403
    assert client.post(f"/api/projects/{pid}/plan/variants", headers=EVIL).status_code == 403
    assert started == []


@pytest.mark.parametrize("origin", ["null", "http://localhost:9999", "http://localhost.evil.example:8000"])
def test_near_misses_are_refused_too(client, origin):
    """A sandboxed page ("null"), another program on this computer, a look-alike name."""
    assert client.post("/api/projects", headers={"origin": origin}).status_code == 403


def test_the_apps_own_page_and_scripts_still_work(client, tmp_path):
    # the page, opened as localhost or as 127.0.0.1
    assert client.post("/api/projects", headers={"origin": "http://localhost:8000"}).status_code == 200
    assert client.post("/api/projects", headers={"host": "127.0.0.1:8000",
                                                 "origin": "http://127.0.0.1:8000"}).status_code == 200
    # a script on this computer sends no Origin
    assert client.post("/api/projects").status_code == 200
    assert len(client.get("/api/projects").json()) == 3
