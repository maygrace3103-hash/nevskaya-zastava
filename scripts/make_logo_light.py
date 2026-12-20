# -*- coding: utf-8 -*-
"""Светлая адаптация логотипа МНЗ для тёмно-синего подвала (#172D49):
чёрные элементы (буква «Н», подпись) перекрашиваются в бумажный #F1E8D4,
синий росчерк осветляется до светло-стального #9BB3D0, красная «М» и
охристый ромб сохраняются. Фон остаётся прозрачным.
Штрихи тонкой подписи «МУЗЕЙ НЕВСКАЯ ЗАСТАВА» дополнительно расширяются
(дилатация маски чёрного в полосе подписи, охра не закрашивается)."""

import os

from PIL import Image, ImageFilter

SRC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "logo-mnz.png")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "logo-mnz-light.png")

PALETTE = [
    (17, 17, 17),      # ink — чёрные «Н» и подпись
    (216, 45, 38),     # red — красная «М»
    (31, 58, 95),      # navy — синий росчерк «З»
    (245, 208, 138),   # ochre — ромб
    (255, 255, 255),   # белый фон (если есть)
]
MAP = {
    0: (241, 232, 212),  # ink -> paper
    1: (216, 45, 38),    # red -> red
    2: (155, 179, 208),  # navy -> светло-стальной
    3: (245, 208, 138),  # ochre -> ochre
    4: None,             # белый фон -> прозрачный
}
PAPER = (241, 232, 212, 255)


def classify(r, g, b):
    best, bd = 0, 10 ** 9
    for i, (pr, pg, pb) in enumerate(PALETTE):
        d = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2
        if d < bd:
            bd, best = d, i
    return best


img = Image.open(SRC).convert("RGBA")
w, h = img.size
px = img.load()

out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
o = out.load()

ink_band_mask = Image.new("L", (w, h), 0)
ib = ink_band_mask.load()
CAP_TOP, CAP_BOTTOM = int(h * 0.64), int(h * 0.80)

for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a < 12:
            continue
        if r > 235 and g > 235 and b > 235:
            continue  # почти белый — прозрачный
        i = classify(r, g, b)
        target = MAP[i]
        if target is None:
            continue
        o[x, y] = target + (a,)
        if i == 0 and CAP_TOP <= y < CAP_BOTTOM:
            ib[x, y] = 255

# расширяем штрихи подписи (только чёрная маска, охра и красный не закрашиваем)
cap = ink_band_mask.crop((0, CAP_TOP, w, CAP_BOTTOM)).filter(ImageFilter.MaxFilter(9))
cap_px = cap.load()
W, H = cap.size
for y in range(H):
    for x in range(W):
        if cap_px[x, y] <= 40:
            continue
        oy = CAP_TOP + y
        p = o[x, oy]
        if p[3] == 0:
            o[x, oy] = PAPER
            continue
        cls = classify(p[0], p[1], p[2])
        if cls in (1, 3):
            continue  # охра и красный не перекрашиваем
        o[x, oy] = PAPER

out.save(OUT)
print("saved:", OUT, out.size)
