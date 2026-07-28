#!/usr/bin/env python3
"""Safely back up and convert VinylVault product JPGs to WebP."""

from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
import shutil
import tempfile
import zipfile
from datetime import datetime
from pathlib import Path

from PIL import Image, UnidentifiedImageError, features


EXPECTED_SIZE = (800, 800)


class MigrationError(RuntimeError):
    """Raised when a migration safety check fails."""


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_catalog(repo_root: Path) -> tuple[Path, list[dict]]:
    catalog_path = repo_root / "public" / "data" / "products.json"
    if not catalog_path.is_file():
        raise MigrationError(f"Catalog not found: {catalog_path}")
    try:
        products = json.loads(catalog_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise MigrationError(f"Catalog cannot be read: {catalog_path}") from exc
    if not isinstance(products, list):
        raise MigrationError("Catalog root must be a JSON array")
    return catalog_path, products


def _resolve_product_image(repo_root: Path, public_path: str) -> Path:
    expected_prefix = "/images/products/"
    if not public_path.startswith(expected_prefix):
        raise MigrationError(f"Unexpected product image path: {public_path}")

    image_dir = (repo_root / "public" / "images" / "products").resolve()
    resolved = (repo_root / "public" / public_path.lstrip("/")).resolve()
    if resolved.parent != image_dir:
        raise MigrationError(f"Product image escapes its directory: {public_path}")
    return resolved


def collect_jpg_sources(
    repo_root: Path,
    products: list[dict],
    expected_count: int,
) -> list[tuple[Path, str]]:
    refs = [
        image
        for product in products
        for image in product.get("images", [])
    ]
    if len(refs) != expected_count:
        raise MigrationError(
            f"Expected {expected_count} image references, found {len(refs)}"
        )
    if len(set(refs)) != expected_count:
        raise MigrationError("Product image references must be unique")

    sources = []
    for public_path in refs:
        if not isinstance(public_path, str) or not public_path.lower().endswith(".jpg"):
            raise MigrationError(f"Expected a JPG reference, found: {public_path}")
        source_path = _resolve_product_image(repo_root, public_path)
        if not source_path.is_file():
            raise MigrationError(f"Referenced JPG is missing: {source_path}")
        sources.append((source_path, public_path))
    return sources


def create_backup(
    repo_root: Path,
    backup_root: Path,
    sources: list[tuple[Path, str]],
    catalog_path: Path,
    stamp: str | None = None,
) -> tuple[Path, Path]:
    del repo_root  # Kept in the public interface to make call sites explicit.
    backup_root.mkdir(parents=True, exist_ok=True)
    timestamp = stamp or datetime.now().strftime("%Y%m%d-%H%M%S")
    backup_path = backup_root / f"vinylvault-product-jpg-{timestamp}.zip"
    if backup_path.exists():
        raise MigrationError(f"Backup already exists: {backup_path}")

    manifest_entries = []
    archive_sources = []
    for source_path, _ in sorted(sources, key=lambda item: item[0].name):
        archive_name = f"public/images/products/{source_path.name}"
        archive_sources.append((source_path, archive_name))
        manifest_entries.append(f"{sha256_file(source_path)}  {archive_name}")

    catalog_archive_name = "public/data/products.json"
    archive_sources.append((catalog_path, catalog_archive_name))
    manifest_entries.append(
        f"{sha256_file(catalog_path)}  {catalog_archive_name}"
    )
    manifest = "\n".join(manifest_entries) + "\n"

    try:
        with zipfile.ZipFile(
            backup_path,
            "w",
            compression=zipfile.ZIP_DEFLATED,
            compresslevel=9,
        ) as archive:
            for source_path, archive_name in archive_sources:
                archive.write(source_path, archive_name)
            archive.writestr("SHA256SUMS.txt", manifest)

        with zipfile.ZipFile(backup_path) as archive:
            bad_member = archive.testzip()
            if bad_member is not None:
                raise MigrationError(
                    f"Backup CRC validation failed: {bad_member}"
                )
            expected_entries = len(sources) + 2
            if len(archive.namelist()) != expected_entries:
                raise MigrationError(
                    "Backup entry count mismatch: "
                    f"expected {expected_entries}, found {len(archive.namelist())}"
                )
    except Exception:
        backup_path.unlink(missing_ok=True)
        raise

    archive_hash = sha256_file(backup_path)
    sidecar_path = backup_path.with_suffix(".zip.sha256.txt")
    sidecar_path.write_text(
        f"{archive_hash}  {backup_path.name}\n",
        encoding="utf-8",
    )
    return backup_path, sidecar_path


def _validate_webp(path: Path) -> None:
    try:
        with Image.open(path) as image:
            if image.format != "WEBP":
                raise MigrationError(f"Output is not WebP: {path.name}")
            if image.size != EXPECTED_SIZE:
                raise MigrationError(
                    f"Unexpected WebP dimensions for {path.name}: {image.size}"
                )
            image.load()
    except (OSError, UnidentifiedImageError) as exc:
        raise MigrationError(f"WebP cannot be decoded: {path.name}") from exc


def convert_catalog(
    repo_root: Path,
    products: list[dict],
    sources: list[tuple[Path, str]],
    catalog_path: Path,
    quality: int = 82,
    method: int = 6,
) -> int:
    if not features.check("webp"):
        raise MigrationError("This Pillow installation does not support WebP")

    image_dir = repo_root / "public" / "images" / "products"
    updated_products = copy.deepcopy(products)
    replacements = {
        public_path: public_path[:-4] + ".webp"
        for _, public_path in sources
    }

    with tempfile.TemporaryDirectory(prefix="vinylvault-webp-") as temp:
        staging_dir = Path(temp)
        staged_outputs = []

        for source_path, public_path in sources:
            staged_path = staging_dir / f"{source_path.stem}.webp"
            try:
                with Image.open(source_path) as image:
                    if image.size != EXPECTED_SIZE:
                        raise MigrationError(
                            f"Unexpected JPG dimensions for {source_path.name}: "
                            f"{image.size}"
                        )
                    image.convert("RGB").save(
                        staged_path,
                        "WEBP",
                        quality=quality,
                        method=method,
                    )
            except MigrationError:
                raise
            except (OSError, UnidentifiedImageError) as exc:
                raise MigrationError(
                    f"JPG cannot be decoded: {source_path.name}"
                ) from exc

            _validate_webp(staged_path)
            staged_outputs.append(
                (
                    staged_path,
                    image_dir / staged_path.name,
                    replacements[public_path],
                )
            )

        if len(staged_outputs) != len(sources):
            raise MigrationError("Not every JPG produced a staged WebP")

        for staged_path, final_path, _ in staged_outputs:
            shutil.copy2(staged_path, final_path)
            _validate_webp(final_path)

        for product in updated_products:
            product["images"] = [
                replacements.get(public_path, public_path)
                for public_path in product.get("images", [])
            ]

        updated_refs = [
            image
            for product in updated_products
            for image in product.get("images", [])
        ]
        if len(updated_refs) != len(sources) or len(set(updated_refs)) != len(sources):
            raise MigrationError("Updated catalog image references are incomplete")
        for public_path in updated_refs:
            final_path = _resolve_product_image(repo_root, public_path)
            if not final_path.is_file():
                raise MigrationError(f"Converted image is missing: {final_path}")
            _validate_webp(final_path)

        temporary_catalog = catalog_path.with_suffix(".json.tmp")
        temporary_catalog.write_text(
            json.dumps(updated_products, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )
        os.replace(temporary_catalog, catalog_path)

    for source_path, _ in sources:
        source_path.unlink()

    return len(sources)


def run_migration(
    repo_root: Path,
    backup_root: Path,
    expected_count: int = 285,
    stamp: str | None = None,
) -> dict:
    repo_root = repo_root.resolve()
    backup_root = backup_root.resolve()
    catalog_path, products = load_catalog(repo_root)
    sources = collect_jpg_sources(repo_root, products, expected_count)
    original_bytes = sum(path.stat().st_size for path, _ in sources)

    backup_path, sidecar_path = create_backup(
        repo_root,
        backup_root,
        sources,
        catalog_path,
        stamp=stamp,
    )
    converted = convert_catalog(
        repo_root,
        products,
        sources,
        catalog_path,
    )

    image_dir = repo_root / "public" / "images" / "products"
    webp_files = list(image_dir.glob("*.webp"))
    jpg_files = list(image_dir.glob("*.jpg"))
    webp_bytes = sum(path.stat().st_size for path in webp_files)
    return {
        "backup": backup_path,
        "backup_sha256": sidecar_path,
        "converted": converted,
        "webp_count": len(webp_files),
        "jpg_remaining": len(jpg_files),
        "original_bytes": original_bytes,
        "webp_bytes": webp_bytes,
    }


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Back up and convert VinylVault product JPGs to WebP."
    )
    parser.add_argument(
        "--repo-root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
    )
    parser.add_argument(
        "--backup-root",
        type=Path,
        default=None,
    )
    args = parser.parse_args()

    repo_root = args.repo_root.resolve()
    backup_root = (
        args.backup_root.resolve()
        if args.backup_root
        else repo_root.parent / f"{repo_root.name}-backups"
    )
    result = run_migration(repo_root, backup_root)

    saved_bytes = result["original_bytes"] - result["webp_bytes"]
    saved_percent = (
        saved_bytes / result["original_bytes"] * 100
        if result["original_bytes"]
        else 0
    )
    print(f"Backup: {result['backup']}")
    print(f"Backup SHA-256: {result['backup_sha256']}")
    print(f"Converted: {result['converted']}")
    print(f"WebP: {result['webp_count']}")
    print(f"JPG remaining: {result['jpg_remaining']}")
    print(
        "Image bytes: "
        f"{result['original_bytes']} -> {result['webp_bytes']} "
        f"({saved_percent:.1f}% saved)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
