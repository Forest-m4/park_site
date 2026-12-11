
import uuid
from datetime import datetime

from fastapi import HTTPException, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.common.pagination import PageParams, make_page
from app.common.utils import ensure_utc, generate_unique_slug, utcnow
from app.modules.attractions.models import Attraction, AttractionStatus
from app.modules.attractions.schemas import AttractionCreate, AttractionUpdate

def _escape_like(value: str) -> str:
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")

def _apply_filters(
    stmt,
    *,
    only_visible: bool = False,
    category: str | None = None,
    search: str | None = None,
):
    if only_visible:
        stmt = stmt.where(
            Attraction.status == AttractionStatus.published,
            Attraction.published_at <= utcnow(),
        )

    if category:
        stmt = stmt.where(Attraction.category == category)

    if search:
        pattern = f"%{_escape_like(search)}%"
        stmt = stmt.where(
            or_(
                Attraction.title.ilike(pattern, escape="\\"),
                Attraction.description.ilike(pattern, escape="\\"),
            )
        )

    return stmt

def _paginate(
    db: Session,
    params: PageParams,
    *,
    only_visible: bool = False,
    category: str | None = None,
    search: str | None = None,
) -> dict:
    filters = {
        "only_visible": only_visible,
        "category": category,
        "search": search,
    }

    total = db.scalar(
        _apply_filters(
            select(func.count(Attraction.id)).select_from(Attraction),
            **filters,
        )
    ) or 0

    stmt = (
        _apply_filters(select(Attraction), **filters)
        .order_by(Attraction.title.asc())
        .offset(params.offset)
        .limit(params.limit)
    )

    items = db.scalars(stmt).all()

    return make_page(items, total, params)

# ---------- Публичная часть ----------

def list_public(
    db: Session,
    params: PageParams,
    search: str | None,
    category: str | None,
) -> dict:
    return _paginate(
        db,
        params,
        only_visible=True,
        category=category,
        search=search,
    )

def get_public_by_slug(db: Session, slug: str) -> Attraction:
    stmt = _apply_filters(
        select(Attraction),
        only_visible=True,
    ).where(Attraction.slug == slug)

    attraction = db.scalars(stmt).first()

    if attraction is None:
        raise HTTPException(
            status.HTTP_404_NOT_FOUND,
            "Объект не найден",
        )

    return attraction

# ---------- Админ-панель ----------

def list_admin(
    db: Session,
    params: PageParams,
    search: str | None,
    category: str | None,
) -> dict:
    return _paginate(
        db,
        params,
        category=category,
        search=search,
    )

def get_admin(db: Session, attraction_id: uuid.UUID) -> Attraction:
    attraction = db.get(Attraction, attraction_id)

    if attraction is None:
        raise HTTPException(
            status.HTTP_404_NOT_FOUND,
            "Объект не найден",
        )

    return attraction

def _slug_exists(db: Session, slug: str) -> bool:
    return db.scalar(
        select(Attraction.id).where(Attraction.slug == slug)
    ) is not None

def _apply_status(
    attraction: Attraction,
    new_status: AttractionStatus,
    published_at: datetime | None = None,
) -> None:
    if new_status == AttractionStatus.published:
        attraction.status = AttractionStatus.published
        attraction.published_at = (
            ensure_utc(published_at)
            if published_at
            else (attraction.published_at or utcnow())
        )
    else:
        attraction.status = AttractionStatus.draft
        attraction.published_at = None

def create_attraction(
    db: Session,
    data: AttractionCreate,
    author_id: uuid.UUID,
) -> Attraction:
    attraction = Attraction(
        title=data.title,
        slug=generate_unique_slug(
            data.slug or data.title,
            lambda slug: _slug_exists(db, slug),
        ),
        description=data.description,
        category=data.category,
        location=data.location,
        price=data.price,
        price_description=data.price_description,
        working_hours=data.working_hours,
        age_restriction=data.age_restriction,
        cover_image_url=data.cover_image_url,
        author_id=author_id,
    )

    _apply_status(attraction, data.status, data.published_at)

    db.add(attraction)
    db.commit()
    db.refresh(attraction)

    return attraction

def update_attraction(
    db: Session,
    attraction_id: uuid.UUID,
    data: AttractionUpdate,
) -> Attraction:
    attraction = get_admin(db, attraction_id)
    fields = data.model_dump(exclude_unset=True)

    new_slug = fields.get("slug")

    if new_slug and new_slug != attraction.slug:
        exists = db.scalar(
            select(Attraction.id).where(
                Attraction.slug == new_slug,
                Attraction.id != attraction.id,
            )
        )

        if exists is not None:
            raise HTTPException(
                status.HTTP_409_CONFLICT,
                "Такой адрес объекта уже занят",
            )

        attraction.slug = new_slug

    # Обязательные поля: null игнорируем.
    for key in ("title", "description"):
        if fields.get(key) is not None:
            setattr(attraction, key, fields[key])

    # Необязательные поля: null очищает значение.
    for key in (
        "category",
        "location",
        "price",
        "price_description",
        "working_hours",
        "age_restriction",
        "cover_image_url",
    ):
        if key in fields:
            setattr(attraction, key, fields[key])

    if "status" in fields or "published_at" in fields:
        _apply_status(
            attraction,
            fields.get("status") or attraction.status,
            fields.get("published_at"),
        )

    db.commit()
    db.refresh(attraction)

    return attraction

def set_published(
    db: Session,
    attraction_id: uuid.UUID,
    published: bool,
) -> Attraction:
    attraction = get_admin(db, attraction_id)

    _apply_status(
        attraction,
        AttractionStatus.published if published else AttractionStatus.draft,
    )

    db.commit()
    db.refresh(attraction)

    return attraction

def delete_attraction(
    db: Session,
    attraction_id: uuid.UUID,
) -> None:
    attraction = get_admin(db, attraction_id)

    db.delete(attraction)
    db.commit()