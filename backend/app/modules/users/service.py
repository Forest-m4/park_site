import uuid

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.common.security import hash_password
from app.modules.users.models import Role, User
from app.modules.users.schemas import UserCreate, UserUpdate


def list_users(db: Session) -> list[User]:
    return list(db.scalars(select(User).order_by(User.created_at.desc())))


def get_user(db: Session, user_id: uuid.UUID) -> User:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Пользователь не найден")
    return user


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email.lower()))


def create_user(db: Session, data: UserCreate) -> User:
    if get_user_by_email(db, data.email) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, "Пользователь с таким email уже существует")
    user = User(
        email=data.email.lower(),
        name=data.name,
        role=data.role,
        password_hash=hash_password(data.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def update_user(db: Session, user_id: uuid.UUID, data: UserUpdate, current_user_id: uuid.UUID) -> User:
    user = get_user(db, user_id)
    fields = data.model_dump(exclude_unset=True)

    new_role = fields.get("role")
    if user.id == current_user_id and (
        fields.get("is_active") is False or (new_role is not None and new_role != Role.admin)
    ):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Нельзя отключить или понизить самого себя")

    if fields.get("name") is not None:
        user.name = fields["name"]
    if new_role is not None:
        user.role = new_role
    if fields.get("is_active") is not None:
        user.is_active = fields["is_active"]
    if fields.get("password"):
        user.password_hash = hash_password(fields["password"])

    db.commit()
    db.refresh(user)
    return user


def delete_user(db: Session, user_id: uuid.UUID, current_user_id: uuid.UUID) -> None:
    if user_id == current_user_id:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Нельзя удалить самого себя")
    user = get_user(db, user_id)
    db.delete(user)
    db.commit()
