
"""Импорт всех моделей в одном месте: нужен Alembic, чтобы увидеть все таблицы."""

from app.modules.categories.models import Category  # noqa: F401
from app.modules.events.models import Event  # noqa: F401
from app.modules.media.models import Media  # noqa: F401
from app.modules.news.models import News  # noqa: F401
from app.modules.users.models import User  # noqa: F401
from app.modules.attractions.models import Attraction  # noqa: F401