# PILE OF LIFE (Web Pixel-Art Edition)

Bilingual (**HU / EN**) retro-OS pixel-art psychological game about **burnout, hoarding, and limerence** — inspired by [`kveleo-web/pile-of-life`](https://github.com/kveleo-web/pile-of-life).

*„nem a munkáját játszod. azt játszod, kinek csinálja.”*  
*“you're not playing her job. you're playing who she's doing it for.”*

## Features

- **100% self-contained single-file build** (`dist/pile-of-life.html`): zero external fonts, CDNs, or network calls.
- **Pure hand-crafted 3-ink pixel art** (`scripts/craft_pixel_art.py` → `js/art_atlas.js`): 44 zero-AI low-resolution indexed assets (56×56 portraits, 34×28 colleagues, 220×118 desk/boot/confrontation/labyrinth, 160×88 daydreams & endings, 20–38 px props & crying skull), Bayer/checkerboard/scanline dithering, and a built-in 5×7 bitmap font with full Hungarian diacritics (`áéíóöőúüű`).
- **7 dynamic retro-OS palettes** (auto-switching by mood/phase or manually selectable under `PALETTA / PALETTE`):
  - `WORLD OF HORROR` (bone paper & crimson)
  - `VERMILION OS` (warm retro OS)
  - `COBALT CRASH` (Win95 error cascade blue)
  - `AMBER LCD` (marine pocket handheld)
  - `GHOSTLINE 1-BIT` (classic stippled Mac)
  - `GREY GAP` (accent stripped when a crush ends)
  - `COLLAPSE` (blood rot)
- **Full 14-day psychological loop** (`js/state.js`):
  - **The Stage & The Pile**: purchases & hobby gear become props *for someone's imagined eyes*, lit by a sweeping stage spotlight with drifting dust motes.
  - **Monday Reveals**: waiting props resolve 1–3 days later as *nothing*, a *crumb* (dropping a keepsake onto the heap), or a *blow*.
  - **Ping & Postbox**: calm / fold / sharp / AI replies, plus the backlit `> igen / > igen` (`> yes / > yes`) low-mood trap.
  - **Meetings & 8 Interactive Daydreams**: listen, watch their tile, or drift off into escalating one-shot vignettes (coffee machine, awning rain, night tram, bar, tiny kitchen, Lisbon balcony, wedding toast, sunlit flat).
  - **Mirror Hobbies & Self-Care**: hobbies mirror the crush — keeping one small after they're gone turns it into *mine*.
  - **6 Browser Sites**: `Cartgrave`, `Scentvault`, `Cliptok`, `Connectinn`, `Threadbare` (`b/limerencia` / `b/limerence`), and `Secondly`.
  - **Evening Sequence**: 18:00 Stay Late → 1-bit first-person Room Labyrinth → Backstage Repack → Day Summary.
  - **Cascading Error Popups**: blue & black Win95 crash popups with a dithered 1-bit skull.
  - **5 Endings**: `collapse_hot`, `collapse_grey`, `they_leave`, `new_job`, and `enough`, with the *People of the Week* chain and longest-kept prop card.
- **Procedural Web Audio synth** (`js/audio.js`) with optional lo-fi ambient sequencer and equalizer strip.
- **Instant HU / EN switching** in the boot screen and top OS menu bar.

## Run Locally

Open `dist/pile-of-life.html` directly in any modern browser, or serve `index.html` / `dist/pile-of-life.html` over HTTP:

```bash
python3 -m http.server 8765
```

Rebuild the single-file bundle after editing source files:

```bash
python3 scripts/build_singlefile.py
```

Run headless syntax, i18n, placeholder, and 14-day simulation checks:

```bash
node scripts/verify_game.mjs
```

## Credits

Inspired by the design, tone rules, and mechanics of [`kveleo-web/pile-of-life`](https://github.com/kveleo-web/pile-of-life).
