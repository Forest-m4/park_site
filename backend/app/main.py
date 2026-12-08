from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.common.rate_limit import limiter
from app.config import get_settings
from app.modules.auth.router import router as auth_router
from app.modules.categories.router import admin_router as admin_categories_router
from app.modules.categories.router import router as categories_router
from app.modules.media.router import router as media_router
from app.modules.media.service import upload_dir
from app.modules.news.router import admin_router as admin_news_router
from app.modules.news.router import router as news_router
from app.modules.users.router import router as users_router


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="Park site API",
        version="0.1.0",
        # Документация только вне production
        docs_url=None if settings.is_production else "/api/docs",
        openapi_url=None if settings.is_production else "/api/openapi.json",
        redoc_url=None,
    )

    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.middleware("http")
    async def security_headers(request, call_next):
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        return response

    @app.get("/api/health", tags=["health"])
    def health():
        return {"status": "ok"}

    # Публичные маршруты (для сайта)
    app.include_router(news_router, prefix="/api")
    app.include_router(categories_router, prefix="/api")
    app.include_router(auth_router, prefix="/api")
    # Закрытые маршруты (для админ-панели): защита задана внутри каждого роутера
    app.include_router(admin_news_router, prefix="/api")
    app.include_router(admin_categories_router, prefix="/api")
    app.include_router(media_router, prefix="/api")
    app.include_router(users_router, prefix="/api")

    # Загруженные картинки: GET /uploads/<имя файла> (вне префикса /api)
    directory = upload_dir()
    directory.mkdir(parents=True, exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=directory), name="uploads")

    return app


app = create_app()
