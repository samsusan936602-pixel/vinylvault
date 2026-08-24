# VinylVault Storefront Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the homepage and global navigation into a rough, editorial record-store storefront while preserving the current catalogue, routes, shopping flow, static export, and accessible interactions.

**Architecture:** Keep all data flow and client state intact. Introduce a small set of archive/editorial presentation primitives in `globals.css`, apply them only to the shared navbar and homepage sections, and give the homepage product shelf an explicit `archive` card variant so Shop and product-detail cards retain their existing visual contract. No new packages, assets, routes, or client-side fetches are required.

**Tech Stack:** Next.js 16.2 static export, React 19 JSX, Tailwind CSS 3.4, local WebP catalogue images, pytest source/audit checks, Playwright browser validation.

---

## Guardrails

- Preserve 95 products, 285 local WebP images, `output: 'export'`, current URLs, cart/auth/localStorage behaviour, and all existing calls to `useCart`, `useToast`, and `useAuth`.
- Keep the existing hero copy and calls to action; use layout, hierarchy, and typography rather than replacing marketing claims.
- Preserve the Navbar skip link, disclosure behaviour, cart count, account link, keyboard controls, and mobile close/navigation behaviour.
- The worktree is already dirty and contains untracked project files. Do **not** stage, reset, delete, or commit unrelated work. Use `git diff -- <listed files>` as the checkpoint; create a commit only after the owner supplies a clean/isolated base.
- Every modified presentation component must work at 1440×900, 768×1024, 390×844, and 360×800 without horizontal overflow or hover-only essential content.

## Task 1: Add a focused redesign regression contract

**Files:**
- Create: `scraper/tests/test_storefront_redesign.py`

- [ ] Write the failing source-level contract before changing JSX/CSS. It should protect the design boundaries rather than pixel values: archive primitives exist, the mobile menu is explicitly structured, Best Sellers requests the archive product-card variant, and the default card remains available.

```python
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
```

- [ ] Run the test and confirm it fails for the intended missing markers.

Run: `python -m pytest scraper/tests/test_storefront_redesign.py -q`

**Checkpoint:** No commit in the dirty worktree. Record `git status --short` and `git diff -- scraper/tests/test_storefront_redesign.py`.

## Task 2: Establish archive/editorial CSS primitives without changing application state

**Files:**
- Modify: `src/app/globals.css`

- [ ] Add scoped primitives for the ink/paper/brass record-store language: `archive-kicker`, `archive-rule`, `archive-display`, `archive-surface`, and `archive-button`. Use existing theme variables (`--cream`, `--ink`, `--gold`, `--walnut`) rather than introducing a second palette.
- [ ] Add `record-nav` and `record-nav-mobile` styles that provide rules, clear focus states, non-pill icon controls, and an ink mobile panel. Keep all styling under explicit classes; do not restyle generic inputs or every `button` in the application.
- [ ] Add homepage-only patterns: `archive-hero`, `archive-values`, `archive-category-grid`, `archive-category-card`, `archive-shelf`, `archive-gallery`, and `archive-newsletter`.
- [ ] Implement product-card modifier styles under `.product-card--archive` only. The unmodified `.product-card` must retain its existing Shop-page appearance.
- [ ] Include responsive rules so the editorial split collapses below `lg`, category copy is visible without hover, and 360px has no forced minimum width.

Representative CSS shape:

```css
.archive-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-bebas), sans-serif;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.archive-kicker::before { content: ""; width: 2.5rem; height: 1px; background: currentColor; }
.product-card--archive { border-radius: 0; background: var(--cream); box-shadow: 7px 7px 0 rgba(26,20,16,.14); }
.record-nav-mobile { background: var(--ink); color: var(--cream); }
```

- [ ] Run the full existing source/audit suite affected by CSS and component contracts.

Run: `python -m pytest scraper/tests -q`

**Checkpoint:** Inspect `git diff -- src/app/globals.css scraper/tests/test_storefront_redesign.py` for unintended global selector changes.

## Task 3: Recompose global navigation while retaining every interaction

**Files:**
- Modify: `src/components/layout/Navbar.js`

- [ ] Preserve component state (`scrolled`, `mobileOpen`, `shopOpen`), event listeners, cart count, links, aria labels, skip link, and escape/close logic exactly as functional dependencies.
- [ ] Apply `record-nav` to the header and create an editorial masthead: compact wordmark treatment, brass baseline, plain square/line icon controls, and a clear active/hover state. Do not change href targets or remove the Shop dropdown.
- [ ] Replace the mobile menu’s flat presentation with a numbered, large-type list using `record-nav-mobile`. Keep every existing primary link plus Shop category links, and close the menu on navigation exactly as it does today.
- [ ] Preserve the already-fixed narrow layout classes: `px-3 sm:px-6` on the header wrapper and `gap-1 sm:gap-4` on the action group.

Representative JSX shape (preserve existing links and handlers):

```jsx
<header className={`record-nav fixed inset-x-0 top-0 z-50 ${scrolled ? 'record-nav--scrolled' : ''}`}>
  ...
  <nav className="hidden lg:flex record-nav__links" aria-label="Primary navigation">
    {NAV_ITEMS.map((item, index) => (
      <Link key={item.href} className="record-nav__link" href={item.href}>
        <span aria-hidden="true">0{index + 1}</span>{item.label}
      </Link>
    ))}
  </nav>
  ...
</header>
```

- [ ] Verify keyboard traversal, skip-link visibility, dropdown open/close, cart count, and the hamburger at 360px manually before progressing.

Run: `python -m pytest scraper/tests/test_navbar_mobile.py scraper/tests/test_storefront_redesign.py -q`

**Checkpoint:** Review only `src/components/layout/Navbar.js` diff; no commit in the existing dirty worktree.

## Task 4: Rebuild the hero and service strip as the editorial opening spread

**Files:**
- Modify: `src/components/home/Hero.js`
- Modify: `src/components/home/ValuesBar.js`

- [ ] Keep hero text, both CTA hrefs, current local product image source, and decorative vinyl concept. Rebuild the layout under `archive-hero`: a paper/ink text column, a vertical brass rule, and a deliberately offset image/disc composition. Mark purely decorative rules and disc flourishes `aria-hidden="true"`.
- [ ] Use the existing hero eyebrow as the catalogue label through `archive-kicker`; do not add unsupported promotional claims.
- [ ] Keep the hero readable and CTA buttons reachable in the first scroll length at desktop; stack copy before imagery on narrow screens.
- [ ] Convert `ValuesBar` into the thin numbered catalogue/service strip. Retain all four existing titles, descriptions, and icons; descriptions must remain visually available on touch devices.

Representative hero structure:

```jsx
<section className="archive-hero">
  <div className="archive-hero__copy">
    <p className="archive-kicker">{/* existing eyebrow text */}</p>
    <h1 className="archive-display">{/* existing heading */}</h1>
    <div className="archive-hero__actions">{/* existing CTA links */}</div>
  </div>
  <div className="archive-rule archive-rule--vertical" aria-hidden="true" />
  <div className="archive-hero__art">{/* existing image and vinyl disc */}</div>
</section>
```

- [ ] Run the focused test suite and inspect the homepage at 1440×900 and 390×844.

Run: `python -m pytest scraper/tests/test_storefront_redesign.py -q`

**Checkpoint:** `git diff -- src/components/home/Hero.js src/components/home/ValuesBar.js` contains no changed copy, links, or image paths beyond presentation wrappers/classes.

## Task 5: Turn category discovery into a visible asymmetrical catalogue

**Files:**
- Modify: `src/components/home/CategoryGrid.js`

- [ ] Preserve all four category records, links, image paths, heading text, and descriptions.
- [ ] Replace the identical four-card grid with `archive-category-grid`: one lead category at a wider span and three supporting cards. Use `first:`/index classes or an explicit `featured` class without duplicating data.
- [ ] Keep each card’s title and description visible by default, with hover/focus motion as enhancement only. Make the full card link target retain an accessible label.
- [ ] Collapse to a single clear reading column on 390px/360px; do not crop labels or rely on desktop `group-hover` to reveal copy.

Representative mapping:

```jsx
{CATS.map((category, index) => (
  <Link
    key={category.slug}
    href={`/category/${category.slug}`}
    className={`archive-category-card ${index === 0 ? 'archive-category-card--lead' : ''}`}
  >
    <Image ... />
    <div className="archive-category-card__copy">
      <p className="archive-kicker">{category.label}</p>
      <span>{category.description}</span>
    </div>
  </Link>
))}
```

- [ ] Run the focused contract and test that every category link is still rendered from the original collection.

Run: `python -m pytest scraper/tests/test_storefront_redesign.py -q`

**Checkpoint:** Check `git diff -- src/components/home/CategoryGrid.js` and confirm only structural/class changes were made.

## Task 6: Introduce a safe archive product-card variant and use it on Best Sellers

**Files:**
- Modify: `src/components/product/ProductCard.js`
- Modify: `src/components/home/BestSellers.js`

- [ ] Extend `ProductCard` with a backwards-compatible prop: `variant = 'default'`.
- [ ] Compose the existing root card class so existing callers remain unchanged and Best Sellers can opt in:

```jsx
export default function ProductCard({ product, variant = 'default' }) {
  ...
  return <article className={`product-card product-card--${variant}`}>
```

- [ ] Do not alter stock handling, product hrefs, quick-add behaviour, variant passed to `addItem`, prices, badges, `Image` props, toast messages, or card keyboard access.
- [ ] In `BestSellers`, retain `products.map` and pass `<ProductCard product={product} variant="archive" />` inside an `archive-shelf` layout with an editorial heading/rule. Keep the View All link and href.
- [ ] Ensure the archive shelf supports 2 columns on small screens and 4 at desktop without shrinking product information below legibility.

- [ ] Run existing product and design tests; manually quick-add an in-stock item and confirm no cart regression.

Run: `python -m pytest scraper/tests -q`

**Checkpoint:** Inspect `git diff -- src/components/product/ProductCard.js src/components/home/BestSellers.js`; the default ProductCard API remains compatible.

## Task 7: Finish the lower homepage as alternating paper-and-ink editorial panels

**Files:**
- Modify: `src/components/home/BrandStory.js`
- Modify: `src/components/home/Gallery.js`
- Modify: `src/components/home/Newsletter.js`

- [ ] Preserve all existing text, CTA links, image arrays, alt text, and newsletter submit/error/success logic.
- [ ] Make Brand Story a strong ink/paper split panel with square/off-set imagery and an `archive-kicker`, without changing any route behaviour.
- [ ] Convert Gallery to a contact-sheet composition with varied spans/aspect ratios while keeping every image in the source array. Captions/alt context must be available without hover.
- [ ] Convert Newsletter to an ink subscription desk: retain the existing `<form>`, labels, input type/required rules, disabled/submitting handling, and feedback output. Maintain a visible focus ring against the dark surface.

Representative newsletter preservation:

```jsx
<section className="archive-newsletter">
  <div className="archive-newsletter__inner">
    <p className="archive-kicker">{/* existing eyebrow */}</p>
    <form onSubmit={handleSubmit} className="archive-newsletter__form">
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" required ... />
      <button type="submit" disabled={loading}>{/* existing label */}</button>
    </form>
  </div>
</section>
```

- [ ] Run the focused contract and inspect homepage sections at desktop/tablet/mobile.

Run: `python -m pytest scraper/tests/test_storefront_redesign.py -q`

**Checkpoint:** `git diff -- src/components/home/BrandStory.js src/components/home/Gallery.js src/components/home/Newsletter.js` shows presentation-only changes around existing behaviour.

## Task 8: Full regression, static export, and browser journey validation

**Files:**
- Modify only if defects are discovered in Tasks 1–7.

- [ ] Start the dev server with `npm run dev -- --port 3004` and use `http://localhost:3004` (not `127.0.0.1`) for Next 16 HMR validation.
- [ ] At each viewport (1440×900, 768×1024, 390×844, 360×800), inspect the new nav and homepage for overflow, clipped navigation, contrast/focus visibility, missing images, and unintended layout shifts.
- [ ] Walk the existing commerce path: Home → Shop → search/filter → product → variant → cart → invalid checkout → valid demo checkout → confirmation. Also verify empty cart, no-results, out-of-stock item, invalid form, and direct confirmation-without-order.
- [ ] Monitor browser console and network requests. Resolve application errors and 404s before completion; distinguish the known `127.0.0.1` HMR origin warning from app failures by validating on `localhost`.
- [ ] Run every required project verification command after the final code state:

```powershell
python -m pytest scraper\tests -q
npm run verify:sitemap
npm run audit
npm run build
npm audit --omit=dev
rg -n "\.jpg|picsum\.photos" src public scraper
rg -n "\.jpg" out -g "*.html"
rg -n 'href="#' src
```

- [ ] Confirm expected output: pytest passes, sitemap contains 126 URLs / 95 products, build completes, audit reports zero production dependency vulnerabilities, and JPG/hash scan results contain only previously accepted migration/test references and the skip link.

**Checkpoint:** Summarize changed files, test output, browser viewport findings, and any consciously retained warnings. Do not stage or commit in this dirty worktree.

## Review Checklist

- [ ] All design-spec scope items (global nav, hero, values, categories, best sellers, story, gallery, newsletter) have a corresponding task.
- [ ] Product data/image counts and all shopping behaviours remain untouched.
- [ ] `ProductCard` default callers stay compatible through its default variant.
- [ ] Essential content is not hidden behind hover; mobile layouts have no overflow at 360px.
- [ ] Final validation covers static export, dependency audit, source audits, and the specified user journey.
