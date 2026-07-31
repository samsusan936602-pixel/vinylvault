from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]


def source(path):
    return (ROOT / path).read_text(encoding="utf-8")


def test_homepage_uses_archive_sections_and_card_variant():
    assert "archive-hero" in source("src/components/home/Hero.js")
    assert "archive-category-grid" in source("src/components/home/CategoryGrid.js")
    assert 'variant="archive"' in source("src/components/home/BestSellers.js")
    assert "product-card--${variant}" in source("src/components/product/ProductCard.js")


def test_navbar_keeps_compact_mobile_structure():
    navbar = source("src/components/layout/Navbar.js")
    assert "record-nav" in navbar
    assert "record-nav-mobile" in navbar
    assert "px-3 sm:px-6" in navbar
    assert "h-[calc(100dvh-72px)]" in navbar


def test_next_16_dynamic_pages_await_params():
    product = source("src/app/product/[id]/page.js")
    category = source("src/app/category/[cat]/page.js")
    learn = source("src/app/learn/[slug]/page.js")

    assert "async function generateMetadata({ params })" in product
    assert "export default async function ProductPage({ params })" in product
    assert "const { id } = await params;" in product
    assert "params.id" not in product

    assert "async function generateMetadata({ params })" in category
    assert "export default async function CategoryPage({ params })" in category
    assert "const { cat } = await params;" in category
    assert "params.cat" not in category

    assert "async function generateMetadata({ params })" in learn
    assert "export default async function ArticlePage({ params })" in learn
    assert "const { slug } = await params;" in learn
    assert "params.slug" not in learn


def test_footer_payment_icons_wrap_on_narrow_viewports():
    footer = source("src/components/layout/Footer.js")
    payment_marks = source("src/components/ui/PaymentMarks.js")
    assert "max-w-full flex-wrap" in footer
    assert "PaymentMarks" in footer
    assert "from 'simple-icons'" in payment_marks
    assert "flex flex-wrap items-center gap-2" in payment_marks
