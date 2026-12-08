import uuid
from datetime import datetime

from pydantic import EmailStr, Field, field_validator

from app.common.schemas import CamelModel
from app.common.security import MAX_PASSWORD_BYTES
from app.modules.users.models import Role


def check_password_bytes(value: str | None) -> str | None:
    if value is not None and len(value.encode("utf-8")) > MAX_PASSWORD_BYTES:
        raise ValueError("Пароль слишком длинный (максимум 72 байта)")
    return value


class UserOut(CamelModel):
    id: uuid.UUID
    email: str
    name: str
    role: Role
    is_active: bool
    created_at: datetime


class UserCreate(CamelModel):
    email: EmailStr
    name: str = Field(min_length=2, max_length=100)
    password: str = Field(min_length=8)
    role: Role = Role.editor

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        return check_password_bytes(value)


class UserUpdate(CamelModel):
    name: str | None = Field(None, min_length=2, max_length=100)
    password: str | None = Field(None, min_length=8)
    role: Role | None = None
    is_active: bool | None = None

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str | None) -> str | None:
        return check_password_bytes(value)
