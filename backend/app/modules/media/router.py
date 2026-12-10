import uuid

from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from app.common.deps import require_staff
from app.common.pagination import PageParams
from app.common.schemas import Page
from app.database.session import get_db
from app.modules.media import service
from app.modules.media.schemas import MediaOut
from app.modules.users.models import User


router = APIRouter(
    prefix="/admin/media",
    tags=["Медиатека"],
    dependencies=[Depends(require_staff)],
)


@router.post(
    "",
    response_model=MediaOut,
    status_code=201,
    summary="Загрузить изображение",
    description=(
        "Загружает изображение в медиатеку. "
        "Поддерживаются форматы JPEG, PNG и WebP. Максимальный размер файла — 5 МБ. "
        "Для загрузки используйте поле `file`. "
        "После загрузки скопируйте значение `url` и укажите его "
        "в поле `coverImageUrl` при создании или изменении новости."
    ),
)
def upload(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(require_staff),
):
    return service.save_upload(db, file, user.id)


@router.get(
    "",
    response_model=Page[MediaOut],
    summary="Получить список изображений",
    description="Возвращает список загруженных изображений с постраничной загрузкой.",
)
def list_media(
    params: PageParams = Depends(),
    db: Session = Depends(get_db),
):
    return service.list_media(db, params)


@router.delete(
    "/{media_id}",
    status_code=204,
    summary="Удалить изображение",
    description="Удаляет изображение из медиатеки по его ID.",
)
def delete_media(media_id: uuid.UUID, db: Session = Depends(get_db)):
    service.delete_media(db, media_id)