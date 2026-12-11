def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_admin_routes_require_token(client):
    assert client.get("/api/admin/news").status_code == 401
    assert client.get("/api/admin/users").status_code == 401
    assert client.get("/api/auth/me").status_code == 401


def test_login_with_wrong_credentials(client):
    response = client.post("/api/auth/login", json={"email": "nobody@example.com", "password": "wrong-password"})
    assert response.status_code == 401


def test_login_and_me(client, admin_headers):
    response = client.get("/api/auth/me", headers=admin_headers)
    assert response.status_code == 200
    assert response.json()["email"] == "admin@example.com"
    assert "passwordHash" not in response.json()


def test_editor_cannot_manage_users(client, editor_headers):
    assert client.get("/api/admin/users", headers=editor_headers).status_code == 403


def test_editor_can_use_news_admin(client, editor_headers):
    assert client.get("/api/admin/news", headers=editor_headers).status_code == 200
