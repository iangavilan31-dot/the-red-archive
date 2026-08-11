"""
Fetch public-domain / free-license archival images from Wikimedia Commons.
Verifies license metadata via the Commons API and writes assets-src/credits.json.
Run: python tools/fetch_assets.py
"""
import json
import os
import ssl
import sys
import time
import urllib.parse
import urllib.request

import certifi

SSL_CTX = ssl.create_default_context(cafile=certifi.where())

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "assets-src", "raw")
os.makedirs(RAW, exist_ok=True)

UA = {"User-Agent": "TheRedArchive/1.0 (personal art project; contact: local)"}
API = "https://commons.wikimedia.org/w/api.php"

# key -> (Commons file title, target width px)
JOBS = {
    # Chapter I — The Self
    "nietzsche":  ("File:Nietzsche187a.jpg", 1400),
    "jung":       ("File:ETH-BIB-Jung, Carl Gustav (1875-1961)-Portrait-Portr 14163 (cropped).tif", 1400),
    "jung_alt":   ("File:CGJung.jpg", 1400),
    # Chapter II — The Myth
    "plato":      ("File:Plato Silanion Musei Capitolini MC1377.jpg", 1400),
    "prometheus": ("File:Heinrich fueger 1817 prometheus brings fire to mankind.jpg", 1600),
    "medusa":     ("File:Medusa by Caravaggio.jpg", 1400),
    "zeus":       ("File:Zeus Otricoli Pio-Clementino Inv257.jpg", 1400),
    # Chapter III — The System
    "marx":       ("File:Karl Marx 001.jpg", 1400),
    "smith":      ("File:AdamSmith.jpg", 1400),
    # Chapter IV — The Rumor
    "aldrin":     ("File:Aldrin Apollo 11 original.jpg", 1600),
    "moon_hoax":  ("File:Great-Moon-Hoax-1835-New-York-Sun-lithograph-298px.jpg", 900),
    "bootprint":  ("File:Apollo 11 bootprint.jpg", 1200),
}


def api_get(params):
    q = urllib.parse.urlencode(params)
    req = urllib.request.Request(f"{API}?{q}", headers=UA)
    with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as r:
        return json.load(r)


def main():
    titles = [t for t, _ in JOBS.values()]
    credits = {}
    missing = []
    data = api_get({
        "action": "query", "format": "json", "prop": "imageinfo",
        "iiprop": "url|extmetadata", "iiurlwidth": "1600",
        "titles": "|".join(titles),
    })
    pages = data["query"]["pages"]
    normalized = {n["from"]: n["to"] for n in data["query"].get("normalized", [])}
    by_title = {}
    for p in pages.values():
        by_title[p.get("title", "")] = p

    for key, (title, width) in JOBS.items():
        t = normalized.get(title, title)
        page = by_title.get(t)
        if not page or "imageinfo" not in page:
            missing.append((key, title))
            continue
        info = page["imageinfo"][0]
        meta = info.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "?")
        artist = meta.get("Artist", {}).get("value", "?")
        credits[key] = {
            "title": t,
            "license": lic,
            "artist": artist,
            "page": info.get("descriptionurl", ""),
        }
        # thumbnail at requested width via Special:FilePath
        name = t.replace("File:", "")
        url = ("https://commons.wikimedia.org/wiki/Special:FilePath/"
               + urllib.parse.quote(name) + f"?width={width}")
        dest = os.path.join(RAW, f"{key}.jpg")
        if os.path.exists(dest) and os.path.getsize(dest) > 10000:
            print(f"skip {key} (exists)")
            continue
        ok = False
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r, open(dest, "wb") as f:
                    f.write(r.read())
                print(f"ok   {key:<12} {lic:<28} {os.path.getsize(dest)//1024} KB")
                ok = True
                break
            except Exception as e:
                print(f"retry {key} ({e})")
                time.sleep(15 * (attempt + 1))
        if not ok:
            missing.append((key, title))
        time.sleep(3)

    with open(os.path.join(ROOT, "assets-src", "credits.json"), "w", encoding="utf-8") as f:
        json.dump(credits, f, indent=2, ensure_ascii=False)

    if missing:
        print("\nMISSING:")
        for key, title in missing:
            print(f"  {key}: {title}")
        sys.exit(2)
    print("\nall assets fetched")


if __name__ == "__main__":
    main()
