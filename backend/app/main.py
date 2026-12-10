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


OPENAPI_TAGS = [
    {
        "name": "Проверка сервера",
        "description": "Проверка доступности и состояния backend-сервера.",
    },
    {
        "name": "Авторизация",
        "description": (
            "Вход в систему и получение информации о текущем пользователе. "
            "Для доступа к закрытым разделам сначала выполните вход."
        ),
    },
    {
        "name": "Новости сайта",
        "description": "Публичные запросы для получения опубликованных новостей.",
    },
    {
        "name": "Категории сайта",
        "description": "Получение списка категорий, доступных на сайте.",
    },
    {
        "name": "Управление новостями",
        "description": (
            "Создание, изменение, публикация и удаление новостей. "
            "Доступно сотрудникам с ролью admin или editor."
        ),
    },
    {
        "name": "Управление категориями",
        "description": (
            "Создание, изменение и удаление категорий. "
            "Доступно сотрудникам с ролью admin или editor."
        ),
    },
    {
        "name": "Медиатека",
        "description": (
            "Загрузка, просмотр и удаление изображений, "
            "которые используются в новостях."
        ),
    },
    {
        "name": "Пользователи",
        "description": (
            "Управление учётными записями пользователей. "
            "Доступно только администратору."
        ),
    },
]


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="API сайта Парка Белинского",
        summary="Серверная часть сайта Парка Белинского",
        description="""
## Документация backend API

Здесь можно проверять работу серверной части сайта Парка Белинского:
получать новости и категории, а также управлять содержимым сайта.

### Как начать работу

1. Найдите раздел **Авторизация**.
2. Откройте запрос `POST /api/auth/login`.
3. Нажмите **Try it out** и введите email и пароль пользователя.
4. Нажмите **Execute**.
5. В ответе найдите поле `accessToken` и скопируйте его значение.
6. Нажмите кнопку **Authorize** в верхней части страницы.
7. Вставьте скопированный токен и подтвердите авторизацию.

После этого можно выполнять запросы из закрытых разделов.

### Какие разделы доступны

- **Новости сайта** и **Категории сайта** — публичное получение данных.
- **Авторизация** — вход и информация о текущем пользователе.
- **Управление новостями** и **Управление категориями** — работа с содержимым сайта.
- **Медиатека** — работа с изображениями.
- **Пользователи** — управление учётными записями администраторами.

### Обозначения

- `GET` — получить данные.
- `POST` — создать данные или выполнить действие.
- `PATCH` — изменить существующие данные.
- `DELETE` — удалить данные.

Все запросы используют формат JSON, если для конкретного запроса
не указан другой формат, например загрузка файла.
        """,
        version="0.1.0",
        openapi_tags=OPENAPI_TAGS,
        # Документация доступна только вне production.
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

    @app.get(
        "/api/health",
        tags=["Проверка сервера"],
        summary="Проверить работу сервера",
        description="Возвращает статус сервера. Используется для проверки доступности API.",
    )
    def health():
        return {"status": "ok"}

    # Публичные маршруты (для сайта).
    app.include_router(news_router, prefix="/api")
    app.include_router(categories_router, prefix="/api")
    app.include_router(auth_router, prefix="/api")

    # Закрытые маршруты (для админ-панели).
    # Защита задана внутри каждого роутера.
    app.include_router(admin_news_router, prefix="/api")
    app.include_router(admin_categories_router, prefix="/api")
    app.include_router(media_router, prefix="/api")
    app.include_router(users_router, prefix="/api")

    # Загруженные картинки: GET /uploads/<имя файла>.
    directory = upload_dir()
    directory.mkdir(parents=True, exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=directory), name="uploads")

    return app


app = create_app()