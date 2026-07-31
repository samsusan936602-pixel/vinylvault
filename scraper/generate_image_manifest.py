#!/usr/bin/env python3
"""Create deterministic image-production prompts for reviewed catalog photography."""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path(__file__).resolve().parent.parent
CATALOG = BASE / "public" / "data" / "products.json"
OUTPUT = BASE / "scraper" / "product-image-manifest.json"


def prompt(product: dict, view: int) -> str:
    views = {
        1: "front three-quarter hero view",
        2: "side detail view emphasizing material and construction",
        3: "in-use scale view on a refined vinyl listening-room surface",
    }
    return (
        f"Photorealistic premium e-commerce product photography of {product['name']}. "
        f"Material: {product['specs']['material']}. Size/capacity: {product['specs']['capacity']}; "
        f"{product['specs']['dimensions']}. {views[view]}. Square 800x800 composition, "
        "warm cream seamless background, walnut and deep-black vinyl listening-room styling, "
        "soft diffused studio light, real material texture, no people, phones, scenery, public facilities, "
        "text, logos, watermark, placeholders, or unrelated objects."
    )


def main() -> int:
    products = json.loads(CATALOG.read_text(encoding="utf-8"))
    assets = [
        {"filename": f"{product['id']}-{view}.webp", "productId": product["id"], "prompt": prompt(product, view)}
        for product in products
        for view in range(1, 4)
    ]
    OUTPUT.write_text(json.dumps(assets, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(assets)} local image prompts to {OUTPUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
