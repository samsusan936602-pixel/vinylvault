#!/usr/bin/env python3
"""Audit the Next.js static export, WebP catalog, and generated sitemap."""

from __future__ import annotations

import json
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image, UnidentifiedImageError


BASE = Path(__file__).resolve().parent.parent
PUBLIC = BASE / "public"
PRODUCTS_PATH = PUBLIC / "data" / "products.json"
IMAGE_DIR = PUBLIC / "images" / "products"
SITEMAP_PATH = BASE / "out" / "sitemap.xml"
SITEMAP_NAMESPACE = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def check_webp_files(paths: list[Path]) -> tuple[bool, list[str]]:
    errors = []
    for path in paths:
        try:
            with Image.open(path) as image:
                image.load()
                if image.format != "WEBP":
                    errors.append(f"{path.name}: format={image.format}")
                if image.size != (800, 800):
                    errors.append(f"{path.name}: size={image.size}")
        except (OSError, UnidentifiedImageError) as exc:
            errors.append(f"{path.name}: {exc}")
    return not errors, errors


def read_sitemap_urls(path: Path) -> list[str]:
    if not path.is_file():
        return []
    root = ET.parse(path).getroot()
    return [
        element.text
        for element in root.findall("sm:url/sm:loc", SITEMAP_NAMESPACE)
        if element.text
    ]


def main() -> int:
    checks: list[tuple[str, bool, str]] = []

    try:
        products = json.loads(PRODUCTS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"Catalog read failed: {exc}")
        return 1

    image_refs = [
        image
        for product in products
        for image in product.get("images", [])
    ]
    referenced_files = [
        PUBLIC / image.lstrip("/")
        for image in image_refs
        if isinstance(image, str)
    ]
    webp_files = sorted(IMAGE_DIR.glob("*.webp"))
    jpg_files = sorted(IMAGE_DIR.glob("*.jpg")) + sorted(IMAGE_DIR.glob("*.jpeg"))
    root_html = sorted(BASE.glob("*.html"))
    policy_pages = sorted((BASE / "src" / "app" / "policies").glob("*/page.js"))
    payment_icons = sorted((PUBLIC / "icons" / "payment").glob("*.svg"))
    sitemap_urls = read_sitemap_urls(SITEMAP_PATH)
    product_sitemap_urls = [
        url for url in sitemap_urls if "/product/" in url
    ]
    webp_valid, webp_errors = check_webp_files(webp_files)

    checks.extend(
        [
            ("Products", len(products) == 95, str(len(products))),
            (
                "Unique image refs",
                len(image_refs) == len(set(image_refs)) == 285,
                f"{len(image_refs)} refs / {len(set(image_refs))} unique",
            ),
            (
                "WebP refs",
                all(
                    isinstance(ref, str) and ref.endswith(".webp")
                    for ref in image_refs
                ),
                f"{sum(str(ref).endswith('.webp') for ref in image_refs)}/285",
            ),
            (
                "Referenced files",
                len(referenced_files) == 285
                and all(path.is_file() for path in referenced_files),
                f"{sum(path.is_file() for path in referenced_files)}/285",
            ),
            ("WebP files", len(webp_files) == 285, str(len(webp_files))),
            ("JPG files", len(jpg_files) == 0, str(len(jpg_files))),
            (
                "WebP decode",
                webp_valid,
                "valid" if webp_valid else "; ".join(webp_errors[:3]),
            ),
            ("Root HTML", len(root_html) == 0, str(len(root_html))),
            ("Policy pages", len(policy_pages) == 12, str(len(policy_pages))),
            ("Payment icons", len(payment_icons) == 7, str(len(payment_icons))),
            (
                "Dynamic sitemap source",
                (BASE / "src" / "app" / "sitemap.js").is_file(),
                "src/app/sitemap.js",
            ),
            (
                "Static sitemap sources",
                not (PUBLIC / "sitemap.xml").exists()
                and not (BASE / "sitemap.xml").exists(),
                "absent",
            ),
            (
                "Sitemap URLs",
                len(sitemap_urls) == len(set(sitemap_urls)) == 126,
                str(len(sitemap_urls)),
            ),
            (
                "Product sitemap URLs",
                len(product_sitemap_urls) == 95,
                str(len(product_sitemap_urls)),
            ),
            (
                "Legacy sitemap URLs",
                all(".html" not in url for url in sitemap_urls),
                "none",
            ),
        ]
    )

    for name, passed, detail in checks:
        status = "PASS" if passed else "FAIL"
        print(f"{name}: {detail} [{status}]")

    print(f"Sitemap URLs: {len(sitemap_urls)}")
    all_passed = all(passed for _, passed, _ in checks)
    final_status = "ALL CHECKS PASSED" if all_passed else "ISSUES REMAIN"
    print(f"\n=== FINAL STATUS: {final_status} ===")
    return 0 if all_passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
