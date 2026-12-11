import os
import tempfile

# Переменные окружения должны быть заданы ДО импорта приложения
os.environ.update(
    {
        "APP_ENV": "test",
        "JWT_SECRET": "test-secret-test-secret-test-secret-1234",
        "DATABASE_URL": "sqlite://",
        "UPLOAD_DIR": tempfile.mkdtemp(prefix="park-uploads-"),
    }
)

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy import create_engine  # noqa: E402
from sqlalchemy.orm import sessionmaker  # noqa: E402
from sqlalchemy.pool import StaticPool  # noqa: E402

import app.database.models  # noqa: E402,F401
from app.common.security import hash_password  # noqa: E402
from app.database.base import Base  # noqa: E402
from app.database.session import get_db  # noqa: E402
from app.main import app  # noqa: E402
from app.modules.users.models import Role, User  # noqa: E402


@pytest.fixture()
def session_factory():
    """Чистая in-memory SQLite на каждый тест: Docker и PostgreSQL для тестов не нужны."""
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    yield sessionmaker(bind=engine)
    engine.dispose()


@pytest.fixture()
def client(session_factory):
    def override_get_db():
        with session_factory() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def _create_user(session_factory, email: str, role: Role, password: str = "password123") -> None:
    with session_factory() as db:
        db.add(User(email=email, name="Тест", role=role, password_hash=hash_password(password)))
        db.commit()


def _login_headers(client: TestClient, email: str, password: str = "password123") -> dict:
    response = client.post("/api/auth/login", json={"email": email, "password": password})
    assert response.status_code == 200, response.text
    return {"Authorization": f"Bearer {response.json()['accessToken']}"}


@pytest.fixture()
def admin_headers(client, session_factory):
    _create_user(session_factory, "admin@example.com", Role.admin)
    return _login_headers(client, "admin@example.com")


@pytest.fixture()
def editor_headers(client, session_factory):
    _create_user(session_factory, "editor@example.com", Role.editor)
    return _login_headers(client, "editor@example.com")
