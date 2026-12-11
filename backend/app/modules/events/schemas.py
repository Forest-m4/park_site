
import uuid
from datetime import datetime

from pydantic import ConfigDict, Field, model_validator
from app.common.utils import ensure_utc

from app.common.schemas import CamelModel
from app.modules.events.models import EventStatus


SLUG_PATTERN = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
URL_PATTERN = r"^https?://\S+$"


def validate_event_dates(
    starts_at: datetime,
    ends_at: datetime | None,
) -> None:
    if ends_at is not None and ensure_utc(ends_at) <= ensure_utc(starts_at):
        raise ValueError("Дата окончания должна быть позже даты начала")


class EventOut(CamelModel):
    id: uuid.UUID
    title: str
    slug: str
    description: str

    starts_at: datetime
    ends_at: datetime | None

    location: str | None
    age_restriction: str | None
    cover_image_url: str | None

    status: EventStatus
    published_at: datetime | None

    author_id: uuid.UUID | None

    created_at: datetime
    updated_at: datetime


class EventCreate(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=255)
    slug: str | None = Field(
        None,
        max_length=255,
        pattern=SLUG_PATTERN,
    )

    description: str = Field(min_length=1)

    starts_at: datetime
    ends_at: datetime | None = None

    location: str | None = Field(None, max_length=255)
    age_restriction: str | None = Field(None, max_length=50)

    cover_image_url: str | None = Field(
        None,
        max_length=500,
        pattern=URL_PATTERN,
    )

    status: EventStatus = EventStatus.draft
    published_at: datetime | None = None

    @model_validator(mode="after")
    def check_dates(self):
        validate_event_dates(self.starts_at, self.ends_at)
        return self


class EventUpdate(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str | None = Field(None, min_length=1, max_length=255)
    slug: str | None = Field(
        None,
        max_length=255,
        pattern=SLUG_PATTERN,
    )

    description: str | None = Field(None, min_length=1)

    starts_at: datetime | None = None
    ends_at: datetime | None = None

    location: str | None = Field(None, max_length=255)
    age_restriction: str | None = Field(None, max_length=50)

    cover_image_url: str | None = Field(
        None,
        max_length=500,
        pattern=URL_PATTERN,
    )

    status: EventStatus | None = None
    published_at: datetime | None = None

    @model_validator(mode="after")
    def check_dates(self):
        if self.starts_at is not None and self.ends_at is not None:
            validate_event_dates(self.starts_at, self.ends_at)
        return self
