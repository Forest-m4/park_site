import uuid
from datetime import datetime

from pydantic import ConfigDict, Field

from app.common.schemas import CamelModel


class CategoryOut(CamelModel):
    id: uuid.UUID
    name: str
    slug: str
    created_at: datetime


class CategoryIn(CamelModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=100)
