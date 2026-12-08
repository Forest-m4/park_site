import uuid
from datetime import datetime

from pydantic import ConfigDict, Field

from app.common.schemas import CamelModel
from app.modules.news.models import NewsStatus

SLUG_PATTERN = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
URL_PATTERN = r"^https?://\S+$"


class CategoryShort(CamelModel):
    id: uuid.UUID
    name: str
    slug: str


class AuthorShort(CamelModel):
    id: uuid.UUID
    name: str


class NewsListItem(CamelModel):
    """Карточка в списке: без текста статьи."""

    id: uuid.UUID
    title: str
    slug: str
    excerpt: str | None
    cover_image_url: str | None
    status: NewsStatus
    published_at: datetime | None
    created_at: datetime
    updated_at: datetime
    category: CategoryShort | None
    author: AuthorShort | None


class NewsDetail(NewsListItem):
    content: str
    category_id: uuid.UUID | None


class NewsCreate(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=255)
    slug: str | None = Field(None, max_length=255, pattern=SLUG_PATTERN, description="Если не указан, генерируется из заголовка")
    excerpt: str | None = Field(None, max_length=500)
    content: str = Field(min_length=1)
    cover_image_url: str | None = Field(None, max_length=500, pattern=URL_PATTERN, description="URL из POST /admin/media")
    category_id: uuid.UUID | None = None
    status: NewsStatus = NewsStatus.draft
    published_at: datetime | None = Field(None, description="Время в будущем даёт отложенную публикацию")


class NewsUpdate(CamelModel):
    """Все поля необязательные. Явный null допустим только для excerpt, coverImageUrl и categoryId (очистка)."""

    model_config = ConfigDict(str_strip_whitespace=True)

    title: str | None = Field(None, min_length=1, max_length=255)
    slug: str | None = Field(None, max_length=255, pattern=SLUG_PATTERN)
    excerpt: str | None = Field(None, max_length=500)
    content: str | None = Field(None, min_length=1)
    cover_image_url: str | None = Field(None, max_length=500, pattern=URL_PATTERN)
    category_id: uuid.UUID | None = None
    status: NewsStatus | None = None
    published_at: datetime | None = None
