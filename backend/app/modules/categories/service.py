import uuid

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.common.utils import generate_unique_slug
from app.modules.categories.models import Category
from app.modules.categories.schemas import CategoryIn


def list_categories(db: Session) -> list[Category]:
    return list(db.scalars(select(Category).order_by(Category.name)))


def get_category(db: Session, category_id: uuid.UUID) -> Category:
    category = db.get(Category, category_id)
    if category is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Категория не найдена")
    return category


def _assert_name_free(db: Session, name: str, exclude_id: uuid.UUID | None = None) -> None:
    stmt = select(Category.id).where(Category.name == name)
    if exclude_id is not None:
        stmt = stmt.where(Category.id != exclude_id)
    if db.scalar(stmt) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, "Категория с таким названием уже существует")


def create_category(db: Session, data: CategoryIn) -> Category:
    _assert_name_free(db, data.name)
    slug = generate_unique_slug(
        data.name, lambda s: db.scalar(select(Category.id).where(Category.slug == s)) is not None
    )
    category = Category(name=data.name, slug=slug)
    db.add(category)
    db.commit()
    db.refresh(category)
    return category


def update_category(db: Session, category_id: uuid.UUID, data: CategoryIn) -> Category:
    """slug при переименовании не меняем, чтобы не ломать уже опубликованные ссылки."""
    category = get_category(db, category_id)
    _assert_name_free(db, data.name, exclude_id=category.id)
    category.name = data.name
    db.commit()
    db.refresh(category)
    return category


def delete_category(db: Session, category_id: uuid.UUID) -> None:
    category = get_category(db, category_id)
    db.delete(category)  # у новостей category_id станет NULL (ON DELETE SET NULL)
    db.commit()
