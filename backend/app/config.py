from functools import lru_cache
from urllib.parse import quote_plus

from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "development"
    app_public_url: str = "http://localhost:8000"
    cors_origins: str = "http://localhost:5173,http://localhost:3001"

    # Либо готовый DATABASE_URL, либо набор DB_*
    database_url: str | None = None
    db_host: str = "localhost"
    db_port: int = 5432
    db_user: str | None = None
    db_password: str | None = None
    db_name: str | None = None

    jwt_secret: str
    jwt_expires_minutes: int = 60

    upload_dir: str = "uploads"
    upload_max_mb: int = 5

    seed_admin_email: str | None = None
    seed_admin_password: str | None = None

    @model_validator(mode="after")
    def _validate(self) -> "Settings":
        if not self.database_url and not all([self.db_user, self.db_password, self.db_name]):
            raise ValueError("Задайте DATABASE_URL или DB_USER, DB_PASSWORD и DB_NAME")
        if self.app_env == "production" and len(self.jwt_secret) < 32:
            raise ValueError("JWT_SECRET должен быть не короче 32 символов в production")
        return self

    @property
    def sqlalchemy_url(self) -> str:
        if self.database_url:
            return self.database_url
        user = quote_plus(self.db_user or "")
        password = quote_plus(self.db_password or "")
        return f"postgresql+psycopg://{user}:{password}@{self.db_host}:{self.db_port}/{self.db_name}"

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def is_production(self) -> bool:
        return self.app_env == "production"


@lru_cache
def get_settings() -> Settings:
    return Settings()
