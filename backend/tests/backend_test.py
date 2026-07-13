"""Backend API tests for AM Group of Education - iteration 3
Covers: root/status/contact regression + new admin auth (JWT bearer) endpoints.
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].splitlines()[0].strip()
API = BASE_URL.rstrip("/") + "/api"

ADMIN_EMAIL = "arifmulani5518@gmail.com"
ADMIN_PASSWORD = "AMGroup@2026"


@pytest.fixture(scope="module")
def s():
    return requests.Session()


@pytest.fixture(scope="module")
def admin_token(s):
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    return r.json()["token"]


# ---------- Regression ----------
def test_root_smtp_flag(s):
    r = s.get(f"{API}/")
    assert r.status_code == 200
    d = r.json()
    assert "message" in d and "smtp_configured" in d
    assert d["smtp_configured"] is False


def test_status_post_get(s):
    name = f"TEST_{uuid.uuid4().hex[:6]}"
    r = s.post(f"{API}/status", json={"client_name": name})
    assert r.status_code == 200
    r2 = s.get(f"{API}/status")
    assert r2.status_code == 200


def test_contact_success_persists(s):
    payload = {
        "name": "TEST_John", "phone": "9999999999",
        "email": "test_john@example.com", "subject": "TEST_Subject",
        "message": "hi",
    }
    r = s.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    d = r.json()
    assert d["subject"] == "TEST_Subject" and d["email_sent"] is False and "id" in d


def test_contact_invalid_email_422(s):
    r = s.post(f"{API}/contact", json={
        "name": "TEST_Bad", "phone": "1234567", "email": "not-an-email",
        "subject": "x", "message": "hi",
    })
    assert r.status_code == 422


# ---------- Auth: login ----------
def test_login_success(s):
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    d = r.json()
    assert d["email"] == ADMIN_EMAIL
    assert d["role"] == "admin"
    assert isinstance(d["token"], str) and len(d["token"]) > 20
    assert d["expires_in"] == 8 * 3600


def test_login_case_insensitive_email(s):
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL.upper(), "password": ADMIN_PASSWORD})
    assert r.status_code == 200


def test_login_wrong_password_401(s):
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong-pass"})
    assert r.status_code == 401


def test_login_unknown_email_401(s):
    r = s.post(f"{API}/auth/login", json={"email": "notadmin@example.com", "password": ADMIN_PASSWORD})
    assert r.status_code == 401


# ---------- Auth: me ----------
def test_auth_me_with_token(s, admin_token):
    r = s.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {admin_token}"})
    assert r.status_code == 200
    d = r.json()
    assert d["email"] == ADMIN_EMAIL
    assert d["role"] == "admin"


def test_auth_me_no_token_401(s):
    r = s.get(f"{API}/auth/me")
    assert r.status_code == 401


def test_auth_me_bad_token_401(s):
    r = s.get(f"{API}/auth/me", headers={"Authorization": "Bearer garbage.token.here"})
    assert r.status_code == 401


# ---------- Admin: contacts ----------
def test_admin_contacts_requires_auth(s):
    r = s.get(f"{API}/admin/contacts")
    assert r.status_code == 401


def test_admin_contacts_with_token(s, admin_token):
    r = s.get(f"{API}/admin/contacts", headers={"Authorization": f"Bearer {admin_token}"})
    assert r.status_code == 200
    assert isinstance(r.json(), list)


def test_admin_enrollments_requires_auth(s):
    r = s.get(f"{API}/admin/enrollments")
    assert r.status_code == 401


def test_admin_delete_flow(s, admin_token):
    # create contact
    payload = {
        "name": "TEST_DeleteMe", "phone": "9999999999",
        "email": f"test_del_{uuid.uuid4().hex[:6]}@example.com",
        "subject": "TEST_del", "message": "delete me",
    }
    cr = s.post(f"{API}/contact", json=payload)
    assert cr.status_code == 200
    cid = cr.json()["id"]

    # delete without token -> 401
    r_noauth = s.delete(f"{API}/admin/contacts/{cid}")
    assert r_noauth.status_code == 401

    # delete with token -> 200
    r_ok = s.delete(f"{API}/admin/contacts/{cid}", headers={"Authorization": f"Bearer {admin_token}"})
    assert r_ok.status_code == 200, r_ok.text
    assert r_ok.json()["deleted"] is True

    # deleting again -> 404
    r_again = s.delete(f"{API}/admin/contacts/{cid}", headers={"Authorization": f"Bearer {admin_token}"})
    assert r_again.status_code == 404
