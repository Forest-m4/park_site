"""Первичное наполнение: администратор и стартовые категории.

Запуск: python -m app.database.seed  (в Docker: docker compose exec api python -m app.database.seed)
"""
from sqlalchemy import select

import app.database.models  # noqa: F401  (регистрирует все модели)
from app.common.security import hash_password
from app.common.utils import slugify
from app.config import get_settings
from app.database.session import SessionLocal
from app.modules.categories.models import Category
from app.modules.users.models import Role, User

DEFAULT_CATEGORIES = ["Новости парка", "События", "Объявления"]


def run() -> None:
    settings = get_settings()
    if not settings.seed_admin_email or not settings.seed_admin_password:
        raise SystemExit("Задайте SEED_ADMIN_EMAIL и SEED_ADMIN_PASSWORD в .env")
    email = settings.seed_admin_email.lower()

    with SessionLocal() as db:
        if db.scalar(select(User.id).where(User.email == email)) is None:
            db.add(
                User(
                    email=email,
                    name="Администратор",
                    role=Role.admin,
                    password_hash=hash_password(settings.seed_admin_password),
                )
            )
            print(f"Создан администратор {email}")
        else:
            print(f"Администратор {email} уже существует, пропускаю")

        for name in DEFAULT_CATEGORIES:
            if db.scalar(select(Category.id).where(Category.name == name)) is None:
                db.add(Category(name=name, slug=slugify(name)))
                print(f"Создана категория «{name}»")
        db.commit()


if __name__ == "__main__":
    run()
