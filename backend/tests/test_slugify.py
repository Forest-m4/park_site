from app.common.utils import generate_unique_slug, slugify


def test_transliterates_cyrillic():
    assert slugify("Открытие летнего сезона!") == "otkrytie-letnego-sezona"


def test_collapses_special_chars():
    assert slugify("  --Привет,   мир!!  ") == "privet-mir"


def test_fallback_for_empty_result():
    assert slugify("!!!") == "item"


def test_unique_slug_adds_suffix():
    taken = {"news", "news-2"}
    assert generate_unique_slug("News", lambda s: s in taken) == "news-3"
