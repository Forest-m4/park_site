import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.common.pagination import PageParams
from app.common.schemas import Page
from app.database.session import get_db
from app.modules.news import service
from app.modules.news.models import NewsStatus
from app.modules.news.schemas import NewsCreate, NewsDetail, NewsListItem, NewsUpdate
from app.modules.users.models import User


# ---------- Публичный API для сайта ----------

router = APIRouter(prefix="/news", tags=["Новости сайта"])


@router.get(
    "",
    response_model=Page[NewsListItem],
    summary="Получить список новостей",
    description=(
        "Возвращает список опубликованных новостей. "
        "Поддерживает поиск, фильтрацию по категории и постраничную загрузку."
    ),
)
def list_news(
    params: PageParams = Depends(),
    search: str | None = Query(
        None,
        max_length=100,
        description="Поиск по заголовку и краткому описанию новости.",
    ),
    category: str | None = Query(
        None,
        max_length=120,
        description="Идентификатор категории (slug), по которой нужно отфильтровать новости.",
    ),
    db: Session = Depends(get_db),
):
    return service.list_public(db, params, search, category)


@router.get(
    "/{slug}",
    response_model=NewsDetail,
    summary="Получить новость",
    description="Возвращает подробную информацию об опубликованной новости по её адресу (slug).",
)
def get_news(slug: str, db: Session = Depends(get_db)):
    return service.get_public_by_slug(db, slug)


# ---------- API админ-панели ----------

admin_router = APIRouter(
    prefix="/admin/news",
    tags=["Управление новостями"],
    dependencies=[Depends(require_staff)],
)


@admin_router.get(
    "",
    response_model=Page[NewsListItem],
    summary="Получить список всех новостей",
    description="Возвращает новости для управления, включая черновики и опубликованные записи.",
)
def admin_list_news(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100, description="Поиск по новостям."),
    category: str | None = Query(None, max_length=120, description="Фильтр по категории (slug)."),
    status: NewsStatus | None = Query(None, description="Фильтр по статусу новости."),
    db: Session = Depends(get_db),
):
    return service.list_admin(db, params, search, category, status)


@admin_router.get(
    "/{news_id}",
    response_model=NewsDetail,
    summary="Получить новость по ID",
    description="Возвращает полную информацию о новости, включая её содержимое.",
)
def admin_get_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.get_admin(db, news_id)


@admin_router.post(
    "",
    response_model=NewsDetail,
    status_code=201,
    summary="Создать новость",
    description="Создаёт новую новость. По умолчанию она сохраняется как черновик.",
)
def admin_create_news(
    data: NewsCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_staff),
):
    return service.create_news(db, data, user.id)


@admin_router.patch(
    "/{news_id}",
    response_model=NewsDetail,
    summary="Изменить новость",
    description="Изменяет данные существующей новости по её ID.",
)
def admin_update_news(
    news_id: uuid.UUID,
    data: NewsUpdate,
    db: Session = Depends(get_db),
):
    return service.update_news(db, news_id, data)


@admin_router.post(
    "/{news_id}/publish",
    response_model=NewsDetail,
    summary="Опубликовать новость",
    description="Меняет статус новости на опубликованный.",
)
def admin_publish_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.set_published(db, news_id, True)


@admin_router.post(
    "/{news_id}/unpublish",
    response_model=NewsDetail,
    summary="Снять новость с публикации",
    description="Возвращает новость в статус черновика.",
)
def admin_unpublish_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.set_published(db, news_id, False)


@admin_router.delete(
    "/{news_id}",
    status_code=204,
    summary="Удалить новость",
    description="Удаляет новость по её ID.",
)
def admin_delete_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    service.delete_news(db, news_id)