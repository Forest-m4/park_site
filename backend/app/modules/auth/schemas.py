from pydantic import EmailStr, Field

from app.common.schemas import CamelModel
from app.modules.users.schemas import UserOut


class LoginIn(CamelModel):
    email: EmailStr
    password: str = Field(max_length=200)


class LoginOut(CamelModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut
