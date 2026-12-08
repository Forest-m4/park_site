import uuid
from datetime import datetime

from fastapi import HTTPException, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, defer, joinedload

from app.common.pagination import PageParams, make_page
from app.common.utils import ensure_utc, generate_unique_slug, utcnow
from app.modules.categories.models import Category
from app.modules.categories.service import get_category
from app.modules.news.models import News, NewsStatus
from app.modules.news.schemas import NewsCreate, NewsUpdate


def _escape_like(value: str) -> str:
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


def _apply_filters(
    stmt,
    *,
    only_visible: bool = False,
    status_filter: NewsStatus | None = None,
    category: str | None = None,
    search: str | None = None,
):
    if only_visible:
        stmt = stmt.where(News.status == NewsStatus.published, News.published_at <= utcnow())
    if status_filter is not None:
        stmt = stmt.where(News.status == status_filter)
    if category:
        stmt = stmt.join(Category, Category.id == News.category_id).where(Category.slug == category)
    if search:
        pattern = f"%{_escape_like(search)}%"
        stmt = stmt.where(or_(News.title.ilike(pattern, escape="\\"), News.excerpt.ilike(pattern, escape="\\")))
    return stmt


def _paginate(db: Session, params: PageParams, order_by, **filters) -> dict:
    total = db.scalar(_apply_filters(select(func.count(News.id)).select_from(News), **filters)) or 0
    stmt = (
        _apply_filters(select(News), **filters)
        # В списках текст статьи не грузим: он нужен только на странице новости
        .options(defer(News.content), joinedload(News.category), joinedload(News.author))
        .order_by(order_by)
        .offset(params.offset)
        .limit(params.limit)
    )
    return make_page(db.scalars(stmt).unique().all(), total, params)


# ---------- публичная часть ----------

def list_public(db: Session, params: PageParams, search: str | None, category: str | None) -> dict:
    return _paginate(
        db, params, News.published_at.desc(), only_visible=True, category=category, search=search
    )


def get_public_by_slug(db: Session, slug: str) -> News:
    stmt = (
        _apply_filters(select(News), only_visible=True)
        .where(News.slug == slug)
        .options(joinedload(News.category), joinedload(News.author))
    )
    news = db.scalars(stmt).unique().first()
    if news is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Новость не найдена")
    return news


# ---------- админка ----------

def list_admin(
    db: Session, params: PageParams, search: str | None, category: str | None, status_filter: NewsStatus | None
) -> dict:
    return _paginate(
        db, params, News.created_at.desc(), status_filter=status_filter, category=category, search=search
    )


def get_admin(db: Session, news_id: uuid.UUID) -> News:
    stmt = (
        select(News)
        .where(News.id == news_id)
        .options(joinedload(News.category), joinedload(News.author))
    )
    news = db.scalars(stmt).unique().first()
    if news is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Новость не найдена")
    return news


def _apply_status(news: News, new_status: NewsStatus, published_at: datetime | None = None) -> None:
    """Единое место, где меняются status и published_at."""
    if new_status == NewsStatus.published:
        news.status = NewsStatus.published
        news.published_at = ensure_utc(published_at) if published_at else (news.published_at or utcnow())
    else:
        news.status = NewsStatus.draft
        news.published_at = None


def _slug_exists(db: Session, slug: str) -> bool:
    return db.scalar(select(News.id).where(News.slug == slug)) is not None


def create_news(db: Session, data: NewsCreate, author_id: uuid.UUID) -> News:
    if data.category_id:
        get_category(db, data.category_id)  # 404, если категории нет

    news = News(
        title=data.title,
        slug=generate_unique_slug(data.slug or data.title, lambda s: _slug_exists(db, s)),
        excerpt=data.excerpt,
        content=data.content,
        cover_image_url=data.cover_image_url,
        category_id=data.category_id,
        author_id=author_id,
    )
    _apply_status(news, data.status, data.published_at)
    db.add(news)
    db.commit()
    return get_admin(db, news.id)


def update_news(db: Session, news_id: uuid.UUID, data: NewsUpdate) -> News:
    news = db.get(News, news_id)
    if news is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Новость не найдена")
    fields = data.model_dump(exclude_unset=True)

    new_slug = fields.get("slug")
    if new_slug and new_slug != news.slug:
        if db.scalar(select(News.id).where(News.slug == new_slug, News.id != news.id)) is not None:
            raise HTTPException(status.HTTP_409_CONFLICT, "Такой slug уже занят")
        news.slug = new_slug

    if fields.get("category_id"):
        get_category(db, fields["category_id"])

    for key in ("title", "content"):  # обязательные поля: null игнорируем
        if fields.get(key) is not None:
            setattr(news, key, fields[key])
    for key in ("excerpt", "cover_image_url", "category_id"):  # необязательные: null очищает значение
        if key in fields:
            setattr(news, key, fields[key])

    if "status" in fields or "published_at" in fields:
        _apply_status(news, fields.get("status") or news.status, fields.get("published_at"))

    db.commit()
    return get_admin(db, news_id)


def set_published(db: Session, news_id: uuid.UUID, published: bool) -> News:
    news = db.get(News, news_id)
    if news is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Новость не найдена")
    _apply_status(news, NewsStatus.published if published else NewsStatus.draft)
    db.commit()
    return get_admin(db, news_id)


def delete_news(db: Session, news_id: uuid.UUID) -> None:
    news = db.get(News, news_id)
    if news is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Новость не найдена")
    db.delete(news)
    db.commit()
