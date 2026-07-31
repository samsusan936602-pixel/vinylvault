#!/usr/bin/env python3
"""Fetch product images using curl (bypasses Python SSL issues)."""
import io, json, re, subprocess, sys, time, os
from pathlib import Path
from PIL import Image

BASE = Path(__file__).resolve().parent.parent
CATALOG = BASE / "public" / "data" / "products.json"
TARGET_DIR = BASE / "public" / "images" / "products"
SIZE = (800, 800)

def curl_get(url, timeout=20):
    """Use curl to fetch URL content."""
    try:
        result = subprocess.run(
            ["curl", "-s", "-k", "--max-time", str(timeout),
             "-H", "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
             "-H", "Accept: text/html,application/xhtml+xml,*/*",
             "-H", "Accept-Language: en-US,en;q=0.9",
             "-L", url],
            capture_output=True, timeout=timeout + 5
        )
        return result.stdout
    except Exception:
        return None

def curl_download(url, timeout=25):
    """Download binary data via curl."""
    try:
        result = subprocess.run(
            ["curl", "-s", "-k", "--max-time", str(timeout),
             "-H", "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
             "-L", url],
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
    return " ".join(parts)

def search_bing(query, count=12):
    import urllib.parse
    url = f"https://www.bing.com/images/search?q={urllib.parse.quote(query)}&form=HDRSC2&first=1"
    data = curl_get(url)
    if not data:
        return []
    html = data.decode("utf-8", errors="replace")
    murls = re.findall(r'"murl":"(https?://[^"]+)"', html)
    seen, out = set(), []
    for u in murls:
        lo = u.lower()
        if any(s in lo for s in ["favicon","icon","logo","sprite","bing.com","microsoft","1x1","pixel"]):
            continue
        if u not in seen:
            seen.add(u)
            out.append(u)
    return out[:count]

def download_and_convert(url, target):
    if url.startswith("http://"):
        url = "https://" + url[7:]
    data = curl_download(url)
    if not data or len(data) < 3000:
        return False
    try:
        img = Image.open(io.BytesIO(data)).convert("RGB")
    except:
        return False
    w, h = img.size
    if w < 300 or h < 300:
        return False
    side = min(w, h)
    img = img.crop(((w-side)//2, (h-side)//2, (w-side)//2+side, (h-side)//2+side))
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
        print(f"[{i}/{total}] {pid} — {name[:40]}")

        imgs = search_bing(q, 12)
        if len(imgs) < 3:
            imgs.extend(search_bing(product["name"], 12))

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
        for idx in range(min(len(uniq), 10)):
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

        time.sleep(1.5)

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
