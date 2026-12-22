#!/usr/bin/env python3
"""Pure hand-coded 4-ink pixel-art generator for PILE OF LIFE (v2.1 — 50 assets).

Unlocks the 4th tonal ink role M (MID, sentinel slot 3) alongside K (INK),
P (PAPER), and A (ACCENT), paired with silky 8x8 ordered Bayer halftone ramps
(tone4) inspired by PC-98, Game Boy Pocket, World of Horror, and 3-ink indie
pixel art. Zero mixels: boot, desk, confront, and labyrinth render 1:1 native.

Roles (indexed "P"-mode PNG, remapped live across all 8 retro-OS palettes):
  0 = K (INK / artInk)
  1 = P (PAPER / artPaper)
  2 = A (ACCENT)
  3 = M (MID / artMid)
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
M = 3
T = 4

BAYER4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)

BAYER8 = (
    (0, 32, 8, 40, 2, 34, 10, 42),
    (48, 16, 56, 24, 50, 18, 58, 26),
    (12, 44, 4, 36, 14, 46, 6, 38),
    (60, 28, 52, 20, 62, 30, 54, 22),
    (3, 35, 11, 43, 1, 33, 9, 41),
    (51, 19, 59, 27, 49, 17, 57, 25),
    (15, 47, 7, 39, 13, 45, 5, 37),
    (63, 31, 55, 23, 61, 29, 53, 21),
)

SENTINEL_PAL = [
    0, 0, 0,        # 0 = INK
    255, 255, 255,  # 1 = PAPER
    255, 0, 0,      # 2 = ACCENT
    128, 128, 128,  # 3 = MID (decoded by pixel_art.js to role 3 -> artMid/mid)
    0, 255, 0,      # 4 = TRANSPARENT
] + [0] * (256 * 3 - 15)

VERMILION = {
    0: (20, 18, 20),
    1: (239, 228, 200),
    2: (240, 72, 25),
    3: (139, 129, 111),
    4: (212, 198, 168),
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


def diag(fg, bg, s=5):
    return lambda x, y: fg if ((x + y) % s == 0) else bg


def bayer(fg, bg, level):
    return lambda x, y: fg if BAYER4[y & 3][x & 3] < level else bg


def bayer8(fg, bg, level):
    lv = int(round(level))
    if lv <= 0:
        return solid(bg)
    if lv >= 64:
        return solid(fg)
    return lambda x, y: fg if BAYER8[y & 7][x & 7] < lv else bg


def tone4_px(x: int, y: int, t: float) -> int:
    """Smooth 3-tone (K -> M -> P) ordered 8x8 Bayer ramp for t in [0, 1]."""
    if t <= 0.0:
        return K
    if t >= 1.0:
        return P
    if t < 0.5:
        lvl = int(round((t * 2.0) * 64))
        return M if BAYER8[y & 7][x & 7] < lvl else K
    lvl = int(round(((t - 0.5) * 2.0) * 64))
    return P if BAYER8[y & 7][x & 7] < lvl else M


def tone4(t: float):
    tc = max(0.0, min(1.0, t))
    if tc <= 0.0:
        return solid(K)
    if tc >= 1.0:
        return solid(P)
    if tc < 0.5:
        return bayer8(M, K, tc * 2.0 * 64)
    return bayer8(P, M, (tc - 0.5) * 2.0 * 64)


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
        y_lo, y_hi = max(0, int(y0)), min(self.h, int(y0 + h))
        x_lo, x_hi = max(0, int(x0)), min(self.w, int(x0 + w))
        for y in range(y_lo, y_hi):
            row = y * self.w
            for x in range(x_lo, x_hi):
                c = fn(x, y)
                if c is not None:
                    self.buf[row + x] = c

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
            elif thick == 2:
                self.px(x, y, c)
                self.px(x + 1, y, c)
                self.px(x, y + 1, c)
            else:
                for ox in (-1, 0, 1):
                    for oy in (-1, 0, 1):
                        if abs(ox) + abs(oy) <= 1:
                            self.px(x + ox, y + oy, c)

    def bezier(self, p0, p1, p2, c, thick=1, steps=36):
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
            row = y * self.w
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
                        self.buf[row + x] = c

    def poly_stroke(self, pts, c, close=True, thick=1):
        n = len(pts)
        for i in range(n - (0 if close else 1)):
            self.line(pts[i][0], pts[i][1], pts[(i + 1) % n][0], pts[(i + 1) % n][1], c, thick)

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

    def ell_stroke(self, cx, cy, rx, ry, c, steps=44):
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
        ex = bx + ca * length * 0.85
        ey = by + sa * length * 0.85
        self.line(bx, by, ex, ey, P if pat == solid(K) else K)

    def sag(self, x0, x1, y, drop, c, bulb_every=0, bulb_c=A, thick=1):
        steps = max(1, int(abs(x1 - x0)))
        prev = None
        for i in range(steps + 1):
            t = i / steps
            x = x0 + (x1 - x0) * t
            yy = y + drop * 4 * t * (1 - t)
            if prev is not None:
                self.line(prev[0], prev[1], x, yy, c, thick)
            prev = (x, yy)
            if bulb_every and i > 4 and i < steps - 4 and i % bulb_every == bulb_every // 2:
                xi, yi = int(round(x)), int(round(yy))
                self.px(xi, yi + 1, bulb_c)
                self.px(xi, yi + 2, bulb_c)
                self.px(xi - 1, yi + 2, bulb_c)
                self.px(xi + 1, yi + 2, bulb_c)

    def iso_box(self, x, y, w, h, d, front_pat=None, side_pat=None, top_pat=None, tape=True, label=False, seam=True):
        """Draw a crisp 4-tone 3D isometric cardboard box with Bayer8 shading & red tape."""
        fp = front_pat if front_pat is not None else (lambda px_, py_: tone4_px(px_, py_, 0.82 - ((py_ - y) / max(1, h)) * 0.16))
        sp = side_pat if side_pat is not None else (lambda px_, py_: tone4_px(px_, py_, 0.34 - ((py_ - y) / max(1, h)) * 0.12))
        tp = top_pat if top_pat is not None else tone4(0.92)

        # Top cap
        top = [(x, y), (x + d, y - d // 2), (x + w + d, y - d // 2), (x + w, y)]
        self.poly(top, tp)
        self.poly_stroke(top, K)
        # Subtle center flap seam on top
        if seam and w >= 18:
            self.line(x + d // 2, y - d // 4, x + w + d // 2, y - d // 4, M)

        # Front lit face
        self.rect(x, y, w, h, fp)
        self.rect_border(x, y, w, h, K)
        # Crisp top edge rim highlight inside front face
        if w > 6:
            self.line(x + 1, y + 1, x + w - 2, y + 1, P)

        # Shaded right side face
        side = [(x + w, y), (x + w + d, y - d // 2), (x + w + d, y + h - d // 2), (x + w, y + h)]
        self.poly(side, sp)
        self.poly_stroke(side, K)

        # Signature vertical red packing tape strip over front lip & top seam
        if tape:
            tw = max(3, w // 6)
            tx = x + (w - tw) // 2
            self.rect(tx, y + 1, tw, min(h // 3 + 3, 14), A)
            self.line(tx, y + 1, tx, y + min(h // 3 + 3, 14), K)
            self.line(tx + 1, y, tx + d + 1, y - d // 2, A, thick=2)
            # Tiny sheen tick on tape lip
            self.px(tx + tw - 1, y + 2, P)

        # Shipping label + tiny barcode / fragile mark
        if label and w >= 22 and h >= 22:
            self.rect(x + 4, y + h - 11, 11, 7, P)
            self.rect_border(x + 4, y + h - 11, 11, 7, K)
            self.line(x + 6, y + h - 9, x + 12, y + h - 9, K)
            self.line(x + 6, y + h - 7, x + 11, y + h - 7, A)
            if w >= 32:
                # Tiny "this side up" arrows on right corner of front
                ax = x + w - 8
                ay = y + h - 10
                self.line(ax, ay + 6, ax, ay + 2, K)
                self.px(ax - 1, ay + 3, K)
                self.px(ax + 1, ay + 3, K)
                self.line(ax + 3, ay + 6, ax + 3, ay + 2, K)
                self.px(ax + 2, ay + 3, K)
                self.px(ax + 4, ay + 3, K)

    def stamp(self, x0, y0, rows):
        mp = {"K": K, "P": P, "A": A, "M": M}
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
# 1. PROTAGONIST PORTRAITS (72x72 — image_5.png grade 3/4 bob!)
# ============================================================
def make_portrait(mood: str) -> PixGrid:
    g = PixGrid(72, 72, P)

    # Quiet, uncluttered backdrop with subtle edge vignette (lets bob silhouette POP!)
    if mood == "grey":
        g.rect(0, 0, 72, 72, lambda x, y: tone4_px(x, y, 0.72 + (y / 140.0) * 0.16))
        for rx in range(5, 70, 8):
            ry = (rx * 17) % 48
            g.line(rx, ry, rx - 3, ry + 12, K)
    elif mood == "wired":
        for y in range(72):
            for x in range(72):
                d = math.hypot(x - 36, y - 34)
                if d > 28 and BAYER8[y & 7][x & 7] < int((d - 28) * 1.4):
                    g.px(x, y, M)
        # Tense radial lines subtly near upper corners
        for lpts in [((2, 6), (12, 14)), ((69, 4), (58, 12)), ((2, 22), (10, 24)), ((70, 20), (61, 22))]:
            g.line(lpts[0][0], lpts[0][1], lpts[1][0], lpts[1][1], K)
    elif mood == "crush":
        for y in range(72):
            for x in range(72):
                d = math.hypot(x - 36, y - 34)
                if d > 31 and BAYER8[y & 7][x & 7] < 10:
                    g.px(x, y, A if (x + y) % 3 == 0 else M)
    else:
        for y in range(72):
            for x in range(72):
                d = math.hypot(x - 36, y - 34)
                if d > 32 and BAYER8[y & 7][x & 7] < int((d - 32) * 1.2):
                    g.px(x, y, M)

    dy = 2 if mood == "grey" else (-1 if mood == "crush" else 0)

    # Smooth sculpted bob back hair mass (graceful asymmetric 3/4 silhouette)
    bob_back = [
        (17, 29 + dy), (17, 18 + dy), (23, 10 + dy), (35, 7 + dy),
        (48, 10 + dy), (56, 17 + dy), (59, 28 + dy), (60, 44 + dy),
        (58, 52 + dy), (52, 54 + dy), (46, 52 + dy), (23, 52 + dy),
        (16, 50 + dy), (14, 42 + dy),
    ]
    g.poly(bob_back, K)

    # Sweater shoulders fading cleanly to crisp horizontal scanlines at bottom (image_5!)
    sh_pts = [(13, 71), (17, 63), (26, 58 + dy // 2), (47, 57 + dy // 2), (56, 62), (60, 71)]
    g.poly(sh_pts, lambda x, y: (A if y < 63 or (y % 2 == 0 and (y < 67 or (x % 3 != 0))) else (M if y == 67 and x % 2 == 0 else P)))
    g.bezier((17, 63), (25, 58 + dy // 2), (31, 57 + dy // 2), K)
    g.bezier((56, 62), (48, 57 + dy // 2), (42, 57 + dy // 2), K)
    # Scoop neckline rim
    g.bezier((29, 57 + dy // 2), (37, 62 + dy // 2), (44, 57 + dy // 2), P)
    g.bezier((29, 57 + dy // 2), (37, 61 + dy // 2), (44, 57 + dy // 2), K)

    # Slim graceful neck with graphic A cast shadow beneath the jawline!
    neck = [(31, 47 + dy), (43, 45 + dy), (44, 59 + dy // 2), (30, 60 + dy // 2)]
    g.poly(neck, P)
    g.poly([(31, 47 + dy), (43, 45 + dy), (43, 52 + dy // 2), (31, 56 + dy // 2)], A)
    g.line(31, 49 + dy, 31, 59 + dy // 2, K)
    g.line(43, 47 + dy, 43, 58 + dy // 2, K)

    # Slim sleek headphones headband hugging the bob crown (never bloating the head)
    g.bezier((17, 29 + dy), (36, 4 + dy), (56, 26 + dy), K, thick=2)
    g.bezier((19, 27 + dy), (36, 5 + dy), (54, 25 + dy), A, thick=1)

    # Graceful 3/4 oval face turned slightly left (image_5 anatomy!)
    face = [
        (21, 25 + dy), (24, 18 + dy), (36, 17 + dy), (46, 21 + dy),
        (50, 29 + dy), (48, 39 + dy), (42, 47 + dy), (33, 51 + dy),
        (26, 48 + dy), (21, 41 + dy), (19, 33 + dy),
    ]
    g.poly(face, P)
    # Clean crisp 1px contour shade along right cheek (no messy speckled dots!)
    g.line(48, 28 + dy, 48, 38 + dy, M)
    g.line(47, 36 + dy, 43, 44 + dy, M)
    g.poly_stroke(face, K)
    g.line(48, 33 + dy, 45, 42 + dy, A if mood == "crush" else M)

    # Delicate ear on visible right side with crisp A inner shadow
    g.ell(50.5, 34.5 + dy, 2.8, 4.6, P)
    g.ell_stroke(50.5, 34.5 + dy, 2.8, 4.6, K)
    g.ell(50.5, 34.5 + dy, 1.3, 2.4, A)

    # Layered smooth swept bangs across brow (no sawtooth triangles!)
    bangs_main = [
        (17, 27 + dy), (20, 16 + dy), (28, 12 + dy), (39, 11 + dy),
        (49, 15 + dy), (53, 25 + dy), (50, 27 + dy), (46, 25 + dy),
        (44, 21 + dy), (42, 26 + dy), (38, 25 + dy), (36, 20 + dy),
        (33, 26 + dy), (28, 25 + dy), (26, 21 + dy), (23, 26 + dy), (20, 23 + dy),
    ]
    g.poly(bangs_main, K)
    # Wispy cheek-framing locks
    g.bezier((20, 24 + dy), (17, 36 + dy), (19, 49 + dy), K, thick=2)
    g.bezier((51, 26 + dy), (55, 39 + dy), (52, 51 + dy), K, thick=2)
    # Delicate 1px A hair sheen highlights catching light on crown & bangs
    for seg in [
        (24, 15, 29, 13), (33, 13, 39, 13), (43, 15, 47, 17),
        (25, 22, 25, 24), (36, 21, 36, 23), (46, 22, 46, 24),
    ]:
        g.line(seg[0], seg[1] + dy, seg[2], seg[3] + dy, A)

    # Stray flyaway hair when wired
    if mood == "wired":
        g.bezier((17, 22), (9, 26), (11, 39), K)
        g.bezier((56, 20), (65, 26), (62, 40), K)
        g.bezier((34, 8), (30, 1), (39, 2), K)

    # Sleek compact earcups resting neatly on the sides
    g.ell(16.5, 34.5 + dy, 3.3, 6.0, A)
    g.ell_stroke(16.5, 34.5 + dy, 3.3, 6.0, K)
    g.line(15.5, 31 + dy, 15.5, 38 + dy, P)
    g.ell(55.5, 35.5 + dy, 3.5, 6.2, A)
    g.ell_stroke(55.5, 35.5 + dy, 3.5, 6.2, K)
    g.line(54.5, 32 + dy, 54.5, 39 + dy, P)

    # Expressive almond eyes (image_5 style: bold curved upper lash, dark iris, P glint!)
    ey = 33 + dy
    if mood == "grey":
        # Heavy shadow falling over upper face using smooth Bayer8 K<->M!
        for y in range(25 + dy, 38 + dy):
            for x in range(19, 49):
                if g.get(x, y) in (P, M):
                    g.px(x, y, bayer8(K, M, 38 if y < 32 + dy else 26))
        # Lowered heavy lids
        g.line(22, ey + 1, 29, ey + 1, K, thick=2)
        g.line(35, ey + 1, 43, ey + 1, K, thick=2)
        g.line(22, ey + 2, 28, ey + 2, K)
        g.line(36, ey + 2, 42, ey + 2, K)
        g.line(23, ey - 3, 29, ey - 2, K)
        g.line(36, ey - 2, 43, ey - 3, K)
        g.px(30, ey + 7, K)
        g.line(28, ey + 12, 34, ey + 12, K)
    elif mood == "wired":
        # Wide sleepless eyes + M under-eye circles
        g.stamp(22, ey - 1, [
            ".KKKKK.",
            "KP.KK.K",
            "K.KKKKK",
            "K.KK.PK",
            ".KKKKK.",
        ])
        g.stamp(35, ey - 1, [
            ".KKKKKK.",
            "KP.KKK.K",
            "K.KKKKKK",
            "K.KKK.PK",
            ".KKKKKK.",
        ])
        g.line(22, ey + 5, 29, ey + 5, bayer8(M, P, 48))
        g.line(35, ey + 5, 43, ey + 5, bayer8(M, P, 48))
        g.line(22, ey - 5, 29, ey - 4, K)
        g.line(36, ey - 4, 44, ey - 6, K)
        g.px(30, ey + 7, K)
        g.line(27, ey + 12, 35, ey + 11, K)
        # Subtle tense hand near collar
        hand = [(43, 61), (47, 49), (51, 48), (53, 53), (50, 63)]
        g.poly(hand, P)
        g.poly_stroke(hand, K)
        g.line(47, 50, 46, 57, K)
        g.line(50, 50, 49, 57, K)
    elif mood == "crush":
        # Bright almond eyes with warm A glint & delicate lower lid
        g.stamp(22, ey, [
            "KKKKKK.",
            "KKPKKKK",
            ".KKAKK.",
            "..KKK..",
        ])
        g.stamp(35, ey, [
            ".KKKKKKK",
            "KKKKPKKK",
            ".KKKAKK.",
            "..KKKK..",
        ])
        g.line(21, ey, 23, ey - 1, A)
        g.line(42, ey, 44, ey - 1, A)
        g.line(23, ey - 4, 29, ey - 5, K)
        g.line(36, ey - 5, 43, ey - 4, K)
        # Soft rosy blush
        g.stamp(21, ey + 6, ["A.A.A", ".A.A."])
        g.stamp(38, ey + 6, ["A.A.A", ".A.A."])
        g.px(30, ey + 7, A)
        g.stamp(28, ey + 11, ["K...KA", ".KKKK."])
        # Crisp 2 sparkles
        g.stamp(60, 10, ["..A..", "..A..", "AAAAA", "..A..", "..A.."])
        g.stamp(7, 15, [".A.", "AAA", ".A."])
    else:
        # Calm deadpan almond eyes with subtle upper lash & delicate corner A accent
        g.stamp(22, ey, [
            "KKKKKK.",
            "KKPKKK.",
            ".KKKKK.",
            "..KKK..",
        ])
        g.stamp(35, ey, [
            ".KKKKKKK",
            "KKKKPKKK",
            ".KKKKKK.",
            "..KKKK..",
        ])
        g.px(21, ey + 1, A)
        g.px(43, ey + 1, A)
        g.line(23, ey - 4, 29, ey - 4, K)
        g.line(36, ey - 4, 43, ey - 3, K)
        g.px(30, ey + 7, A)
        g.stamp(28, ey + 11, ["K...K", ".KKK."])

    return g


# ============================================================
# 2. ALL EIGHT UNIQUE COLLEAGUE BUSTS (48x40 — 4-tone shading!)
# ============================================================
def make_colleague(idx: int) -> PixGrid:
    g = PixGrid(48, 40, P)
    # Soft quiet backdrop vignette with M midtone so silhouettes read crisply
    for y in range(40):
        for x in range(48):
            d = math.hypot(x - 24, y - 18)
            if d > 19 and BAYER8[y & 7][x & 7] < int((d - 19) * 2.2):
                g.px(x, y, A if idx in (1, 7) and (x + y) % 5 == 0 else M)
    cx = 24

    # Back hair silhouette per colleague
    if idx == 1:  # Mara: messy high bun
        g.disc(cx, 5, 5.2, K)
        g.disc(cx + 2, 4, 1.5, A)
        g.ell(cx, 15, 10.2, 9.2, K)
        g.bezier((cx - 10, 17), (cx - 13, 24), (cx - 9, 28), K, thick=2)
    elif idx == 5:  # Lotte: sleek pulled-back ponytail
        g.ell(cx + 9, 18, 4.2, 8.8, K)
        g.line(cx + 8, 12, cx + 10, 19, A)
        g.ell(cx, 14, 10.0, 9.0, K)
    elif idx == 6:  # Ruth: neat sculpted updo
        g.disc(cx, 6, 5.4, K)
        g.line(cx - 3, 6, cx + 3, 6, A)
        g.ell(cx, 15, 10.2, 8.8, K)
    else:
        g.ell(cx, 14, 10.2, 9.2, K)

    # Shoulders / signature outfit with M tonal depth
    sh = [(5, 39), (9, 30), (39, 30), (43, 39)]
    if idx == 0:  # Hendrik: sleek turtleneck with M shoulder sheen
        g.poly(sh, K)
        g.poly([(9, 30), (19, 30), (14, 39), (6, 39)], bayer8(M, K, 22))
        g.rect(18, 25, 12, 8, K)
        g.line(19, 27, 29, 27, M)
        g.line(19, 30, 29, 30, A)
    elif idx == 1:  # Mara: warm accent lapel coat
        g.poly(sh, A)
        g.poly([(31, 30), (39, 30), (43, 39), (33, 39)], bayer8(M, A, 20))
        g.poly([(18, 30), (24, 38), (30, 30)], P)
        g.line(18, 30, 24, 38, K)
        g.line(30, 30, 24, 38, K)
    elif idx == 2:  # Jonas: soft M hoodie with accent drawstrings
        g.poly(sh, bayer8(M, P, 42))
        g.poly_stroke(sh, K)
        g.line(20, 30, 20, 37, A)
        g.line(28, 30, 28, 37, A)
    elif idx == 3:  # Teo: tee + neck headphones
        g.poly(sh, P)
        g.poly([(30, 30), (39, 30), (43, 39), (33, 39)], bayer8(M, P, 28))
        g.poly_stroke(sh, K)
        g.disc(17, 33, 4.0, A)
        g.ell_stroke(17, 33, 4.0, 4.0, K)
        g.disc(31, 33, 4.0, A)
        g.ell_stroke(31, 33, 4.0, 4.0, K)
        g.line(20, 34, 28, 34, K, thick=2)
    elif idx == 4:  # Dana: structured blazer with accent lapels
        g.poly(sh, K)
        g.poly([(9, 30), (16, 30), (12, 39), (5, 39)], bayer8(M, K, 18))
        g.poly([(19, 30), (24, 39), (29, 30)], P)
        g.line(16, 30, 22, 39, A, thick=2)
        g.line(32, 30, 26, 39, A, thick=2)
    elif idx == 5:  # Lotte: athletic zip collar
        g.poly(sh, K)
        g.poly([(32, 30), (39, 30), (43, 39), (34, 39)], bayer8(M, K, 20))
        g.line(cx, 30, cx, 39, P, thick=2)
        g.line(17, 30, 24, 33, A)
        g.line(31, 30, 24, 33, A)
    elif idx == 6:  # Ruth: buttoned cardigan
        g.poly(sh, A)
        g.poly_stroke(sh, K)
        g.poly([(20, 30), (24, 39), (28, 30)], P)
        g.line(cx, 31, cx, 39, K)
        g.px(cx - 2, 34, K)
        g.px(cx - 2, 37, K)
    else:  # Felix: executive collar + lanyard
        g.poly(sh, K)
        g.poly([(19, 30), (24, 36), (29, 30)], P)
        g.line(18, 30, 22, 39, A, thick=2)
        g.line(30, 30, 26, 39, A, thick=2)
        g.rect(22, 36, 4, 3, P)

    # Neck with subtle M cast shadow
    g.rect(20, 24, 8, 7, P)
    g.rect(20, 24, 8, 3, bayer8(M, P, 40))
    g.line(20, 24, 20, 30, K)
    g.line(28, 24, 28, 30, K)

    # Tapered softer face polygon with clean 1px M jaw contour
    fp = [(15, 13), (19, 8), (29, 8), (33, 13), (32, 21), (27, 26), (21, 26), (16, 21)]
    g.poly(fp, P)
    g.line(31, 15, 31, 20, M)
    g.line(30, 21, 26, 25, M)
    g.poly_stroke(fp, K)

    # Front hair bangs per character
    if idx == 0:
        g.poly([(14, 13), (17, 6), (31, 6), (34, 13), (31, 11), (18, 11)], K)
        g.line(20, 8, 27, 8, A)
    elif idx == 1:
        g.poly([(14, 14), (19, 7), (25, 8), (24, 12), (17, 15)], K)
        g.poly([(25, 8), (30, 7), (34, 14), (30, 15), (24, 12)], K)
    elif idx == 2:
        g.poly([(14, 14), (17, 6), (31, 6), (34, 14), (30, 11), (26, 14), (21, 11), (17, 14)], K)
    elif idx == 3:  # Teo: organic stipple stubble (never vertical barcode stripes!)
        g.poly([(14, 14), (16, 6), (23, 5), (32, 6), (34, 14), (30, 12), (25, 11), (18, 12)], K)
        for y in range(21, 26):
            for x in range(18, 31):
                if g.get(x, y) == P and (x + y) % 2 == 0 and (x * 3 + y) % 5 != 0:
                    g.px(x, y, M if (x + y) % 4 == 0 else K)
    elif idx == 4:
        g.poly([(14, 14), (16, 7), (31, 7), (34, 14), (31, 13), (22, 10)], K)
        g.line(22, 7, 28, 8, A)
    elif idx == 5:
        g.poly([(15, 13), (18, 6), (30, 6), (33, 13), (30, 10), (18, 10)], K)
        g.line(21, 7, 26, 7, A)
    elif idx == 6:
        g.poly([(15, 13), (18, 7), (30, 7), (33, 13), (24, 10)], K)
    else:
        g.poly([(14, 13), (16, 5), (31, 5), (34, 12), (31, 10), (24, 9), (18, 11)], K)
        g.line(19, 6, 26, 6, A)

    # Eyes & eyewear
    if idx == 2:
        g.ell_stroke(19, 17, 3.4, 3.0, K)
        g.ell_stroke(29, 17, 3.4, 3.0, K)
        g.line(22, 17, 26, 17, K)
        g.rect(19, 16, 2, 2, K)
        g.rect(28, 16, 2, 2, K)
    elif idx == 6:
        g.rect_border(16, 15, 7, 5, K)
        g.rect_border(25, 15, 7, 5, K)
        g.line(23, 17, 25, 17, K)
        g.px(19, 17, K)
        g.px(28, 17, K)
    elif idx == 3:
        g.line(17, 16, 21, 16, K)
        g.line(27, 16, 31, 16, K)
        g.px(19, 17, K)
        g.px(29, 17, K)
        g.line(17, 19, 20, 19, A)
        g.line(28, 19, 31, 19, A)
    else:
        g.rect(18, 16, 3, 2, K)
        g.rect(27, 16, 3, 2, K)
        g.px(18, 16, P)
        g.px(27, 16, P)
        if idx in (0, 5):
            g.line(17, 14, 21, 14, K)
            g.line(27, 14, 31, 14, K)

    g.px(24, 19, K)
    if idx == 0:
        g.line(22, 22, 26, 21, K)
    elif idx in (1, 7):
        g.line(21, 22, 27, 22, A)
        g.px(21, 21, A)
        g.px(27, 21, A)
    else:
        g.line(22, 22, 26, 22, K)

    return g


# ============================================================
# 3. BOOT SCENE (480x248 NATIVE 1:1 — b54ee700 night box metropolis!)
# ============================================================
def make_boot() -> PixGrid:
    g = PixGrid(480, 248, K)

    # Silky radial Bayer8 city-light halo behind the stacked box metropolis
    # Smoothly feathers out toward upper-left sky so logo sits cleanly on deep K with zero hard seam!
    halo_cx, halo_cy = 300, 168
    for y in range(16, 174):
        top_fade = max(0.0, min(1.0, (y - 16) / 40.0))
        for x in range(480):
            d = math.hypot((x - halo_cx) * 0.72, (y - halo_cy) * 1.15)
            horiz = max(0.0, (y - 106) / 68.0) * 0.42
            dome = max(0.0, 1.0 - d / 192.0) * 0.68
            t = min(0.86, max(horiz, dome)) * top_fade
            # Smooth diagonal feather clear of upper-left logo zone
            fx = max(0.0, min(1.0, (x - 210) / 110.0))
            fy = max(0.0, min(1.0, (y - 68) / 56.0))
            t *= max(fx, fy)
            if t > 0.04:
                g.px(x, y, tone4_px(x, y, t))

    # Crisp scattered stars (subtle 4px cross sparkles!)
    for i in range(96):
        sx = int(_hash(i * 4.31) * 472) + 4
        sy = int(_hash(i * 9.73) * 108) + 4
        if sx < 292 and sy < 74 and i % 3 != 0:
            continue
        col = A if i % 10 == 0 else P
        g.px(sx, sy, col)
        if i % 19 == 0:
            g.px(sx - 1, sy, M)
            g.px(sx + 1, sy, M)
            g.px(sx, sy - 1, M)
            g.px(sx, sy + 1, M)

    # Crisp crescent moon upper-right with delicate M halo
    g.disc(424, 36, 22, bayer8(M, K, 18))
    g.disc(424, 36, 16, P)
    g.disc(431, 30, 14, K)
    g.px(406, 23, A)

    # Distant background skyscrapers flanking the stacked cardboard metropolis (K<->M depth!)
    bg_towers = [
        (8, 134, 28, 42), (42, 118, 34, 58), (82, 128, 24, 48),
        (114, 108, 34, 68), (156, 124, 28, 52),
        (398, 102, 34, 74), (438, 118, 36, 58),
    ]
    for i, (tx, ty, tw, th) in enumerate(bg_towers):
        g.rect(tx, ty, tw, th, bayer8(M, K, 16 + (i % 3) * 10))
        g.rect_border(tx, ty, tw, th, K)
        # Subtle roof edge rim
        g.line(tx + 1, ty + 1, tx + tw - 2, ty + 1, M)
        for wy in range(ty + 6, ty + th - 6, 7):
            for wx in range(tx + 4, tx + tw - 5, 6):
                h = _hash(wx * 3.1 + wy * 7.7)
                if h > 0.56:
                    g.rect(wx, wy, 2, 3, A if h > 0.80 else P)
        # Preserve antenna spire beacon positions (130,92) & (414,87) for drawBoot pulse!
        if i in (3, 5):
            ax = tx + tw // 2
            g.line(ax, ty - 14, ax, ty, P)
            g.px(ax, ty - 15, A)

    # Monumental 4-tone 3D isometric stacked cardboard box towers across center-right!
    # Back tier darker (M/K), front/crown tier brighter catching city glow (P/M)!
    box_towers = [
        (194, 132, 36, 40, 12, tone4(0.62), tone4(0.24), True, False),
        (234, 96, 40, 44, 13, tone4(0.72), tone4(0.28), True, True),
        (232, 140, 44, 38, 13, tone4(0.78), tone4(0.32), True, False),
        (280, 62, 42, 42, 14, tone4(0.84), tone4(0.30), True, True),
        (282, 104, 44, 40, 14, tone4(0.76), tone4(0.26), True, False),
        (278, 144, 48, 36, 14, tone4(0.86), tone4(0.34), True, True),
        (332, 86, 40, 44, 12, tone4(0.72), tone4(0.26), True, False),
        (330, 130, 46, 44, 13, tone4(0.78), tone4(0.30), True, True),
        (378, 120, 32, 48, 10, tone4(0.58), tone4(0.22), True, False),
        # Crown boxes catching moonlight
        (288, 34, 28, 28, 10, tone4(0.92), tone4(0.36), True, False),
        (340, 62, 26, 24, 9, tone4(0.86), tone4(0.34), True, False),
        (242, 74, 26, 22, 9, tone4(0.82), tone4(0.30), True, False),
    ]
    for bx, by, bw, bh, bd, fp, sp, tp, lbl in box_towers:
        g.iso_box(bx, by, bw, bh, bd, fp, sp, top_pat=tone4(0.94), tape=tp, label=lbl)

    # Tiny horizon houses & treeline silhouette separating skyline from road
    g.rect(0, 168, 480, 10, K)
    for hx in range(0, 196, 18):
        g.disc(hx, 168, 7 + (hx % 6), K)
    for hx in range(392, 480, 18):
        g.disc(hx, 168, 7 + (hx % 5), K)
    # Warm distant house gable windows
    for wx, wy in [(64, 166), (122, 165), (154, 167), (416, 166), (442, 165)]:
        g.rect(wx, wy, 3, 3, P if (wx % 4 == 0) else A)

    # Foreground utility poles (with transformer cylinder on right!) & double sweeping catenary wires
    g.rect(32, 86, 6, 118, K)
    g.line(33, 86, 33, 204, P)
    g.line(35, 86, 35, 204, M)
    g.line(12, 96, 56, 96, P, thick=2)
    g.line(18, 106, 50, 106, M)

    g.rect(449, 44, 7, 170, K)
    g.line(450, 44, 450, 214, P)
    g.line(452, 44, 452, 214, M)
    g.line(428, 56, 474, 56, P, thick=2)
    g.line(432, 68, 470, 68, P)
    # Transformer cylinder strapped to right utility pole (b54ee700 detail!)
    g.rect(438, 78, 10, 18, M)
    g.rect_border(438, 78, 10, 18, K)
    g.line(440, 80, 440, 94, P)
    g.rect(438, 78, 10, 2, P)

    g.sag(0, 34, 94, 14, P)
    g.sag(35, 450, 60, 46, P)
    g.sag(35, 450, 74, 56, M)
    g.sag(14, 186, 98, 22, M)

    # Dark ground shoulders with subtle M texture near horizon
    g.rect(0, 174, 480, 74, lambda x, y: tone4_px(x, y, 0.08 + ((y - 174) / 74.0) * 0.14))
    g.line(0, 174, 479, 174, M)

    # Smooth perspective asphalt road illuminated by city glow ahead!
    road = [(72, 247), (192, 174), (278, 174), (326, 247)]
    g.poly(road, lambda x, y: tone4_px(x, y, 0.88 - ((y - 174) / 73.0) * 0.34))
    g.line(72, 247, 192, 174, P)
    g.line(326, 247, 278, 174, P)
    for s in range(0, 6):
        t0 = s * 0.17
        t1 = t0 + 0.09
        x0 = 235 - 35 * t0
        y0 = 174 + 73 * t0
        x1 = 235 - 35 * t1
        y1 = 174 + 73 * t1
        g.line(x0, y0, x1, y1, P, thick=2 if s >= 3 else 1)

    # Low highway guardrails & wispy grass blades foreground-left!
    g.line(0, 212, 122, 188, P, thick=3)
    g.line(0, 214, 122, 190, M)
    g.line(0, 215, 122, 191, K)
    for gx in (12, 42, 72, 102):
        gy = 212 - int((gx / 122.0) * 24)
        g.rect(gx, gy, 3, 18, P)
        g.rect_border(gx, gy, 3, 18, K)
    for bx in (6, 18, 28, 52, 66, 86, 112):
        by = 236 - (bx % 7)
        g.bezier((bx, 247), (bx - 4, by - 4), (bx - 7, by - 12), P)
        g.bezier((bx + 2, 247), (bx + 4, by - 2), (bx + 6, by - 9), M)

    # Right foreground staging shoulder for live interactive dropping prop pile (base y=236)
    stage = [(274, 192), (464, 192), (476, 246), (264, 246)]
    g.poly(stage, lambda x, y: tone4_px(x, y, 0.72 - ((y - 192) / 54.0) * 0.24))
    g.line(274, 192, 464, 192, P)
    g.line(274, 193, 464, 193, K)
    g.line(264, 236, 476, 236, K)
    for fx in range(282, 462, 24):
        g.rect(fx, 238, 6, 3, A)
        g.px(fx + 2, 238, P)

    # Protagonist standing from behind (x=208, y=154) with crisp P rim-lighting & long K<->M shadow!
    fx, fy = 208, 154
    g.poly([(fx - 96, 240), (fx - 52, 242), (fx + 4, 224), (fx - 10, 219)], bayer8(K, M, 46))
    # Back bob hair with moonlit P rim & subtle A highlight
    g.ell(fx, fy, 9.8, 10.2, K)
    g.bezier((fx - 9, fy - 4), (fx, fy - 11), (fx + 9, fy - 4), P)
    g.line(fx - 4, fy - 7, fx + 3, fy - 8, A)
    # Headphones & gently fluttering scarf tail (live 2-frame flutter overlay in drawBoot!)
    g.rect(fx - 11, fy - 3, 4, 8, A)
    g.rect(fx + 7, fy - 3, 4, 8, A)
    g.bezier((fx - 10, fy - 3), (fx, fy - 14), (fx + 10, fy - 3), P)
    g.rect(fx - 9, fy + 9, 18, 5, A)
    g.bezier((fx - 8, fy + 11), (fx - 19, fy + 15), (fx - 26, fy + 22), A, thick=2)
    # Collared coat with crisp P shoulder/hem rim catching the glowing box city!
    coat = [(fx - 11, fy + 13), (fx + 11, fy + 13), (fx + 16, fy + 50), (fx - 15, fy + 50)]
    g.poly(coat, K)
    g.poly([(fx + 4, fy + 13), (fx + 11, fy + 13), (fx + 16, fy + 48), (fx + 9, fy + 48)], bayer8(M, K, 26))
    g.line(fx - 11, fy + 13, fx - 15, fy + 50, P)
    g.line(fx + 11, fy + 13, fx + 16, fy + 50, P)
    g.line(fx - 14, fy + 49, fx + 15, fy + 49, P)
    # Backpack with straps, front pocket & M sheen
    pack = [(fx - 9, fy + 16), (fx + 9, fy + 16), (fx + 10, fy + 38), (fx - 10, fy + 38)]
    g.poly(pack, bayer8(A, K, 36))
    g.poly_stroke(pack, K)
    g.line(fx - 8, fy + 17, fx + 8, fy + 17, P)
    g.rect(fx - 7, fy + 28, 14, 7, bayer8(M, K, 30))
    g.rect_border(fx - 7, fy + 28, 14, 7, K)
    g.rect(fx - 4, fy + 21, 8, 2, P)
    # Legs & boots
    g.rect(fx - 8, fy + 50, 5, 21, K)
    g.rect(fx + 3, fy + 50, 5, 21, K)
    g.line(fx - 4, fy + 50, fx - 4, fy + 70, M)
    g.line(fx + 7, fy + 50, fx + 7, fy + 70, M)
    g.rect(fx - 10, fy + 69, 8, 5, A)
    g.rect(fx + 2, fy + 69, 8, 5, A)
    g.line(fx - 10, fy + 73, fx - 2, fy + 73, K)
    g.line(fx + 2, fy + 73, fx + 10, fy + 73, K)
    return g


# ============================================================
# 4. DESK BACKGROUND (440x236 NATIVE 1:1 — twilight Bayer8 lighting!)
# Exact live animation coordinate contracts:
#   window: (14..152, 16..124), mast beacon (54,37)/(53,36)
#   CRT screen opening: (44..116, 92..152) center x=80, power LED (108,158)
#   mug steam origin: (182, 146)
#   wall clock center: (328, 40)
#   spotlight fixture: x=378, y=0..18
#   uncluttered right desk surface: x=244..436, y=166..236
# ============================================================
def make_desk_bg() -> PixGrid:
    g = PixGrid(440, 236, P)

    # Atmospheric apartment wall: M-shaded outer corners with silky Bayer8 spotlight pool at x=378!
    for y in range(164):
        for x in range(440):
            # Spotlight pool distance from (378, 86)
            ds = math.hypot((x - 378) * 0.85, (y - 98) * 0.72)
            # Soft left twilight wall tint
            wall_t = 0.88 - (abs(x - 360) / 420.0) * 0.30 - max(0.0, (44 - y) / 140.0) * 0.22
            if ds < 98:
                wall_t = max(wall_t, 0.99 - (ds / 98.0) * 0.16)
            # Soft angled venetian-blind light shafts across upper-left wall
            for s in range(4):
                sy = 26 + s * 22
                if 156 <= x <= 214 and (sy + (x - 156) * 0.36) <= y <= (sy + 11 + (x - 156) * 0.36):
                    wall_t = min(1.0, wall_t + 0.18)
            g.px(x, y, tone4_px(x, y, max(0.32, wall_t)))

    # Crisp dado molding trim
    g.line(0, 142, 439, 142, M)
    g.line(0, 144, 439, 144, K)
    g.line(0, 145, 439, 145, P)
    g.line(0, 164, 439, 164, K, thick=2)

    # Wooden desk top with subtle spotlight glow pool & grounded contact depth
    for y in range(166, 218):
        for x in range(440):
            d_spot = math.hypot((x - 350) * 0.7, (y - 190) * 1.4)
            dt = 0.98 if d_spot < 118 else (0.90 if x > 220 else 0.84)
            # Soft CRT screen glow pool across desk left
            d_crt = math.hypot((x - 86) * 0.8, (y - 178) * 1.6)
            if d_crt < 58:
                dt = 0.96
            g.px(x, y, tone4_px(x, y, dt))
    # Subtle wood grain streaks
    for gx, gy, gl in [(12, 178, 56), (92, 198, 72), (176, 184, 44), (248, 176, 86), (316, 204, 68), (382, 188, 42)]:
        g.line(gx, gy, gx + gl, gy, bayer8(M, P, 26))
    # Front bevel edge
    g.line(0, 218, 439, 218, K, thick=2)
    g.rect(0, 220, 440, 16, tone4(0.38))
    g.line(0, 222, 439, 222, K)
    g.line(0, 223, 439, 223, M)

    # Grounded contact shadows beneath wall fixtures & desk props
    g.rect(170, 76, 128, 4, bayer8(M, P, 42))  # corkboard drop shadow
    g.disc(330, 43, 17, bayer8(M, P, 40))      # clock shadow
    g.rect(42, 176, 72, 6, bayer8(K, M, 24))   # CRT stand shadow
    g.poly([(22, 206), (140, 206), (142, 211), (20, 211)], bayer8(M, P, 50))  # keyboard shadow
    g.ell(160, 197, 11, 3, bayer8(M, P, 42))   # mouse shadow
    g.ell(185, 179, 17, 3, bayer8(M, P, 46))   # saucer shadow

    # Left Apartment Window (12..156, 12..128) with smooth dusk sky & water tower!
    g.rect(10, 10, 148, 120, K)
    for wy in range(14, 126):
        st = 0.24 + ((wy - 14) / 112.0) * 0.56
        g.rect(14, wy, 140, 1, tone4(st))
    # Distant layered dusk skyscraper skyline
    sky_b = [(14, 24, 52, 0.08), (40, 28, 72, 0.0), (70, 22, 44, 0.16), (94, 34, 60, 0.04), (130, 24, 38, 0.12)]
    for bx, bw, bh, st in sky_b:
        g.rect(bx, 124 - bh, bw, bh, tone4(st))
        for wy in range(124 - bh + 5, 118, 7):
            for wx in range(bx + 4, bx + bw - 5, 6):
                h = _hash(wx * 5.2 + wy * 3.1)
                if h > 0.54:
                    g.rect(wx, wy, 2, 3, A if h > 0.72 else P)
    # Tiny distant rooftop water tower silhouette
    g.rect(104, 54, 12, 8, K)
    g.poly([(102, 54), (110, 48), (118, 54)], K)
    g.line(106, 62, 105, 66, K)
    g.line(114, 62, 115, 66, K)
    # Distant radio mast (live blinking beacon at 53,36 in drawDesk!)
    g.line(54, 38, 54, 52, P)
    g.px(54, 37, A)
    # Venetian blind slats + pull cord
    for by in range(14, 54, 6):
        g.line(14, by, 153, by, P)
        g.line(14, by + 2, 153, by + 2, K)
    g.line(144, 14, 144, 88, P)
    g.rect(143, 88, 3, 4, A)
    g.line(84, 54, 84, 124, K, thick=2)
    g.rect(6, 126, 156, 7, P)
    g.line(6, 132, 161, 132, M)
    g.rect_border(6, 126, 156, 7, K)

    # Wall Corkboard (168..296, 16..76) with notes, receipts, polaroid & red yarn!
    g.rect(168, 16, 128, 60, tone4(0.46))
    g.rect_border(168, 16, 128, 60, K)
    g.rect_border(170, 18, 124, 56, P)
    # Note 1: ruled list
    g.rect(178, 26, 30, 34, P)
    g.rect_border(178, 26, 30, 34, K)
    g.rect(191, 24, 4, 4, A)
    for ly in (34, 40, 46, 52):
        g.line(183, ly, 202 - (ly % 6), ly, A if ly == 40 else K)
    # Note 2: center sticky
    g.rect(218, 38, 28, 26, P)
    g.rect_border(218, 38, 28, 26, K)
    g.rect(230, 36, 4, 4, A)
    g.line(224, 48, 239, 48, K)
    g.line(224, 54, 235, 54, K)
    # Note 3: polaroid photo card taped at angle
    g.rect(256, 24, 30, 36, P)
    g.rect_border(256, 24, 30, 36, K)
    g.rect(266, 20, 10, 6, A)
    g.rect(261, 30, 20, 18, tone4(0.32))
    g.disc(271, 37, 4, P)
    g.px(271, 37, A)
    # Red yarn connecting pins!
    g.line(193, 26, 232, 38, A)
    g.line(232, 38, 271, 25, A)

    # Round Analog Wall Clock centered EXACTLY at (328, 40)
    g.disc(328, 40, 16.5, K)
    g.disc(328, 40, 13.5, P)
    g.rect(327, 28, 2, 4, A)
    g.rect(338, 39, 4, 2, K)
    g.rect(327, 48, 2, 4, K)
    g.rect(314, 39, 4, 2, K)
    g.px(328, 40, K)

    # Ceiling Stage-Spotlight Fixture centered EXACTLY at x=378, y=0..18
    g.rect(376, 0, 4, 8, K)
    g.poly([(360, 6), (396, 6), (404, 18), (352, 18)], K)
    g.line(358, 7, 394, 7, M)
    g.line(356, 18, 400, 18, P)
    g.rect(372, 10, 6, 3, A)
    g.rect(376, 17, 4, 2, A)

    # Curved Vintage CRT Monitor on left (screen opening 44..116, 92..152!)
    bezel = [(32, 92), (44, 80), (118, 80), (126, 92), (126, 156), (114, 168), (44, 168), (32, 156)]
    g.poly(bezel, P)
    g.poly([(114, 80), (118, 80), (126, 92), (126, 156), (114, 168), (114, 156)], bayer8(M, P, 28))
    g.poly_stroke(bezel, K, thick=2)
    # Rear angled housing vents
    g.poly([(32, 92), (18, 100), (18, 148), (32, 156)], tone4(0.36))
    g.poly_stroke([(32, 92), (18, 100), (18, 148), (32, 156)], K)
    for vy in range(106, 142, 6):
        g.line(21, vy, 29, vy, K)
    # Dark CRT glass opening + soft diagonal sheen
    g.rect(44, 92, 72, 60, K)
    g.line(48, 96, 66, 96, A)
    g.line(48, 102, 82, 102, P)
    g.line(108, 98, 96, 114, M)
    g.line(110, 104, 102, 115, bayer8(M, K, 36))
    # Two tiny sticky notes taped to CRT bezel
    g.rect(118, 102, 12, 14, P)
    g.rect_border(118, 102, 12, 14, K)
    g.rect(121, 100, 6, 3, A)
    g.rect(116, 134, 10, 12, A)
    g.rect_border(116, 134, 10, 12, K)
    # Power LED + stand base
    g.rect(108, 158, 5, 3, A)
    g.rect(48, 168, 60, 10, tone4(0.42))
    g.rect_border(48, 168, 60, 10, K)

    # Sculpted Mechanical Keyboard + Coiled Cord + Mouse
    kb = [(30, 184), (126, 184), (138, 206), (18, 206)]
    g.poly(kb, P)
    g.line(20, 204, 136, 204, M)
    g.poly_stroke(kb, K, thick=2)
    for row_i, ry in enumerate((188, 194, 200)):
        for kx in range(28 - row_i * 3, 124 + row_i * 3, 9):
            g.rect(kx, ry, 6, 3, K if (kx + row_i) % 5 != 0 else A)
    g.rect(52, 200, 42, 3, K)
    g.bezier((126, 174), (144, 168), (154, 184), K, thick=2)
    g.ell(158, 192, 10, 6, P)
    g.ell_stroke(158, 192, 10, 6, K)
    g.line(158, 186, 158, 192, K)

    # Ceramic coffee mug on saucer (live steam rises above 182, 146!)
    g.ell(184, 175, 16, 4, P)
    g.ell_stroke(184, 175, 16, 4, K)
    g.rect(172, 150, 22, 24, P)
    g.rect(188, 151, 5, 22, bayer8(M, P, 28))
    g.rect_border(172, 150, 22, 24, K)
    g.rect(174, 158, 18, 5, A)
    g.ell_stroke(196, 162, 5, 7, K)
    # Extra desk micro-details: ballpoint pen + subtle coffee ring stain + tiny coaster edge
    g.line(182, 192, 208, 186, K, thick=2)
    g.line(184, 191, 192, 189, A, thick=2)
    g.ell_stroke(216, 198, 8, 3, bayer8(M, P, 36))
    return g


# ============================================================
# 5. BACKLIT CONFRONTATION (440x236 NATIVE 1:1 — pasted_7 homage!)
# ============================================================
def make_confront() -> PixGrid:
    g = PixGrid(440, 236, K)
    # Textured grimy Bayer8 M<->K office walls with subtle vertical gloom streaks
    for y in range(200):
        for x in range(110):
            st = 0.08 + ((y / 200.0) * 0.14) + (_hash(x * 1.9) * 0.08 if y % 3 == 0 else 0.0)
            g.px(x, y, tone4_px(x, y, st))
        for x in range(330, 440):
            st = 0.08 + ((y / 200.0) * 0.14) + (_hash(x * 2.3) * 0.08 if y % 3 == 0 else 0.0)
            g.px(x, y, tone4_px(x, y, st))

    # Blazing tall gridded window behind figure with soft horizon haze
    for wy in range(8, 180):
        g.rect(110, wy, 220, 1, tone4(0.98 if wy < 96 else 0.88 - ((wy - 96) / 140.0) * 0.25))
    g.poly([(110, 112), (178, 90), (248, 104), (330, 82), (330, 180), (110, 180)], bayer8(A, P, 30))
    for wx in (110, 183, 256, 329):
        g.rect(wx - 2, 8, 4, 172, K)
    for wy in (8, 66, 124, 178):
        g.rect(110, wy - 2, 220, 4, K)

    # High-back executive chair
    chair = [(152, 180), (156, 102), (174, 90), (266, 90), (284, 102), (288, 180)]
    g.poly(chair, tone4(0.32))
    g.poly_stroke(chair, K, thick=2)
    # Pitch-black silhouette figure with crisp M shoulder rim catching window light
    g.poly([(124, 194), (136, 132), (172, 116), (268, 116), (304, 132), (316, 194)], K)
    g.line(136, 132, 172, 116, M, thick=2)
    g.line(268, 116, 304, 132, M, thick=2)
    g.ell(220, 84, 30, 38, K)
    g.line(192, 68, 195, 58, M)
    g.line(248, 68, 245, 58, M)
    # Luminous staring eyes EXACTLY at (206, 84) & (234, 84)
    g.ell(206, 84, 8.5, 5.0, P)
    g.ell(234, 84, 8.5, 5.0, P)
    g.disc(206, 84, 2.2, K)
    g.disc(234, 84, 2.2, K)
    g.px(208, 84, A)
    g.px(236, 84, A)

    # Foreground dark desk + gracefully clasped pale hands with M knuckle shading
    g.rect(0, 184, 440, 52, K)
    g.line(0, 184, 439, 184, P, thick=2)
    hands = [(172, 182), (192, 166), (220, 162), (248, 166), (268, 182), (260, 192), (180, 192)]
    g.poly(hands, P)
    g.poly([(180, 184), (260, 184), (260, 192), (180, 192)], bayer8(M, P, 34))
    g.poly_stroke(hands, K, thick=2)
    for fx in (198, 210, 224, 236):
        g.line(fx, 166, fx - 4, 184, K, thick=2)
    return g


# ============================================================
# 6. 1-BIT DUNGEON ROOM LABYRINTH (440x236 NATIVE 1:1 — silky lantern glow!)
# ============================================================
def make_labyrinth() -> PixGrid:
    g = PixGrid(440, 236, K)
    lx, ly = 76, 174
    for y in range(236):
        for x in range(440):
            if 158 < x < 282 and y < 146:
                continue
            d = math.hypot((x - lx) * 0.85, (y - ly) * 1.1)
            if d < 255:
                t = max(0.0, (1.0 - d / 255.0)) ** 1.15
                g.px(x, y, tone4_px(x, y, t * 0.94))

    # Towering 4-tone isometric cardboard stacks lining both sides of corridor!
    for bx, by, bw, bh, bd in [
        (0, 92, 46, 52, 12), (4, 146, 56, 52, 12), (46, 114, 46, 46, 10),
        (94, 78, 42, 56, 10), (96, 136, 52, 54, 10),
    ]:
        g.iso_box(bx, by, bw, bh, bd, tone4(0.82), tone4(0.32), top_pat=tone4(0.92), tape=True, label=False)
    for bx, by, bw, bh, bd in [
        (300, 82, 48, 56, 10), (294, 140, 56, 54, 10),
        (354, 62, 52, 64, 12), (350, 128, 62, 64, 12), (390, 98, 48, 56, 10),
    ]:
        g.iso_box(bx, by, bw, bh, bd, tone4(0.56), tone4(0.20), top_pat=tone4(0.68), tape=True, label=False)

    # Perspective wooden floorboards
    for fx in (58, 122, 184, 256, 318, 382):
        g.line(220, 142, fx, 235, K, thick=2)
    g.line(0, 144, 152, 144, M)
    g.line(288, 144, 439, 144, M)

    # Hanging coat silhouette
    g.poly([(100, 34), (128, 34), (136, 92), (96, 92)], K)
    g.poly_stroke([(100, 34), (128, 34), (136, 92), (96, 92)], M)

    # Hand-held vintage lantern bottom-left (flame flicker overlaid at 71,166!)
    g.bezier((28, 144), (48, 130), (76, 136), P, thick=3)
    g.rect(56, 144, 32, 8, K)
    g.rect(60, 152, 24, 36, A)
    g.ell(72, 170, 7, 11, P)
    g.rect(58, 152, 2, 36, K)
    g.rect(84, 152, 2, 36, K)
    g.rect(54, 188, 36, 10, K)
    g.line(56, 192, 88, 192, P, thick=2)
    return g


# ============================================================
# 7. HAND-PIXELLED CUTOUT PROPS, PLANTS & WIN95 SKULL (18 assets, 4-tone!)
# ============================================================
def make_props():
    sprites = {}

    # Cardboard carton (32x28)
    g = PixGrid(32, 28)
    g.poly([(4, 9), (16, 2), (28, 9), (16, 16)], P)
    g.poly([(4, 9), (16, 16), (16, 25), (4, 18)], bayer8(M, P, 14))
    g.poly([(16, 16), (28, 9), (28, 18), (16, 25)], M)
    g.line(10, 6, 22, 13, A, thick=2)
    g.line(22, 13, 22, 18, A, thick=2)
    g.rect(7, 14, 6, 4, A)
    g.px(8, 15, P)
    g.outline(K)
    sprites["sp_carton"] = g

    # Chunky ankle boots (32x28)
    g = PixGrid(32, 28)
    for ox, oy in [(1, 2), (13, 6)]:
        boot = [(ox + 2, oy), (ox + 10, oy), (ox + 11, oy + 12), (ox + 17, oy + 15), (ox + 17, oy + 20), (ox + 1, oy + 20), (ox + 1, oy + 11)]
        g.poly(boot, K)
        g.line(ox + 3, oy + 2, ox + 3, oy + 12, M)
        g.line(ox + 2, oy + 18, ox + 16, oy + 18, P)
        g.line(ox + 7, oy + 4, ox + 11, oy + 5, A)
        g.line(ox + 7, oy + 8, ox + 12, oy + 9, A)
        g.line(ox + 8, oy + 12, ox + 13, oy + 13, A)
    g.outline(K)
    sprites["sp_boots"] = g

    # Perfume bottle with bow (26x32)
    g = PixGrid(26, 32)
    g.rect(9, 2, 8, 5, A)
    g.rect(11, 7, 4, 4, K)
    g.poly([(5, 13), (10, 10), (16, 10), (21, 13), (22, 23), (18, 29), (8, 29), (4, 23)], P)
    g.poly([(6, 19), (20, 19), (18, 28), (8, 28)], bayer8(A, M, 32))
    g.line(8, 13, 6, 22, P, thick=2)
    g.stamp(7, 8, ["AAA.KK.AAA", ".AAAAAAAA.", "AAA.KK.AAA"])
    g.outline(K)
    sprites["sp_perfume"] = g

    # Sweater top on hanger (32x32)
    g = PixGrid(32, 32)
    g.bezier((16, 1), (20, 1), (17, 5), K)
    g.line(16, 5, 9, 10, A, thick=2)
    g.line(16, 5, 23, 10, A, thick=2)
    g.poly([(7, 10), (25, 10), (30, 23), (25, 25), (22, 16), (22, 29), (10, 29), (10, 16), (7, 25), (2, 23)], P)
    g.poly([(18, 10), (25, 10), (30, 23), (25, 25), (22, 16), (22, 29), (18, 29)], bayer8(M, P, 24))
    g.rect(10, 17, 12, 4, A)
    g.line(10, 27, 22, 27, M)
    g.outline(K)
    sprites["sp_greentop"] = g

    # Studio ring light on tripod (28x34)
    g = PixGrid(28, 34)
    g.disc(14, 11, 9.2, P)
    g.disc(14, 11, 5.2, T)
    g.line(14, 21, 14, 25, A, thick=2)
    g.line(14, 24, 5, 32, K, thick=2)
    g.line(14, 24, 14, 32, M, thick=2)
    g.line(14, 24, 23, 32, K, thick=2)
    g.outline(K)
    sprites["sp_ringlight"] = g

    # Stack of 3 hardcover books (32x28)
    g = PixGrid(32, 28)
    g.poly([(2, 18), (24, 18), (29, 23), (7, 23)], K)
    g.line(7, 24, 29, 24, P)
    g.poly([(5, 12), (27, 12), (29, 17), (7, 17)], A)
    g.line(8, 18, 28, 18, M)
    g.poly([(3, 6), (25, 6), (28, 11), (6, 11)], P)
    g.line(22, 8, 23, 25, A, thick=2)
    g.outline(K)
    sprites["sp_book"] = g

    # Lush monstera plant (36x42)
    g = PixGrid(36, 42)
    g.poly([(10, 27), (26, 27), (24, 40), (12, 40)], P)
    g.poly([(20, 27), (26, 27), (24, 40), (19, 40)], bayer8(M, P, 34))
    g.rect(11, 31, 14, 4, A)
    g.rect(9, 25, 18, 3, P)
    g.line(18, 25, 11, 13, K)
    g.line(18, 25, 25, 12, K)
    g.line(18, 25, 18, 8, K)
    g.leaf(13, 15, -135, 13, 5.2, K)
    g.leaf(23, 15, -45, 13, 5.2, K)
    g.leaf(18, 11, -90, 11, 4.8, K)
    g.leaf(11, 21, -165, 10, 4.2, M)
    g.leaf(25, 21, -15, 10, 4.2, M)
    for sx, sy in [(8, 11), (12, 8), (27, 11), (23, 8), (17, 5), (19, 6)]:
        g.px(sx, sy, P)
    g.outline(K)
    sprites["sp_plant_lush"] = g

    # Wilted drooping plant (36x42)
    g = PixGrid(36, 42)
    g.poly([(10, 27), (26, 27), (24, 40), (12, 40)], P)
    g.poly([(20, 27), (26, 27), (24, 40), (19, 40)], M)
    g.rect(11, 31, 14, 4, bayer8(A, M, 32))
    g.rect(9, 25, 18, 3, P)
    g.bezier((18, 25), (15, 13), (27, 18), K, thick=2)
    g.leaf(25, 18, 65, 10, 3.5, M)
    g.leaf(14, 20, 120, 9, 3.2, M)
    g.leaf(27, 36, 15, 7, 2.8, A)
    g.outline(K)
    sprites["sp_plant_wilted"] = g

    # Worn teddy bear plush (28x30)
    g = PixGrid(28, 30)
    g.disc(8, 7, 3.8, P)
    g.disc(8, 7, 1.5, A)
    g.disc(20, 8, 3.6, P)
    g.disc(20, 8, 1.5, M)
    g.ell(14, 22, 7.2, 6.6, P)
    g.ell(16, 23, 4.0, 4.5, bayer8(M, P, 24))
    g.disc(14, 12, 6.8, P)
    g.ell(14, 14, 3.2, 2.2, P)
    g.rect(11, 10, 2, 2, K)
    g.rect(16, 10, 2, 2, K)
    g.rect(13, 13, 2, 1, K)
    g.stamp(10, 18, ["AA.KK.AA", ".AAAAAA."])
    g.outline(K)
    sprites["sp_plush"] = g

    # Ceramic swan (28x28)
    g = PixGrid(28, 28)
    g.ell(12, 20, 8.8, 5.5, P)
    g.ell(13, 22, 7.0, 2.6, bayer8(M, P, 28))
    g.bezier((16, 17), (22, 9), (17, 5), P, thick=3)
    g.disc(17, 5, 2.6, P)
    g.poly([(19, 4), (24, 6), (19, 7)], A)
    g.px(18, 5, K)
    g.bezier((6, 19), (11, 15), (17, 20), M)
    g.outline(K)
    sprites["sp_swan"] = g

    # Striped scarf with price tag (28x30)
    g = PixGrid(28, 30)
    g.ell(14, 11, 9.5, 6.0, lambda x, y: A if (x // 2) % 2 == 0 else P)
    g.ell(14, 11, 4.0, 2.4, T)
    g.poly([(14, 15), (20, 15), (22, 27), (16, 27)], lambda x, y: A if (y // 2) % 2 == 0 else P)
    g.line(20, 17, 24, 21, K)
    g.rect(22, 21, 5, 6, P)
    g.outline(K)
    sprites["sp_scarf"] = g

    # Mini retro synth keyboard (36x22)
    g = PixGrid(36, 22)
    g.rect(2, 3, 32, 16, A)
    g.rect(5, 9, 26, 8, P)
    for kx in range(6, 30, 4):
        g.rect(kx, 9, 2, 4, K)
    g.disc(7, 6, 1.8, K)
    g.disc(13, 6, 1.8, P)
    g.rect(19, 4, 10, 3, K)
    g.outline(K)
    sprites["sp_keyboard"] = g

    # Boutique shopping bag (28x30)
    g = PixGrid(28, 30)
    g.bezier((10, 8), (14, 0), (18, 8), K, thick=2)
    g.poly([(5, 8), (23, 8), (24, 28), (4, 28)], P)
    g.poly([(18, 8), (23, 8), (24, 28), (19, 28)], A)
    g.line(5, 12, 23, 12, K)
    g.outline(K)
    sprites["sp_bag"] = g

    # Coffee cup lid keepsake (28x18)
    g = PixGrid(28, 18)
    g.ell(14, 8, 10.5, 4.8, P)
    g.rect(3, 9, 22, 5, P)
    g.rect(4, 10, 20, 3, A)
    g.rect(18, 4, 5, 2, K)
    g.outline(K)
    sprites["sp_coffee_lid"] = g

    # Curled 'thx' post-it (26x26)
    g = PixGrid(26, 26)
    g.rect(3, 4, 20, 19, P)
    g.rect(8, 1, 10, 5, A)
    g.stamp(6, 10, [
        "KKK.K..K.K.K",
        ".K..KKK..KK.",
        ".K..K.K..K.K",
        ".K..K.K.K..K",
    ])
    g.poly([(18, 23), (23, 18), (23, 23)], T)
    g.line(18, 23, 23, 18, K)
    g.outline(K)
    sprites["sp_postit"] = g

    # Articulated desk lamp (28x32)
    g = PixGrid(28, 32)
    g.ell(10, 28, 7.2, 2.5, K)
    g.line(10, 27, 6, 16, K, thick=2)
    g.line(6, 16, 16, 6, K, thick=2)
    g.poly([(12, 6), (20, 3), (26, 11), (18, 14)], P)
    g.line(14, 7, 20, 4, M)
    g.disc(21, 11, 2.8, A)
    g.outline(K)
    sprites["sp_lamp"] = g

    # Retro label maker (28x24)
    g = PixGrid(28, 24)
    g.disc(16, 9, 6.5, K)
    g.disc(16, 9, 3.0, A)
    g.poly([(13, 12), (22, 12), (24, 22), (16, 22)], P)
    g.bezier((10, 9), (3, 12), (6, 21), P, thick=2)
    g.outline(K)
    sprites["sp_labelmaker"] = g

    # Chunky Win95 crying X-eye skull (42x42)
    g = PixGrid(42, 42)
    g.ell(21, 16, 14.5, 13.0, P)
    g.ell(26, 19, 8.5, 9.0, bayer8(M, P, 28))
    g.rect(12, 24, 18, 12, P)
    g.ell(29, 20, 4.8, 6.5, bayer8(M, P, 48))
    g.ell(27, 17, 4.5, 4.5, K)
    g.line(11, 13, 19, 21, K, thick=2)
    g.line(19, 13, 11, 21, K, thick=2)
    g.poly([(19, 24), (23, 24), (21, 20)], K)
    for tx in (15, 19, 24, 28):
        g.line(tx, 30, tx, 36, K)
    g.line(27, 22, 27, 30, A, thick=2)
    g.px(27, 31, A)
    g.outline(K)
    sprites["sp_skull"] = g

    return sprites


# ============================================================
# 8. TWELVE ATMOSPHERIC DAYDREAM VIGNETTES (220x118 — 4-tone Bayer8!)
# ============================================================
def make_daydreams():
    dds = {}

    # 1. Espresso machine + 2 steaming mugs + 2 silhouettes
    g = PixGrid(220, 118, P)
    for y in range(82):
        g.rect(0, y, 220, 1, bayer8(A, P, int(10 + (y / 82.0) * 18)))
    g.rect(0, 82, 220, 36, K)
    g.line(0, 82, 219, 82, M)
    g.rect(86, 30, 48, 52, P)
    g.rect(122, 32, 11, 48, bayer8(M, P, 34))
    g.rect_border(86, 30, 48, 52, K)
    g.rect(94, 40, 32, 14, K)
    g.rect(98, 44, 6, 4, A)
    g.rect(66, 68, 14, 14, P)
    g.rect_border(66, 68, 14, 14, K)
    g.rect(140, 68, 14, 14, P)
    g.rect_border(140, 68, 14, 14, K)
    g.bezier((73, 66), (69, 52), (76, 40), P, thick=2)
    g.bezier((147, 66), (151, 52), (144, 40), P, thick=2)
    for fx, fdir in [(38, 1), (182, -1)]:
        g.disc(fx, 44, 16, K)
        g.poly([(fx - 26, 117), (fx - 18, 60), (fx + 18, 60), (fx + 26, 117)], K)
        g.px(fx + fdir * 11, 44, P)
    dds["dd_espresso"] = g

    # 2. Sudden rain under striped awning
    g = PixGrid(220, 118, K)
    for y in range(118):
        g.rect(0, y, 220, 1, tone4(0.08 + (y / 118.0) * 0.22))
    for ax in range(0, 220, 20):
        g.rect(ax, 0, 10, 20, A)
        g.rect(ax + 10, 0, 10, 20, P)
        g.line(ax, 20, ax + 19, 20, K)
    g.rect(72, 22, 76, 84, bayer8(A, P, 24))
    g.rect_border(72, 22, 76, 84, K)
    g.disc(98, 52, 8.5, K)
    g.rect(90, 60, 16, 44, K)
    g.disc(122, 55, 8.0, K)
    g.rect(114, 63, 16, 41, K)
    g.line(92, 64, 128, 64, A, thick=3)
    for i in range(60):
        rx = int(_hash(i * 11.3) * 220)
        ry = 24 + int(_hash(i * 7.1) * 94)
        g.line(rx, ry, rx - 4, ry + 11, P)
    dds["dd_awning"] = g

    # 3. Night tram #4 sharing earbuds
    g = PixGrid(220, 118, A)
    g.rect(16, 10, 188, 58, K)
    for y in range(14, 64):
        g.rect(20, y, 180, 1, tone4(0.10 + ((y - 14) / 50.0) * 0.28))
    for wx, wy in [(44, 28), (104, 24), (164, 38), (74, 46), (138, 28)]:
        g.disc(wx, wy, 6.0, A)
        g.disc(wx, wy, 2.0, P)
    g.rect(0, 72, 220, 46, bayer8(K, A, 36))
    g.disc(90, 58, 11, K)
    g.poly([(68, 117), (76, 68), (104, 68), (110, 117)], K)
    g.disc(130, 54, 11.5, K)
    g.poly([(110, 117), (116, 64), (144, 64), (152, 117)], K)
    g.sag(95, 124, 60, 16, P, thick=2)
    dds["dd_tram"] = g

    # 4. Corner bar table with warm Bayer8 candle halo
    g = PixGrid(220, 118, K)
    for y in range(118):
        for x in range(220):
            d = math.hypot((x - 110) * 0.9, (y - 60) * 1.15)
            if d < 106:
                g.px(x, y, bayer8(A, K, int((1.0 - d / 106.0) * 38)))
    g.rect(46, 84, 128, 10, A)
    g.line(46, 84, 173, 84, P)
    g.rect(106, 64, 8, 20, P)
    g.ell(110, 58, 3.2, 5.5, A)
    g.px(110, 60, P)
    for gx in (76, 134):
        g.rect(gx, 62, 11, 10, P)
        g.rect(gx + 1, 66, 9, 4, A)
        g.line(gx + 5, 72, gx + 5, 83, P)
        g.line(gx + 2, 83, gx + 9, 83, P)
    g.disc(46, 46, 15, K)
    g.bezier((59, 36), (62, 46), (57, 56), P, thick=2)
    g.poly([(18, 117), (28, 62), (66, 62), (74, 117)], K)
    g.disc(174, 48, 15, K)
    g.bezier((161, 38), (158, 48), (163, 58), P, thick=2)
    g.poly([(146, 117), (154, 64), (190, 64), (202, 117)], K)
    dds["dd_bar"] = g

    # 5. Tiny kitchen, steaming pot & night window
    g = PixGrid(220, 118, P)
    g.rect(0, 0, 220, 118, tone4(0.86))
    g.rect(132, 10, 72, 60, K)
    for y in range(14, 66):
        g.rect(136, y, 64, 1, tone4(0.08 + ((y - 14) / 52.0) * 0.20))
    g.px(152, 28, A)
    g.px(178, 40, P)
    g.rect(0, 78, 220, 40, tone4(0.42))
    g.line(0, 78, 219, 78, K, thick=2)
    g.rect(38, 54, 46, 24, A)
    g.rect_border(38, 54, 46, 24, K)
    g.rect(32, 57, 6, 4, K)
    g.rect(84, 57, 6, 4, K)
    g.rect(35, 50, 52, 4, K)
    g.rect(57, 46, 8, 4, A)
    g.bezier((48, 44), (42, 30), (54, 16), K, thick=2)
    g.bezier((66, 44), (74, 28), (62, 14), K, thick=2)
    g.bezier((57, 42), (61, 28), (56, 18), P, thick=2)
    g.ell(112, 86, 8, 4, A)
    dds["dd_kitchen"] = g

    # 6. Lisbon balcony sunset + two coffees
    g = PixGrid(220, 118, A)
    for y in range(60):
        g.rect(0, y, 220, 1, bayer8(P, A, int((y / 60.0) * 44)))
    g.disc(110, 54, 18, P)
    for y in range(60, 118):
        g.rect(0, y, 220, 1, bayer8(K, A, int(18 + ((y - 60) / 58.0) * 34)))
    g.line(0, 78, 219, 78, K, thick=3)
    for rx in range(6, 220, 16):
        g.line(rx, 78, rx, 117, K, thick=2)
    for cx in (76, 128):
        g.rect(cx, 64, 16, 14, P)
        g.rect_border(cx, 64, 16, 14, K)
        g.rect(cx + 2, 68, 12, 3, A)
    dds["dd_balcony"] = g

    # 7. Wedding toast under string lights
    g = PixGrid(220, 118, K)
    for y in range(118):
        g.rect(0, y, 220, 1, bayer8(A, K, int(12 + (1.0 - y / 118.0) * 18)))
    g.sag(0, 219, 8, 22, P, bulb_every=24, bulb_c=A)
    g.sag(0, 219, 24, 16, P, bulb_every=28, bulb_c=P)
    for gx in (26, 62, 162, 194):
        g.disc(gx, 70, 8, K)
        g.rect(gx - 9, 78, 18, 40, K)
    g.disc(110, 56, 12, K)
    g.poly([(88, 117), (95, 70), (125, 70), (132, 117)], K)
    g.line(125, 72, 140, 56, K, thick=3)
    g.rect(138, 42, 10, 14, P)
    g.rect(140, 48, 6, 6, A)
    dds["dd_toast"] = g

    # 8. Sunlit empty room with morning light
    g = PixGrid(220, 118, P)
    for y in range(78):
        g.rect(0, y, 220, 1, bayer8(M, P, int(24 - (y / 78.0) * 10)))
    g.rect(52, 12, 84, 66, P)
    g.rect_border(52, 12, 84, 66, K)
    g.line(94, 12, 94, 78, K, thick=2)
    g.rect(0, 78, 220, 40, tone4(0.46))
    g.poly([(52, 78), (136, 78), (192, 117), (28, 117)], P)
    dds["dd_flat"] = g

    # 9. Evening rooftop parapet overlooking glowing skyline
    g = PixGrid(220, 118, K)
    for y in range(24, 74):
        g.rect(0, y, 220, 1, bayer8(A, K, int(((y - 24) / 50.0) ** 1.3 * 36)))
    for i in range(30):
        g.px(int(_hash(i * 6.7) * 216), int(_hash(i * 11.1) * 32), P)
    for bx, bw, bh in [(4, 24, 34), (32, 18, 46), (56, 28, 28), (136, 26, 48), (166, 22, 32), (192, 26, 42)]:
        g.rect(bx, 74 - bh, bw, bh, K)
        for wy in range(74 - bh + 5, 70, 6):
            for wx in range(bx + 4, bx + bw - 4, 5):
                if _hash(wx * 3 + wy * 9) > 0.58:
                    g.px(wx, wy, A if (wx + wy) % 3 == 0 else P)
    g.rect(0, 74, 220, 44, tone4(0.66))
    g.line(0, 74, 219, 74, P, thick=2)
    g.line(0, 76, 219, 76, K)
    for bx in (104, 118):
        g.rect(bx, 60, 6, 14, P)
        g.rect(bx + 2, 54, 2, 6, P)
        g.rect(bx + 1, 64, 4, 4, A)
    g.disc(76, 56, 10, K)
    g.poly([(62, 117), (66, 68), (88, 68), (92, 117)], K)
    g.line(66, 68, 86, 68, M, thick=2)
    g.disc(148, 58, 10, K)
    g.poly([(132, 117), (138, 70), (160, 70), (166, 117)], K)
    g.line(138, 70, 158, 70, A, thick=2)
    dds["dd_rooftop"] = g

    # 10. Narrow rain-streaked indie bookstore aisle (BRIGHT M<->P window for figure-ground POP!)
    g = PixGrid(220, 118, K)
    for wy in range(10, 86):
        g.rect(62, wy, 96, 1, tone4(0.92 - ((wy - 10) / 76.0) * 0.24))
    g.rect_border(62, 10, 96, 76, P)
    for i in range(28):
        rx = 66 + int(_hash(i * 4.9) * 86)
        ry = 14 + int(_hash(i * 8.3) * 66)
        g.line(rx, ry, rx - 3, ry + 10, M if i % 2 == 0 else P)
    # Warm bookshelf alcoves flanking left & right
    for sx in (0, 158):
        g.rect(sx, 0, 62, 118, K)
        for sy in range(12, 112, 20):
            g.line(sx, sy, sx + 62, sy, M, thick=2)
            for bx in range(sx + 3, sx + 58, 6):
                bh = 10 + int(_hash(bx * 2.1 + sy) * 8)
                g.rect(bx, sy - bh, 4, bh, A if (bx + sy) % 5 == 0 else (P if bx % 4 == 0 else M))
    # Warm hanging bulb center
    g.line(110, 0, 110, 24, P)
    g.disc(110, 26, 8, bayer8(A, P, 24))
    g.disc(110, 26, 4.5, A)
    g.px(110, 26, P)
    # Crisp dark silhouettes popping effortlessly off the bright rainy window!
    g.disc(84, 62, 9, K)
    g.poly([(72, 117), (76, 72), (94, 72), (98, 117)], K)
    g.disc(134, 60, 9.5, K)
    g.poly([(120, 117), (126, 70), (144, 70), (150, 117)], K)
    g.line(94, 76, 106, 68, P, thick=2)
    dds["dd_bookstore"] = g

    # 11. Night departure terminal window & split-flap board
    g = PixGrid(220, 118, K)
    for wy in range(10, 76):
        g.rect(10, wy, 200, 1, tone4(0.14 + ((wy - 10) / 66.0) * 0.34))
    for wx in (10, 60, 110, 160, 208):
        g.line(wx, 10, wx, 76, K, thick=2)
    for rx in range(20, 204, 18):
        g.rect(rx, 64, 4, 2, A if (rx // 18) % 2 == 0 else P)
    g.rect(122, 18, 78, 30, K)
    g.rect_border(122, 18, 78, 30, P)
    for fy in (24, 32, 40):
        g.line(128, fy, 174, fy, P, thick=2)
        g.rect(180, fy - 2, 14, 4, A if fy == 24 else M)
    g.rect(0, 76, 220, 42, tone4(0.58))
    g.line(0, 76, 219, 76, P)
    g.rect(44, 88, 132, 8, K)
    for bx in (62, 136):
        g.rect(bx, 74, 18, 28, K)
        g.rect_border(bx, 74, 18, 28, P)
        g.line(bx + 9, 62, bx + 9, 74, P, thick=2)
        g.rect(bx + 3, 78, 12, 3, A)
    dds["dd_airport"] = g

    # 12. Dim stalled elevator interior (panel "6")
    g = PixGrid(220, 118, K)
    g.rect(36, 0, 148, 118, tone4(0.42))
    g.rect(0, 0, 36, 118, tone4(0.14))
    g.rect(184, 0, 36, 118, tone4(0.14))
    g.rect_border(44, 18, 132, 100, P)
    g.line(110, 18, 110, 117, K, thick=3)
    g.rect(62, 6, 96, 6, A)
    g.rect(74, 8, 72, 2, P)
    g.rect(188, 44, 24, 34, K)
    g.rect_border(188, 44, 24, 34, P)
    g.rect(194, 50, 12, 10, A)
    g.rect(197, 66, 6, 6, P)
    g.disc(86, 52, 11, K)
    g.poly([(66, 117), (72, 64), (100, 64), (106, 117)], K)
    g.disc(134, 48, 11.5, K)
    g.poly([(114, 117), (120, 60), (148, 60), (154, 117)], K)
    g.line(120, 60, 148, 60, A, thick=2)
    dds["dd_elevator"] = g

    return dds


# ============================================================
# 9. FOUR ENDING TABLEAUX (220x118 — 4-tone Bayer8 lighting!)
# ============================================================
def make_endings():
    ends = {}

    # 1. collapse_hot — silky volumetric stage spotlight on 4-tone box heap, empty seats
    g = PixGrid(220, 118, K)
    for y in range(88):
        half_w = 24 + (y / 88.0) * 58
        for x in range(int(110 - half_w), int(110 + half_w)):
            dist = abs(x - 110) / max(1.0, half_w)
            t = max(0.0, 0.96 - dist * 0.56 - (y / 220.0))
            g.px(x, y, tone4_px(x, y, t))
    g.poly([(0, 0), (42, 0), (28, 82), (0, 82)], A)
    g.poly([(178, 0), (220, 0), (220, 82), (192, 82)], A)
    for sx in (14, 24, 198, 208):
        g.line(sx, 0, sx - 2, 80, K)
    for bx, by, bw, bh in [(74, 64, 30, 22), (108, 60, 36, 26), (88, 44, 28, 22), (114, 46, 24, 18), (98, 28, 24, 18)]:
        g.iso_box(bx, by, bw, bh, 8, tone4(0.88), tone4(0.32), top_pat=tone4(0.96), tape=True, label=False)
    for sx in range(8, 212, 26):
        g.poly([(sx, 117), (sx + 3, 94), (sx + 19, 94), (sx + 22, 117)], K)
        g.line(sx + 3, 94, sx + 19, 94, A, thick=2)
    ends["end_collapse_hot"] = g

    # 2. they_leave — open farewell card + pen beside rainy Bayer8 twilight window
    g = PixGrid(220, 118, K)
    for wy in range(8, 62):
        g.rect(14, wy, 104, 1, tone4(0.30 + ((wy - 8) / 54.0) * 0.42))
    g.rect_border(14, 8, 104, 54, P)
    for i in range(28):
        rx = 18 + int(_hash(i * 6.3) * 94)
        ry = 12 + int(_hash(i * 4.1) * 44)
        g.line(rx, ry, rx - 3, ry + 7, P)
    g.rect(0, 64, 220, 54, tone4(0.36))
    g.line(0, 64, 219, 64, M)
    card = [(54, 74), (108, 68), (156, 78), (112, 104), (54, 98)]
    g.poly(card, P)
    g.poly([(108, 68), (156, 78), (112, 104)], bayer8(M, P, 20))
    g.poly_stroke(card, A, thick=2)
    g.line(108, 68, 112, 104, K, thick=2)
    for ly in (78, 84, 90):
        g.line(66, ly, 98, ly - 1, M)
    g.line(162, 88, 194, 74, A, thick=3)
    g.px(161, 88, K)
    ends["end_they_leave"] = g

    # 3. new_job — moving boxes beside bright sunlit open doorway casting light beam
    g = PixGrid(220, 118, tone4(0.32))
    g.rect(32, 14, 58, 84, P)
    g.rect_border(32, 14, 58, 84, K)
    g.poly([(32, 98), (90, 98), (144, 117), (10, 117)], P)
    for bx, by, bw, bh in [(126, 70, 36, 30), (166, 66, 36, 34), (138, 42, 32, 28), (176, 46, 26, 22)]:
        g.iso_box(bx, by, bw, bh, 8, tone4(0.86), tone4(0.34), top_pat=tone4(0.95), tape=True, label=True)
    ends["end_new_job"] = g

    # 4. enough — peaceful enamel kettle steaming beside mug & lush monstera on sunlit sill!
    g = PixGrid(220, 118, P)
    for y in range(80):
        g.rect(0, y, 220, 1, tone4(0.88 - (y / 140.0) * 0.14))
    # Divided sunny window overlooking calm distant skyline
    g.rect(28, 8, 164, 72, P)
    for wy in range(10, 78):
        g.rect(30, wy, 160, 1, tone4(0.98 if wy < 56 else 0.88))
    for rx, rw, rh in [(32, 18, 20), (54, 16, 28), (76, 22, 16), (124, 24, 24), (154, 20, 18)]:
        g.rect(rx, 78 - rh, rw, rh, bayer8(M, P, 36))
    g.rect_border(28, 8, 164, 72, K)
    g.line(110, 8, 110, 80, K, thick=2)
    # Warm shaded wooden windowsill
    g.rect(0, 80, 220, 38, tone4(0.46))
    g.line(0, 80, 219, 80, K, thick=2)
    # Grounded shadows under kettle, mug & pot
    g.ell(68, 86, 22, 4, bayer8(K, M, 34))
    g.ell(105, 85, 8, 2, bayer8(K, M, 30))
    g.ell(154, 88, 17, 4, bayer8(K, M, 34))
    # Sculpted vintage enamel kettle with curved spout, lid knob & curling steam
    g.ell(68, 70, 19, 14, P)
    g.ell(73, 74, 13, 8, bayer8(M, P, 24))
    g.ell_stroke(68, 70, 19, 14, K)
    g.rect(58, 53, 20, 5, M)
    g.rect_border(58, 53, 20, 5, K)
    g.disc(68, 51, 2.5, A)
    g.bezier((53, 60), (68, 38), (83, 60), A, thick=3)
    g.bezier((86, 70), (93, 62), (96, 52), K, thick=3)
    g.bezier((96, 48), (91, 34), (99, 20), M, thick=2)
    g.bezier((101, 44), (105, 30), (98, 18), P, thick=2)
    # Cozy ceramic mug on sill
    g.rect(99, 73, 12, 11, P)
    g.rect_border(99, 73, 12, 11, K)
    g.rect(101, 77, 8, 3, A)
    g.ell_stroke(112, 78, 3, 4, K)
    # Lush monstera in shaded terracotta pot
    g.poly([(138, 59), (170, 59), (165, 86), (143, 86)], A)
    g.poly([(156, 59), (170, 59), (165, 86), (154, 86)], bayer8(K, A, 18))
    g.poly_stroke([(138, 59), (170, 59), (165, 86), (143, 86)], K)
    g.rect(136, 56, 36, 4, A)
    g.rect_border(136, 56, 36, 4, K)
    g.line(154, 56, 146, 46, K)
    g.line(154, 56, 162, 46, K)
    g.line(154, 56, 154, 38, K)
    g.leaf(148, 48, -135, 22, 8.8, K)
    g.leaf(160, 48, -45, 22, 8.8, K)
    g.leaf(154, 40, -90, 20, 8.2, K)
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

    for i in range(8):
        add(f"col_{i}", make_colleague(i))

    for k, sp in make_props().items():
        add(k, sp, transparent=True)

    for k, dd in make_daydreams().items():
        add(k, dd)

    for k, ed in make_endings().items():
        add(k, ed)

    js_lines = [
        "/* PILE OF LIFE — 4-Ink Pixel-Art Atlas (Auto-generated by craft_pixel_art.py) */",
        "(function () {",
        "  window.POL = window.POL || {};",
        "  POL.ART_B64 = " + json.dumps(atlas, separators=(",", ":")) + ";",
        "})();",
        "",
    ]
    ATLAS_JS.write_text("\n".join(js_lines), encoding="utf-8")

    # Contact sheet preview
    cols = 5
    cw, ch = 248, 152
    rows = (len(previews) + cols - 1) // cols
    sheet = Image.new("RGB", (16 + cols * (cw + 8), 24 + rows * ch), (28, 24, 22))
    draw = ImageDraw.Draw(sheet)
    for i, (name, im) in enumerate(previews):
        gx = 16 + (i % cols) * (cw + 8)
        gy = 16 + (i // cols) * ch
        draw.rectangle((gx, gy, gx + cw - 4, gy + ch - 8), fill=(212, 198, 168), outline=(240, 72, 25))
        scale = 3 if max(im.size) <= 44 else (2 if max(im.size) <= 74 else 1)
        thumb = im.resize((im.width * scale, im.height * scale), Image.Resampling.NEAREST)
        thumb.thumbnail((cw - 16, ch - 32), Image.Resampling.NEAREST)
        tx = gx + (cw - 4 - thumb.width) // 2
        ty = gy + 6 + (ch - 32 - thumb.height) // 2
        sheet.paste(thumb, (tx, ty))
        draw.text((gx + 6, gy + ch - 22), f"{name} ({im.width}x{im.height})", fill=(20, 18, 20))
    cp = OUT_DIR / "_contact_sheet.png"
    sheet.save(cp, format="PNG")

    total = sum(len(v) for v in atlas.values())
    print(f"Crafted {len(atlas)} 4-ink pixel-art assets -> {ATLAS_JS} ({ATLAS_JS.stat().st_size:,} bytes, raw b64={total:,})")
    print(f"Contact sheet: {cp}")


if __name__ == "__main__":
    main()
