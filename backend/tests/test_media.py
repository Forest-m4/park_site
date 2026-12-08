PNG_BYTES = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32


def test_upload_png(client, admin_headers):
    response = client.post(
        "/api/admin/media", files={"file": ("photo.png", PNG_BYTES, "image/png")}, headers=admin_headers
    )
    assert response.status_code == 201, response.text
    body = response.json()
    assert body["url"].endswith(".png")
    assert client.get(f"/uploads/{body['filename']}").status_code == 200

    assert client.delete(f"/api/admin/media/{body['id']}", headers=admin_headers).status_code == 204
    assert client.get(f"/uploads/{body['filename']}").status_code == 404


def test_rejects_non_image_mime(client, admin_headers):
    response = client.post(
        "/api/admin/media", files={"file": ("a.txt", b"hello", "text/plain")}, headers=admin_headers
    )
    assert response.status_code == 400


def test_rejects_fake_image(client, admin_headers):
    response = client.post(
        "/api/admin/media", files={"file": ("fake.png", b"<script>alert(1)</script>", "image/png")}, headers=admin_headers
    )
    assert response.status_code == 400


def test_upload_requires_auth(client):
    response = client.post("/api/admin/media", files={"file": ("photo.png", PNG_BYTES, "image/png")})
    assert response.status_code == 401
