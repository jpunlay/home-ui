"""Build the JP tab icon from the handwritten signature (src/images/sign.jpg).

Cuts the "J" and the "P" out of the signature, sets them side by side as a
monogram and writes:
  public/favicon.ico (16-64), public/logo192.png, public/logo512.png,
  public/apple-touch-icon.png and src/images/jp-mark.png (navbar brand).

Run from the repository root:  python3 scripts/make-icons.py
Needs Pillow, NumPy and SciPy.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
S = 4  # work at 4x so small strokes survive the filters

sign = Image.open(ROOT / "src/images/sign.jpg").convert("L")
sign = sign.resize((sign.width * S, sign.height * S), Image.LANCZOS)

# Letter boxes in the original 1200x204 signature.
j = sign.crop((800 * S, 35 * S, 850 * S, 165 * S))
p = sign.crop((930 * S, 35 * S, 1008 * S, 165 * S))
ImageDraw.Draw(p).rectangle((58 * S, 70 * S, 78 * S, 92 * S), fill=0)  # start of the "u"

size = (118 * S, 130 * S)
j_layer = Image.new("L", size)
j_layer.paste(j, (0, 0))
p_layer = Image.new("L", size)
p_layer.paste(p, (38 * S, 0))
mono = ImageChops.lighter(j_layer, p_layer)

# Drop stray specks from neighbouring letters: keep only sizeable strokes.
a = np.array(mono)
labels, n = ndimage.label(a > 60)
areas = ndimage.sum(a > 60, labels, range(1, n + 1))
keep = np.isin(labels, [i + 1 for i, area in enumerate(areas) if area > areas.max() * 0.05])
keep = ndimage.binary_dilation(keep, iterations=3)
mono = Image.fromarray((a * keep).astype("uint8"))
mono = mono.crop(mono.point(lambda v: 255 if v > 60 else 0).getbbox())


def icon(px, thicken):
    """White monogram on a black rounded square; thicken strokes for small sizes."""
    m = mono.filter(ImageFilter.MaxFilter(thicken)) if thicken else mono
    inner = px - 2 * int(px * 0.14)
    r = min(inner / m.width, inner / m.height)
    m = m.resize((max(1, int(m.width * r)), max(1, int(m.height * r))), Image.LANCZOS)
    m = m.point(lambda v: min(255, int(v * 1.4)))
    out = Image.new("RGBA", (px, px), (0, 0, 0, 0))
    ImageDraw.Draw(out).rounded_rectangle((0, 0, px - 1, px - 1), radius=int(px * 0.22), fill=(0, 0, 0, 255))
    out.paste(Image.new("RGBA", m.size, (255, 255, 255, 255)), ((px - m.width) // 2, (px - m.height) // 2), m)
    return out


pub = ROOT / "public"
icon(512, 5).save(pub / "logo512.png")
icon(192, 9).save(pub / "logo192.png")
icon(180, 9).save(pub / "apple-touch-icon.png")
ico = [icon(s, t) for s, t in ((16, 25), (32, 17), (48, 13), (64, 11))]
ico[-1].save(pub / "favicon.ico", sizes=[(s, s) for s in (16, 32, 48, 64)], append_images=ico[:-1])

# Transparent brand mark for the navbar (white strokes, 96px tall).
brand = mono.filter(ImageFilter.MaxFilter(3))
h = 96
brand = brand.resize((int(brand.width * h / brand.height), h), Image.LANCZOS)
mark = Image.new("RGBA", brand.size, (255, 255, 255, 0))
mark.putalpha(brand.point(lambda v: min(255, int(v * 1.4))))
mark.save(ROOT / "src/images/jp-mark.png", optimize=True)
print("icons written")
