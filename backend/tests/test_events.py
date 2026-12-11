
from datetime import datetime, timedelta, timezone


def _create_event(client, headers, **overrides):
    starts_at = datetime.now(timezone.utc) + timedelta(days=2)

    payload = {
        "title": "Праздник в парке",
        "description": "Большое праздничное мероприятие.",
        "startsAt": starts_at.isoformat(),
        "endsAt": (starts_at + timedelta(hours=3)).isoformat(),
        "location": "Главная площадка парка",
        "ageRestriction": "0+",
    }
    payload.update(overrides)

    response = client.post(
        "/api/admin/events",
        json=payload,
        headers=headers,
    )

    assert response.status_code == 201, response.text
    return response.json()


def test_event_draft_is_hidden_then_publish_flow(client, admin_headers):
    event = _create_event(client, admin_headers)

    assert event["slug"] == "prazdnik-v-parke"
    assert event["status"] == "draft"

    public_list = client.get("/api/events")
    assert public_list.status_code == 200
    assert public_list.json()["meta"]["total"] == 0

    hidden_detail = client.get(f"/api/events/{event['slug']}")
    assert hidden_detail.status_code == 404

    published = client.post(
        f"/api/admin/events/{event['id']}/publish",
        headers=admin_headers,
    )

    assert published.status_code == 200
    assert published.json()["status"] == "published"

    public_list = client.get("/api/events")
    assert public_list.status_code == 200
    assert public_list.json()["meta"]["total"] == 1

    detail = client.get(f"/api/events/{event['slug']}")
    assert detail.status_code == 200
    assert detail.json()["title"] == "Праздник в парке"


def test_update_event(client, admin_headers):
    event = _create_event(client, admin_headers)

    response = client.patch(
        f"/api/admin/events/{event['id']}",
        json={"title": "Обновлённый праздник"},
        headers=admin_headers,
    )

    assert response.status_code == 200
    assert response.json()["title"] == "Обновлённый праздник"
    assert response.json()["description"] == "Большое праздничное мероприятие."


def test_delete_event(client, admin_headers):
    event = _create_event(client, admin_headers)

    response = client.delete(
        f"/api/admin/events/{event['id']}",
        headers=admin_headers,
    )

    assert response.status_code == 204

    missing = client.get(
        f"/api/admin/events/{event['id']}",
        headers=admin_headers,
    )

    assert missing.status_code == 404


def test_unpublish_event(client, admin_headers):
    event = _create_event(client, admin_headers)

    client.post(
        f"/api/admin/events/{event['id']}/publish",
        headers=admin_headers,
    )

    response = client.post(
        f"/api/admin/events/{event['id']}/unpublish",
        headers=admin_headers,
    )

    assert response.status_code == 200
    assert response.json()["status"] == "draft"

    public_list = client.get("/api/events")
    assert public_list.json()["meta"]["total"] == 0


def test_scheduled_event_is_hidden_until_publication_time(client, admin_headers):
    starts_at = datetime.now(timezone.utc) + timedelta(days=3)
    publish_at = datetime.now(timezone.utc) + timedelta(days=1)

    _create_event(
        client,
        admin_headers,
        status="published",
        publishedAt=publish_at.isoformat(),
        startsAt=starts_at.isoformat(),
        endsAt=(starts_at + timedelta(hours=2)).isoformat(),
    )

    response = client.get("/api/events")

    assert response.status_code == 200
    assert response.json()["meta"]["total"] == 0


def test_upcoming_filter(client, admin_headers):
    _create_event(client, admin_headers, status="published")

    response = client.get("/api/events?upcomingOnly=true")

    assert response.status_code == 200
    assert response.json()["meta"]["total"] == 1


def test_event_requires_valid_dates(client, admin_headers):
    starts_at = datetime.now(timezone.utc) + timedelta(days=2)
    ends_at = starts_at - timedelta(hours=1)

    response = client.post(
        "/api/admin/events",
        json={
            "title": "Неверные даты",
            "description": "Проверка валидации.",
            "startsAt": starts_at.isoformat(),
            "endsAt": ends_at.isoformat(),
        },
        headers=admin_headers,
    )

    assert response.status_code == 422


def test_admin_events_require_auth(client):
    response = client.get("/api/admin/events")
    assert response.status_code == 401


def test_editor_can_manage_events(client, editor_headers):
    response = client.get(
        "/api/admin/events",
        headers=editor_headers,
    )

    assert response.status_code == 200
