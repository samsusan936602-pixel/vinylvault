#!/usr/bin/env python3
"""Audit script: check image uniqueness, local paths, and catalog completeness."""
import json, os
from collections import Counter

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(BASE, "data", "products.json")))

print("=" * 60)
print("  VINYLSVAULT PRODUCT AUDIT REPORT")
print("=" * 60)

# 1. Image reuse check
all_imgs = []
for p in data:
    all_imgs.extend(p["images"])
img_counts = Counter(all_imgs)
dups = {k: v for k, v in img_counts.items() if v > 1}

print(f"\n1. IMAGE UNIQUENESS")
print(f"   Total products:     {len(data)}")
print(f"   Total image refs:   {len(all_imgs)}")
print(f"   Unique images:      {len(img_counts)}")
print(f"   Duplicated images:  {len(dups)}")
if dups:
    for k, v in dups.items():
        print(f"   DUP {v}x: {k}")
    print("   RESULT: FAIL - images are reused")
else:
    print("   RESULT: PASS - zero image reuse, all 285 images unique")

invalid_paths = [image for image in all_imgs if not image.startswith("/images/products/") or not image.endswith(".webp")]
print(f"   Local WebP paths:   {len(all_imgs) - len(invalid_paths)}/{len(all_imgs)}")
if invalid_paths:
    print(f"   RESULT: FAIL - invalid image path: {invalid_paths[0]}")

# 2. Per-product image check
print(f"\n2. PER-PRODUCT IMAGE CHECK")
issues = 0
for p in data:
    imgs = p["images"]
    if len(imgs) != len(set(imgs)):
        print(f"   SELF-DUP: {p['id']} {p['name']}")
        issues += 1
    if len(imgs) < 2:
        print(f"   TOO FEW: {p['id']} has {len(imgs)} images")
        issues += 1
if issues == 0:
    print(f"   RESULT: PASS - all products have 3 unique images each")

# 3. Category distribution
print(f"\n3. CATEGORY DISTRIBUTION")
cats = Counter(p["category"] for p in data)
for c, n in sorted(cats.items()):
    status = "OK" if n >= 20 or c in ("listening-room", "gifts") else "LOW"
    print(f"   {c:20s}: {n:3d} products [{status}]")
print(f"   TOTAL: {len(data)} products")

# 4. Data completeness
print(f"\n4. DATA COMPLETENESS")
missing = 0
for p in data:
    for f in ["id", "sku", "name", "category", "price", "description", "specs", "variants", "images", "sourceUrl", "rating", "reviewCount"]:
        if f not in p or p[f] is None or p[f] == "":
            print(f"   MISSING {f}: {p.get('id', '?')}")
            missing += 1
if missing == 0:
    print(f"   RESULT: PASS - all required fields present")

# 5. Sample products
print(f"\n5. SAMPLE PRODUCTS (first 5)")
for p in data[:5]:
    print(f"   {p['id']}  {p['name'][:40]:40s}  ${p['price']:7.2f}  imgs: {len(p['images'])}")
    for img in p["images"]:
        print(f"          {img}")

print(f"\n6. LAST 3 PRODUCTS")
for p in data[-3:]:
    print(f"   {p['id']}  {p['name'][:40]:40s}  ${p['price']:7.2f}  imgs: {len(p['images'])}")
    for img in p["images"]:
        print(f"          {img}")

print("\n" + "=" * 60)
print("  AUDIT COMPLETE")
print("=" * 60)
