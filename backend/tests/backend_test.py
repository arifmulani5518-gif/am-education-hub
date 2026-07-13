"""Backend API tests for AM Group of Education - iteration 2"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].splitlines()[0].strip()
API = BASE_URL.rstrip("/") + "/api"


@pytest.fixture(scope="module")
def s():
    return requests.Session()


def test_root_smtp_flag(s):
    r = s.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "smtp_configured" in data
    assert data["smtp_configured"] is False  # SMTP intentionally unset


def test_status_post_get(s):
    name = f"TEST_{uuid.uuid4().hex[:6]}"
    r = s.post(f"{API}/status", json={"client_name": name})
    assert r.status_code == 200
    assert r.json()["client_name"] == name
    r2 = s.get(f"{API}/status")
    assert r2.status_code == 200
    assert any(x["client_name"] == name for x in r2.json())


def test_contact_success_persists_and_email_deferred(s):
    payload = {
        "name": "TEST_John",
        "phone": "9999999999",
        "email": "test_john@example.com",
        "subject": "TEST_Subject_Enquiry",
        "message": "Testing the new subject field.",
    }
    r = s.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["subject"] == payload["subject"]
    assert data["email_sent"] is False  # SMTP unconfigured
    assert "id" in data

    # verify persistence via GET
    r2 = s.get(f"{API}/contact")
    assert r2.status_code == 200
    rows = r2.json()
    found = [x for x in rows if x["id"] == data["id"]]
    assert found and found[0]["subject"] == payload["subject"]


def test_contact_invalid_email_422(s):
    r = s.post(f"{API}/contact", json={
        "name": "TEST_Bad",
        "phone": "1234567",
        "email": "not-an-email",
        "subject": "x",
        "message": "hi",
    })
    assert r.status_code == 422


def test_contact_missing_fields_422(s):
    r = s.post(f"{API}/contact", json={"name": "x"})
    assert r.status_code == 422
