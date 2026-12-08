import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.common.pagination import PageParams, make_page
from app.config import get_settings
from app.modules.media.models import Media

# Расширение берём из проверенного MIME-типа, а не из имени файла от клиента. SVG намеренно не разрешён (риск XSS).
ALLOWED_MIME_TO_EXT = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}


def upload_dir() -> Path:
    return Path(get_settings().upload_dir).resolve()


def _has_valid_signature(head: bytes, mime: str) -> bool:
    """MIME-тип приходит от клиента и подделывается, поэтому сверяем реальные первые байты файла."""
    if mime == "image/jpeg":
        return head[:3] == b"\xff\xd8\xff"
    if mime == "image/png":
        return head[:4] == b"\x89PNG"
    if mime == "image/webp":
        return head[:4] == b"RIFF" and head[8:12] == b"WEBP"
    return False


def save_upload(db: Session, file: UploadFile, user_id: uuid.UUID) -> Media:
    settings = get_settings()
    ext = ALLOWED_MIME_TO_EXT.get(file.content_type or "")
    if ext is None:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Допустимы только JPEG, PNG и WebP")

    max_bytes = settings.upload_max_mb * 1024 * 1024
    data = file.file.read(max_bytes + 1)  # читаем на 1 байт больше лимита, чтобы заметить превышение
    if len(data) > max_bytes:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, f"Файл больше {settings.upload_max_mb} МБ")
    if not _has_valid_signature(data[:12], file.content_type or ""):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Содержимое файла не соответствует изображению")

    filename = f"{uuid.uuid4()}{ext}"
    path = upload_dir() / filename
    path.write_bytes(data)

    media = Media(
        filename=filename,
        original_name=(file.filename or filename)[:255],
        mime_type=file.content_type,
        size=len(data),
        url=f"{settings.app_public_url.rstrip('/')}/uploads/{filename}",
        uploaded_by_id=user_id,
    )
    try:
        db.add(media)
        db.commit()
    except Exception:
        path.unlink(missing_ok=True)  # не оставляем «осиротевший» файл, если запись в БД не удалась
        raise
    db.refresh(media)
    return media


def list_media(db: Session, params: PageParams) -> dict:
    total = db.scalar(select(func.count(Media.id))) or 0
    items = db.scalars(select(Media).order_by(Media.created_at.desc()).offset(params.offset).limit(params.limit))
    return make_page(list(items), total, params)


def delete_media(db: Session, media_id: uuid.UUID) -> None:
    media = db.get(Media, media_id)
    if media is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Файл не найден")
    filename = media.filename
    db.delete(media)
    db.commit()
    (upload_dir() / filename).unlink(missing_ok=True)
