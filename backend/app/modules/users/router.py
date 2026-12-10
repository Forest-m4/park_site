import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.common.deps import require_admin
from app.database.session import get_db
from app.modules.users import service
from app.modules.users.models import User
from app.modules.users.schemas import UserCreate, UserOut, UserUpdate

# Весь раздел доступен только пользователям с ролью admin.
router = APIRouter(
    prefix="/admin/users",
    tags=["Пользователи"],
    dependencies=[Depends(require_admin)],
)


@router.get(
    "",
    response_model=list[UserOut],
    summary="Получить список пользователей",
    description="Возвращает список всех зарегистрированных пользователей.",
)
def list_users(db: Session = Depends(get_db)):
    return service.list_users(db)


@router.post(
    "",
    response_model=UserOut,
    status_code=201,
    summary="Создать пользователя",
    description="Создаёт новую учётную запись пользователя.",
)
def create_user(data: UserCreate, db: Session = Depends(get_db)):
    return service.create_user(db, data)


@router.patch(
    "/{user_id}",
    response_model=UserOut,
    summary="Изменить пользователя",
    description="Изменяет данные существующего пользователя по его ID.",
)
def update_user(
    user_id: uuid.UUID,
    data: UserUpdate,
    db: Session = Depends(get_db),
    me: User = Depends(require_admin),
):
    return service.update_user(db, user_id, data, me.id)


@router.delete(
    "/{user_id}",
    status_code=204,
    summary="Удалить пользователя",
    description="Удаляет учётную запись пользователя по его ID.",
)
def delete_user(
    user_id: uuid.UUID,
    db: Session = Depends(get_db),
    me: User = Depends(require_admin),
):
    service.delete_user(db, user_id, me.id)