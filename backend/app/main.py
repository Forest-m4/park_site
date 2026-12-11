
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
from app.modules.events.router import admin_router as admin_events_router
from app.modules.events.router import router as events_router
from app.modules.media.router import router as media_router
from app.modules.media.service import upload_dir
from app.modules.news.router import admin_router as admin_news_router
from app.modules.news.router import router as news_router
from app.modules.users.router import router as users_router
from app.modules.attractions.router import admin_router as admin_attractions_router
from app.modules.attractions.router import router as attractions_router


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
        "name": "Мероприятия",
        "description": "Публичное получение опубликованных мероприятий.",
    },
    {
        "name": "Управление мероприятиями",
        "description": (
            "Создание, изменение, публикация и удаление мероприятий. "
            "Доступно сотрудникам с ролью admin или editor."
        ),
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
            "которые используются на сайте."
        ),
    },
    {
        "name": "Пользователи",
        "description": (
            "Управление учётными записями пользователей. "
            "Доступно только администратору."
        ),
    },
    {
        "name": "Аттракционы и объекты парка",
        "description": "Получение информации об опубликованных аттракционах и объектах парка.",
    },
    {
        "name": "Управление объектами парка",
        "description": "Создание, изменение, публикация и удаление объектов парка. Доступно сотрудникам.",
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
получать новости, категории и мероприятия, а также управлять содержимым сайта.

### Как начать работу

1. Найдите раздел **Авторизация**.
2. Откройте запрос `POST /api/auth/login`.
3. Нажмите **Try it out** и введите email и пароль пользователя.
4. Нажмите **Execute**.
5. В ответе найдите поле `accessToken` и скопируйте его значение.
6. Нажмите кнопку **Authorize** в верхней части страницы.
7. Вставьте скопированный токен и подтвердите авторизацию.

После этого можно выполнять запросы из закрытых разделов.

### Обозначения

- `GET` — получить данные.
- `POST` — создать данные или выполнить действие.
- `PATCH` — изменить существующие данные.
- `DELETE` — удалить данные.
        """,
        version="0.1.0",
        openapi_tags=OPENAPI_TAGS,
        docs_url=None if settings.is_production else "/api/docs",
        openapi_url=None if settings.is_production else "/api/openapi.json",
        redoc_url=None,
    )

    app.state.limiter = limiter
    app.add_exception_handler(
        RateLimitExceeded,
        _rate_limit_exceeded_handler,
    )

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
        description="Возвращает статус сервера.",
    )
    def health():
        return {"status": "ok"}

    # Публичные маршруты.
    app.include_router(news_router, prefix="/api")
    app.include_router(categories_router, prefix="/api")
    app.include_router(events_router, prefix="/api")
    app.include_router(auth_router, prefix="/api")
    app.include_router(attractions_router, prefix="/api")

    # Административные маршруты.
    app.include_router(admin_news_router, prefix="/api")
    app.include_router(admin_categories_router, prefix="/api")
    app.include_router(admin_events_router, prefix="/api")
    app.include_router(media_router, prefix="/api")
    app.include_router(users_router, prefix="/api")
    app.include_router(admin_attractions_router, prefix="/api")

    directory = upload_dir()
    directory.mkdir(parents=True, exist_ok=True)

    app.mount(
        "/uploads",
        StaticFiles(directory=directory),
        name="uploads",
    )

    return app


app = create_app()
