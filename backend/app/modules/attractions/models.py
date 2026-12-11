
import enum
import uuid
from datetime import datetime
from decimal import Decimal

from sqlalchemy import (
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Numeric,
    String,
    Text,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.common.utils import utcnow
from app.database.base import Base

class AttractionStatus(str, enum.Enum):
    draft = "draft"
    published = "published"

class Attraction(Base):
    __tablename__ = "attractions"
    __table_args__ = (
        Index("ix_attractions_status", "status"),
    )

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid,
        primary_key=True,
        default=uuid.uuid4,
    )

    title: Mapped[str] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(255), unique=True)
    description: Mapped[str] = mapped_column(Text)

    category: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    location: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    price: Mapped[Decimal | None] = mapped_column(
        Numeric(10, 2),
        nullable=True,
    )

    price_description: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    working_hours: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    age_restriction: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True,
    )

    cover_image_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    status: Mapped[AttractionStatus] = mapped_column(
        Enum(
            AttractionStatus,
            native_enum=False,
            length=20,
            values_callable=lambda e: [item.value for item in e],
        ),
        default=AttractionStatus.draft,
    )

    published_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    author_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utcnow,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utcnow,
        onupdate=utcnow,
    )