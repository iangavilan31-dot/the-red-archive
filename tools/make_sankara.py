"""Sankara plate: Ernest Harsch's 1984 Harlem photograph (The Militant, 6 Nov 1987,
published without copyright notice -> PD in the US; see colophon for the caveat).
A press halftone, so it is graded gently and cut out like the other portraits."""
import os
from PIL import Image, ImageOps, ImageFilter
from rembg import remove, new_session

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "raw", "sankara_harlem.png")
DEST = os.path.join(ROOT, "public", "portraits", "sankara.webp")

img = Image.open(SRC).convert("RGB")
cut = remove(img, session=new_session("birefnet-portrait"), post_process_mask=True).convert("RGBA")
bbox = cut.getbbox()
if bbox:
    l, t, r, b = bbox
    pad = 4
    cut = cut.crop((max(0, l - pad), max(0, t - pad), min(cut.width, r + pad), min(cut.height, b + pad)))

cut = cut.resize((cut.width * 2, cut.height * 2), Image.LANCZOS)
r_, g_, b_, a = cut.split()
lum = Image.merge("RGB", (r_, g_, b_)).convert("L")
# the source is a printed halftone: a light median settles the screen without smearing
lum = lum.filter(ImageFilter.MedianFilter(3))
lum = ImageOps.autocontrast(lum, cutoff=(0.5, 1))
lum = lum.point([min(255, int(255 * ((i / 255) ** 0.88))) for i in range(256)])
lum = lum.filter(ImageFilter.UnsharpMask(radius=2, percent=48, threshold=3))
a = a.filter(ImageFilter.GaussianBlur(0.7))

out = Image.merge("LA", (lum, a)).convert("RGBA")
if out.height > 1300:
    w = int(out.width * 1300 / out.height)
    out = out.resize((w, 1300), Image.LANCZOS)
out.save(DEST, "WEBP", quality=86)
print("sankara ->", out.size, os.path.getsize(DEST) // 1024, "KB")
