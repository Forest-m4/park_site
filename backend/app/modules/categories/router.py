import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.database.session import get_db
from app.modules.categories import service
from app.modules.categories.schemas import CategoryIn, CategoryOut

# Публичный: для сайта
router = APIRouter(prefix="/categories", tags=["categories"])


@router.get("", response_model=list[CategoryOut])
def list_categories(db: Session = Depends(get_db)):
    return service.list_categories(db)


# Для админ-панели
admin_router = APIRouter(
    prefix="/admin/categories", tags=["admin / categories"], dependencies=[Depends(require_staff)]
)


@admin_router.post("", response_model=CategoryOut, status_code=201)
def create_category(data: CategoryIn, db: Session = Depends(get_db)):
    return service.create_category(db, data)


@admin_router.patch("/{category_id}", response_model=CategoryOut)
def update_category(category_id: uuid.UUID, data: CategoryIn, db: Session = Depends(get_db)):
    return service.update_category(db, category_id, data)


@admin_router.delete("/{category_id}", status_code=204)
def delete_category(category_id: uuid.UUID, db: Session = Depends(get_db)):
    service.delete_category(db, category_id)
