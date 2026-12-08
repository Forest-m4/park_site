from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.common.deps import get_current_user
from app.common.rate_limit import limiter
from app.common.security import DUMMY_HASH, create_access_token, verify_password
from app.database.session import get_db
from app.modules.auth.schemas import LoginIn, LoginOut
from app.modules.users.models import User
from app.modules.users.schemas import UserOut
from app.modules.users.service import get_user_by_email

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=LoginOut)
@limiter.limit("5/minute")  # защита от перебора паролей (аргумент request обязателен для slowapi)
def login(request: Request, data: LoginIn, db: Session = Depends(get_db)):
    user = get_user_by_email(db, data.email)
    password_ok = verify_password(data.password, user.password_hash if user else DUMMY_HASH)
    if user is None or not user.is_active or not password_ok:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Неверный email или пароль")
    return LoginOut(access_token=create_access_token(user.id, user.role.value), user=UserOut.model_validate(user))


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)):
    return user
