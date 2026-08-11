"""Sankara plate: the only usable source is a low-resolution 1984 scan, so it is
printed as a halftone screen rather than upscaled into noise. Cream dots on
transparency, matching the archive's other print plates."""
import os
from PIL import Image, ImageDraw, ImageOps, ImageFilter
from rembg import remove, new_session

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "raw", "sankara.png")
DEST = os.path.join(ROOT, "public", "portraits", "sankara.webp")

img = Image.open(SRC).convert("RGB")
cut = remove(img, session=new_session("birefnet-portrait"), post_process_mask=True).convert("RGBA")
bbox = cut.getbbox()
if bbox:
    l, t, r, b = bbox
    pad = 6
    cut = cut.crop((max(0, l - pad), max(0, t - pad), min(cut.width, r + pad), min(cut.height, b + pad)))

# print scale: dots are drawn at 3x so the screen stays crisp when displayed large
SCALE = 3
cut = cut.resize((cut.width * SCALE, cut.height * SCALE), Image.LANCZOS)

lum = cut.convert("L").filter(ImageFilter.GaussianBlur(SCALE * 0.6))
lum = ImageOps.autocontrast(lum, cutoff=3)
# lift midtones: a dot screen darkens perceptually, so print it a touch open
lum = lum.point([min(255, int(255 * ((i / 255) ** 0.82))) for i in range(256)])
alpha = cut.split()[3]

step = SCALE * 4
out = Image.new("RGBA", cut.size, (0, 0, 0, 0))
dr = ImageDraw.Draw(out)
for y in range(0, cut.height, step):
    for x in range(0, cut.width, step):
        box = (x, y, min(x + step, cut.width), min(y + step, cut.height))
        a_cell = alpha.crop(box)
        a_avg = sum(a_cell.getdata()) / (a_cell.width * a_cell.height)
        if a_avg < 70:
            continue
        cell = lum.crop(box)
        l_avg = sum(cell.getdata()) / (cell.width * cell.height)
        radius = (l_avg / 255) * step * 0.62   # light areas = big cream dots on the dark room
        if radius < 0.5:
            continue
        cx, cy = x + step / 2, y + step / 2
        dr.ellipse((cx - radius, cy - radius, cx + radius, cy + radius),
                   fill=(236, 225, 203, int(a_avg)))

out = out.resize((out.width // 2, out.height // 2), Image.LANCZOS)
out.save(DEST, "WEBP", quality=90)
print("sankara halftone ->", out.size, os.path.getsize(DEST) // 1024, "KB")
