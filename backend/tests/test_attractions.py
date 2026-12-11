
def test_draft_is_hidden_then_publish_flow(client, admin_headers):
    response = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Колесо обозрения",
            "description": "Большой аттракцион в парке",
            "category": "Аттракционы",
            "price": "350.00",
        },
    )

    assert response.status_code == 201, response.text
    attraction = response.json()
    attraction_id = attraction["id"]
    slug = attraction["slug"]

    assert attraction["status"] == "draft"

    public_response = client.get("/api/attractions")
    assert public_response.status_code == 200
    assert public_response.json()["meta"]["total"] == 0

    publish_response = client.post(
        f"/api/admin/attractions/{attraction_id}/publish",
        headers=admin_headers,
    )

    assert publish_response.status_code == 200
    assert publish_response.json()["status"] == "published"

    public_response = client.get("/api/attractions")
    assert public_response.status_code == 200
    assert public_response.json()["meta"]["total"] == 1

    detail_response = client.get(f"/api/attractions/{slug}")
    assert detail_response.status_code == 200
    assert detail_response.json()["title"] == "Колесо обозрения"

def test_update_and_delete(client, admin_headers):
    create_response = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Старая карусель",
            "description": "Описание карусели",
        },
    )

    assert create_response.status_code == 201, create_response.text
    attraction_id = create_response.json()["id"]

    update_response = client.patch(
        f"/api/admin/attractions/{attraction_id}",
        headers=admin_headers,
        json={
            "title": "Новая карусель",
            "price": "200.00",
            "workingHours": "10:00–20:00",
        },
    )

    assert update_response.status_code == 200
    assert update_response.json()["title"] == "Новая карусель"
    assert float(update_response.json()["price"]) == 200.00
    assert update_response.json()["workingHours"] == "10:00–20:00"

    delete_response = client.delete(
        f"/api/admin/attractions/{attraction_id}",
        headers=admin_headers,
    )

    assert delete_response.status_code == 204

    get_response = client.get(
        f"/api/admin/attractions/{attraction_id}",
        headers=admin_headers,
    )

    assert get_response.status_code == 404

def test_unpublish_attraction(client, admin_headers):
    create_response = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Тестовый объект",
            "description": "Описание",
            "status": "published",
        },
    )

    assert create_response.status_code == 201
    attraction_id = create_response.json()["id"]

    response = client.post(
        f"/api/admin/attractions/{attraction_id}/unpublish",
        headers=admin_headers,
    )

    assert response.status_code == 200
    assert response.json()["status"] == "draft"
    assert response.json()["publishedAt"] is None

def test_admin_routes_require_auth(client):
    response = client.get("/api/admin/attractions")
    assert response.status_code == 401

def test_editor_can_manage_attractions(client, editor_headers):
    response = client.post(
        "/api/admin/attractions",
        headers=editor_headers,
        json={
            "title": "Объект от редактора",
            "description": "Проверка прав доступа",
        },
    )

    assert response.status_code == 201, response.text

def test_negative_price_is_rejected(client, admin_headers):
    response = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Неверная цена",
            "description": "Тест",
            "price": "-100",
        },
    )

    assert response.status_code == 422

def test_search_and_category_filter(client, admin_headers):
    first = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Колесо обозрения",
            "description": "Высокий аттракцион",
            "category": "Аттракционы",
            "status": "published",
        },
    )

    second = client.post(
        "/api/admin/attractions",
        headers=admin_headers,
        json={
            "title": "Детская площадка",
            "description": "Место для отдыха",
            "category": "Площадки",
            "status": "published",
        },
    )

    assert first.status_code == 201
    assert second.status_code == 201

    search_response = client.get(
        "/api/attractions",
        params={"search": "Колесо"},
    )

    assert search_response.status_code == 200
    assert search_response.json()["meta"]["total"] == 1

    category_response = client.get(
        "/api/attractions",
        params={"category": "Площадки"},
    )

    assert category_response.status_code == 200
    assert category_response.json()["meta"]["total"] == 1