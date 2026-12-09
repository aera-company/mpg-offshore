#!/usr/bin/env python3
"""Retoque local das imagens conceituais geradas (sem custo de geração).

Remove caracteres falsos criados pelo modelo:
- gravações ilegíveis na saia do pistão (H-03 e H-07): borrão direcional ao
  longo das linhas de usinagem, que preserva a textura escovada;
- plaquinhas com letras falsas na embarcação (C-01): borrão simples.
Só se aplica a imagens CONCEITUAIS. Nunca usar em foto de peça real.
Rodar: python3 scripts/retouch.py
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import os, tempfile

DOCS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs") + "/"

def smear(img, box, angle, length=70, feather=10):
    """Borra ao longo da direção `angle` (graus, sentido horário na tela) dentro de `box`."""
    x0, y0, x1, y1 = box
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    r = int(max(x1 - x0, y1 - y0) / 2 + length + 2 * feather)
    region = (cx - r, cy - r, cx + r, cy + r)
    patch = img.crop(region)
    rot = patch.rotate(angle, resample=Image.BICUBIC)  # linhas ficam horizontais
    a = np.asarray(rot).astype(np.float32)
    k = np.ones(length, dtype=np.float32) / length
    pad = length // 2
    ap = np.pad(a, ((0, 0), (pad, pad), (0, 0)), mode="edge")
    blurred = np.stack([np.apply_along_axis(lambda v: np.convolve(v, k, mode="valid"), 1, ap[:, :, c]) for c in range(a.shape[2])], axis=2)
    blurred = blurred[:, : a.shape[1], :]
    back = Image.fromarray(np.clip(blurred, 0, 255).astype(np.uint8)).rotate(-angle, resample=Image.BICUBIC)
    # máscara: o retângulo original, inclinado como o texto, com borda suave
    mask = Image.new("L", patch.size, 0)
    m = Image.new("L", patch.size, 0)
    w, h = (x1 - x0) / 2, (y1 - y0) / 2
    ImageDraw.Draw(m).rectangle((r - w, r - h, r + w, r + h), fill=255)
    mask = m.filter(ImageFilter.GaussianBlur(feather))
    patch.paste(back, (0, 0), mask)
    img.paste(patch, region[:2])

def soften(img, box, radius=6, feather=4):
    x0, y0, x1, y1 = box
    pad = radius * 3
    region = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
    patch = img.crop(region)
    blurred = patch.filter(ImageFilter.GaussianBlur(radius))
    mask = Image.new("L", patch.size, 0)
    ImageDraw.Draw(mask).rectangle((pad, pad, patch.size[0] - pad, patch.size[1] - pad), fill=255)
    patch.paste(blurred, (0, 0), mask.filter(ImageFilter.GaussianBlur(feather)))
    img.paste(patch, region[:2])

# H-03, 5504x3072
im = Image.open(DOCS + "hero-v01/h03-final/h03-a-4k.jpg").convert("RGB")
smear(im, (4505, 815, 4700, 900), angle=17, length=90)
smear(im, (4740, 880, 4830, 925), angle=17, length=70)
im.save(DOCS + "hero-v01/h03-final/h03-a-4k-retouched.jpg", quality=95, subsampling=0)

# H-07, 1536x2752
im = Image.open(DOCS + "hero-v01/h03-final/h07-9x16-1.png").convert("RGB")
smear(im, (862, 362, 992, 410), angle=14, length=48, feather=6)
smear(im, (1005, 400, 1055, 418), angle=14, length=36, feather=5)
im.save(DOCS + "hero-v01/h03-final/h07-9x16-1-retouched.png")

# C-01, 2400x1792
im = Image.open(DOCS + "industry-candidates/c01-marine-2.png").convert("RGB")
for b in [(1958, 632, 1998, 652), (1803, 292, 1854, 308), (2146, 280, 2210, 294), (1966, 652, 1990, 662), (2250, 652, 2274, 668)]:
    soften(im, b)
im.save(DOCS + "industry-candidates/c01-marine-2-retouched.png")

S = tempfile.mkdtemp(prefix="mpg-retouch-") + "/"  # recortes de conferência
Image.open(DOCS + "hero-v01/h03-final/h03-a-4k-retouched.jpg").crop((4250, 650, 5350, 1350)).save(S + "skirt-after.jpg", quality=90)
Image.open(DOCS + "hero-v01/h03-final/h07-9x16-1-retouched.png").crop((620, 250, 1150, 620)).resize((1060, 740)).save(S + "skirt-m-after.jpg", quality=90)
Image.open(DOCS + "industry-candidates/c01-marine-2-retouched.png").crop((1650, 200, 2400, 720)).resize((1125, 780)).save(S + "ship-after.jpg", quality=90)
print("ok, conferência em", S)
