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

# ---------- публичный API для сайта ----------
router = APIRouter(prefix="/news", tags=["news"])


@router.get("", response_model=Page[NewsListItem])
def list_news(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100, description="Поиск по заголовку и краткому описанию"),
    category: str | None = Query(None, max_length=120, description="slug категории"),
    db: Session = Depends(get_db),
):
    return service.list_public(db, params, search, category)


@router.get("/{slug}", response_model=NewsDetail)
def get_news(slug: str, db: Session = Depends(get_db)):
    return service.get_public_by_slug(db, slug)


# ---------- API админ-панели ----------
admin_router = APIRouter(prefix="/admin/news", tags=["admin / news"], dependencies=[Depends(require_staff)])


@admin_router.get("", response_model=Page[NewsListItem])
def admin_list_news(
    params: PageParams = Depends(),
    search: str | None = Query(None, max_length=100),
    category: str | None = Query(None, max_length=120),
    status: NewsStatus | None = Query(None),
    db: Session = Depends(get_db),
):
    return service.list_admin(db, params, search, category, status)


@admin_router.get("/{news_id}", response_model=NewsDetail)
def admin_get_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.get_admin(db, news_id)


@admin_router.post("", response_model=NewsDetail, status_code=201)
def admin_create_news(data: NewsCreate, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    return service.create_news(db, data, user.id)


@admin_router.patch("/{news_id}", response_model=NewsDetail)
def admin_update_news(news_id: uuid.UUID, data: NewsUpdate, db: Session = Depends(get_db)):
    return service.update_news(db, news_id, data)


@admin_router.post("/{news_id}/publish", response_model=NewsDetail)
def admin_publish_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.set_published(db, news_id, True)


@admin_router.post("/{news_id}/unpublish", response_model=NewsDetail)
def admin_unpublish_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    return service.set_published(db, news_id, False)


@admin_router.delete("/{news_id}", status_code=204)
def admin_delete_news(news_id: uuid.UUID, db: Session = Depends(get_db)):
    service.delete_news(db, news_id)
