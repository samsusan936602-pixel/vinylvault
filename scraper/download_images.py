#!/usr/bin/env python3
"""Install reviewed local product images without any remote or random-image fallback."""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

from PIL import Image, UnidentifiedImageError


BASE = Path(__file__).resolve().parent.parent
CATALOG = BASE / "public" / "data" / "products.json"
TARGET = BASE / "public" / "images" / "products"
EXPECTED_SIZE = (800, 800)


def validate_image(path: Path) -> None:
    try:
        with Image.open(path) as image:
            if image.size != EXPECTED_SIZE:
                raise ValueError(f"{path.name} must be {EXPECTED_SIZE}, found {image.size}")
            image.load()
    except (OSError, UnidentifiedImageError) as exc:
        raise ValueError(f"Cannot decode {path}") from exc


def install(source: Path, target: Path) -> int:
    products = json.loads(CATALOG.read_text(encoding="utf-8"))
    expected = {f"{product['id']}-{index}.webp" for product in products for index in range(1, 4)}
    available = {path.name for path in source.glob("*.webp")}
    missing = sorted(expected - available)
    unexpected = sorted(available - expected)
    if missing or unexpected:
        raise ValueError(f"Source set mismatch: missing={missing[:3]}, unexpected={unexpected[:3]}")

    target.mkdir(parents=True, exist_ok=True)
    for filename in sorted(expected):
        source_path = source / filename
        validate_image(source_path)
        shutil.copy2(source_path, target / filename)
    return len(expected)


def main() -> int:
    parser = argparse.ArgumentParser(description="Install reviewed WebP catalog images from a local source directory.")
    parser.add_argument("--source", type=Path, required=True, help="Directory containing all 285 reviewed WebP images.")
    parser.add_argument("--target", type=Path, default=TARGET)
    args = parser.parse_args()
    installed = install(args.source.resolve(), args.target.resolve())
    print(f"Installed {installed} reviewed local WebP product images.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
