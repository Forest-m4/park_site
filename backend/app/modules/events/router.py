
import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.common.pagination import PageParams
from app.common.schemas import Page
from app.database.session import get_db
from app.modules.events import service
from app.modules.events.models import EventStatus
from app.modules.events.schemas import EventCreate, EventOut, EventUpdate
from app.modules.users.models import User


router = APIRouter(
    prefix="/events",
    tags=["Мероприятия"],
)


@router.get(
    "",
    response_model=Page[EventOut],
    summary="Получить список мероприятий",
    description="Возвращает опубликованные мероприятия с поиском и пагинацией.",
)
def list_events(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100),
    upcoming_only: bool = Query(
        False,
        alias="upcomingOnly",
        description="Показывать только предстоящие и текущие мероприятия.",
    ),
    db: Session = Depends(get_db),
):
    return service.list_public(
        db,
        params,
        search,
        upcoming_only,
    )


@router.get(
    "/{slug}",
    response_model=EventOut,
    summary="Получить мероприятие",
    description="Возвращает подробную информацию об опубликованном мероприятии.",
)
def get_event(
    slug: str,
    db: Session = Depends(get_db),
):
    return service.get_public_by_slug(db, slug)


admin_router = APIRouter(
    prefix="/admin/events",
    tags=["Управление мероприятиями"],
    dependencies=[Depends(require_staff)],
)


@admin_router.get(
    "",
    response_model=Page[EventOut],
    summary="Получить все мероприятия",
    description="Возвращает мероприятия, включая черновики.",
)
def admin_list_events(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100),
    status: EventStatus | None = Query(None),
    db: Session = Depends(get_db),
):
    return service.list_admin(
        db,
        params,
        search,
        status,
    )


@admin_router.get(
    "/{event_id}",
    response_model=EventOut,
    summary="Получить мероприятие по ID",
)
def admin_get_event(
    event_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.get_admin(db, event_id)


@admin_router.post(
    "",
    response_model=EventOut,
    status_code=201,
    summary="Создать мероприятие",
)
def admin_create_event(
    data: EventCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_staff),
):
    return service.create_event(db, data, user.id)


@admin_router.patch(
    "/{event_id}",
    response_model=EventOut,
    summary="Изменить мероприятие",
)
def admin_update_event(
    event_id: uuid.UUID,
    data: EventUpdate,
    db: Session = Depends(get_db),
):
    return service.update_event(db, event_id, data)


@admin_router.post(
    "/{event_id}/publish",
    response_model=EventOut,
    summary="Опубликовать мероприятие",
)
def admin_publish_event(
    event_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.set_published(db, event_id, True)


@admin_router.post(
    "/{event_id}/unpublish",
    response_model=EventOut,
    summary="Снять мероприятие с публикации",
)
def admin_unpublish_event(
    event_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.set_published(db, event_id, False)


@admin_router.delete(
    "/{event_id}",
    status_code=204,
    summary="Удалить мероприятие",
)
def admin_delete_event(
    event_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    service.delete_event(db, event_id)
