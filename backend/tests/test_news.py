from datetime import datetime, timedelta, timezone


def _create_news(client, headers, **overrides):
    payload = {"title": "Открытие сезона", "content": "Полный текст новости"}
    payload.update(overrides)
    response = client.post("/api/admin/news", json=payload, headers=headers)
    assert response.status_code == 201, response.text
    return response.json()


def test_public_list_is_empty_at_start(client):
    body = client.get("/api/news").json()
    assert body["items"] == []
    assert body["meta"]["total"] == 0


def test_draft_is_hidden_then_publish_flow(client, admin_headers):
    category = client.post("/api/admin/categories", json={"name": "События"}, headers=admin_headers).json()
    news = _create_news(client, admin_headers, categoryId=category["id"])

    assert news["slug"] == "otkrytie-sezona"
    assert news["status"] == "draft"
    assert client.get("/api/news").json()["items"] == []  # черновик не виден
    assert client.get(f"/api/news/{news['slug']}").status_code == 404

    published = client.post(f"/api/admin/news/{news['id']}/publish", headers=admin_headers)
    assert published.status_code == 200
    assert published.json()["status"] == "published"

    listing = client.get("/api/news").json()
    assert listing["meta"]["total"] == 1
    assert "content" not in listing["items"][0]  # в списке текста нет
    assert listing["items"][0]["category"]["slug"] == "sobytiya"

    detail = client.get(f"/api/news/{news['slug']}")
    assert detail.status_code == 200
    assert detail.json()["content"] == "Полный текст новости"

    client.post(f"/api/admin/news/{news['id']}/unpublish", headers=admin_headers)
    assert client.get(f"/api/news/{news['slug']}").status_code == 404


def test_scheduled_news_is_hidden_until_its_time(client, admin_headers):
    future = (datetime.now(timezone.utc) + timedelta(days=1)).isoformat()
    _create_news(client, admin_headers, status="published", publishedAt=future)
    assert client.get("/api/news").json()["meta"]["total"] == 0


def test_slug_is_unique(client, admin_headers):
    first = _create_news(client, admin_headers)
    second = _create_news(client, admin_headers)
    assert first["slug"] == "otkrytie-sezona"
    assert second["slug"] == "otkrytie-sezona-2"


def test_update_and_delete(client, admin_headers):
    news = _create_news(client, admin_headers)
    updated = client.patch(f"/api/admin/news/{news['id']}", json={"title": "Новый заголовок"}, headers=admin_headers)
    assert updated.status_code == 200
    assert updated.json()["title"] == "Новый заголовок"
    assert updated.json()["content"] == "Полный текст новости"  # остальное не тронуто

    assert client.delete(f"/api/admin/news/{news['id']}", headers=admin_headers).status_code == 204
    assert client.get(f"/api/admin/news/{news['id']}", headers=admin_headers).status_code == 404


def test_validation_rejects_empty_title(client, admin_headers):
    response = client.post("/api/admin/news", json={"title": "", "content": "x"}, headers=admin_headers)
    assert response.status_code == 422


def test_search_and_category_filter(client, admin_headers):
    category = client.post("/api/admin/categories", json={"name": "Объявления"}, headers=admin_headers).json()
    _create_news(client, admin_headers, title="Ремонт аллеи", status="published", categoryId=category["id"])
    _create_news(client, admin_headers, title="Концерт на лужайке", status="published")

    by_search = client.get("/api/news", params={"search": "аллеи"}).json()
    assert [n["title"] for n in by_search["items"]] == ["Ремонт аллеи"]

    by_category = client.get("/api/news", params={"category": category["slug"]}).json()
    assert by_category["meta"]["total"] == 1
