# VinylVault — Project Handoff Document

## Project Overview

- **Brand:** VinylVault
- **Slogan:** Preserve The Sound. Protect The Collection.
- **Positioning:** Premium Accessories For Vinyl Collectors
- **Company:** VinylVault LLC, 1234 Walnut Street, Suite 200, Denver, Colorado 80202, USA
- **Phone:** +1 (303) 555-0199
- **Email:** support@vinylvault.com
- **Type:** Next.js 14 static-exported e-commerce site with backend API readiness
- **Color Scheme:** Walnut Brown (#4A2C1A) + Deep Black (#1A1410) + Warm Cream (#F5E6D3) + Antique Gold (#C9A961)
- **Fonts:** Playfair Display (headings) + Inter (body) + Bebas Neue (prices)
- **Framework:** Next.js 14.2.5 (App Router, `output: 'export'`)
- **CSS:** Tailwind CSS 3.4
- **Language:** JavaScript (JSX)

---

## Directory Structure

```
E:\web\web28\
├── next.config.js           # output:'export', images:{unoptimized:true}, trailingSlash:true
├── tailwind.config.js       # Theme: colors (walnut/gold/cream/etc) + fonts + animations
├── postcss.config.js        # Tailwind + Autoprefixer
├── package.json             # next/react/react-dom + tailwindcss/autoprefixer/postcss
├── jsconfig.json            # @/ path alias → ./src/
├── .gitignore               # node_modules, .next, out/, Python caches
├── public/                  # Static assets served at root
│   ├── data/
│   │   └── products.json    # 95 products, 285 local images, inStock field
│   ├── images/
│   │   └── products/        # 285 WebP files (VV-001-1.webp ... VV-095-3.webp)
│   ├── icons/
│   │   └── payment/         # 7 SVG icons: visa, mastercard, amex, discover, paypal, applepay, googlepay
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.js               # Root layout (Navbar + Footer + CookieBanner + Providers + OG tags + Organization JSON-LD)
│   │   ├── page.js                 # Homepage (Server Component, reads products.json)
│   │   ├── globals.css             # Tailwind directives + theme vars + component classes + animations
│   │   ├── not-found.js            # 404 page
│   │   ├── sitemap.js               # Build-time sitemap (126 indexable URLs)
│   │   ├── shop/
│   │   │   └── page.js             # Shop page (Server: reads JSON → passes to ShopClient)
│   │   ├── category/
│   │   │   └── [cat]/
│   │   │       └── page.js         # Category page (generateStaticParams for 6 categories)
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       └── page.js         # Product detail (generateStaticParams for 95 products + Product JSON-LD)
│   │   ├── cart/
│   │   │   └── page.js             # Cart page (Client Component, localStorage)
│   │   ├── checkout/
│   │   │   └── page.js             # Checkout (Client, 4-step form + payment SVG icons)
│   │   ├── login/
│   │   │   └── page.js             # Login (Client, AuthContext)
│   │   ├── register/
│   │   │   └── page.js             # Register (Client, AuthContext)
│   │   ├── account/
│   │   │   └── page.js             # Account (Client, orders/profile/addresses tabs)
│   │   ├── about/
│   │   │   └── page.js             # About (Server, static)
│   │   ├── learn/
│   │   │   ├── page.js             # Learn center (Server, 9 article cards)
│   │   │   └── [slug]/
│   │   │       └── page.js         # Article detail (generateStaticParams for 9 articles)
│   │   └── policies/
│   │       ├── shipping/page.js
│   │       ├── returns/page.js     # 7-day return policy
│   │       ├── refund/page.js
│   │       ├── privacy/page.js     # CCPA + CPA + COPPA + CAN-SPAM
│   │       ├── terms/page.js       # Colorado arbitration law
│   │       ├── contact/page.js     # Contact form (Client Component)
│   │       ├── faq/page.js
│   │       ├── accessibility/page.js  # ADA / WCAG 2.1 AA
│   │       ├── cookie-policy/page.js
│   │       ├── warranty/page.js    # 1-year limited warranty
│   │       ├── dmca/page.js
│   │       └── ccpa-notice/page.js # "Do Not Sell My Info"
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.js           # Fixed nav (scroll effect + dropdown + mobile menu + cart count)
│   │   │   ├── Footer.js           # Footer (links + payment SVG icons + CCPA link)
│   │   │   ├── CookieBanner.js     # Cookie consent (localStorage)
│   │   │   └── ScrollToTop.js      # Scroll-to-top button
│   │   ├── home/
│   │   │   ├── Hero.js             # Hero with vinyl disc animation
│   │   │   ├── ValuesBar.js        # 4 value props (free shipping / 7-day returns / etc.)
│   │   │   ├── CategoryGrid.js     # 4 category entrance cards
│   │   │   ├── BestSellers.js      # Best seller product grid
│   │   │   ├── BrandStory.js       # Brand story section
│   │   │   ├── Gallery.js          # Collector setup gallery (6 images)
│   │   │   └── Newsletter.js       # Email subscription form
│   │   ├── product/
│   │   │   ├── ProductCard.js      # Product card (badge + image + price + stock status + quick add)
│   │   │   ├── ProductDetail.js    # Full detail (gallery + variants + qty + tabs + meta + reviews)
│   │   │   └── ProductReviews.js   # Review system (star distribution + review list + mock data)
│   │   ├── shop/
│   │   │   └── ShopClient.js       # Client-side filtering/sorting (category + price + sort)
│   │   ├── policy/
│   │   │   └── PolicyPage.js       # Shared policy page template (title + content + contact box)
│   │   ├── seo/
│   │   │   └── JsonLd.js           # JSON-LD structured data renderer
│   │   └── ui/
│   │       ├── Stars.js            # Star rating display
│   │       ├── Badge.js            # Product badge (best/new/sale)
│   │       └── Spinner.js          # Loading spinner
│   ├── lib/
│   │   ├── products.js             # Server-side: fs.readFileSync products.json, getAllProducts, etc.
│   │   ├── api.js                  # Client-side API layer (USE_MOCK=true, localStorage)
│   │   ├── constants.js            # COMPANY info, CATEGORIES, POLICY_PAGES, LEARN_ARTICLES
│   │   └── utils.js                # Pure utils: sortBy, filterByPrice, formatCategory, renderStars
│   ├── context/
│   │   ├── CartContext.js          # Cart state (items, add, update, remove, clear, count)
│   │   ├── AuthContext.js          # Auth state (user, login, register, logout, requireAuth)
│   │   └── ToastContext.js         # Toast notifications (show message, auto-dismiss)
│   └── hooks/
│       ├── useScrollEffect.js      # Scroll-based callback trigger
│       ├── useAOS.js               # IntersectionObserver scroll animations
│       └── useLocalStorage.js      # localStorage state hook
├── scraper/                        # Python maintenance and audit scripts
│   ├── generate_products.py        # Product data generator (v5)
│   ├── download_images.py          # Download all 285 images locally
│   ├── convert_images_to_webp.py   # Verified backup + JPG-to-WebP migration
│   ├── requirements.txt            # Pillow tooling dependency
│   ├── audit.py                    # Image uniqueness auditor
│   ├── final_audit.py              # Next.js/WebP/sitemap audit
│   └── fix_footers.py              # Footer CCPA link fixer (legacy)
├── AGENTS.md                       # This file
└── docs/superpowers/               # Approved design and implementation plans
```

---

## Architecture Overview

### Rendering Strategy

| Page | Rendering | Data Source |
|------|-----------|-------------|
| `/` (Home) | Server Component | `fs.readFileSync` products.json |
| `/shop` | Server → Client | Server reads JSON, Client filters/sorts |
| `/category/[cat]` | Server (SSG) | `generateStaticParams` → 6 static pages |
| `/product/[id]` | Server (SSG) | `generateStaticParams` → 95 static pages + JSON-LD |
| `/cart` | Client | localStorage (CartContext) |
| `/checkout` | Client | CartContext + form submit |
| `/login`, `/register` | Client | AuthContext + form submit |
| `/account` | Client | AuthContext + API.getOrders() |
| `/about`, `/learn` | Server | Static content |
| `/policies/*` | Server | Static content via PolicyPage template |

### State Management

Three React Context providers wrap the app in `layout.js`:

1. **ToastProvider** — Toast notifications (outermost, no dependencies)
2. **AuthProvider** — User authentication state (login/register/logout)
3. **CartProvider** — Shopping cart state (add/update/remove/clear)

### Data Flow

```
products.json (public/data/)
  ↓ fs.readFileSync (Server Components)
  ↓ fetch('/data/products.json') (Client Components)
  ↓
lib/products.js → getAllProducts(), getProductById(), getBestSellers(), etc.
  ↓
Page Components → pass data as props to Client Components
  ↓
Client Components → useCart(), useAuth(), useToast() for state
```

---

## Product Data

- **Total:** 95 products
- **Images:** 285 local WebP files in `public/images/products/`
- **Image naming:** `{product-id}-{index}.webp` (e.g., `VV-001-1.webp`)
- **Image path in JSON:** `/images/products/VV-001-1.webp`
- **Generator:** `python scraper/generate_products.py`
- **Image downloader:** `python scraper/download_images.py`
- **Output:** `public/data/products.json`

### Category Breakdown

| Category | Count | Price Range | Subcategories |
|----------|-------|-------------|---------------|
| storage | 20 | $14.99–$279.99 | storage-boxes, shelves, dividers |
| cleaning | 20 | $12.99–$89.99 | cleaning-kits, brushes, stylus-care |
| display | 20 | $19.99–$129.99 | stands, frames |
| turntable | 20 | $9.99–$119.99 | setup, cable-org, listening |
| listening-room | 10 | $18.99–$199.99 | furniture, lighting, organization |
| gifts | 5 | $49.99–$129.99 | gift-sets |

### Product JSON Schema

```json
{
  "id": "VV-001",
  "sku": "VV-ST-001",
  "name": "Premium Walnut Record Crate",
  "category": "storage",
  "subcategory": "storage-boxes",
  "price": 89.99,
  "comparePrice": 129.99,
  "description": "Short description.",
  "longDescription": "Longer description with specs.",
  "specs": {
    "material": "Solid Walnut Wood",
    "capacity": "80-100 records",
    "dimensions": "15\" x 13\" x 11\"",
    "weight": "9 lbs"
  },
  "variants": [
    {"name": "Wood Finish", "options": ["Walnut", "Oak", "Black"]}
  ],
  "images": ["/images/products/VV-001-1.webp", "/images/products/VV-001-2.webp", "/images/products/VV-001-3.webp"],
  "sourceUrl": "https://vinylvault.com/product/VV-001",
  "rating": 4.8,
  "reviewCount": 234,
  "badge": "best",
  "inStock": true
}
```

### Inventory Management

- `inStock: true` — Product shows "In Stock" badge, "Add to Cart" enabled
- `inStock: false` — Product shows "Out of Stock" badge, "Add to Cart" disabled
- ~10% of products set to `inStock: false` for demo purposes

### Product Reviews

- `ProductReviews.js` component displays on each product detail page
- Mock data: 4 reviews per product (names, ratings, dates, text)
- Star distribution summary (5-star to 1-star breakdown)
- Reviews stored in `localStorage` key `vv_reviews_{productId}` for user-submitted reviews
- API ready: `GET /products/:id/reviews`, `POST /products/:id/reviews`

---

## Backend API Integration

All client-side API calls go through `src/lib/api.js`. Currently `USE_MOCK = true` returns localStorage data.

### Switching to Live Backend

1. Open `src/lib/api.js`
2. Set `USE_MOCK = false`
3. Update fetch URLs to point to backend
4. Implement these endpoints:

### Expected API Endpoints

```
POST   /auth/login          {email, password} -> {success, user, token}
POST   /auth/register       {name, email, password} -> {success, user, token}
POST   /auth/logout         -> {success}
GET    /auth/profile        -> {user}

GET    /products            ?category=&sort=&min=&max=&q= -> [products]
GET    /products/:id        -> {product}
GET    /categories          -> [categories]
GET    /search?q=           -> [products]
GET    /products/:id/reviews -> [reviews]
POST   /products/:id/reviews {name, rating, title, text} -> {success}

GET    /cart                -> [cartItems]
POST   /cart/add            {productId, qty, variant} -> {success, cart}
PUT    /cart/:itemId        {qty} -> {success, cart}
DELETE /cart/:itemId        -> {success, cart}

POST   /orders              {customer, shipping, items, totals} -> {success, order}
GET    /orders              -> [orders]
GET    /orders/:id          -> {order}

POST   /newsletter/subscribe {email} -> {success}
POST   /contact             {name, email, subject, message} -> {success}
```

### Auth Token

The mock layer stores `vv_token` in localStorage. When `USE_MOCK = false`, the API layer adds `Authorization: Bearer {token}` header.

---

## SEO Features

### JSON-LD Structured Data

- **Homepage** (`layout.js`): Organization schema (name, url, email, phone, address)
- **Product pages** (`product/[id]/page.js`): Product schema (name, image, description, sku, brand, offers, aggregateRating)
- Rendered via `<JsonLd data={schemaObject} />` component

### Open Graph Tags

- `og:title`, `og:description`, `og:type`, `og:url` in `layout.js`
- Per-page `metadata` export for unique titles/descriptions

### Sitemap & Robots

- `src/app/sitemap.js` — build-time metadata route with 126 unique URLs: 95 products, 6 categories, 9 learn articles, 12 policies, and 4 core pages
- `public/robots.txt` — Allow all, disallow cart/checkout/account/js/data

---

## Key Design Decisions

### Return Policy: 7 Days
Return policy is **7 days** from delivery date (NOT 30 days). Consistent across:
- `policies/returns/page.js`
- `policies/refund/page.js`
- `policies/faq/page.js`
- `policies/terms/page.js`
- `checkout/page.js` (agreement checkbox)
- Homepage ValuesBar

### No Vinyl Records Sold
The site sells **accessories only**. No records, music, or audio content. Stated in:
- Footer disclaimer on all pages
- FAQ
- Terms of Service
- About page

### Payment Icons
7 SVG icons in `public/icons/payment/`. Inline SVGs also embedded in Footer and checkout page. Icons: Visa, Mastercard, Amex, Discover, PayPal, Apple Pay, Google Pay.

### Colorado Tax
Checkout calculates 2.9% Colorado state sales tax. Update in `checkout/page.js` if tax rules change.

### Cookie Consent
Cookie banner appears on first visit. Choice stored in `localStorage` key `vv_cookie_consent`.

### Static Export
`next.config.js` uses `output: 'export'` for static HTML generation. All dynamic routes pre-rendered via `generateStaticParams`. No Node.js server required for deployment.

---

## How to Run

### Development

```bash
cd E:\web\web28
npm install
npm run dev
# Open http://localhost:3000
```

### Production Build

```bash
npm run build
# Output in out/ directory
npx serve out
# Open http://localhost:3000
```

### Image Migration & Audit

```bash
python -m pip install -r scraper/requirements.txt
python scraper/convert_images_to_webp.py  # Run only when catalog images are JPG
npm run build
npm run verify:sitemap
npm run audit
```

Before deleting source JPGs, the converter writes a verified ZIP and SHA-256
sidecar to `E:\web\web28-backups\`. The current catalog has already been
converted; restoring the backup is the recovery path for the original JPGs.

---

## Policy Pages Summary

| Page | Key Points |
|------|-----------|
| shipping | Free US shipping over $50, flat $7.99 under, 3-5 business days |
| returns | **7-day** return window, unused + original packaging, RA number required |
| refund | Refund to original payment method, 5-7 business days |
| privacy | CCPA + CPA + COPPA + CAN-SPAM, no data sold, DNT respected |
| terms | Colorado law, binding arbitration, class action waiver |
| contact | Denver address, phone, email, contact form |
| faq | Orders, shipping, returns, products, account, payment |
| accessibility | WCAG 2.1 AA, ADA compliance, keyboard nav, screen reader |
| cookie-policy | 4 cookie types, consent via banner, DNT respected |
| warranty | 1-year limited warranty, manufacturing defects only |
| dmca | DMCA takedown process, designated agent |
| ccpa-notice | California privacy rights, "Do Not Sell My Info" |

---

## File Count Summary

- Next.js pages: 25 (13 main + 12 policies)
- React components: ~25 (layout/home/product/shop/policy/ui/seo)
- Context providers: 3 (Cart/Auth/Toast)
- Custom hooks: 3 (useScrollEffect/useAOS/useLocalStorage)
- Lib modules: 4 (products/api/constants/utils)
- CSS: 1 (globals.css with Tailwind)
- SVG payment icons: 7
- JSON data: 1 (products.json)
- Product images: 285 (local WebP)
- Python scripts: 6 + tests
- Config files: 5 (next/tailwind/postcss/package/jsconfig)
- SEO sources: 2 (`public/robots.txt`, `src/app/sitemap.js`)
- Static export entries: 135 (including generated `/sitemap.xml`)

---

## Known Limitations / TODO

1. **No real payment processing** — Checkout form collects card info but does not process. Integrate Stripe/PayPal SDK.

2. **No real email sending** — Newsletter and contact forms use mock API. Connect to email service (SendGrid/Mailchimp) via backend.

3. **Search is client-side** — `ShopClient.js` filters loaded JSON. For large catalogs, implement server-side search.

4. **Reviews are mock data** — `ProductReviews.js` shows 4 mock reviews per product. No review submission API yet.

5. **No Google Analytics** — Add GA4 tag to `layout.js` `<head>` when ready.

---

## Next Steps

1. **Integrate Stripe payment** — Add Stripe Elements to `checkout/page.js`, create API route for payment intent.

2. **Build backend API** — Implement the endpoints listed above. Node.js/Express or Python/FastAPI recommended.

3. **Add review submission** — Create review form in `ProductReviews.js`, connect to API.

4. **Add Google Analytics 4** — Add GA4 script tag to `layout.js`.
