import uuid
from datetime import datetime

from app.common.schemas import CamelModel


class MediaOut(CamelModel):
    id: uuid.UUID
    filename: str
    original_name: str
    mime_type: str
    size: int
    url: str
    created_at: datetime
