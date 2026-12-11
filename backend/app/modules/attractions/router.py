
import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.common.pagination import PageParams
from app.common.schemas import Page
from app.database.session import get_db
from app.modules.attractions import service
from app.modules.attractions.schemas import (
    AttractionCreate,
    AttractionOut,
    AttractionUpdate,
)
from app.modules.users.models import User

# ---------- Публичный API ----------

router = APIRouter(
    prefix="/attractions",
    tags=["Аттракционы и объекты парка"],
)

@router.get(
    "",
    response_model=Page[AttractionOut],
    summary="Получить список объектов парка",
)
def list_attractions(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100),
    category: str | None = Query(None, max_length=100),
    db: Session = Depends(get_db),
):
    return service.list_public(db, params, search, category)

@router.get(
    "/{slug}",
    response_model=AttractionOut,
    summary="Получить информацию об объекте",
)
def get_attraction(
    slug: str,
    db: Session = Depends(get_db),
):
    return service.get_public_by_slug(db, slug)

# ---------- API админ-панели ----------

admin_router = APIRouter(
    prefix="/admin/attractions",
    tags=["Управление объектами парка"],
    dependencies=[Depends(require_staff)],
)

@admin_router.get(
    "",
    response_model=Page[AttractionOut],
    summary="Получить все объекты парка",
)
def admin_list_attractions(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100),
    category: str | None = Query(None, max_length=100),
    db: Session = Depends(get_db),
):
    return service.list_admin(db, params, search, category)

@admin_router.get(
    "/{attraction_id}",
    response_model=AttractionOut,
    summary="Получить объект по ID",
)
def admin_get_attraction(
    attraction_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.get_admin(db, attraction_id)

@admin_router.post(
    "",
    response_model=AttractionOut,
    status_code=201,
    summary="Создать объект парка",
)
def admin_create_attraction(
    data: AttractionCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_staff),
):
    return service.create_attraction(db, data, user.id)

@admin_router.patch(
    "/{attraction_id}",
    response_model=AttractionOut,
    summary="Изменить объект парка",
)
def admin_update_attraction(
    attraction_id: uuid.UUID,
    data: AttractionUpdate,
    db: Session = Depends(get_db),
):
    return service.update_attraction(db, attraction_id, data)

@admin_router.post(
    "/{attraction_id}/publish",
    response_model=AttractionOut,
    summary="Опубликовать объект",
)
def admin_publish_attraction(
    attraction_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.set_published(db, attraction_id, True)

@admin_router.post(
    "/{attraction_id}/unpublish",
    response_model=AttractionOut,
    summary="Снять объект с публикации",
)
def admin_unpublish_attraction(
    attraction_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    return service.set_published(db, attraction_id, False)

@admin_router.delete(
    "/{attraction_id}",
    status_code=204,
    summary="Удалить объект парка",
)
def admin_delete_attraction(
    attraction_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    service.delete_attraction(db, attraction_id)