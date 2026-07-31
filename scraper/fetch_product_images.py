#!/usr/bin/env python3
"""Fetch real product images via Bing Image Search.

Extracts Bing thumbnail URLs (tse*.mm.bing.net) from search results,
downloads at maximum resolution, center-crops to 800x800, converts to WebP.

Uses product name + material/specs as precise search keywords.
Resume: skips products that already have 3 valid images.
"""
import io, json, re, subprocess, sys, time, urllib.parse, html as html_mod
from pathlib import Path
from PIL import Image

BASE = Path(__file__).resolve().parent.parent
CATALOG = BASE / "public" / "data" / "products.json"
TARGET_DIR = BASE / "public" / "images" / "products"
SIZE = (800, 800)

# A few product names are intentionally broad. Add the actual contents here so
# image search does not substitute adjacent vinyl-themed merchandise.
EXTRA_QUERY_TERMS = {
    "VV-091": "vinyl cleaning accessories gift box brush cloth stylus care",
}

CURL_HEADERS = [
    "-H", "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    "-H", "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "-H", "Accept-Language: en-US,en;q=0.9",
]

def curl_get(url, timeout=20):
    try:
        result = subprocess.run(
            ["curl", "-s", "-k", "--max-time", str(timeout)] + CURL_HEADERS + ["-L", url],
            capture_output=True, timeout=timeout + 5
        )
        return result.stdout
    except Exception:
        return None

def build_query(product):
    name = product["name"]
    specs = product.get("specs", {})
    mat = specs.get("material", "")
    parts = [name]
    if mat and mat.lower() not in name.lower():
        parts.append(mat)
    if product["id"] in EXTRA_QUERY_TERMS:
        parts.append(EXTRA_QUERY_TERMS[product["id"]])
    return " ".join(parts)

def search_bing(query, count=15):
    """Search Bing Images and extract thumbnail URLs + original image URLs."""
    url = f"https://www.bing.com/images/search?q={urllib.parse.quote(query)}&form=HDRSC2&first=1"
    data = curl_get(url)
    if not data:
        return []
    raw = data.decode("utf-8", errors="replace")

    images = []

    # Pattern 1: mimg src (Bing thumbnails - these ARE the product images)
    mimg_srcs = re.findall(r'class="mimg[^"]*"[^>]*src="(https://tse[^"]+)"', raw)
    for u in mimg_srcs:
        # Upgrade to larger size
        u = re.sub(r'w=\d+', 'w=800', u)
        u = re.sub(r'h=\d+', 'h=800', u)
        # Remove &amp; encoding
        u = u.replace("&amp;", "&")
        images.append(u)

    # Pattern 2: mimg data-src (lazy loaded thumbnails)
    mimg_data = re.findall(r'class="mimg[^"]*"[^>]*data-src="(https://tse[^"]+)"', raw)
    for u in mimg_data:
        u = html_mod.unescape(u)
        u = re.sub(r'w=\d+', 'w=800', u)
        u = re.sub(r'h=\d+', 'h=800', u)
        images.append(u)

    # Pattern 3: murl (original source images) - HTML encoded
    murls = re.findall(r'murl&quot;:&quot;(https?://[^&]+)', raw)
    for u in murls:
        u = html_mod.unescape(u)
        images.append(u)

    # Deduplicate, filter junk
    seen, out = set(), []
    for u in images:
        lo = u.lower()
        if any(s in lo for s in ["favicon", "icon", "logo", "sprite", "bing.com/sa", "1x1", "pixel", "microsoft"]):
            continue
        if u not in seen:
            seen.add(u)
            out.append(u)

    return out[:count]

def download_and_convert(url, target):
    if url.startswith("http://"):
        url = "https://" + url[7:]
    data = curl_get(url, timeout=25)
    if not data or len(data) < 3000:
        return False
    try:
        img = Image.open(io.BytesIO(data)).convert("RGB")
    except:
        return False
    w, h = img.size
    if w < 200 or h < 200:
        return False
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    img = img.crop((left, top, left + side, top + side))
    img = img.resize(SIZE, Image.LANCZOS)
    img.save(target, "WEBP", quality=85, method=6)
    return True

def main():
    products = json.loads(CATALOG.read_text(encoding="utf-8"))
    TARGET_DIR.mkdir(parents=True, exist_ok=True)
    success, failed = 0, []
    total = len(products)

    for i, product in enumerate(products, 1):
        pid = product["id"]
        name = product["name"]

        existing = [TARGET_DIR / f"{pid}-{n}.webp" for n in range(1, 4)]
        if all(p.exists() and p.stat().st_size > 3000 for p in existing):
            print(f"[{i}/{total}] {pid} — skip")
            success += 1
            continue

        q = build_query(product)
        print(f"[{i}/{total}] {pid} — {name[:45]}")

        imgs = search_bing(q, 15)
        if len(imgs) < 3:
            imgs.extend(search_bing(product["name"], 15))

        seen, uniq = set(), []
        for u in imgs:
            if u not in seen:
                seen.add(u)
                uniq.append(u)

        if len(uniq) < 3:
            print(f"  FAILED: {len(uniq)} imgs")
            failed.append(pid)
            continue

        got = 0
        for idx in range(min(len(uniq), 12)):
            if got >= 3:
                break
            if download_and_convert(uniq[idx], TARGET_DIR / f"{pid}-{got+1}.webp"):
                got += 1
                print(f"  [{got}/3] OK")
            time.sleep(0.3)

        if got == 3:
            success += 1
        else:
            failed.append(pid)
            print(f"  PARTIAL: {got}/3")

        time.sleep(1.0)

    print(f"\n{'='*50}")
    print(f"Products: {total}")
    print(f"Success: {success}")
    print(f"Failed: {len(failed)}")
    if failed:
        print(f"Failed: {', '.join(failed[:20])}")
        if len(failed) > 20:
            print(f"  ...+{len(failed)-20} more")
    return 0 if not failed else 2

if __name__ == "__main__":
    raise SystemExit(main())
