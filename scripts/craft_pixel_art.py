#!/usr/bin/env python3
"""Pure hand-crafted low-resolution 3-ink pixel-art generator for PILE OF LIFE.

ZERO AI image generation. Every sprite, portrait, colleague, daydream, ending,
and scene is authored directly on an integer pixel grid in the Pixelwright
tradition of kveleo-web/pile-of-life (curved polygons, quadratic Bezier curves,
organic leaf shapes, catenary wires, pixel stamps, intentional checkerboard /
stipple / scanline shading, and atmospheric negative space).

Roles (indexed "P"-mode PNG, remapped live across all 7 retro-OS palettes):
  0 = K (INK)
  1 = P (PAPER)
  2 = A (ACCENT)
  4 = T (TRANSPARENT)
"""
import base64
import io
import json
import math
import pathlib
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "art"
ATLAS_JS = ROOT / "js" / "art_atlas.js"

K = 0
P = 1
A = 2
T = 4

BAYER4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)

SENTINEL_PAL = [
    0, 0, 0,       # 0 = INK
    255, 255, 255, # 1 = PAPER
    255, 0, 0,     # 2 = ACCENT
    128, 128, 128, # 3 = unused mid slot
    0, 255, 0,     # 4 = TRANSPARENT
] + [0] * (256 * 3 - 15)

VERMILION = {
    0: (20, 18, 20),
    1: (226, 215, 190),
    2: (228, 84, 36),
    4: (204, 192, 166),
}


# ---- Pattern helpers (pure functions of integer x, y) ----
def solid(c):
    return lambda x, y: c


def chk(a, b):
    return lambda x, y: b if ((x + y) & 1) else a


def dots(fg, bg, s=2):
    return lambda x, y: fg if (x % s == 0 and y % s == 0 and ((x // s + y // s) & 1) == 0) else bg


def sparse(fg, bg, s=3):
    return lambda x, y: fg if (x % s == 0 and (y + (x // s)) % s == 0) else bg


def hscan(fg, bg, s=2):
    return lambda x, y: fg if (y % s == 0) else bg


def vscan(fg, bg, s=2):
    return lambda x, y: fg if (x % s == 0) else bg


def bayer(fg, bg, level):
    return lambda x, y: fg if BAYER4[y & 3][x & 3] < level else bg


def _hash(n):
    x = math.sin(n * 127.1 + 311.7) * 43758.5453
    return x - math.floor(x)


class PixGrid:
    def __init__(self, w: int, h: int, fill=T):
        self.w = w
        self.h = h
        if callable(fill):
            self.buf = [fill(x, y) for y in range(h) for x in range(w)]
        else:
            self.buf = [fill] * (w * h)

    def px(self, x: int, y: int, c):
        if c is None:
            return
        xi, yi = int(round(x)), int(round(y))
        if 0 <= xi < self.w and 0 <= yi < self.h:
            val = c(xi, yi) if callable(c) else c
            if val is not None:
                self.buf[yi * self.w + xi] = val

    def get(self, x: int, y: int):
        xi, yi = int(round(x)), int(round(y))
        if 0 <= xi < self.w and 0 <= yi < self.h:
            return self.buf[yi * self.w + xi]
        return T

    def rect(self, x0, y0, w, h, pat):
        fn = pat if callable(pat) else solid(pat)
        for y in range(int(y0), int(y0 + h)):
            if 0 <= y < self.h:
                for x in range(int(x0), int(x0 + w)):
                    if 0 <= x < self.w:
                        c = fn(x, y)
                        if c is not None:
                            self.buf[y * self.w + x] = c

    def rect_border(self, x0, y0, w, h, c):
        x1, y1 = x0 + w - 1, y0 + h - 1
        self.line(x0, y0, x1, y0, c)
        self.line(x0, y1, x1, y1, c)
        self.line(x0, y0, x0, y1, c)
        self.line(x1, y0, x1, y1, c)

    def line(self, x0, y0, x1, y1, c, thick=1):
        x0, y0, x1, y1 = int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1):
            t = i / n
            x = int(round(x0 + (x1 - x0) * t))
            y = int(round(y0 + (y1 - y0) * t))
            if thick <= 1:
                self.px(x, y, c)
            else:
                self.px(x, y, c)
                self.px(x + 1, y, c)
                self.px(x, y + 1, c)

    def bezier(self, p0, p1, p2, c, thick=1, steps=28):
        prev = p0
        for i in range(1, steps + 1):
            t = i / steps
            mt = 1 - t
            x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
            y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
            self.line(prev[0], prev[1], x, y, c, thick)
            prev = (x, y)

    def poly(self, pts, pat):
        if len(pts) < 3:
            return
        fn = pat if callable(pat) else solid(pat)
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        x_lo, x_hi = max(0, int(math.floor(min(xs)))), min(self.w - 1, int(math.ceil(max(xs))))
        y_lo, y_hi = max(0, int(math.floor(min(ys)))), min(self.h - 1, int(math.ceil(max(ys))))
        n = len(pts)
        for y in range(y_lo, y_hi + 1):
            py = y + 0.5
            for x in range(x_lo, x_hi + 1):
                px_c = x + 0.5
                inside = False
                j = n - 1
                for i in range(n):
                    xi, yi = pts[i]
                    xj, yj = pts[j]
                    if ((yi > py) != (yj > py)) and (px_c < (xj - xi) * (py - yi) / (yj - yi) + xi):
                        inside = not inside
                    j = i
                if inside:
                    c = fn(x, y)
                    if c is not None:
                        self.buf[y * self.w + x] = c

    def poly_stroke(self, pts, c, close=True):
        n = len(pts)
        for i in range(n - (0 if close else 1)):
            self.line(pts[i][0], pts[i][1], pts[(i + 1) % n][0], pts[(i + 1) % n][1], c)

    def disc(self, cx, cy, r, pat):
        fn = pat if callable(pat) else solid(pat)
        r2 = r * r
        for y in range(max(0, int(cy - r - 1)), min(self.h, int(cy + r + 2))):
            for x in range(max(0, int(cx - r - 1)), min(self.w, int(cx + r + 2))):
                if (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r2:
                    c = fn(x, y)
                    if c is not None:
                        self.buf[y * self.w + x] = c

    def ell(self, cx, cy, rx, ry, pat):
        fn = pat if callable(pat) else solid(pat)
        rx = max(0.5, rx)
        ry = max(0.5, ry)
        for y in range(max(0, int(cy - ry - 1)), min(self.h, int(cy + ry + 2))):
            for x in range(max(0, int(cx - rx - 1)), min(self.w, int(cx + rx + 2))):
                if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0:
                    c = fn(x, y)
                    if c is not None:
                        self.buf[y * self.w + x] = c

    def ell_stroke(self, cx, cy, rx, ry, c, steps=36):
        prev = None
        for i in range(steps + 1):
            a = i * 2 * math.pi / steps
            pt = (cx + math.cos(a) * rx, cy + math.sin(a) * ry)
            if prev is not None:
                self.line(prev[0], prev[1], pt[0], pt[1], c)
            prev = pt

    def leaf(self, bx, by, deg, length, width, pat, outline_c=K):
        ang = math.radians(deg)
        ca, sa = math.cos(ang), math.sin(ang)
        fn = pat if callable(pat) else solid(pat)
        x0 = max(0, int(bx - length - 2))
        x1 = min(self.w, int(bx + length + 3))
        y0 = max(0, int(by - length - 2))
        y1 = min(self.h, int(by + length + 3))
        mask = set()
        for y in range(y0, y1):
            for x in range(x0, x1):
                dx, dy = (x + 0.5) - bx, (y + 0.5) - by
                u = dx * ca + dy * sa
                v = -dx * sa + dy * ca
                if 0 <= u <= length:
                    lim = width * (math.sin(math.pi * u / length) ** 0.78)
                    if abs(v) <= lim:
                        mask.add((x, y))
        for x, y in mask:
            is_edge = any((x + dx, y + dy) not in mask for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            if is_edge and outline_c is not None:
                self.buf[y * self.w + x] = outline_c
            else:
                c = fn(x, y)
                if c is not None:
                    self.buf[y * self.w + x] = c
        # Central midrib vein
        ex = bx + ca * length * 0.85
        ey = by + sa * length * 0.85
        self.line(bx, by, ex, ey, P if pat == solid(K) else K)

    def sag(self, x0, x1, y, drop, c, bulb_every=0, bulb_c=A):
        span = max(1, x1 - x0)
        for x in range(int(x0), int(x1) + 1):
            t = (x - x0) / span
            yy = int(round(y + drop * 4 * t * (1 - t)))
            self.px(x, yy, c)
            if bulb_every and (x - int(x0)) % bulb_every == bulb_every // 2:
                self.px(x, yy + 1, bulb_c)
                self.px(x, yy + 2, bulb_c)
                self.px(x - 1, yy + 2, bulb_c)

    def stamp(self, x0, y0, rows):
        mp = {"K": K, "P": P, "A": A}
        for dy, row in enumerate(rows):
            for dx, ch in enumerate(row):
                if ch in mp:
                    self.px(x0 + dx, y0 + dy, mp[ch])

    def outline(self, c=K):
        add = []
        for y in range(self.h):
            for x in range(self.w):
                if self.buf[y * self.w + x] == T:
                    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                        if 0 <= nx < self.w and 0 <= ny < self.h and self.buf[ny * self.w + nx] != T:
                            add.append((x, y))
                            break
        for x, y in add:
            self.buf[y * self.w + x] = c

    def to_png_image(self) -> Image.Image:
        im = Image.new("P", (self.w, self.h))
        im.putpalette(SENTINEL_PAL)
        im.putdata(self.buf)
        return im


# ============================================================
# 1. PROTAGONIST PORTRAITS (56x56 -> 112x112 crisp 2x!)
# Inspired by image_5.png (3-ink bob cut, scanline shoulders) + image_4.png
# ============================================================
def make_portrait(mood: str) -> PixGrid:
    g = PixGrid(56, 56, P)
    # Subtle intentional backdrop pattern
    if mood == "grey":
        g.rect(0, 0, 56, 56, dots(K, P, 2))
    elif mood == "crush":
        g.rect(0, 0, 56, 56, sparse(A, P, 5))
    elif mood == "wired":
        g.rect(0, 0, 56, 56, sparse(K, P, 4))
    else:
        g.rect(0, 0, 56, 56, sparse(K, P, 6))

    # Shift head down slightly when grey/melancholic
    dy = 2 if mood == "grey" else 0

    # Back hair silhouette (organic curved bob)
    bob_back = [
        (11, 20 + dy), (12, 11 + dy), (18, 6 + dy), (28, 5 + dy),
        (37, 7 + dy), (43, 13 + dy), (45, 22 + dy), (46, 37 + dy),
        (43, 41 + dy), (37, 39 + dy), (17, 40 + dy), (11, 41 + dy), (9, 36 + dy),
    ]
    g.poly(bob_back, K)

    # Shoulders in flat ACCENT fading into horizontal scanlines at bottom (image_5 homage!)
    sh_pts = [(10, 55), (12, 48), (19, 44 + (dy // 2)), (37, 44 + (dy // 2)), (44, 48), (46, 55)]
    g.poly(sh_pts, lambda x, y: (A if y < 50 or (y % 2 == 0 and (x + y) % 3 != 0) else P))
    g.bezier((12, 48), (19, 44 + dy // 2), (24, 44 + dy // 2), K)
    g.bezier((44, 48), (37, 44 + dy // 2), (32, 44 + dy // 2), K)

    # Tapered neck + warm red diagonal shadow under jaw (image_5!)
    g.poly([(23, 36 + dy), (33, 36 + dy), (34, 46 + dy // 2), (22, 46 + dy // 2)], P)
    g.poly([(23, 37 + dy), (33, 37 + dy), (33, 41 + dy // 2), (23, 43 + dy // 2)], A)
    g.line(23, 39 + dy, 23, 45, K)
    g.line(33, 38 + dy, 33, 45, K)

    # Headphones band over crown (before front bangs slightly overlap)
    g.bezier((11, 23 + dy), (28, 0 + dy), (45, 23 + dy), K, thick=2)
    g.bezier((12, 23 + dy), (28, 2 + dy), (44, 23 + dy), A, thick=1)

    # 3/4 oval face & tapered chin (fluid, never boxy!)
    face_pts = [
        (17, 17 + dy), (22, 13 + dy), (34, 13 + dy), (39, 19 + dy),
        (39, 28 + dy), (36, 34 + dy), (29, 39 + dy), (26, 39 + dy),
        (20, 35 + dy), (17, 29 + dy),
    ]
    g.poly(face_pts, P)
    g.poly_stroke(face_pts, K)
    # Soft right-side cheek contour dither
    g.line(37, 25 + dy, 35, 33 + dy, A)

    # Cute ear visible left side with 1px A shadow (image_5!)
    g.ell(16, 27 + dy, 2.5, 4, P)
    g.ell_stroke(16, 27 + dy, 2.5, 4, K)
    g.px(16, 27 + dy, A)
    g.px(16, 28 + dy, A)

    # Swept curved bob bangs & framing locks
    bangs = [
        (14, 19 + dy), (18, 10 + dy), (28, 9 + dy), (38, 11 + dy),
        (41, 20 + dy), (39, 22 + dy), (35, 16 + dy), (33, 21 + dy),
        (31, 16 + dy), (27, 21 + dy), (25, 16 + dy), (21, 21 + dy), (18, 16 + dy),
    ]
    g.poly(bangs, K)
    # Side locks curving softly along cheeks
    g.bezier((17, 18 + dy), (13, 30 + dy), (15, 39 + dy), K, thick=2)
    g.bezier((39, 19 + dy), (43, 30 + dy), (40, 39 + dy), K, thick=2)
    # Crisp 1px red/paper hair sheen strokes (image_5!)
    for (x0, y0, x1, y1) in [(20, 12, 23, 12), (26, 11, 30, 11), (33, 12, 36, 13), (22, 18, 22, 19), (32, 18, 32, 19)]:
        g.line(x0, y0 + dy, x1, y1 + dy, A)

    # Stray messy hairs when burned out/wired
    if mood == "wired":
        g.bezier((14, 16), (8, 20), (10, 29), K)
        g.bezier((42, 15), (48, 21), (46, 30), K)
        g.bezier((27, 6), (25, 2), (30, 2), K)

    # Headphones earcups framing cheeks
    g.ell(12, 28 + dy, 3.6, 5.8, A)
    g.ell_stroke(12, 28 + dy, 3.6, 5.8, K)
    g.line(11, 25 + dy, 11, 31 + dy, P)
    g.ell(44, 28 + dy, 3.6, 5.8, A)
    g.ell_stroke(44, 28 + dy, 3.6, 5.8, K)
    g.line(43, 25 + dy, 43, 31 + dy, P)

    # Eyes, brows, nose, mouth by mood
    ey = 25 + dy
    if mood == "grey":
        # Heavy shadow band across brow & eyes (image_4 + melancholic mood!)
        g.poly([(18, 21 + dy), (38, 21 + dy), (38, 29 + dy), (18, 29 + dy)], chk(K, P))
        g.stamp(20, ey, [".KKKKK", "..KKK."])
        g.stamp(30, ey, ["KKKKK.", ".KKK.."])
        g.line(21, ey - 3, 25, ey - 2, K)
        g.line(31, ey - 2, 35, ey - 3, K)
        g.px(28, ey + 5, K)
        g.line(26, ey + 9, 30, ey + 9, K)
    elif mood == "wired":
        # Wide tired eyes + dark checkerboard eye bags
        g.stamp(20, ey - 1, [".KKKK.", "KP..PK", "K.KK.K", ".KKKK."])
        g.stamp(30, ey - 1, [".KKKK.", "KP..PK", "K.KK.K", ".KKKK."])
        for x in (20, 22, 24, 30, 32, 34):
            g.px(x, ey + 4, K)
        g.line(20, ey - 4, 25, ey - 3, K)
        g.line(31, ey - 3, 36, ey - 4, K)
        g.px(28, ey + 5, K)
        g.line(25, ey + 9, 30, ey + 8, K)
        # Tense hand/fingers resting near chin
        g.poly([(32, 43), (36, 35), (39, 34), (40, 38), (38, 45)], P)
        g.poly_stroke([(32, 43), (36, 35), (39, 34), (40, 38), (38, 45)], K)
        g.line(36, 36, 35, 41, K)
        g.line(38, 36, 37, 41, K)
    elif mood == "crush":
        # Glanced upward, warm red sparkle glint & rosy blush!
        g.stamp(20, ey, [".KKKKK", "KPKAK.", ".KKKK."])
        g.stamp(30, ey, ["KKKKK.", ".KKAKP", ".KKKK."])
        g.line(21, ey - 3, 25, ey - 4, K)
        g.line(31, ey - 4, 35, ey - 3, K)
        # Rosy checkerboard blush
        g.stamp(19, ey + 4, ["A.A.A", ".A.A."])
        g.stamp(32, ey + 4, ["A.A.A", ".A.A."])
        g.px(28, ey + 5, A)
        g.stamp(25, ey + 8, [".KKKA", "K..."])
        # Cute 4px sparkle
        g.stamp(45, 9, [".A.", "AAA", ".A."])
        g.stamp(7, 13, [".A.", "AAA", ".A."])
    else:
        # Calm composed expression
        g.stamp(20, ey, [".KKKKK", "KPKKK.", ".KKKK."])
        g.stamp(30, ey, ["KKKKK.", ".KKPK.", ".KKKK."])
        g.line(21, ey - 3, 25, ey - 3, K)
        g.line(31, ey - 3, 35, ey - 3, K)
        g.px(28, ey + 5, K)
        g.stamp(25, ey + 8, ["K...K", ".KKK."])

    return g


# ============================================================
# 2. SIX COLLEAGUE BUSTS (34x28 -> 68x56 crisp 2x! clip_people craft)
# ============================================================
def make_colleague(idx: int) -> PixGrid:
    g = PixGrid(34, 28, P)
    g.rect(0, 0, 34, 28, sparse(K, P, 5))
    cx = 17

    # Hair back per character
    if idx == 1:  # Mara: messy bun
        g.disc(cx, 3, 3.8, K)
        g.disc(cx, 10, 7.5, K)
        g.bezier((cx - 7, 12), (cx - 10, 17), (cx - 7, 20), K)
    elif idx == 5:  # Curly hair smiling
        for ox, oy, r in [(-7, 10, 4), (7, 10, 4), (-6, 5, 4), (6, 5, 4), (0, 3, 5), (-8, 15, 3.5), (8, 15, 3.5)]:
            g.disc(cx + ox, oy, r, K)
    else:
        g.ell(cx, 10, 7.5, 7.2, K)

    # Shoulders / outfit
    if idx == 0:  # Hendrik: black turtleneck
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], K)
        g.rect(13, 18, 8, 5, K)
        g.line(14, 19, 20, 19, P)
        g.line(14, 21, 20, 21, A)
    elif idx == 1:  # Mara: red collar coat
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], A)
        g.poly([(13, 21), (17, 26), (21, 21)], P)
        g.line(13, 21, 17, 26, K)
        g.line(21, 21, 17, 26, K)
    elif idx == 2:  # Jonas: hoodie
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], chk(A, P))
        g.line(14, 21, 14, 26, K)
        g.line(20, 21, 20, 26, K)
    elif idx == 3:  # Teo: tee + neck headphones
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], P)
        g.poly_stroke([(3, 27), (6, 21), (28, 21), (31, 27)], K)
        g.disc(12, 23, 2.8, A)
        g.ell_stroke(12, 23, 2.8, 2.8, K)
        g.disc(22, 23, 2.8, A)
        g.ell_stroke(22, 23, 2.8, 2.8, K)
        g.line(14, 24, 20, 24, K)
    elif idx == 4:  # Dana: blazer + lapels
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], K)
        g.poly([(14, 21), (17, 27), (20, 21)], P)
        g.line(12, 21, 16, 27, A)
        g.line(22, 21, 18, 27, A)
    else:  # Lotte/Ruth/Felix: red cardigan
        g.poly([(3, 27), (6, 21), (28, 21), (31, 27)], A)
        g.line(cx, 22, cx, 27, K)
        g.px(cx - 1, 23, P)
        g.px(cx - 1, 25, P)

    # Neck
    g.rect(14, 17, 6, 4, P)
    g.line(14, 17, 14, 20, K)
    g.line(20, 17, 20, 20, K)
    g.line(15, 18, 19, 18, chk(A, P))

    # Face polygon
    fp = [(11, 8), (14, 5), (20, 5), (23, 8), (23, 14), (19, 18), (15, 18), (11, 14)]
    g.poly(fp, P)
    g.poly_stroke(fp, K)
    # Right cheek shadow
    g.line(22, 11, 20, 16, chk(K, P))

    # Front hair bangs per character
    if idx == 0:  # slicked back
        g.poly([(10, 8), (12, 4), (22, 4), (24, 9), (22, 7), (14, 7)], K)
        g.line(14, 5, 19, 5, A)
    elif idx == 1:  # soft side part
        g.poly([(10, 9), (14, 5), (17, 6), (17, 8), (12, 10)], K)
        g.poly([(17, 6), (20, 5), (24, 9), (21, 10), (17, 8)], K)
    elif idx == 2:  # messy fringe
        g.poly([(10, 9), (12, 4), (22, 4), (24, 9), (21, 7), (18, 9), (15, 7), (12, 9)], K)
    elif idx == 3:  # tousled
        g.poly([(10, 9), (11, 4), (16, 3), (23, 4), (24, 9), (21, 8), (17, 7), (13, 8)], K)
        # Beard stipple (kept below eyes & cheeks so expression reads cleanly)
        for y in range(15, 19):
            for x in range(13, 22):
                if g.get(x, y) == P and (x + y * 2) % 2 == 0:
                    g.px(x, y, K)
    elif idx == 4:  # sharp cropped
        g.poly([(10, 10), (11, 5), (22, 5), (24, 10), (22, 9), (15, 7)], K)
        g.line(16, 5, 20, 6, A)
    else:  # curly fringe
        g.poly([(10, 9), (14, 5), (20, 5), (24, 9), (21, 8), (17, 7), (13, 8)], K)

    # Eyes
    if idx == 2:  # unmistakable round pixel glasses!
        g.ell_stroke(14, 11, 2.4, 2.1, K)
        g.ell_stroke(20, 11, 2.4, 2.1, K)
        g.px(17, 11, K)
        g.px(14, 11, K)
        g.px(20, 11, K)
    elif idx == 3:  # tired lids
        g.line(13, 11, 15, 11, K)
        g.line(19, 11, 21, 11, K)
        g.px(14, 12, K)
        g.px(20, 12, K)
        g.px(13, 13, A)
        g.px(21, 13, A)
    else:
        g.px(14, 11, K)
        g.px(15, 11, K)
        g.px(20, 11, K)
        g.px(21, 11, K)

    # Nose + mouth
    g.px(17, 13, K)
    if idx in (1, 5):
        g.line(16, 15, 18, 15, A)
    else:
        g.line(16, 15, 18, 15, K)
    return g


# ============================================================
# 3. BOOT SCENE (240x124 -> 480x248 exact 2x! Ghostline + box towers + stage)
# ============================================================
def make_boot() -> PixGrid:
    g = PixGrid(240, 124, K)
    # Atmospheric Bayer horizon glow (quiet dark upper-left reserved for 3D title!)
    for y in range(44, 86):
        lvl = int((y - 44) * 6 / 42)
        g.rect(0, y, 240, 1, bayer(P, K, lvl))
    # Scattered crisp stars (skip very top-left logo zone slightly sparse)
    for i in range(48):
        sx = int(_hash(i * 4.3) * 234)
        sy = int(_hash(i * 9.7) * 58)
        if sx < 138 and sy < 34 and i % 3 != 0:
            continue
        g.px(sx, sy, P if i % 5 != 0 else A)

    # Crisp crescent moon upper-right
    g.disc(212, 18, 8.2, P)
    g.disc(216, 15, 7.0, K)
    g.px(204, 12, A)
    g.px(222, 26, P)

    # Leaning surreal cardboard-box skyline & office towers across mid-right (x 96..236)
    towers = [
        (92, 60, 14, 24), (108, 48, 18, 36), (128, 30, 22, 54),
        (152, 18, 24, 66), (178, 36, 20, 48), (200, 44, 18, 40), (220, 54, 16, 30),
    ]
    for i, (tx, ty, tw, th) in enumerate(towers):
        g.rect(tx, ty, tw, th, bayer(P, K, 4 + (i % 3) * 2))
        g.rect_border(tx, ty, tw, th, K)
        if i in (2, 3, 4):
            for by in range(ty + 12, ty + th, 14):
                g.line(tx, by, tx + tw, by, K)
            g.rect(tx + tw // 2 - 1, ty + 2, 3, 5, A)
            g.line(tx + 3, ty + 4, tx + tw - 4, ty + 4, P)
        else:
            for wy in range(ty + 4, ty + th - 4, 4):
                for wx in range(tx + 3, tx + tw - 3, 4):
                    if _hash(wx * 7 + wy) > 0.42:
                        g.px(wx, wy, A if _hash(wx + wy * 3) > 0.68 else P)

    # Utility poles & sagging catenary wires
    g.line(18, 48, 18, 94, P)
    g.line(11, 52, 25, 52, P)
    g.line(226, 26, 226, 98, P)
    g.line(218, 32, 234, 32, P)
    g.sag(0, 18, 45, 7, P)
    g.sag(18, 226, 30, 24, P)
    g.sag(18, 226, 36, 29, chk(P, K))

    # Floor horizon & stippled ground
    g.rect(0, 84, 240, 40, bayer(K, P, 13))
    g.line(0, 84, 239, 84, P)

    # Receding lit footpath to center
    g.poly([(46, 123), (96, 84), (138, 84), (156, 123)], bayer(P, K, 10))
    g.line(46, 122, 96, 84, K)
    g.line(156, 122, 138, 84, K)

    # Clean warm stage platform on right for live interactive prop tower (x 132..238, y 94..123)
    g.poly([(136, 94), (236, 94), (239, 123), (128, 123)], bayer(P, K, 12))
    g.line(136, 94, 236, 94, P)
    g.line(136, 95, 236, 95, K)
    g.line(128, 118, 239, 118, K)
    # Stage footlight bulbs
    for fx in range(140, 236, 16):
        g.rect(fx, 119, 3, 2, A)

    # Cozy glowing CRT desk silhouette far-left foreground (x 6..48, y 82..123)
    g.rect(4, 108, 46, 16, K)
    g.line(4, 108, 50, 108, P)
    g.poly([(10, 86), (14, 82), (38, 82), (42, 86), (42, 105), (10, 105)], P)
    g.poly_stroke([(10, 86), (14, 82), (38, 82), (42, 86), (42, 105), (10, 105)], K)
    g.rect(14, 86, 24, 15, K)
    g.line(16, 90, 24, 90, A)
    g.px(38, 102, A)
    g.rect(16, 105, 20, 3, chk(K, P))
    # Tiny steaming mug beside CRT
    g.rect(44, 100, 6, 8, P)
    g.rect_border(44, 100, 6, 8, K)
    g.rect(45, 103, 4, 2, A)

    # Standing bob-cut headphone protagonist gazing right at the growing prop tower!
    fx, fy = 112, 74
    # Long cast shadow
    g.poly([(fx - 26, 118), (fx - 12, 118), (fx + 4, 111), (fx - 4, 109)], chk(K, P))
    # Bob hair & head
    g.disc(fx, fy, 5.2, K)
    g.ell(fx + 2, fy + 1, 2.2, 3.0, P)  # partial side profile looking right
    # Pixel headphones!
    g.rect(fx - 3, fy - 2, 3, 4, A)
    g.line(fx - 2, fy - 4, fx + 1, fy - 5, A)
    # Red scarf + fluttering tail
    g.rect(fx - 4, fy + 5, 8, 2, A)
    g.line(fx - 4, fy + 6, fx - 10, fy + 9, A)
    g.line(fx - 5, fy + 7, fx - 11, fy + 10, A)
    # Coat & tote/backpack
    g.poly([(fx - 5, fy + 7), (fx + 5, fy + 7), (fx + 8, fy + 26), (fx - 7, fy + 26)], K)
    g.rect(fx - 7, fy + 10, 5, 10, bayer(A, K, 10))
    # Legs & boots
    g.line(fx - 2, fy + 26, fx - 3, fy + 38, K, thick=2)
    g.line(fx + 3, fy + 26, fx + 4, fy + 38, K, thick=2)
    g.rect(fx - 4, fy + 37, 4, 2, A)
    g.rect(fx + 3, fy + 37, 4, 2, A)
    return g


# ============================================================
# 4. DESK BACKGROUND (220x118 -> 440x236 exact 2x!)
# Left: window, skyline, CRT, keyboard, mug. Upper wall: pinboard, clock, light rig.
# Right desk half stays clean and open for the living heap!
# ============================================================
def make_desk_bg() -> PixGrid:
    g = PixGrid(220, 118, P)
    # Quiet minimal stippled wall on left, airy paper on right
    g.rect(0, 0, 114, 82, sparse(K, P, 4))
    g.rect(114, 0, 106, 82, sparse(K, P, 6))
    g.line(0, 82, 219, 82, K)
    # Subtle wooden desk surface (y 82..117)
    g.rect(0, 83, 220, 26, P)
    g.line(0, 109, 219, 109, K)
    g.rect(0, 110, 220, 8, chk(K, P))
    # Subtle angled sunlight blind stripes below window corner
    for sy in (86, 92, 98):
        g.line(6, sy, 48 - (sy - 86), sy, bayer(P, K, 13))
    for lx, ly, ll in [(8, 92, 24), (56, 98, 30), (120, 90, 28), (156, 102, 34), (178, 94, 22)]:
        g.line(lx, ly, lx + ll, ly, chk(K, P))

    # Left Apartment Window (x 6..78, y 6..64)
    g.rect(6, 6, 72, 58, K)
    g.rect(8, 8, 68, 54, bayer(P, K, 12))
    # Dusk skyline
    for bx, bw, bh in [(8, 12, 24), (21, 14, 34), (36, 10, 20), (47, 16, 28), (64, 12, 18)]:
        g.rect(bx, 62 - bh, bw, bh, K)
        for wy in range(62 - bh + 3, 58, 4):
            for wx in range(bx + 2, bx + bw - 2, 4):
                if _hash(wx * 5 + wy) > 0.55:
                    g.px(wx, wy, A if _hash(wx + wy) > 0.65 else P)
    # Venetian blind slats top
    for by in range(8, 28, 3):
        g.line(8, by, 75, by, P)
        g.line(8, by + 1, 75, by + 1, K)
    g.line(42, 28, 42, 62, K)
    g.rect(4, 62, 76, 4, P)
    g.rect_border(4, 62, 76, 4, K)

    # Charming Wall Pinboard (x 84..148, y 8..38)
    g.rect(84, 8, 64, 30, chk(K, P))
    g.rect_border(84, 8, 64, 30, K)
    g.rect_border(85, 9, 62, 28, P)
    # Note 1 (left)
    g.rect(89, 13, 15, 16, P)
    g.rect_border(89, 13, 15, 16, K)
    g.px(96, 13, A)
    g.line(92, 18, 100, 18, K)
    g.line(92, 21, 98, 21, A)
    g.line(92, 24, 99, 24, K)
    # Note 2 (bottom center small sticky)
    g.rect(109, 20, 14, 13, P)
    g.rect_border(109, 20, 14, 13, K)
    g.px(116, 20, A)
    g.line(112, 25, 119, 25, K)
    g.line(112, 28, 117, 28, K)
    # Note 3 (right taped photo card)
    g.rect(128, 12, 15, 17, P)
    g.rect_border(128, 12, 15, 17, K)
    g.rect(133, 10, 5, 3, A)
    g.rect(131, 15, 9, 8, chk(K, P))
    g.px(135, 18, A)
    # Tiny red yarn connecting pins!
    g.line(96, 14, 116, 21, A)
    g.line(116, 21, 135, 13, A)

    # Round Pixel Wall Clock (cx=164, cy=20, r=8; animated hands in drawDesk!)
    g.disc(164, 20, 8.2, K)
    g.disc(164, 20, 6.8, P)
    g.px(164, 14, A)  # 12 o'clock tick
    g.px(170, 20, K)
    g.px(164, 26, K)
    g.px(158, 20, K)
    g.px(164, 20, K)

    # Ceiling Stage-Spotlight Fixture/Hood above pile zone (x 176..202, y 0..10)
    g.line(189, 0, 189, 4, K, thick=2)
    g.poly([(180, 3), (198, 3), (202, 9), (176, 9)], K)
    g.line(178, 9, 200, 9, P)
    g.rect(185, 5, 4, 2, A)  # indicator LED
    g.px(189, 9, A)

    # Curved vintage CRT monitor (left desk)
    g.poly([(16, 46), (22, 40), (58, 40), (62, 46), (62, 78), (56, 84), (22, 84), (16, 78)], P)
    g.poly_stroke([(16, 46), (22, 40), (58, 40), (62, 46), (62, 78), (56, 84), (22, 84), (16, 78)], K)
    # Rear angled housing
    g.poly([(16, 46), (10, 50), (10, 74), (16, 78)], chk(K, P))
    g.poly_stroke([(16, 46), (10, 50), (10, 74), (16, 78)], K)
    # Dark CRT screen + gentle glow scanline
    g.rect(22, 46, 34, 28, K)
    g.line(25, 50, 38, 50, A)
    g.line(25, 54, 44, 54, P)
    g.line(25, 58, 34, 58, P)
    g.px(54, 78, A)  # power LED
    # Stand base
    g.rect(24, 84, 30, 5, chk(K, P))
    g.rect_border(24, 84, 30, 5, K)

    # Perspective keyboard + coiled cord + rounded mouse
    g.poly([(16, 93), (62, 93), (68, 102), (10, 102)], P)
    g.poly_stroke([(16, 93), (62, 93), (68, 102), (10, 102)], K)
    for kx in range(16, 62, 5):
        g.px(kx, 96, K)
        g.px(kx - 1, 99, K)
    g.bezier((62, 86), (72, 84), (76, 92), K)
    g.ell(79, 95, 5, 3, P)
    g.ell_stroke(79, 95, 5, 3, K)
    g.line(79, 92, 79, 95, K)

    # Steaming curved coffee mug (x 88..98, y 73..87)
    g.rect(86, 75, 11, 12, P)
    g.rect_border(86, 75, 11, 12, K)
    g.rect(87, 79, 9, 2, A)
    g.ell_stroke(98, 81, 2.5, 3.2, K)
    g.bezier((89, 73), (87, 68), (90, 64), K)
    g.bezier((94, 73), (96, 68), (93, 63), chk(K, P))
    return g


# ============================================================
# 5. BACKLIT CONFRONTATION (220x118 -> 440x236 exact 2x! pasted_7 homage)
# ============================================================
def make_confront() -> PixGrid:
    g = PixGrid(220, 118, K)
    # Soft flanking Bayer wall glow
    g.rect(0, 0, 56, 100, bayer(K, P, 14))
    g.rect(164, 0, 56, 100, bayer(K, P, 14))
    # Tall blazing gridded window
    g.rect(56, 4, 108, 86, P)
    # Distant faint red cloud band outside
    g.poly([(56, 56), (92, 46), (124, 52), (164, 42), (164, 90), (56, 90)], chk(A, P))
    for wx in (56, 92, 128, 163):
        g.line(wx, 4, wx, 90, K, thick=2)
    for wy in (4, 34, 62, 90):
        g.line(56, wy, 164, wy, K, thick=2)

    # High-back chair silhouette
    g.poly([(76, 88), (78, 52), (86, 46), (134, 46), (142, 52), (144, 88)], chk(K, P))
    g.poly_stroke([(76, 88), (78, 52), (86, 46), (134, 46), (142, 52), (144, 88)], K)
    # Figure silhouette (head + neck + shoulders)
    g.poly([(62, 96), (68, 66), (86, 58), (134, 58), (152, 66), (158, 96)], K)
    g.ell(110, 42, 15, 19, K)
    # Haunting pale staring eyes + pinpoint vermilion pupils!
    g.ell(103, 42, 4.2, 2.5, P)
    g.ell(117, 42, 4.2, 2.5, P)
    g.px(103, 42, K)
    g.px(104, 42, A)
    g.px(117, 42, K)
    g.px(118, 42, A)

    # Desk + gracefully clasped pale hands foreground
    g.rect(0, 92, 220, 26, K)
    g.line(0, 92, 219, 92, P)
    g.poly([(86, 91), (96, 84), (110, 82), (124, 84), (134, 91), (130, 95), (90, 95)], P)
    g.poly_stroke([(86, 91), (96, 84), (110, 82), (124, 84), (134, 91)], K)
    for fx in (100, 106, 112, 118):
        g.line(fx, 84, fx - 2, 92, K)
    return g


# ============================================================
# 6. 1-BIT DUNGEON ROOM LABYRINTH (220x118 -> 440x236 exact 2x! image_2)
# ============================================================
def make_labyrinth() -> PixGrid:
    g = PixGrid(220, 118, K)
    # Mysterious radial Bayer light cone centered on handheld lantern (left)
    lx, ly = 38, 86
    for y in range(118):
        for x in range(220):
            d = math.hypot((x - lx) * 0.9, (y - ly) * 1.15)
            # Keep center void deeply dark for mystery!
            if 78 < x < 142 and y < 74:
                continue
            if d < 105:
                lvl = int((1.0 - d / 105.0) * 14)
                if BAYER4[y & 3][x & 3] < lvl:
                    g.buf[y * 220 + x] = P

    # Leaning silhouette stacks of cardboard boxes on left & right walls
    left_boxes = [(0, 44, 24, 26), (0, 70, 30, 28), (22, 54, 26, 24), (48, 36, 22, 30), (48, 66, 28, 30)]
    for x, y, w, h in left_boxes:
        g.rect_border(x, y, w, h, K)
        g.line(x + 2, y + 6, x + w - 2, y + 6, K)
    right_boxes = [(150, 40, 24, 28), (146, 68, 28, 28), (176, 30, 26, 32), (174, 62, 32, 34), (194, 48, 26, 28)]
    for x, y, w, h in right_boxes:
        g.rect_border(x, y, w, h, K)
        g.line(x + 2, y + 8, x + w - 2, y + 8, K)

    # Perspective floorboards in foreground
    for fx in (30, 62, 92, 128, 158, 190):
        g.line(110, 70, fx, 117, K)
    g.line(0, 72, 76, 72, P)
    g.line(144, 72, 219, 72, P)

    # Hanging coat silhouette left wall
    g.poly([(50, 18), (64, 18), (68, 46), (48, 46)], K)
    g.poly_stroke([(50, 18), (64, 18), (68, 46), (48, 46)], P)

    # Charming hand-held vintage lantern bottom-left
    g.bezier((14, 72), (24, 66), (38, 68), P, thick=2)
    g.rect(28, 72, 16, 4, K)
    g.rect(30, 76, 12, 18, A)
    g.ell(36, 85, 3.5, 5.5, P)
    g.line(29, 76, 29, 94, K)
    g.line(43, 76, 43, 94, K)
    g.rect(27, 94, 18, 5, K)
    g.line(28, 96, 44, 96, P)
    return g


# ============================================================
# 7. HAND-PIXELLED CUTOUT PROPS, PLANTS & WIN95 SKULL
# ============================================================
def make_props():
    sprites = {}

    # Cardboard carton (26x22)
    g = PixGrid(26, 22)
    g.poly([(3, 7), (13, 2), (23, 7), (13, 12)], P)
    g.poly([(3, 7), (13, 12), (13, 20), (3, 15)], P)
    g.poly([(13, 12), (23, 7), (23, 15), (13, 20)], chk(K, P))
    g.line(8, 5, 18, 10, A)  # red tape
    g.line(18, 10, 18, 14, A)
    g.rect(5, 11, 4, 3, A)  # label sticker
    g.outline(K)
    sprites["sp_carton"] = g

    # Chunky ankle boots (26x24)
    g = PixGrid(26, 24)
    for ox, oy in [(1, 2), (10, 5)]:
        g.poly([(ox + 2, oy), (ox + 8, oy), (ox + 9, oy + 10), (ox + 14, oy + 12), (ox + 14, oy + 16), (ox + 1, oy + 16), (ox + 1, oy + 9)], K)
        g.line(ox + 2, oy + 15, ox + 13, oy + 15, P)
        g.line(ox + 6, oy + 3, ox + 9, oy + 4, A)  # red laces
        g.line(ox + 6, oy + 6, ox + 10, oy + 7, A)
        g.line(ox + 7, oy + 9, ox + 11, oy + 10, A)
    g.outline(K)
    sprites["sp_boots"] = g

    # Perfume bottle with bow (20x26)
    g = PixGrid(20, 26)
    g.rect(7, 2, 6, 4, A)
    g.rect(8, 6, 4, 3, K)
    g.poly([(4, 11), (8, 9), (12, 9), (16, 11), (17, 19), (14, 24), (6, 24), (3, 19)], P)
    g.poly([(5, 16), (15, 16), (14, 23), (6, 23)], chk(A, P))
    g.line(6, 11, 5, 18, P)
    g.stamp(5, 7, ["AA.KK.AA", ".AAAAAA.", "AA.KK.AA"])
    g.outline(K)
    sprites["sp_perfume"] = g

    # Sweater top on wooden hanger (26x26)
    g = PixGrid(26, 26)
    g.bezier((13, 1), (16, 1), (14, 4), K)
    g.line(13, 4, 7, 8, A)
    g.line(13, 4, 19, 8, A)
    g.poly([(6, 8), (20, 8), (24, 19), (20, 20), (18, 13), (18, 24), (8, 24), (8, 13), (6, 20), (2, 19)], P)
    g.rect(8, 14, 10, 3, A)  # chest stripe
    g.line(8, 22, 18, 22, chk(K, P))
    g.outline(K)
    sprites["sp_greentop"] = g

    # Studio ring light on tripod (22x28)
    g = PixGrid(22, 28)
    g.disc(11, 9, 7.5, P)
    g.disc(11, 9, 4.2, T)
    g.line(11, 17, 11, 21, A)
    g.line(11, 20, 4, 26, K)
    g.line(11, 20, 11, 27, K)
    g.line(11, 20, 18, 26, K)
    g.outline(K)
    sprites["sp_ringlight"] = g

    # Stack of 3 hardcover books (26x22)
    g = PixGrid(26, 22)
    g.poly([(2, 14), (20, 14), (24, 18), (6, 18)], K)
    g.line(6, 19, 24, 19, P)
    g.poly([(4, 9), (22, 9), (24, 13), (6, 13)], A)
    g.line(7, 14, 23, 14, P)
    g.poly([(3, 4), (21, 4), (23, 8), (5, 8)], P)
    g.line(18, 6, 19, 19, A)  # bookmark ribbon
    g.outline(K)
    sprites["sp_book"] = g

    # Lush monstera plant (32x38)
    g = PixGrid(32, 38)
    g.poly([(9, 24), (23, 24), (21, 36), (11, 36)], P)
    g.rect(10, 28, 12, 3, A)
    g.rect(8, 22, 16, 3, P)
    g.line(16, 22, 10, 12, K)
    g.line(16, 22, 22, 11, K)
    g.line(16, 22, 16, 8, K)
    g.leaf(12, 14, -135, 11, 4.5, K)
    g.leaf(20, 14, -45, 11, 4.5, K)
    g.leaf(16, 10, -90, 9, 4.2, K)
    g.leaf(10, 19, -165, 9, 3.8, chk(K, P))
    g.leaf(22, 19, -15, 9, 3.8, chk(K, P))
    # Monstera fenestration slits for unmistakable silhouette
    for sx, sy in [(8, 10), (11, 8), (23, 10), (20, 8), (15, 5), (17, 6)]:
        g.px(sx, sy, P)
    g.outline(K)
    sprites["sp_plant_lush"] = g

    # Wilted drooping plant (32x38)
    g = PixGrid(32, 38)
    g.poly([(9, 24), (23, 24), (21, 36), (11, 36)], P)
    g.rect(10, 28, 12, 3, chk(A, P))
    g.rect(8, 22, 16, 3, P)
    g.bezier((16, 22), (14, 12), (24, 16), K, thick=1)
    g.leaf(22, 16, 65, 9, 3.2, chk(K, A))
    g.leaf(13, 18, 120, 8, 2.8, chk(K, P))
    g.leaf(24, 33, 15, 6, 2.5, A)  # fallen leaf
    g.outline(K)
    sprites["sp_plant_wilted"] = g

    # Worn teddy bear plush with drooping ear (24x26)
    g = PixGrid(24, 26)
    g.disc(7, 6, 3.2, P)
    g.disc(7, 6, 1.3, A)
    g.disc(17, 7, 3.0, P)  # loose drooping ear
    g.disc(17, 7, 1.2, chk(K, A))
    g.ell(12, 19, 6.2, 5.8, P)
    g.disc(12, 10, 6.0, P)
    g.ell(12, 12, 2.8, 2.0, P)
    g.rect(9, 8, 2, 2, K)
    g.rect(14, 8, 2, 2, K)
    g.rect(11, 11, 2, 1, K)
    g.stamp(8, 15, ["AA.KK.AA", ".AAAAAA."])
    g.outline(K)
    sprites["sp_plush"] = g

    # Ceramic swan (24x24)
    g = PixGrid(24, 24)
    g.ell(10, 17, 7.5, 4.8, P)
    g.bezier((14, 14), (19, 8), (15, 4), P, thick=3)
    g.disc(15, 4, 2.2, P)
    g.poly([(17, 3), (21, 5), (17, 6)], A)  # beak
    g.px(16, 4, K)
    g.bezier((5, 16), (9, 13), (14, 17), chk(K, P))
    g.outline(K)
    sprites["sp_swan"] = g

    # Striped scarf with price tag (24x26)
    g = PixGrid(24, 26)
    g.ell(12, 9, 8.0, 5.0, lambda x, y: A if (x // 2) % 2 == 0 else P)
    g.ell(12, 9, 3.5, 2.0, T)
    g.poly([(12, 13), (17, 13), (19, 23), (14, 23)], lambda x, y: A if (y // 2) % 2 == 0 else P)
    g.line(17, 15, 21, 18, K)
    g.rect(19, 18, 4, 5, P)  # dangling price tag
    g.outline(K)
    sprites["sp_scarf"] = g

    # Mini retro synth keyboard (30x18)
    g = PixGrid(30, 18)
    g.rect(2, 3, 26, 13, A)
    g.rect(4, 8, 22, 6, P)
    for kx in range(5, 25, 3):
        g.rect(kx, 8, 2, 3, K)
    g.disc(6, 5, 1.5, K)
    g.disc(11, 5, 1.5, P)
    g.rect(15, 4, 8, 2, K)
    g.outline(K)
    sprites["sp_keyboard"] = g

    # Boutique shopping bag (22x26)
    g = PixGrid(22, 26)
    g.bezier((8, 7), (11, 0), (14, 7), K)
    g.poly([(4, 7), (18, 7), (19, 24), (3, 24)], P)
    g.poly([(14, 7), (18, 7), (19, 24), (15, 24)], A)
    g.line(4, 10, 18, 10, K)
    g.outline(K)
    sprites["sp_bag"] = g

    # Coffee cup lid keepsake (22x14 — keepsakes.py homage!)
    g = PixGrid(22, 14)
    g.ell(11, 6, 8.5, 4.0, P)
    g.rect(2, 7, 18, 4, P)
    g.rect(3, 8, 16, 2, A)
    g.rect(14, 3, 4, 2, K)
    g.outline(K)
    sprites["sp_coffee_lid"] = g

    # Curled 'thx' post-it keepsake (20x20)
    g = PixGrid(20, 20)
    g.rect(2, 3, 16, 15, P)
    g.rect(6, 1, 8, 4, A)  # tape
    g.stamp(4, 8, [
        ".K..K..K.K",
        "KKK.KK..K.",
        ".K..K.K.K.",
        ".K..K.KK.K",
    ])
    g.poly([(14, 18), (18, 14), (18, 18)], T)
    g.line(14, 18, 18, 14, K)
    g.outline(K)
    sprites["sp_postit"] = g

    # Articulated desk lamp (24x26)
    g = PixGrid(24, 26)
    g.ell(9, 23, 6.0, 2.2, K)
    g.line(9, 22, 5, 13, K, thick=2)
    g.line(5, 13, 13, 5, K, thick=2)
    g.poly([(10, 5), (16, 3), (22, 9), (16, 12)], P)
    g.disc(18, 9, 2.2, A)
    g.outline(K)
    sprites["sp_lamp"] = g

    # Retro label maker (24x20)
    g = PixGrid(24, 20)
    g.disc(13, 7, 5.5, K)
    g.disc(13, 7, 2.5, A)
    g.poly([(11, 10), (19, 10), (20, 18), (14, 18)], P)
    g.bezier((8, 8), (3, 10), (5, 17), P, thick=2)
    g.outline(K)
    sprites["sp_labelmaker"] = g

    # Iconic chunky 1-bit Win95 crying X-eye skull (36x36 — pasted_3 homage!)
    g = PixGrid(36, 36)
    g.ell(18, 14, 12.5, 11.0, P)
    g.rect(10, 21, 16, 10, P)
    # Shadow cheek dither
    g.ell(25, 17, 4.0, 5.5, chk(K, P))
    # One hollow eye socket, one crisp X-eye
    g.ell(23, 14, 3.8, 3.8, K)
    g.line(10, 11, 16, 17, K, thick=2)
    g.line(16, 11, 10, 17, K, thick=2)
    # Nose triangle + teeth gaps
    g.poly([(16, 20), (20, 20), (18, 17)], K)
    for tx in (13, 17, 21, 24):
        g.line(tx, 26, tx, 31, K)
    # Dramatic red pixel tear!
    g.line(23, 19, 23, 25, A, thick=2)
    g.px(23, 26, A)
    g.outline(K)
    sprites["sp_skull"] = g

    return sprites


# ============================================================
# 8. EIGHT MINIMALIST POETIC DAYDREAMS (160x88 -> 440x236!)
# ============================================================
def make_daydreams():
    dds = {}

    # 1. Espresso machine + 2 steaming mugs + 2 silhouettes
    g = PixGrid(160, 88, P)
    g.rect(0, 0, 160, 88, chk(A, P))
    g.rect(0, 62, 160, 26, K)
    g.rect(62, 24, 36, 38, P)
    g.rect_border(62, 24, 36, 38, K)
    g.rect(68, 32, 24, 10, K)
    g.rect(50, 52, 10, 10, P)
    g.rect(100, 52, 10, 10, P)
    g.bezier((55, 50), (52, 42), (57, 34), P)
    g.bezier((105, 50), (108, 42), (103, 34), P)
    for fx, fdir in [(30, 1), (130, -1)]:
        g.disc(fx, 34, 12, K)
        g.poly([(fx - 20, 87), (fx - 14, 46), (fx + 14, 46), (fx + 20, 87)], K)
        g.px(fx + fdir * 9, 34, P)
    dds["dd_espresso"] = g

    # 2. Sudden rain under striped awning
    g = PixGrid(160, 88, K)
    g.rect(0, 0, 160, 88, bayer(P, K, 3))
    for ax in range(0, 160, 16):
        g.rect(ax, 0, 8, 16, A)
        g.rect(ax + 8, 0, 8, 16, P)
    g.rect(54, 16, 52, 62, chk(A, P))
    g.rect_border(54, 16, 52, 62, K)
    g.disc(72, 38, 6, K)
    g.rect(66, 44, 12, 32, K)
    g.disc(88, 41, 5.5, K)
    g.rect(82, 47, 12, 29, K)
    g.line(68, 47, 92, 47, A)  # shared scarf
    for i in range(42):
        rx = int(_hash(i * 11.3) * 160)
        ry = 18 + int(_hash(i * 7.1) * 70)
        g.line(rx, ry, rx - 3, ry + 8, P)
    dds["dd_awning"] = g

    # 3. Night tram #4 sharing earbuds
    g = PixGrid(160, 88, A)
    g.rect(14, 8, 132, 44, K)
    g.rect(16, 10, 128, 40, bayer(P, K, 5))
    for wx, wy in [(32, 22), (76, 18), (118, 28), (52, 34), (102, 20)]:
        g.disc(wx, wy, 4.5, A)
        g.px(wx, wy, P)
    g.rect(0, 54, 160, 34, chk(A, K))
    g.disc(66, 44, 8, K)
    g.poly([(50, 87), (56, 52), (76, 52), (80, 87)], K)
    g.disc(94, 41, 8.5, K)
    g.poly([(80, 87), (84, 49), (104, 49), (110, 87)], K)
    g.sag(70, 88, 46, 12, P)  # headphone cord!
    dds["dd_tram"] = g

    # 4. Corner bar table with candle
    g = PixGrid(160, 88, K)
    g.ell(80, 48, 66, 44, bayer(A, K, 7))
    g.rect(34, 62, 92, 8, A)
    g.rect(77, 48, 6, 14, P)
    g.ell(80, 44, 2.5, 4, A)
    g.px(80, 45, P)
    # Wine glasses on stems
    g.rect(56, 46, 8, 7, P)
    g.rect(57, 49, 6, 3, A)
    g.line(60, 53, 60, 61, P)
    g.line(57, 61, 63, 61, P)
    g.rect(96, 46, 8, 7, P)
    g.rect(97, 49, 6, 3, A)
    g.line(100, 53, 100, 61, P)
    g.line(97, 61, 103, 61, P)
    # Two silhouettes with subtle warm rim highlight facing candle
    g.disc(34, 34, 11, K)
    g.bezier((43, 27), (46, 35), (42, 42), P)
    g.poly([(14, 87), (22, 46), (48, 46), (54, 87)], K)
    g.disc(126, 36, 11, K)
    g.bezier((117, 29), (114, 37), (118, 44), P)
    g.poly([(106, 87), (112, 48), (138, 48), (146, 87)], K)
    dds["dd_bar"] = g

    # 5. Tiny kitchen, steaming pot & night window
    g = PixGrid(160, 88, P)
    g.rect(0, 0, 160, 88, sparse(K, P, 3))
    g.rect(96, 8, 50, 44, K)
    g.rect(98, 10, 46, 40, bayer(P, K, 3))
    g.px(110, 22, A)
    g.px(128, 30, P)
    g.rect(0, 58, 160, 30, chk(K, P))
    # Pasta pot with handles, lid knob & flame
    g.rect(28, 40, 34, 18, A)
    g.rect_border(28, 40, 34, 18, K)
    g.rect(24, 42, 4, 3, K)
    g.rect(62, 42, 4, 3, K)
    g.rect(26, 37, 38, 3, K)
    g.rect(42, 34, 6, 3, A)
    g.bezier((35, 32), (31, 22), (39, 12), K, thick=2)
    g.bezier((48, 32), (55, 22), (46, 10), K, thick=2)
    g.bezier((42, 31), (45, 21), (41, 14), P, thick=2)
    g.ell(80, 64, 6, 3, A)  # lemon
    dds["dd_kitchen"] = g

    # 6. Lisbon balcony sunset + two coffees
    g = PixGrid(160, 88, A)
    for y in range(0, 44, 4):
        g.rect(0, y, 160, 2, chk(A, P))
    g.disc(80, 40, 12, P)
    g.rect(0, 44, 160, 44, bayer(K, A, 9))
    g.line(0, 58, 159, 58, K, thick=3)
    for rx in range(4, 160, 12):
        g.line(rx, 58, rx, 87, K, thick=2)
    g.rect(56, 48, 12, 10, P)
    g.rect_border(56, 48, 12, 10, K)
    g.rect(92, 48, 12, 10, P)
    g.rect_border(92, 48, 12, 10, K)
    dds["dd_balcony"] = g

    # 7. Wedding toast under string lights
    g = PixGrid(160, 88, K)
    g.rect(0, 0, 160, 88, bayer(A, K, 4))
    g.sag(0, 159, 6, 16, P, bulb_every=18, bulb_c=A)
    g.sag(0, 159, 18, 12, P, bulb_every=22, bulb_c=P)
    for gx in (20, 46, 118, 140):
        g.disc(gx, 52, 6, K)
        g.rect(gx - 7, 58, 14, 30, K)
    g.disc(80, 42, 9, K)
    g.poly([(64, 87), (69, 52), (91, 52), (96, 87)], K)
    g.line(91, 54, 102, 42, K, thick=3)
    g.rect(100, 32, 7, 10, P)
    g.rect(101, 36, 5, 5, A)
    dds["dd_toast"] = g

    # 8. Sunlit empty room with morning light
    g = PixGrid(160, 88, P)
    g.rect(0, 0, 160, 88, chk(A, P))
    g.rect(38, 10, 60, 48, P)
    g.rect_border(38, 10, 60, 48, K)
    g.line(68, 10, 68, 58, K, thick=2)
    g.rect(0, 58, 160, 30, bayer(K, P, 8))
    g.poly([(38, 58), (98, 58), (138, 87), (22, 87)], P)
    dds["dd_flat"] = g

    return dds


# ============================================================
# 9. FOUR MINIMALIST ENDING TABLEAUX (160x88 -> 440x236!)
# ============================================================
def make_endings():
    ends = {}

    # 1. collapse_hot — stage spotlight on box heap, empty seats
    g = PixGrid(160, 88, K)
    g.poly([(62, 0), (98, 0), (132, 62), (28, 62)], bayer(P, K, 12))
    g.poly([(0, 0), (30, 0), (20, 60), (0, 60)], A)
    g.poly([(130, 0), (160, 0), (160, 60), (140, 60)], A)
    for bx, by, bw, bh in [(54, 48, 22, 16), (78, 46, 26, 18), (64, 32, 20, 16), (82, 34, 18, 14), (72, 22, 16, 12)]:
        g.rect(bx, by, bw, bh, P)
        g.rect_border(bx, by, bw, bh, K)
        g.px(bx + bw // 2, by + 3, A)
    for sx in range(8, 152, 20):
        g.poly([(sx, 87), (sx + 2, 70), (sx + 14, 70), (sx + 16, 87)], K)
        g.line(sx + 2, 70, sx + 14, 70, A)
    ends["end_collapse_hot"] = g

    # 2. they_leave — open farewell card + pen beside rainy window
    g = PixGrid(160, 88, K)
    g.rect(10, 6, 76, 40, bayer(P, K, 7))
    g.rect_border(10, 6, 76, 40, P)
    for i in range(18):
        rx = 12 + int(_hash(i * 6.3) * 70)
        ry = 8 + int(_hash(i * 4.1) * 34)
        g.line(rx, ry, rx - 2, ry + 5, P)
    g.rect(0, 48, 160, 40, chk(K, P))
    # Open folded greeting card
    g.poly([(40, 56), (78, 52), (114, 58), (82, 78), (40, 74)], P)
    g.poly_stroke([(40, 56), (78, 52), (114, 58), (82, 78), (40, 74)], A)
    g.line(78, 52, 82, 78, K)
    g.line(118, 66, 140, 56, A, thick=2)  # pen
    ends["end_they_leave"] = g

    # 3. new_job — moving boxes beside bright sunlit open doorway
    g = PixGrid(160, 88, chk(K, P))
    g.rect(24, 12, 42, 62, P)
    g.rect_border(24, 12, 42, 62, K)
    g.poly([(24, 74), (66, 74), (96, 87), (8, 87)], P)
    for bx, by, bw, bh in [(92, 52, 26, 22), (120, 50, 26, 24), (102, 32, 24, 20), (128, 34, 20, 18)]:
        g.rect(bx, by, bw, bh, P)
        g.rect_border(bx, by, bw, bh, K)
        g.rect(bx + bw // 2 - 2, by + 1, 4, 6, A)
    ends["end_new_job"] = g

    # 4. enough — peaceful kettle steaming beside lush monstera on bright sill
    g = PixGrid(160, 88, P)
    g.rect(0, 0, 160, 88, sparse(K, P, 4))
    g.rect(24, 6, 112, 54, P)
    g.rect_border(24, 6, 112, 54, K)
    g.line(80, 6, 80, 60, K, thick=2)
    g.rect(0, 60, 160, 28, chk(K, P))
    # Steaming kettle
    g.ell(54, 52, 14, 11, P)
    g.ell_stroke(54, 52, 14, 11, K)
    g.bezier((44, 42), (54, 32), (64, 42), A, thick=2)
    g.line(68, 50, 74, 42, K, thick=2)
    g.bezier((75, 38), (72, 28), (77, 18), P, thick=2)
    # Lush monstera beside kettle
    g.poly([(100, 44), (122, 44), (119, 64), (103, 64)], A)
    g.poly_stroke([(100, 44), (122, 44), (119, 64), (103, 64)], K)
    g.leaf(106, 36, -135, 16, 6.5, K)
    g.leaf(116, 36, -45, 16, 6.5, K)
    g.leaf(111, 30, -90, 15, 6.0, K)
    ends["end_enough"] = g

    return ends


def save_png_b64(g: PixGrid, name: str, transparent: bool = False) -> str:
    im = g.to_png_image()
    path = OUT_DIR / f"{name}.png"
    kw = {"optimize": True}
    if transparent:
        kw["transparency"] = 4
    im.save(path, format="PNG", **kw)
    buf = io.BytesIO()
    im.save(buf, format="PNG", **kw)
    return base64.b64encode(buf.getvalue()).decode("ascii")


def render_preview(g: PixGrid) -> Image.Image:
    rgb = Image.new("RGB", (g.w, g.h))
    dst = rgb.load()
    for y in range(g.h):
        for x in range(g.w):
            dst[x, y] = VERMILION.get(g.buf[y * g.w + x], VERMILION[4])
    return rgb


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    atlas = {}
    previews = []

    def add(name: str, g: PixGrid, transparent: bool = False):
        atlas[name] = save_png_b64(g, name, transparent=transparent)
        previews.append((name, render_preview(g)))

    for mood in ("calm", "crush", "wired", "grey"):
        add(f"portrait_{mood}", make_portrait(mood), transparent=False)

    add("boot", make_boot())
    add("desk_bg", make_desk_bg())
    add("confront", make_confront())
    add("labyrinth_bg", make_labyrinth())

    for i in range(6):
        add(f"col_{i}", make_colleague(i))

    for k, sp in make_props().items():
        add(k, sp, transparent=True)

    for k, dd in make_daydreams().items():
        add(k, dd)

    for k, ed in make_endings().items():
        add(k, ed)

    js_lines = [
        "/* PILE OF LIFE — Pure Hand-Crafted 3-Ink Pixel-Art Atlas (ZERO AI, Auto-generated by craft_pixel_art.py) */",
        "(function () {",
        "  window.POL = window.POL || {};",
        "  POL.ART_B64 = " + json.dumps(atlas, separators=(",", ":")) + ";",
        "})();",
        "",
    ]
    ATLAS_JS.write_text("\n".join(js_lines), encoding="utf-8")

    # Contact sheet preview
    cols = 4
    cw, ch = 248, 152
    rows = (len(previews) + cols - 1) // cols
    sheet = Image.new("RGB", (16 + cols * (cw + 8), 24 + rows * ch), (28, 24, 22))
    draw = ImageDraw.Draw(sheet)
    for i, (name, im) in enumerate(previews):
        gx = 16 + (i % cols) * (cw + 8)
        gy = 16 + (i // cols) * ch
        draw.rectangle((gx, gy, gx + cw - 4, gy + ch - 8), fill=(204, 192, 166), outline=(228, 84, 36))
        scale = 3 if max(im.size) <= 38 else (2 if max(im.size) <= 58 else 1)
        thumb = im.resize((im.width * scale, im.height * scale), Image.Resampling.NEAREST)
        thumb.thumbnail((cw - 16, ch - 32), Image.Resampling.NEAREST)
        tx = gx + (cw - 4 - thumb.width) // 2
        ty = gy + 6 + (ch - 32 - thumb.height) // 2
        sheet.paste(thumb, (tx, ty))
        draw.text((gx + 6, gy + ch - 22), f"{name} ({im.width}x{im.height})", fill=(20, 18, 20))
    cp = OUT_DIR / "_contact_sheet.png"
    sheet.save(cp, format="PNG")

    total = sum(len(v) for v in atlas.values())
    print(f"Crafted {len(atlas)} pure 3-ink pixel-art assets -> {ATLAS_JS} ({ATLAS_JS.stat().st_size:,} bytes, raw b64={total:,})")
    print(f"Contact sheet: {cp}")


if __name__ == "__main__":
    main()
