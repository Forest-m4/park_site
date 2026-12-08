# Backend: сайт парка

REST API на **Python + FastAPI** (SQLAlchemy 2, Alembic, PostgreSQL), сервисы запускаются в **Docker**.
Обслуживает две вещи:
- публичный сайт: чтение опубликованных новостей и категорий;
- админ-панель: вход, управление новостями, категориями, картинками и пользователями.

```text
backend/
├── app/
│   ├── modules/
│   │   ├── auth/         # вход, JWT
│   │   ├── users/        # администраторы и редакторы
│   │   ├── news/         # новости (публичный и админский роутеры)
│   │   ├── categories/   # категории новостей
│   │   ├── media/        # загрузка изображений
│   │   └── events/       # (пока пусто)
│   ├── common/           # зависимости (права), безопасность, пагинация, утилиты
│   ├── database/         # сессия БД, миграции (Alembic), seed
│   ├── config.py         # настройки из .env
│   └── main.py           # точка входа
├── tests/                # pytest (БД не нужна, используется SQLite в памяти)
├── Dockerfile
├── docker-compose.yml    # PostgreSQL + API
└── requirements.txt
```

В каждом модуле одинаковый набор файлов: `models.py` (таблицы), `schemas.py` (формат запросов и ответов),
`service.py` (логика), `router.py` (маршруты).

## Быстрый старт (Docker)

Нужен установленный Docker (на Windows: Docker Desktop, он должен быть запущен).

```powershell
copy .env.example .env                     # затем поменяйте JWT_SECRET и пароль администратора
docker compose up --build                  # поднимает PostgreSQL и API, миграции применяются сами
```

Во втором окне терминала, один раз:

```powershell
docker compose exec api python -m app.database.seed    # администратор + стартовые категории
```

Готово: документация API на http://localhost:8000/api/docs. Для проверки войдите через `POST /api/auth/login`,
скопируйте `accessToken` и вставьте его в кнопку **Authorize**.

Полезные команды: `docker compose up -d` (в фоне), `docker compose logs -f api` (логи), `docker compose down` (остановить),
`docker compose down -v` (остановить и **стереть базу**).
Код из папки `app/` подхватывается без пересборки (автоперезапуск). Пересобирать образ нужно только при смене `requirements.txt`.

## Миграции базы

Начальная миграция уже есть (`app/database/migrations/versions/0001_initial.py`). После изменения моделей:

```powershell
docker compose exec api alembic revision --autogenerate -m "что изменили"
docker compose exec api alembic upgrade head       # на старте контейнера выполняется автоматически
```

Новый файл появится в `app/database/migrations/versions/`. Проверьте его глазами и закоммитьте.

## Запуск без Docker для API (по желанию)

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements-dev.txt
docker compose up -d db                    # база всё равно в Docker; в .env должно быть DB_HOST=localhost
alembic upgrade head
python -m app.database.seed
uvicorn app.main:app --reload
```

## Тесты

```powershell
pip install -r requirements-dev.txt
pytest
```

Тесты используют SQLite в памяти, поэтому ни Docker, ни PostgreSQL для них не нужны.

## API

Все маршруты имеют префикс `/api`. JSON-поля в camelCase (`coverImageUrl`, `publishedAt`). Ошибки приходят как `{"detail": ...}`.

### Публичные (для сайта)
| Метод | Путь | Описание |
|---|---|---|
| GET | `/news?page&limit&search&category` | Список опубликованных новостей (без текста), новые сверху |
| GET | `/news/{slug}` | Одна новость с текстом |
| GET | `/categories` | Список категорий |

### Админка (заголовок `Authorization: Bearer <token>`)
| Метод | Путь | Описание |
|---|---|---|
| POST | `/auth/login` | `{email, password}` → `{accessToken, user}` (лимит 5 попыток в минуту с одного IP) |
| GET | `/auth/me` | Текущий пользователь |
| GET | `/admin/news?status&search&category&page&limit` | Все новости, включая черновики |
| GET | `/admin/news/{id}` | Новость для редактирования |
| POST | `/admin/news` | Создать (по умолчанию черновик) |
| PATCH | `/admin/news/{id}` | Изменить (достаточно передать изменённые поля) |
| POST | `/admin/news/{id}/publish` · `/unpublish` | Опубликовать / снять с публикации |
| DELETE | `/admin/news/{id}` | Удалить |
| POST/PATCH/DELETE | `/admin/categories[/{id}]` | Категории |
| POST | `/admin/media` | Загрузка картинки (`multipart`, поле `file`; JPEG/PNG/WebP, до 5 МБ) |
| GET/DELETE | `/admin/media[/{id}]` | Список / удаление файлов |
| GET/POST/PATCH/DELETE | `/admin/users[/{id}]` | Пользователи (только роль `admin`) |

Как редактор выкладывает новость: загружает обложку через `POST /admin/media`, подставляет полученный `url`
в `coverImageUrl` и вызывает `POST /admin/news` со `status: "published"`. Если указать `publishedAt` в будущем,
новость появится на сайте в это время. Файлы доступны по `GET /uploads/<имя>` (без префикса `/api`).

## Роли
- `admin`: всё, включая управление пользователями.
- `editor`: новости, категории, картинки.

Закрытые маршруты защищены зависимостью `require_staff` / `require_admin` на уровне роутера (`app/common/deps.py`).
Новый публичный маршрут делается обычным роутером без этой зависимости.

## Что решено «по умолчанию» и стоит обсудить с командой
1. **Формат текста новости** (`content`): сейчас просто текст. Если фронт отдаёт HTML, добавьте очистку (например, `nh3`) при сохранении, иначе в новость можно подсунуть вредный скрипт. Если Markdown, рендерите на фронте.
2. **Хранение картинок**: локальная папка `uploads/` (в Docker это отдельный том). Для продакшена на нескольких серверах нужен S3-совместимый storage.
3. **Токены**: только access-токен на 1 час (`JWT_EXPIRES_MINUTES`), refresh-токена нет.
4. **Регистрации посетителей нет**: учётные записи создаёт администратор.
5. **Лимит попыток входа** считается по IP. За обратным прокси (nginx) нужно настроить передачу реального IP.

## Идеи на следующий шаг
Модуль `events` (афиша), refresh-токены, линтер (ruff), CI с запуском `pytest`, production-вариант `docker-compose` без `--reload` и без проброса порта БД.
