import re
from datetime import datetime, timezone
from typing import Callable

TRANSLIT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e", "ж": "zh", "з": "z",
    "и": "i", "й": "y", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r",
    "с": "s", "т": "t", "у": "u", "ф": "f", "х": "kh", "ц": "ts", "ч": "ch", "ш": "sh",
    "щ": "shch", "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "yu", "я": "ya",
}


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def ensure_utc(value: datetime) -> datetime:
    """Дата без часового пояса считается UTC."""
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


def slugify(text: str) -> str:
    """«Открытие летнего сезона!» -> «otkrytie-letnego-sezona»"""
    transliterated = "".join(TRANSLIT.get(ch, ch) for ch in text.lower())
    slug = re.sub(r"[^a-z0-9]+", "-", transliterated).strip("-")[:80].strip("-")
    return slug or "item"


def generate_unique_slug(base: str, exists: Callable[[str], bool]) -> str:
    """Подбирает свободный slug: base, base-2, base-3 ..."""
    root = slugify(base)
    candidate = root
    counter = 2
    while exists(candidate):
        candidate = f"{root}-{counter}"
        counter += 1
    return candidate
