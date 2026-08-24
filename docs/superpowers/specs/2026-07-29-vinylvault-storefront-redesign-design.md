# VinylVault storefront redesign

## Scope

Redesign the homepage and global navigation only. Preserve all existing
routes, product data, cart/auth behaviour, accessibility work, and static
export configuration. Shop, product, cart, checkout, and policy page layouts
remain structurally unchanged; they inherit only shared navigation and token
changes.

## Direction

**Curated record archive** — a premium vinyl accessories storefront with the
texture and confidence of a beloved independent record shop. It should feel
physical and editorial rather than like a generic product grid: ink-black
surfaces, aged paper, brass rules, oversized specimen typography, catalogue
labels, and deliberately varied image scale.

The visual language is roughened, not messy. Product names, price, stock, and
primary actions stay legible and purchase-focused.

## Design tokens

- Backgrounds: ink black, walnut brown, warm paper, and off-white.
- Accent: antique gold/brass used for rules, labels, and key CTAs rather than
  large gradients.
- Texture: low-opacity paper grain and record-groove detail in static
  decorative layers only; never reduce copy contrast.
- Type: Playfair Display remains the editorial display face; Inter remains the
  functional UI face; Bebas Neue is reserved for price and catalogue-style
  numerals.
- Shape: reduce the current pervasive rounded-card treatment. Use square or
  subtly softened media frames, thin rules, and offset borders.
- Motion: short image drift and line-reveal transitions only. All movement
  must respect `prefers-reduced-motion`.

## Global navigation

- Keep the existing information architecture, cart count, account link,
  accessible shop disclosure, skip link, and mobile menu functionality.
- Desktop navigation becomes a record-shop masthead: a compact wordmark on the
  left, finely spaced uppercase links centred, and a concise utility cluster
  on the right.
- Use a brass bottom rule and a dense ink-on-paper or paper-on-ink treatment
  depending on scroll position. Avoid pill buttons and icon bubbles.
- Keep hit targets at least 40px. At 360px, preserve the compact padding and
  icon spacing that prevents clipping.
- Mobile navigation opens as a full-height ink panel with large numbered links
  and the Shop subcategories indented as a catalogue index.

## Homepage

### Hero

- Replace the generic full-screen hero treatment with a split editorial
  composition: oversized story copy and CTAs on the left; an asymmetrical
  product/collection image crop on the right.
- Add a small catalogue label and a vertical brass rule. The record-disc motif
  becomes a restrained background detail instead of the hero focal point.
- Retain the existing copy and calls to action; no new marketing claims.
- On mobile, stack copy before imagery and retain a visible next-section cue.

### Service strip

- Turn the four value propositions into a horizontal catalogue strip with
  serial numbers, short labels, and brass dividers. It becomes an intentional
  transition between the dark hero and paper content.

### Category collection

- Replace the equal four-card grid with a staggered editorial arrangement:
  one dominant feature card plus three smaller category cards.
- Each item uses a large category number, category label, and an image crop;
  description copy appears without relying on hover so touch users receive the
  same information.

### Product shelf

- Present best sellers as a numbered shelf on aged paper rather than floating
  white cards. Keep `ProductCard` interactions, stock states, badges, and
  quick add intact.
- Emphasize product name, category, stock status, and price through hierarchy;
  maintain the existing responsive two-column mobile grid.

### Story, gallery, and newsletter

- Use alternating dark/paper bands, image bleeds, and editorial pull-quote
  scale to break repeated centred sections.
- Gallery uses a contact-sheet rhythm with mixed portrait/landscape crops.
- Newsletter is a compact ink-panel subscription desk with a single clear
  input and CTA.

## Responsiveness and accessibility

- Validate 1440×900, 768×1024, 390×844, and 360×800.
- No horizontal overflow, hidden primary content, clipped navigation controls,
  or hover-only essential copy.
- Retain semantic headings, labels, keyboard focus indicators, ARIA states,
  contrast, and reduced-motion behaviour.

## Implementation boundaries

- Primary files: `globals.css`, `Navbar.js`, and homepage components under
  `src/components/home/`.
- Existing local product imagery remains the source material; do not add remote
  image dependencies or reduce the catalogue.
- Do not modify checkout/payment behaviour or make compliance claims.

## Acceptance criteria

1. Homepage has a visibly coherent record-archive identity without changing
   its functional content or product data.
2. Navigation works across desktop and mobile, including the shop disclosure,
   cart count, keyboard focus, and 360px width.
3. Existing shopping flow remains intact.
4. Full project verification passes: scraper tests, sitemap verification,
   image audit, production build, production dependency audit, and existing
   JPG/anchor scans.
