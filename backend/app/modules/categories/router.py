import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.database.session import get_db
from app.modules.categories import service
from app.modules.categories.schemas import CategoryIn, CategoryOut


# Публичный раздел для сайта.

router = APIRouter(prefix="/categories", tags=["Категории сайта"])


@router.get(
    "",
    response_model=list[CategoryOut],
    summary="Получить список категорий",
    description="Возвращает список категорий, доступных на публичной части сайта.",
)
def list_categories(db: Session = Depends(get_db)):
    return service.list_categories(db)


# Раздел для админ-панели.

admin_router = APIRouter(
    prefix="/admin/categories",
    tags=["Управление категориями"],
    dependencies=[Depends(require_staff)],
)


@admin_router.post(
    "",
    response_model=CategoryOut,
    status_code=201,
    summary="Создать категорию",
    description="Создаёт новую категорию для новостей.",
)
def create_category(data: CategoryIn, db: Session = Depends(get_db)):
    return service.create_category(db, data)


@admin_router.patch(
    "/{category_id}",
    response_model=CategoryOut,
    summary="Изменить категорию",
    description="Изменяет данные существующей категории по её ID.",
)
def update_category(
    category_id: uuid.UUID,
    data: CategoryIn,
    db: Session = Depends(get_db),
):
    return service.update_category(db, category_id, data)


@admin_router.delete(
    "/{category_id}",
    status_code=204,
    summary="Удалить категорию",
    description=(
        "Удаляет категорию по её ID. "
        "Новости, которые относились к этой категории, останутся без категории."
    ),
)
def delete_category(category_id: uuid.UUID, db: Session = Depends(get_db)):
    service.delete_category(db, category_id)