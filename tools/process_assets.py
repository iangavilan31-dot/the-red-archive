"""
Asset processing for The Red Archive.
- BiRefNet cutouts (rembg) -> transparent, print-graded grayscale webp
- Rectangular artifacts -> graded grayscale webp
- Halftone hero variants (dots on transparency) for oversized backdrops
- Torn-edge alpha masks + tileable cream paper texture (PIL-generated)
Run: python tools/process_assets.py
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter, ImageOps
from rembg import remove, new_session

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "assets-src", "raw")
PORTRAITS = os.path.join(ROOT, "public", "portraits")
CLIPPINGS = os.path.join(ROOT, "public", "clippings")
TEXTURES = os.path.join(ROOT, "public", "textures")
for d in (PORTRAITS, CLIPPINGS, TEXTURES):
    os.makedirs(d, exist_ok=True)

CUTOUTS = {
    # key -> (model, max_height)
    "nietzsche": ("birefnet-portrait", 1400),
    "jung":      ("birefnet-portrait", 1400),
    "marx":      ("birefnet-portrait", 1400),
    "smith":     ("birefnet-portrait", 1400),
    "plato":     ("birefnet-general", 1400),
    "zeus":      ("birefnet-general", 1400),
    "aldrin":    ("birefnet-general", 1400),
}

ARTIFACTS = {
    # key -> max width
    "prometheus": 1200,
    "medusa": 900,
    "moon_hoax": 800,
    "bootprint": 1000,
}

HALFTONES = ["nietzsche", "jung", "marx"]


def grade(img_l: Image.Image) -> Image.Image:
    """Print-grade a luminance image: autocontrast + slight lift for newsprint feel."""
    g = ImageOps.autocontrast(img_l, cutoff=1)
    # gentle S-curve via point map
    lut = [min(255, max(0, int(255 * ((i / 255) ** 0.92)))) for i in range(256)]
    return g.point(lut)


sessions = {}
def sess(name):
    if name not in sessions:
        print("loading model:", name)
        sessions[name] = new_session(name)
    return sessions[name]


def do_cutouts():
    for key, (model, max_h) in CUTOUTS.items():
        dest = os.path.join(PORTRAITS, f"{key}.webp")
        if os.path.exists(dest):
            print("skip", key)
            continue
        src = os.path.join(RAW, f"{key}.jpg")
        if not os.path.exists(src):
            print("MISSING RAW", key)
            continue
        img = Image.open(src).convert("RGB")
        cut = remove(img, session=sess(model), post_process_mask=True).convert("RGBA")
        bbox = cut.getbbox()
        if bbox:
            pad = 8
            l, t, r, b = bbox
            cut = cut.crop((max(0, l - pad), max(0, t - pad),
                            min(cut.width, r + pad), min(cut.height, b + pad)))
        if cut.height > max_h:
            w = int(cut.width * max_h / cut.height)
            cut = cut.resize((w, max_h), Image.LANCZOS)
        r_, g_, b_, a = cut.split()
        lum = Image.merge("RGB", (r_, g_, b_)).convert("L")
        graded = grade(lum)
        out = Image.merge("LA", (graded, a)).convert("RGBA")
        out.save(dest, "WEBP", quality=84)
        print("cut ->", key, out.size, os.path.getsize(dest) // 1024, "KB")


def do_artifacts():
    for key, max_w in ARTIFACTS.items():
        dest = os.path.join(CLIPPINGS, f"{key}.webp")
        if os.path.exists(dest):
            print("skip", key)
            continue
        src = os.path.join(RAW, f"{key}.jpg")
        img = Image.open(src).convert("L")
        if img.width > max_w:
            h = int(img.height * max_w / img.width)
            img = img.resize((max_w, h), Image.LANCZOS)
        graded = grade(img)
        graded.convert("RGB").save(dest, "WEBP", quality=80)
        print("art ->", key, graded.size, os.path.getsize(dest) // 1024, "KB")


def do_halftones():
    for key in HALFTONES:
        dest = os.path.join(PORTRAITS, f"{key}_halftone.webp")
        if os.path.exists(dest):
            print("skip", key, "halftone")
            continue
        src = os.path.join(PORTRAITS, f"{key}.webp")
        img = Image.open(src).convert("RGBA")
        target_w = 1100
        if img.width > target_w:
            h = int(img.height * target_w / img.width)
            img = img.resize((target_w, h), Image.LANCZOS)
        lum = img.convert("L")
        alpha = img.split()[3]
        step = 6
        out = Image.new("RGBA", img.size, (0, 0, 0, 0))
        dr = ImageDraw.Draw(out)
        for y in range(0, img.height, step):
            for x in range(0, img.width, step):
                box = (x, y, min(x + step, img.width), min(y + step, img.height))
                cell = lum.crop(box)
                a_cell = alpha.crop(box)
                a_avg = sum(a_cell.getdata()) / (a_cell.width * a_cell.height)
                if a_avg < 60:
                    continue
                l_avg = sum(cell.getdata()) / (cell.width * cell.height)
                radius = (1 - l_avg / 255) * step * 0.66
                if radius < 0.4:
                    continue
                cx, cy = x + step / 2, y + step / 2
                dr.ellipse((cx - radius, cy - radius, cx + radius, cy + radius),
                           fill=(20, 16, 12, int(a_avg)))
        out.save(dest, "WEBP", quality=88)
        print("halftone ->", key, out.size, os.path.getsize(dest) // 1024, "KB")


def torn_mask(w, h, seed, roughness=0.013, segments=46):
    """White-filled polygon with ragged displaced edges on transparent bg."""
    rnd = random.Random(seed)
    pts = []

    def edge(x0, y0, x1, y1):
        drift = 0.0
        for i in range(segments):
            t = i / segments
            x = x0 + (x1 - x0) * t
            y = y0 + (y1 - y0) * t
            nx = (y1 - y0)
            ny = -(x1 - x0)
            ln = math.hypot(nx, ny) or 1
            # low-frequency drift + fine jitter reads as torn fiber, not sawtooth
            drift = drift * 0.72 + rnd.uniform(-1, 1) * 0.28
            amp = (drift * 1.7 + rnd.uniform(-0.4, 0.4)) * roughness * min(w, h)
            if rnd.random() < 0.05:
                amp *= 2.1
            pts.append((x + nx / ln * amp, y + ny / ln * amp))

    edge(0, 0, w, 0)
    edge(w, 0, w, h)
    edge(w, h, 0, h)
    edge(0, h, 0, 0)
    img = Image.new("L", (w, h), 0)
    dr = ImageDraw.Draw(img)
    dr.polygon(pts, fill=255)
    img = img.filter(ImageFilter.GaussianBlur(0.8))
    rgba = Image.merge("RGBA", (img, img, img, img))
    return rgba


def do_masks():
    specs = [("torn-a", 1200, 900, 11), ("torn-b", 900, 1200, 23),
             ("torn-c", 1400, 700, 37), ("torn-d", 800, 800, 51)]
    for name, w, h, seed in specs:
        dest = os.path.join(TEXTURES, f"{name}.png")
        if os.path.exists(dest):
            continue
        m = torn_mask(w, h, seed)
        m = m.resize((w // 2, h // 2), Image.LANCZOS)  # halve: masks scale fine
        m.save(dest, "PNG", optimize=True)
        print("mask ->", name, os.path.getsize(dest) // 1024, "KB")


def do_paper():
    dest = os.path.join(TEXTURES, "paper.png")
    if os.path.exists(dest):
        return
    rnd = random.Random(7)
    size = 384
    # near-white base: multiplied over the cream color it only whispers
    img = Image.new("L", (size, size), 244)
    px = img.load()
    for y in range(size):
        for x in range(size):
            px[x, y] = max(224, min(255, 244 + int(rnd.gauss(0, 4.5))))
    img = img.filter(ImageFilter.GaussianBlur(0.6))
    # sparse fibers
    dr = ImageDraw.Draw(img)
    for _ in range(150):
        x, y = rnd.uniform(0, size), rnd.uniform(0, size)
        ang = rnd.uniform(0, math.pi)
        ln = rnd.uniform(2, 8)
        dx, dy = math.cos(ang) * ln, math.sin(ang) * ln
        shade = rnd.choice([228, 233, 250, 253])
        dr.line((x, y, x + dx, y + dy), fill=shade, width=1)
    img.save(dest, "PNG", optimize=True)
    print("paper ->", os.path.getsize(dest) // 1024, "KB")


if __name__ == "__main__":
    do_masks()
    do_paper()
    do_cutouts()
    do_artifacts()
    do_halftones()
    print("done")
