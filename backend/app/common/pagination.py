import math
from typing import Any, Sequence

from fastapi import Query


class PageParams:
    """Зависимость: ?page=1&limit=10 (limit не больше 50)."""

    def __init__(self, page: int = Query(1, ge=1), limit: int = Query(10, ge=1, le=50)):
        self.page = page
        self.limit = limit

    @property
    def offset(self) -> int:
        return (self.page - 1) * self.limit


def make_page(items: Sequence[Any], total: int, params: PageParams) -> dict:
    return {
        "items": list(items),
        "meta": {
            "page": params.page,
            "limit": params.limit,
            "total": total,
            "total_pages": max(1, math.ceil(total / params.limit)),
        },
    }
