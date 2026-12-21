#!/usr/bin/env python3
"""Bundle index.html + css/os.css + js/*.js into a single self-contained HTML file."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"
OUT = ROOT / "dist" / "pile-of-life.html"

JS_ORDER = [
    "js/palettes.js",
    "js/i18n.js",
    "js/content_data.js",
    "js/art_atlas.js",
    "js/pixel_art.js",
    "js/audio.js",
    "js/state.js",
    "js/ui_views.js",
    "js/app.js",
]

def main() -> None:
    html = INDEX.read_text(encoding="utf-8")
    css = (ROOT / "css" / "os.css").read_text(encoding="utf-8")

    # Inline stylesheet
    html = html.replace('<link rel="stylesheet" href="css/os.css">', f"<style>\n{css}\n</style>")

    # Remove modular script tags
    for rel in JS_ORDER:
        tag = f'<script src="{rel}"></script>'
        assert tag in html, f"Missing script tag: {tag}"
        html = html.replace(tag, "")

    # Build combined inline JS block before </body>
    chunks = []
    for rel in JS_ORDER:
        code = (ROOT / rel).read_text(encoding="utf-8")
        # Prevent accidental closing script tags in strings
        code = code.replace("</script>", "<\\/script>")
        chunks.append(f"/* === {rel} === */\n{code}")
    combined = "\n\n".join(chunks)

    html = re.sub(r"\n\s*\n\s*</body>", "\n</body>", html)
    html = html.replace("</body>", f"<script>\n{combined}\n</script>\n</body>")

    # Sanity check: ensure no external http(s) script/link/img dependencies remain
    ext_refs = re.findall(r'(?:src|href)=["\']https?://[^"\']+["\']', html)
    assert not ext_refs, f"External dependencies found: {ext_refs}"

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(f"Built {OUT} ({OUT.stat().st_size:,} bytes, {len(html.splitlines())} lines)")

if __name__ == "__main__":
    main()
