
import uuid
from datetime import datetime
from decimal import Decimal

from pydantic import ConfigDict, Field

from app.common.schemas import CamelModel
from app.modules.attractions.models import AttractionStatus

SLUG_PATTERN = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
URL_PATTERN = r"^https?://\S+$"

class AttractionOut(CamelModel):
    id: uuid.UUID
    title: str
    slug: str
    description: str
    category: str | None
    location: str | None
    price: Decimal | None
    price_description: str | None
    working_hours: str | None
    age_restriction: str | None
    cover_image_url: str | None
    status: AttractionStatus
    published_at: datetime | None
    created_at: datetime
    updated_at: datetime

class AttractionCreate(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=255)
    slug: str | None = Field(
        None,
        max_length=255,
        pattern=SLUG_PATTERN,
    )
    description: str = Field(min_length=1)

    category: str | None = Field(None, max_length=100)
    location: str | None = Field(None, max_length=255)

    price: Decimal | None = Field(
        None,
        ge=0,
        max_digits=10,
        decimal_places=2,
    )

    price_description: str | None = Field(None, max_length=500)
    working_hours: str | None = Field(None, max_length=255)
    age_restriction: str | None = Field(None, max_length=50)

    cover_image_url: str | None = Field(
        None,
        max_length=500,
        pattern=URL_PATTERN,
    )

    status: AttractionStatus = AttractionStatus.draft
    published_at: datetime | None = None

class AttractionUpdate(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str | None = Field(None, min_length=1, max_length=255)
    slug: str | None = Field(
        None,
        max_length=255,
        pattern=SLUG_PATTERN,
    )
    description: str | None = Field(None, min_length=1)

    category: str | None = Field(None, max_length=100)
    location: str | None = Field(None, max_length=255)

    price: Decimal | None = Field(
        None,
        ge=0,
        max_digits=10,
        decimal_places=2,
    )

    price_description: str | None = Field(None, max_length=500)
    working_hours: str | None = Field(None, max_length=255)
    age_restriction: str | None = Field(None, max_length=50)

    cover_image_url: str | None = Field(
        None,
        max_length=500,
        pattern=URL_PATTERN,
    )

    status: AttractionStatus | None = None
    published_at: datetime | None = None