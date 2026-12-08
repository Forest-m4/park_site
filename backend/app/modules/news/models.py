import enum
import uuid
from datetime import datetime

from sqlalchemy import DateTime, Enum, ForeignKey, Index, String, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.common.utils import utcnow
from app.database.base import Base
from app.modules.categories.models import Category
from app.modules.users.models import User


class NewsStatus(str, enum.Enum):
    draft = "draft"
    published = "published"


class News(Base):
    __tablename__ = "news"
    __table_args__ = (Index("ix_news_status_published_at", "status", "published_at"),)

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    title: Mapped[str] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(255), unique=True)
    # Короткое описание для карточки на главной
    excerpt: Mapped[str | None] = mapped_column(Text, nullable=True)
    # Основной текст. Формат (Markdown или HTML) согласуйте с фронтендом
    content: Mapped[str] = mapped_column(Text)
    cover_image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    status: Mapped[NewsStatus] = mapped_column(
        Enum(NewsStatus, native_enum=False, length=20, values_callable=lambda e: [m.value for m in e]),
        default=NewsStatus.draft,
    )
    # Для опубликованных: момент, с которого новость видна на сайте (в будущем = отложенная публикация)
    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    category_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("categories.id", ondelete="SET NULL"), nullable=True
    )
    author_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)

    category: Mapped[Category | None] = relationship()
    author: Mapped[User | None] = relationship()

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)
