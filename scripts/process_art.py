#!/usr/bin/env python3
"""Slice & quantize the generated pixel-art sheets into STRICT 3-INK chunky remappable PNGs.

Roles in indexed "P"-mode PNG:
  0 = INK         (solid black / outline)
  1 = PAPER       (warm cream / light)
  2 = ACCENT      (vermilion red / accent)
  3 = UNUSED      (kept only in sentinel palette index slot for compatibility)
  4 = TRANSPARENT (cutout background for isolated sprites)

Strict 3-ink (NO grey midtone!) + chunky retro native resolutions rendered nearest-neighbor
give an authentic, raw, lo-fi indie pixel-art look across all 7 retro-OS palettes.
"""
import base64
import collections
import io
import json
import pathlib
from PIL import Image, ImageDraw, ImageEnhance, ImageOps

ART_DIR = pathlib.Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/5f69dc1b-c88d-4c61-932a-ed64621cb79d")
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "art"
ATLAS_JS = ROOT / "js" / "art_atlas.js"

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
    0: (20, 20, 24),
    1: (226, 215, 190),
    2: (228, 84, 36),
    3: (128, 118, 102),
    4: (212, 199, 170),
}

SHEETS = {
    "portraits": ART_DIR / "pol_portraits_1797883396234.jpg",
    "boot": ART_DIR / "pol_boot_1797883388063.jpg",
    "desk_bg": ART_DIR / "pol_desk_bg_1797883386802.jpg",
    "confront": ART_DIR / "pol_confront_1797883400553.jpg",
    "labyrinth": ART_DIR / "pol_labyrinth_1797883397451.jpg",
    "colleagues": ART_DIR / "pol_colleagues_v2_1797883950747.jpg",
    "props_1": ART_DIR / "pol_props_1_1797883423795.jpg",
    "props_2": ART_DIR / "pol_props_2_1797883426769.jpg",
    "props_3": ART_DIR / "pol_props_3_1797883428348.jpg",
    "daydreams_1": ART_DIR / "pol_daydreams_1_1797883438733.jpg",
    "daydreams_2": ART_DIR / "pol_daydreams_2_1797883429926.jpg",
    "endings": ART_DIR / "pol_endings_1797883431733.jpg",
}


def slice_grid(img: Image.Image, cols: int, rows: int, col: int, row: int, trim_pct: float = 0.03) -> Image.Image:
    w, h = img.size
    cw = w / cols
    ch = h / rows
    x0 = col * cw + cw * trim_pct
    y0 = row * ch + ch * trim_pct
    x1 = (col + 1) * cw - cw * trim_pct
    y1 = (row + 1) * ch - ch * trim_pct
    return img.crop((int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))))


def enhance_for_pixel(img: Image.Image, contrast: float = 1.24, sharpness: float = 1.45) -> Image.Image:
    rgb = img.convert("RGB")
    rgb = ImageEnhance.Contrast(rgb).enhance(contrast)
    rgb = ImageEnhance.Sharpness(rgb).enhance(sharpness)
    return rgb


def fit_cover(img: Image.Image, tw: int, th: int) -> Image.Image:
    return ImageOps.fit(img, (tw, th), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))


def border_flood_cutout(img: Image.Image, tol: float = 42.0) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    samples = [px[2, 2], px[w - 3, 2], px[2, h - 3], px[w - 3, h - 3]]
    br = sum(s[0] for s in samples) / 4.0
    bg = sum(s[1] for s in samples) / 4.0
    bb = sum(s[2] for s in samples) / 4.0

    def is_bg(r: int, g: int, b: int) -> bool:
        lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
        redness = r - max(g, b)
        dist = abs(r - br) + abs(g - bg) + abs(b - bb)
        return dist < tol * 2.2 and lum > 0.68 and redness < 32

    seen = bytearray(w * h)
    q = collections.deque()

    for x in range(w):
        for y in (0, h - 1):
            idx = y * w + x
            if not seen[idx]:
                r, g, b, _ = px[x, y]
                if is_bg(r, g, b):
                    seen[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not seen[idx]:
                r, g, b, _ = px[x, y]
                if is_bg(r, g, b):
                    seen[idx] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 255, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not seen[idx]:
                    r, g, b, _ = px[nx, ny]
                    if is_bg(r, g, b):
                        seen[idx] = 1
                        q.append((nx, ny))
    return rgba


def trim_and_fit(rgba: Image.Image, tw: int, th: int, pad: int = 1) -> Image.Image:
    alpha = rgba.split()[3]
    bbox = alpha.getbbox()
    if bbox:
        rgba = rgba.crop(bbox)
    cw, ch = rgba.size
    avail_w = max(1, tw - pad * 2)
    avail_h = max(1, th - pad * 2)
    scale = min(avail_w / cw, avail_h / ch)
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    small = rgba.resize((nw, nh), resample=Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (tw, th), (0, 255, 0, 0))
    canvas.paste(small, ((tw - nw) // 2, th - pad - nh), small)
    return canvas


def quantize_strict_3ink(img: Image.Image, transparent: bool = False, accent_thresh: int = 36, dither_strength: float = 0.72) -> Image.Image:
    """Strict 3-ink Bayer quantization: ONLY 0 (INK), 1 (PAPER), 2 (ACCENT), and 4 (TRANSPARENT)."""
    rgba = img.convert("RGBA")
    w, h = rgba.size
    src = rgba.load()
    out = Image.new("P", (w, h))
    out.putpalette(SENTINEL_PAL)
    dst = out.load()

    for y in range(h):
        by = BAYER4[y & 3]
        for x in range(w):
            r, g, b, a = src[x, y]
            if transparent and a < 115:
                dst[x, y] = 4
                continue
            redness = r - max(g, b)
            if redness >= accent_thresh and r >= 88:
                dst[x, y] = 2  # ACCENT
                continue
            lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
            if lum < 0.22:
                dst[x, y] = 0
            elif lum > 0.78:
                dst[x, y] = 1
            else:
                # Crisp coarse 1-bit Bayer dither between INK and PAPER (NO muddy grey!)
                t = ((by[x & 3] / 16.0) - 0.5) * dither_strength + 0.5
                frac = (lum - 0.22) / 0.56
                dst[x, y] = 1 if frac > t else 0

    # For cutout sprites, enforce a clean 1px INK outline on light transparent-border pixels
    if transparent:
        updates = []
        for y in range(h):
            for x in range(w):
                if dst[x, y] == 1:
                    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                        if nx < 0 or ny < 0 or nx >= w or ny >= h or dst[nx, ny] == 4:
                            updates.append((x, y))
                            break
        for x, y in updates:
            dst[x, y] = 0

    return out


def save_role_png(p_img: Image.Image, name: str, transparent: bool = False) -> str:
    path = OUT_DIR / f"{name}.png"
    save_kwargs = {"optimize": True}
    if transparent:
        save_kwargs["transparency"] = 4
    p_img.save(path, format="PNG", **save_kwargs)
    buf = io.BytesIO()
    p_img.save(buf, format="PNG", **save_kwargs)
    return base64.b64encode(buf.getvalue()).decode("ascii")


def render_preview(p_img: Image.Image) -> Image.Image:
    w, h = p_img.size
    rgb = Image.new("RGB", (w, h))
    src = p_img.load()
    dst = rgb.load()
    for y in range(h):
        for x in range(w):
            dst[x, y] = VERMILION.get(src[x, y], VERMILION[4])
    return rgb


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    atlas = {}
    previews = []

    def add_scene(name: str, img: Image.Image, tw: int, th: int, contrast: float = 1.25, dither: float = 0.72):
        proc = enhance_for_pixel(fit_cover(img, tw, th), contrast=contrast, sharpness=1.4)
        q = quantize_strict_3ink(proc, transparent=False, dither_strength=dither)
        atlas[name] = save_role_png(q, name, transparent=False)
        previews.append((name, render_preview(q)))

    def add_sprite(name: str, img: Image.Image, tw: int, th: int, tol: float = 38.0):
        hi = enhance_for_pixel(img, contrast=1.22, sharpness=1.35)
        cut = border_flood_cutout(hi, tol=tol)
        fit = trim_and_fit(cut, tw, th, pad=1)
        q = quantize_strict_3ink(fit, transparent=True, accent_thresh=34, dither_strength=0.45)
        atlas[name] = save_role_png(q, name, transparent=True)
        previews.append((name, render_preview(q)))

    # 1. Protagonist 2x2 portraits — chunky 72x72 (scales crisp onto 112x112!)
    s_port = Image.open(SHEETS["portraits"])
    for key, col, row in [
        ("portrait_calm", 0, 0),
        ("portrait_crush", 1, 0),
        ("portrait_wired", 0, 1),
        ("portrait_grey", 1, 1),
    ]:
        cell = slice_grid(s_port, 2, 2, col, row, trim_pct=0.025)
        add_scene(key, cell, 72, 72, contrast=1.24, dither=0.55)

    # 2. Full-frame anchor scenes — crisp pixel density 294x158 (keeps boot skyline & desk readable!)
    add_scene("boot", Image.open(SHEETS["boot"]), 294, 158, contrast=1.22, dither=0.78)
    add_scene("desk_bg", Image.open(SHEETS["desk_bg"]), 294, 158, contrast=1.24, dither=0.65)
    add_scene("confront", Image.open(SHEETS["confront"]), 294, 158, contrast=1.26, dither=0.78)

    # 3. Labyrinth, Daydreams & Endings — TRUE CHUNKY 220x118 (exact 2x integer pixelart on 440x236!)
    add_scene("labyrinth_bg", Image.open(SHEETS["labyrinth"]), 220, 118, contrast=1.28, dither=0.62)

    # 4. Colleagues 3x2 (NEW chunky v2 sheet!) — chunky 44x38 (scales crisp onto 68x52)
    s_col = Image.open(SHEETS["colleagues"])
    for idx in range(6):
        cell = slice_grid(s_col, 3, 2, idx % 3, idx // 3, trim_pct=0.03)
        add_scene(f"col_{idx}", cell, 44, 38, contrast=1.24, dither=0.5)

    # 5. Isolated cutout props — chunky retro 28-34px sprites with clean 1px ink outlines!
    s_p1 = Image.open(SHEETS["props_1"])
    for key, col, row, sz in [
        ("sp_carton", 0, 0, (30, 26)),
        ("sp_boots", 1, 0, (30, 28)),
        ("sp_perfume", 2, 0, (24, 32)),
        ("sp_greentop", 0, 1, (30, 32)),
        ("sp_ringlight", 1, 1, (26, 32)),
        ("sp_book", 2, 1, (30, 26)),
    ]:
        add_sprite(key, slice_grid(s_p1, 3, 2, col, row, trim_pct=0.025), sz[0], sz[1])

    s_p2 = Image.open(SHEETS["props_2"])
    for key, col, row, sz in [
        ("sp_plant_lush", 0, 0, (38, 46)),
        ("sp_plush", 1, 0, (30, 32)),
        ("sp_swan", 2, 0, (30, 30)),
        ("sp_scarf", 0, 1, (30, 32)),
        ("sp_keyboard", 1, 1, (36, 22)),
        ("sp_bag", 2, 1, (28, 32)),
    ]:
        add_sprite(key, slice_grid(s_p2, 3, 2, col, row, trim_pct=0.025), sz[0], sz[1])

    s_p3 = Image.open(SHEETS["props_3"])
    for key, col, row, sz in [
        ("sp_plant_wilted", 0, 0, (38, 46)),
        ("sp_coffee_lid", 1, 0, (24, 18)),
        ("sp_postit", 2, 0, (22, 22)),
        ("sp_lamp", 0, 1, (30, 32)),
        ("sp_labelmaker", 1, 1, (30, 26)),
        ("sp_skull", 2, 1, (48, 48)),
    ]:
        add_sprite(key, slice_grid(s_p3, 3, 2, col, row, trim_pct=0.025), sz[0], sz[1])

    # 6. Daydreams — chunky 220x118 exact 2x!
    s_d1 = Image.open(SHEETS["daydreams_1"])
    for key, col, row in [
        ("dd_espresso", 0, 0),
        ("dd_awning", 1, 0),
        ("dd_tram", 0, 1),
        ("dd_bar", 1, 1),
    ]:
        add_scene(key, slice_grid(s_d1, 2, 2, col, row, trim_pct=0.025), 220, 118, contrast=1.24, dither=0.68)

    s_d2 = Image.open(SHEETS["daydreams_2"])
    for key, col, row in [
        ("dd_kitchen", 0, 0),
        ("dd_balcony", 1, 0),
        ("dd_toast", 0, 1),
        ("dd_flat", 1, 1),
    ]:
        add_scene(key, slice_grid(s_d2, 2, 2, col, row, trim_pct=0.025), 220, 118, contrast=1.26, dither=0.62)

    # 7. Endings — chunky 220x118 exact 2x!
    s_end = Image.open(SHEETS["endings"])
    for key, col, row in [
        ("end_collapse_hot", 0, 0),
        ("end_they_leave", 1, 0),
        ("end_new_job", 0, 1),
        ("end_enough", 1, 1),
    ]:
        add_scene(key, slice_grid(s_end, 2, 2, col, row, trim_pct=0.025), 220, 118, contrast=1.28, dither=0.58)

    # Write js/art_atlas.js
    js_lines = [
        "/* PILE OF LIFE — Strict 3-Ink Chunky Palette-Remappable Pixel-Art Atlas (Auto-generated) */",
        "(function () {",
        "  window.POL = window.POL || {};",
        "  POL.ART_B64 = " + json.dumps(atlas, separators=(",", ":")) + ";",
        "})();",
        "",
    ]
    ATLAS_JS.write_text("\n".join(js_lines), encoding="utf-8")

    # Build contact sheet preview rendered in vermilion palette
    sheet_w = 1040
    cols = 4
    cell_w, cell_h = 248, 152
    rows = (len(previews) + cols - 1) // cols
    sheet = Image.new("RGB", (sheet_w, 24 + rows * cell_h), (28, 24, 22))
    draw = ImageDraw.Draw(sheet)
    for i, (name, im) in enumerate(previews):
        gx = 16 + (i % cols) * (cell_w + 8)
        gy = 16 + (i // cols) * cell_h
        draw.rectangle((gx, gy, gx + cell_w - 4, gy + cell_h - 8), fill=(212, 199, 170), outline=(228, 84, 36))
        thumb = im.copy()
        # Scale up small sprites cleanly with NEAREST so chunkiness shows accurately!
        if thumb.width <= 72:
            scale = 2 if thumb.width >= 44 else 3
            thumb = thumb.resize((thumb.width * scale, thumb.height * scale), Image.Resampling.NEAREST)
        thumb.thumbnail((cell_w - 16, cell_h - 32), Image.Resampling.NEAREST)
        tx = gx + (cell_w - 4 - thumb.width) // 2
        ty = gy + 6 + (cell_h - 32 - thumb.height) // 2
        sheet.paste(thumb, (tx, ty))
        draw.text((gx + 6, gy + cell_h - 22), name, fill=(20, 20, 24))
    contact_path = OUT_DIR / "_contact_sheet.png"
    sheet.save(contact_path, format="PNG")

    total_b64 = sum(len(v) for v in atlas.values())
    print(f"Processed {len(atlas)} strict 3-ink chunky assets -> {ATLAS_JS} ({ATLAS_JS.stat().st_size:,} bytes, raw b64={total_b64:,})")
    print(f"Contact sheet: {contact_path}")


if __name__ == "__main__":
    main()
