import uuid
from datetime import timedelta

import bcrypt
import jwt

from app.common.utils import utcnow
from app.config import get_settings

ALGORITHM = "HS256"
MAX_PASSWORD_BYTES = 72  # ограничение bcrypt


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt(rounds=12)).decode("utf-8")


def verify_password(password: str, password_hash: str) -> bool:
    raw = password.encode("utf-8")
    if len(raw) > MAX_PASSWORD_BYTES:
        return False
    try:
        return bcrypt.checkpw(raw, password_hash.encode("utf-8"))
    except ValueError:
        return False


# Для выравнивания времени ответа, когда пользователь не найден (нельзя перебирать email-ы по скорости ответа)
DUMMY_HASH = hash_password("dummy-password")


def create_access_token(user_id: uuid.UUID, role: str) -> str:
    settings = get_settings()
    now = utcnow()
    payload = {
        "sub": str(user_id),
        "role": role,
        "iat": now,
        "exp": now + timedelta(minutes=settings.jwt_expires_minutes),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=ALGORITHM)


def decode_access_token(token: str) -> dict:
    """Бросает jwt.PyJWTError, если токен подделан или просрочен."""
    return jwt.decode(token, get_settings().jwt_secret, algorithms=[ALGORITHM])
