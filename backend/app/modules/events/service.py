
import uuid
from datetime import datetime

from fastapi import HTTPException, status
from sqlalchemy import and_, func, or_, select
from sqlalchemy.orm import Session

from app.common.pagination import PageParams, make_page
from app.common.utils import ensure_utc, generate_unique_slug, utcnow
from app.modules.events.models import Event, EventStatus
from app.modules.events.schemas import EventCreate, EventUpdate


def _escape_like(value: str) -> str:
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


def _apply_filters(
    stmt,
    *,
    only_visible: bool = False,
    status_filter: EventStatus | None = None,
    search: str | None = None,
    upcoming_only: bool = False,
):
    now = utcnow()

    if only_visible:
        stmt = stmt.where(
            Event.status == EventStatus.published,
            Event.published_at <= now,
        )

    if status_filter is not None:
        stmt = stmt.where(Event.status == status_filter)

    if search:
        pattern = f"%{_escape_like(search)}%"
        stmt = stmt.where(
            or_(
                Event.title.ilike(pattern, escape="\\"),
                Event.description.ilike(pattern, escape="\\"),
                Event.location.ilike(pattern, escape="\\"),
            )
        )

    if upcoming_only:
        stmt = stmt.where(
            or_(
                Event.ends_at >= now,
                and_(
                    Event.ends_at.is_(None),
                    Event.starts_at >= now,
                ),
            )
        )

    return stmt


def _paginate(
    db: Session,
    params: PageParams,
    *,
    public: bool = False,
    status_filter: EventStatus | None = None,
    search: str | None = None,
    upcoming_only: bool = False,
) -> dict:
    filters = {
        "only_visible": public,
        "status_filter": status_filter,
        "search": search,
        "upcoming_only": upcoming_only,
    }

    total = db.scalar(
        _apply_filters(
            select(func.count(Event.id)),
            **filters,
        )
    ) or 0

    order_by = Event.starts_at.asc() if public else Event.created_at.desc()

    stmt = (
        _apply_filters(select(Event), **filters)
        .order_by(order_by)
        .offset(params.offset)
        .limit(params.limit)
    )

    items = db.scalars(stmt).all()

    return make_page(items, total, params)


def list_public(
    db: Session,
    params: PageParams,
    search: str | None,
    upcoming_only: bool,
) -> dict:
    return _paginate(
        db,
        params,
        public=True,
        search=search,
        upcoming_only=upcoming_only,
    )


def get_public_by_slug(db: Session, slug: str) -> Event:
    stmt = _apply_filters(
        select(Event),
        only_visible=True,
    ).where(Event.slug == slug)

    event = db.scalars(stmt).first()

    if event is None:
        raise HTTPException(
            status.HTTP_404_NOT_FOUND,
            "Мероприятие не найдено",
        )

    return event


def list_admin(
    db: Session,
    params: PageParams,
    search: str | None,
    status_filter: EventStatus | None,
) -> dict:
    return _paginate(
        db,
        params,
        search=search,
        status_filter=status_filter,
    )


def get_admin(db: Session, event_id: uuid.UUID) -> Event:
    event = db.get(Event, event_id)

    if event is None:
        raise HTTPException(
            status.HTTP_404_NOT_FOUND,
            "Мероприятие не найдено",
        )

    return event


def _slug_exists(db: Session, slug: str) -> bool:
    return db.scalar(
        select(Event.id).where(Event.slug == slug)
    ) is not None


def _apply_status(
    event: Event,
    new_status: EventStatus,
    published_at: datetime | None = None,
) -> None:
    if new_status == EventStatus.published:
        event.status = EventStatus.published
        event.published_at = (
            ensure_utc(published_at)
            if published_at
            else (event.published_at or utcnow())
        )
    else:
        event.status = EventStatus.draft
        event.published_at = None


def _validate_dates(
    starts_at: datetime,
    ends_at: datetime | None,
) -> None:
    if ends_at is not None:
        if ensure_utc(ends_at) <= ensure_utc(starts_at):
            raise HTTPException(
                status.HTTP_422_UNPROCESSABLE_ENTITY,
                "Дата окончания должна быть позже даты начала",
            )


def create_event(
    db: Session,
    data: EventCreate,
    author_id: uuid.UUID,
) -> Event:
    starts_at = ensure_utc(data.starts_at)
    ends_at = ensure_utc(data.ends_at) if data.ends_at else None

    _validate_dates(starts_at, ends_at)

    event = Event(
        title=data.title,
        slug=generate_unique_slug(
            data.slug or data.title,
            lambda value: _slug_exists(db, value),
        ),
        description=data.description,
        starts_at=starts_at,
        ends_at=ends_at,
        location=data.location,
        age_restriction=data.age_restriction,
        cover_image_url=data.cover_image_url,
        author_id=author_id,
    )

    _apply_status(
        event,
        data.status,
        data.published_at,
    )

    db.add(event)
    db.commit()
    db.refresh(event)

    return event



def update_event(
    db: Session,
    event_id: uuid.UUID,
    data: EventUpdate,
) -> Event:
    event = get_admin(db, event_id)
    fields = data.model_dump(exclude_unset=True)

    new_starts_at = fields.get("starts_at", event.starts_at)
    new_ends_at = fields.get("ends_at", event.ends_at)

    if new_starts_at is None:
        raise HTTPException(
            status.HTTP_422_UNPROCESSABLE_ENTITY,
            "Дата начала обязательна",
        )

    _validate_dates(new_starts_at, new_ends_at)

    new_slug = fields.get("slug")

    if new_slug and new_slug != event.slug:
        exists = db.scalar(
            select(Event.id).where(
                Event.slug == new_slug,
                Event.id != event.id,
            )
        )

        if exists is not None:
            raise HTTPException(
                status.HTTP_409_CONFLICT,
                "Такой адрес мероприятия уже занят",
            )

        event.slug = new_slug

    for key in ("title", "description"):
        if fields.get(key) is not None:
            setattr(event, key, fields[key])

    for key in ("location", "age_restriction", "cover_image_url"):
        if key in fields:
            setattr(event, key, fields[key])

    if "starts_at" in fields:
        event.starts_at = ensure_utc(fields["starts_at"])

    if "ends_at" in fields:
        event.ends_at = (
            ensure_utc(fields["ends_at"])
            if fields["ends_at"] is not None
            else None
        )

    if "status" in fields or "published_at" in fields:
        _apply_status(
            event,
            fields.get("status") or event.status,
            fields.get("published_at"),
        )

    db.commit()
    db.refresh(event)

    return event



def set_published(
    db: Session,
    event_id: uuid.UUID,
    published: bool,
) -> Event:
    event = get_admin(db, event_id)

    _apply_status(
        event,
        EventStatus.published if published else EventStatus.draft,
    )

    db.commit()
    db.refresh(event)

    return event


def delete_event(db: Session, event_id: uuid.UUID) -> None:
    event = get_admin(db, event_id)

    db.delete(event)
    db.commit()
