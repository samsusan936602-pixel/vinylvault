# VinylVault WebP, Dynamic Sitemap, and Legacy Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Back up and replace all 285 product JPGs with validated WebP files, generate a complete build-time sitemap, and remove the 13 obsolete root HTML files.

**Architecture:** A reusable Pillow migration utility owns backup, staged conversion, validation, JSON replacement, and post-success JPG deletion. A Next.js metadata route builds sitemap data from the existing catalog and constants; standalone audit scripts verify generated assets and build output. Destructive steps run only after an external ZIP backup passes CRC, entry-count, and SHA-256 checks.

**Tech Stack:** Python 3 + Pillow + unittest, Next.js 14 App Router metadata routes, Node.js verification script, PowerShell, Git.

---

## File Map

- Create `scraper/convert_images_to_webp.py`: guarded backup and WebP migration CLI.
- Create `scraper/tests/test_convert_images_to_webp.py`: success and failure-safety tests.
- Create `scraper/requirements.txt`: reproducible Pillow tooling dependency.
- Create `src/app/sitemap.js`: build-time sitemap metadata route.
- Create `scripts/verify-sitemap.mjs`: validates the exported sitemap against the catalog.
- Modify `package.json`: add image migration, sitemap verification, and audit commands.
- Replace `scraper/final_audit.py`: audit the Next.js/WebP architecture instead of legacy HTML.
- Modify `AGENTS.md`: document WebP assets, generated sitemap, backup, and current commands.
- Modify `public/data/products.json`: switch all 285 image paths from `.jpg` to `.webp`.
- Delete `public/sitemap.xml`, root `sitemap.xml`, and 13 root legacy HTML files.
- Generate `public/images/products/*.webp`; delete `public/images/products/*.jpg` after validation.

### Task 1: Build and test the guarded image migration

**Files:**
- Create: `scraper/tests/test_convert_images_to_webp.py`
- Create: `scraper/convert_images_to_webp.py`
- Create: `scraper/requirements.txt`

- [ ] **Step 1: Write the failing migration tests**

Create a `unittest` suite that builds a temporary catalog with four 800×800 JPEGs and asserts:

```python
class MigrationTests(unittest.TestCase):
    def test_success_creates_verified_backup_and_replaces_images(self):
        result = run_migration(self.repo, self.backups, expected_count=4, stamp="20260728-120000")
        self.assertEqual(result["converted"], 4)
        self.assertTrue(result["backup"].exists())
        self.assertTrue(result["backup_sha256"].exists())
        self.assertEqual(list(self.image_dir.glob("*.jpg")), [])
        self.assertEqual(len(list(self.image_dir.glob("*.webp"))), 4)
        with zipfile.ZipFile(result["backup"]) as archive:
            self.assertIsNone(archive.testzip())
            self.assertEqual(len(archive.namelist()), 6)
            backed_up = json.loads(archive.read("public/data/products.json"))
            self.assertTrue(all(path.endswith(".jpg") for product in backed_up for path in product["images"]))
        migrated = json.loads(self.catalog.read_text(encoding="utf-8"))
        self.assertTrue(all(path.endswith(".webp") for product in migrated for path in product["images"]))

    def test_failed_conversion_preserves_json_and_jpgs(self):
        (self.image_dir / "VV-001-1.jpg").write_bytes(b"not-an-image")
        original_json = self.catalog.read_bytes()
        with self.assertRaises(MigrationError):
            run_migration(self.repo, self.backups, expected_count=4, stamp="20260728-120001")
        self.assertEqual(self.catalog.read_bytes(), original_json)
        self.assertEqual(len(list(self.image_dir.glob("*.jpg"))), 4)
        self.assertEqual(list(self.image_dir.glob("*.webp")), [])
```

- [ ] **Step 2: Run the tests and confirm the expected failure**

Run:

```powershell
python -m unittest scraper.tests.test_convert_images_to_webp -v
```

Expected: `ModuleNotFoundError: No module named 'scraper.convert_images_to_webp'`.

- [ ] **Step 3: Implement the migration utility**

Implement these exact public interfaces:

- `sha256_file(path: Path) -> str` returns the lowercase hexadecimal SHA-256 for one file.
- `load_catalog(repo_root: Path) -> tuple[Path, list[dict]]` reads `public/data/products.json`.
- `collect_jpg_sources(repo_root: Path, products: list[dict], expected_count: int) -> list[tuple[Path, str]]` returns validated filesystem/public-path pairs.
- `create_backup(repo_root: Path, backup_root: Path, sources, catalog_path: Path, stamp: str | None = None) -> tuple[Path, Path]` returns the verified ZIP and its SHA sidecar.
- `convert_catalog(repo_root: Path, products: list[dict], sources, catalog_path: Path, quality: int = 82, method: int = 6) -> int` returns the number converted.
- `run_migration(repo_root: Path, backup_root: Path, expected_count: int = 285, stamp: str | None = None) -> dict` orchestrates the backup gate and conversion.

The implementation must:

```python
with tempfile.TemporaryDirectory(prefix="vinylvault-webp-") as temp:
    staging = Path(temp)
    for source_path, public_path in sources:
        target = staging / f"{source_path.stem}.webp"
        with Image.open(source_path) as image:
            image.convert("RGB").save(target, "WEBP", quality=quality, method=method)
        with Image.open(target) as result:
            if result.format != "WEBP" or result.size != (800, 800):
                raise MigrationError(f"Invalid WebP output: {target.name}")
```

Only after every staged image passes validation may it copy WebPs into `public/images/products`, atomically replace `products.json`, verify every new reference, and unlink the original JPG sources. The ZIP must contain 285 JPGs, the original JSON, and `SHA256SUMS.txt`; `ZipFile.testzip()` must return `None`, and a `.zip.sha256.txt` sidecar must record the archive hash.

- [ ] **Step 4: Add the tooling dependency**

Create:

```text
Pillow>=12.0,<13
```

- [ ] **Step 5: Run tests until both safety scenarios pass**

Run:

```powershell
python -m unittest scraper.tests.test_convert_images_to_webp -v
```

Expected: both named tests report `ok` and the unittest summary ends with `OK`.

- [ ] **Step 6: Commit the tested migration utility**

```powershell
git add -- scraper/convert_images_to_webp.py scraper/tests/test_convert_images_to_webp.py scraper/requirements.txt
git commit -m "feat: add guarded webp migration"
```

### Task 2: Back up and migrate the real catalog

**Files:**
- Modify: `public/data/products.json`
- Generate: `public/images/products/VV-001-1.webp` through `VV-095-3.webp`
- Delete after validation: `public/images/products/*.jpg`
- Create outside repository: `E:\web\web28-backups\vinylvault-product-jpg-*.zip`

- [ ] **Step 1: Capture the pre-migration invariant**

Run:

```powershell
python -c "import json; from pathlib import Path; p=json.loads(Path('public/data/products.json').read_text(encoding='utf-8')); refs=[x for item in p for x in item['images']]; files=list(Path('public/images/products').glob('*.jpg')); assert len(p)==95 and len(refs)==285 and len(set(refs))==285 and len(files)==285; print('PRECHECK PASS')"
```

Expected: `PRECHECK PASS`.

- [ ] **Step 2: Execute the guarded migration**

Run:

```powershell
python scraper/convert_images_to_webp.py
```

Expected: output names the external ZIP and sidecar, reports `Converted: 285`, `WebP: 285`, and `JPG remaining: 0`.

- [ ] **Step 3: Independently verify the backup**

Run a read-only Python check that opens the reported ZIP, requires `testzip() is None`, exactly 287 entries, 285 `.jpg` entries, one `products.json`, and one `SHA256SUMS.txt`; compare the archive hash with the sidecar.

- [ ] **Step 4: Independently verify the migrated catalog**

Run a Pillow check requiring 285 unique `.webp` references, 285 existing files, zero product JPGs, and every WebP to decode as 800×800 `WEBP`.

- [ ] **Step 5: Commit generated catalog assets**

```powershell
git add -- public/data/products.json public/images/products
git commit -m "chore: convert product images to webp"
```

### Task 3: Add and verify the dynamic sitemap

**Files:**
- Create: `scripts/verify-sitemap.mjs`
- Create: `src/app/sitemap.js`
- Modify: `package.json`
- Delete: `public/sitemap.xml`
- Delete: `sitemap.xml`

- [ ] **Step 1: Add a failing exported-sitemap verifier**

The verifier must build the expected set from 4 core paths, catalog categories, 12 policy slugs, 9 article slugs, and all product IDs:

```javascript
const expectedPaths = [
  '/', '/shop/', '/about/', '/learn/',
  ...categories.map((slug) => `/category/${slug}/`),
  ...policySlugs.map((slug) => `/policies/${slug}/`),
  ...articleSlugs.map((slug) => `/learn/${slug}/`),
  ...products.map(({ id }) => `/product/${id}/`),
];
```

Parse every `<loc>` from `out/sitemap.xml` and fail unless the actual and expected unique URL sets are identical, total 126, all 95 product URLs exist, no URL includes `.html`, and excluded routes are absent.

- [ ] **Step 2: Prove the current static sitemap fails**

Run:

```powershell
npm run build
node scripts/verify-sitemap.mjs
```

Expected: verifier exits nonzero because the existing sitemap contains 22 legacy `.html` URLs and no product URLs.

- [ ] **Step 3: Implement the metadata route**

Create `src/app/sitemap.js`:

```javascript
import { getAllProducts } from '@/lib/products';
import { COMPANY, CATEGORIES, POLICY_PAGES, LEARN_ARTICLES } from '@/lib/constants';

const url = (path) => `${COMPANY.website}${path}`;

export default function sitemap() {
  const products = getAllProducts();
  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url('/shop/'), changeFrequency: 'daily', priority: 0.9 },
    { url: url('/about/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/learn/'), changeFrequency: 'weekly', priority: 0.7 },
    ...CATEGORIES.map(({ slug }) => ({
      url: url(`/category/${slug}/`),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...POLICY_PAGES.map(({ slug }) => ({
      url: url(`/policies/${slug}/`),
      changeFrequency: 'monthly',
      priority: slug === 'contact' || slug === 'faq' ? 0.5 : 0.3,
    })),
    ...LEARN_ARTICLES.map(({ slug }) => ({
      url: url(`/learn/${slug}/`),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    ...products.map(({ id }) => ({
      url: url(`/product/${id}/`),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ];
}
```

- [ ] **Step 4: Remove the two static sitemap sources**

Delete `public/sitemap.xml` and root `sitemap.xml`. Keep `public/robots.txt` unchanged because it already references the canonical sitemap URL.

- [ ] **Step 5: Add repeatable package commands**

Add:

```json
"images:webp": "python scraper/convert_images_to_webp.py",
"verify:sitemap": "node scripts/verify-sitemap.mjs",
"audit": "python scraper/final_audit.py"
```

- [ ] **Step 6: Build and verify the generated sitemap**

Run:

```powershell
npm run build
npm run verify:sitemap
```

Expected: build succeeds and verifier reports `SITEMAP PASS: 126 URLs (95 products)`.

- [ ] **Step 7: Commit sitemap changes**

```powershell
git add -- src/app/sitemap.js scripts/verify-sitemap.mjs package.json
git commit -m "feat: generate complete product sitemap"
```

### Task 4: Remove legacy HTML and modernize the audit

**Files:**
- Delete: 13 root `*.html` files named in the design spec
- Replace: `scraper/final_audit.py`
- Modify: `AGENTS.md`

- [ ] **Step 1: Record the exact deletion targets**

Resolve each target to an absolute path under `E:\web\web28`, assert there are exactly 13 files, and assert no target is inside `policies/`.

- [ ] **Step 2: Delete only the approved root HTML files**

Delete:

```text
404.html
about.html
account.html
cart.html
category.html
checkout.html
index.html
learn-article.html
learn.html
login.html
product.html
register.html
shop.html
```

- [ ] **Step 3: Replace the legacy final audit**

The new `scraper/final_audit.py` must return a nonzero exit code on failure and verify:

```python
checks = {
    "products": len(products) == 95,
    "unique_refs": len(image_refs) == len(set(image_refs)) == 285,
    "webp_refs": all(ref.endswith(".webp") for ref in image_refs),
    "webp_files": len(webp_files) == 285,
    "jpg_files": len(jpg_files) == 0,
    "root_html": len(root_html) == 0,
    "policy_pages": len(policy_pages) == 12,
    "payment_icons": len(payment_icons) == 7,
    "dynamic_sitemap_source": (BASE / "src/app/sitemap.js").exists(),
    "no_static_sitemaps": not (BASE / "public/sitemap.xml").exists() and not (BASE / "sitemap.xml").exists(),
}
```

Use Pillow to decode all product WebPs and `xml.etree.ElementTree` to validate `out/sitemap.xml` after the build.

- [ ] **Step 4: Update AGENTS.md**

Change JPG references to WebP, document `scraper/convert_images_to_webp.py`, the external backup policy, `src/app/sitemap.js`, 126 sitemap URLs, removal of the 13 root HTML files, and the current audit commands. Remove the completed items from Known Limitations and Next Steps.

- [ ] **Step 5: Verify deletion and audit behavior**

Run:

```powershell
$rootHtml = @(Get-ChildItem -LiteralPath E:\web\web28 -File -Filter *.html)
$policyHtml = @(Get-ChildItem -LiteralPath E:\web\web28\policies -File -Filter *.html)
"root_html=$($rootHtml.Count) policy_html=$($policyHtml.Count)"
python scraper/final_audit.py
```

Expected: `root_html=0 policy_html=12` and all audit checks pass.

- [ ] **Step 6: Commit cleanup and documentation**

```powershell
git add -- AGENTS.md scraper/final_audit.py
git commit -m "chore: remove legacy html and refresh audit"
```

### Task 5: Final regression verification

**Files:**
- Verify all changed and generated files.

- [ ] **Step 1: Run unit tests**

```powershell
python -m unittest discover -s scraper/tests -v
```

Expected: all tests pass.

- [ ] **Step 2: Run a clean production build**

```powershell
npm run build
```

Expected: exit code 0, static export completes, `/sitemap.xml` is generated, and all 95 product pages are pre-rendered.

- [ ] **Step 3: Verify sitemap and project audit**

```powershell
npm run verify:sitemap
npm run audit
```

Expected: sitemap reports 126 unique URLs and final audit reports all checks passed.

- [ ] **Step 4: Report backup and size savings**

Record the external ZIP path and SHA-256, original JPEG bytes, resulting WebP bytes, absolute bytes saved, and percentage reduction.

- [ ] **Step 5: Inspect repository state**

```powershell
git status --short
git log --oneline --decorate -5
```

Expected: no unexpected generated files or unrelated changes; legacy directories intentionally left outside the task remain untouched.
