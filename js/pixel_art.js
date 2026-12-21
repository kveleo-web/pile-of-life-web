/* PILE OF LIFE — Fluid 3-Ink Palette-Remappable Pixel-Art Canvas Engine
 * Renders the 44 quantized 4-role PNG assets from POL.ART_B64 with instant
 * live palette remapping across all 7 retro-OS themes, layered with crisp
 * integer pixel animations, Bayer dithering, and a built-in 5x7 bitmap font
 * supporting full ASCII + Hungarian diacritics (áéíóöőúüű).
 */
(function () {
  window.POL = window.POL || {};

  // 4x4 Bayer matrix (values 0..15)
  var BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  // 5x7 bitmap font (row strings of '#' and '.')
  var FONT = {
    "A": [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    "B": ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
    "C": [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
    "D": ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
    "E": ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
    "F": ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
    "G": [".####", "#....", "#....", "#.###", "#...#", "#...#", ".####"],
    "H": ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    "I": [".###.", "..#..", "..#..", "..#..", "..#..", "..#..", ".###."],
    "J": ["..###", "...#.", "...#.", "...#.", "#..#.", "#..#.", ".##.."],
    "K": ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
    "L": ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
    "M": ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
    "N": ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
    "O": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    "P": ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
    "Q": [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"],
    "R": ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
    "S": [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
    "T": ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
    "U": ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    "V": ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
    "W": ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "##.##", "#...#"],
    "X": ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"],
    "Y": ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
    "Z": ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
    "0": [".###.", "#..##", "#.#.#", "#.#.#", "##..#", "#...#", ".###."],
    "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
    "2": [".###.", "#...#", "....#", "..##.", ".#...", "#....", "#####"],
    "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
    "4": ["#...#", "#...#", "#...#", "#####", "....#", "....#", "....#"],
    "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
    "6": [".###.", "#....", "####.", "#...#", "#...#", "#...#", ".###."],
    "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
    "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
    "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
    ".": [".....", ".....", ".....", ".....", ".....", "..#..", "..#.."],
    ",": [".....", ".....", ".....", ".....", "..#..", "..#..", ".#..."],
    ":": [".....", "..#..", "..#..", ".....", "..#..", "..#..", "....."],
    "!": ["..#..", "..#..", "..#..", "..#..", "..#..", ".....", "..#.."],
    "?": [".###.", "#...#", "...#.", "..#..", "..#..", ".....", "..#.."],
    "-": [".....", ".....", ".....", "#####", ".....", ".....", "....."],
    "—": [".....", ".....", ".....", "#####", ".....", ".....", "....."],
    "+": [".....", "..#..", "..#..", "#####", "..#..", "..#..", "....."],
    "/": ["....#", "...#.", "...#.", "..#..", ".#...", ".#...", "#...."],
    "'": ["..#..", "..#..", ".#...", ".....", ".....", ".....", "....."],
    "\"": [".#.#.", ".#.#.", ".....", ".....", ".....", ".....", "....."],
    "(": ["...#.", "..#..", "..#..", "..#..", "..#..", "..#..", "...#."],
    ")": [".#...", "..#..", "..#..", "..#..", "..#..", "..#..", ".#..."],
    "%": ["##..#", "##.#.", "...#.", "..#..", ".#...", ".#.##", "#..##"],
    "·": [".....", ".....", ".....", "..#..", ".....", ".....", "....."],
    "…": [".....", ".....", ".....", ".....", ".....", "#.#.#", "....."],
    "€": [".###.", "#...#", "####.", "#....", "####.", "#...#", ".###."],
    ">": ["#....", ".#...", "..#..", "...#.", "..#..", ".#...", "#...."],
    "<": ["....#", "...#.", "..#..", ".#...", "..#..", "...#.", "....#"],
    "•": [".....", ".....", "..#..", ".###.", "..#..", ".....", "....."],
    "&": [".##..", "#..#.", ".##..", "#.##.", "#..#.", "#..#.", ".##.#"],
    "=": [".....", ".....", "#####", ".....", "#####", ".....", "....."],
    "*": ["..#..", "#.#.#", ".###.", "#####", ".###.", "#.#.#", "..#.."],
    "@": [".###.", "#...#", "#.###", "#.#.#", "#.###", "#....", ".###."],
    "#": [".#.#.", ".#.#.", "#####", ".#.#.", "#####", ".#.#.", ".#.#."],
    " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."]
  };

  var ACCENT_MAP = {
    "Á": ["A", "acute"], "É": ["E", "acute"], "Í": ["I", "acute"],
    "Ó": ["O", "acute"], "Ö": ["O", "uml"], "Ő": ["O", "dacute"],
    "Ú": ["U", "acute"], "Ü": ["U", "uml"], "Ű": ["U", "dacute"]
  };

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  function box(ctx, x, y, w, h, fill, border) {
    px(ctx, x, y, w, h, border);
    if (w > 2 && h > 2) px(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }

  function ditherRect(ctx, x, y, w, h, colA, colB, level) {
    var x0 = x | 0, y0 = y | 0, ww = w | 0, hh = h | 0;
    if (ww <= 0 || hh <= 0) return;
    px(ctx, x0, y0, ww, hh, colA);
    ctx.fillStyle = colB;
    var lv = level | 0;
    if (lv <= 0) return;
    if (lv >= 16) {
      ctx.fillRect(x0, y0, ww, hh);
      return;
    }
    for (var j = 0; j < hh; j++) {
      var by = BAYER4[(y0 + j) & 3];
      for (var i = 0; i < ww; i++) {
        if (by[(x0 + i) & 3] < lv) ctx.fillRect(x0 + i, y0 + j, 1, 1);
      }
    }
  }

  function drawLine(ctx, x0, y0, x1, y1, col) {
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
    var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
    var sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    var err = dx + dy;
    ctx.fillStyle = col;
    while (true) {
      ctx.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      var e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  function drawPixelText(ctx, text, x, y, color, scale, align) {
    var s = Math.max(1, (scale || 1) | 0);
    var str = String(text || "").toUpperCase();
    var charW = 6 * s;
    var totalW = str.length * charW - s;
    var sx = x | 0;
    if (align === "center") sx = ((x - totalW / 2) | 0);
    else if (align === "right") sx = ((x - totalW) | 0);
    var sy = y | 0;
    ctx.fillStyle = color;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      var acc = ACCENT_MAP[ch];
      var base = acc ? acc[0] : ch;
      var glyph = FONT[base] || FONT["?"];
      var gx = sx + i * charW;
      if (acc) {
        if (acc[1] === "acute") {
          ctx.fillRect(gx + 3 * s, sy - 2 * s, s, s);
          ctx.fillRect(gx + 2 * s, sy - 1 * s, s, s);
        } else if (acc[1] === "uml") {
          ctx.fillRect(gx + 1 * s, sy - 2 * s, s, s);
          ctx.fillRect(gx + 3 * s, sy - 2 * s, s, s);
        } else if (acc[1] === "dacute") {
          ctx.fillRect(gx + 1 * s, sy - 2 * s, s, s);
          ctx.fillRect(gx + 3 * s, sy - 2 * s, s, s);
          ctx.fillRect(gx + 0 * s, sy - 1 * s, s, s);
          ctx.fillRect(gx + 2 * s, sy - 1 * s, s, s);
        }
      }
      for (var r = 0; r < 7; r++) {
        var row = glyph[r];
        for (var c = 0; c < 5; c++) {
          if (row[c] === "#") ctx.fillRect(gx + c * s, sy + r * s, s, s);
        }
      }
    }
  }

  function hexToRgb(hex) {
    var h = String(hex || "#000000").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function hash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  // ============================================================
  // 4-ROLE PALETTE-REMAPPABLE ART ATLAS LOADER & CACHE
  // ============================================================
  var rawRoles = {};     // key -> { w, h, roles: Uint8Array }
  var remapCache = {};   // key|palId|gone -> HTMLCanvasElement
  var readyCallbacks = [];
  var totalToLoad = 0;
  var loadedCount = 0;
  var atlasReady = false;

  function initAtlas() {
    if (typeof document === "undefined" || !POL.ART_B64) return;
    var keys = Object.keys(POL.ART_B64);
    totalToLoad = keys.length;
    if (!totalToLoad) { atlasReady = true; return; }
    keys.forEach(function (key) {
      var img = new Image();
      img.onload = function () {
        try {
          var tc = document.createElement("canvas");
          tc.width = img.width;
          tc.height = img.height;
          var tctx = tc.getContext("2d");
          tctx.imageSmoothingEnabled = false;
          tctx.drawImage(img, 0, 0);
          var idata = tctx.getImageData(0, 0, img.width, img.height).data;
          var len = img.width * img.height;
          var roles = new Uint8Array(len);
          for (var i = 0; i < len; i++) {
            var o = i * 4;
            var r = idata[o], g = idata[o + 1], b = idata[o + 2], a = idata[o + 3];
            if (a < 128) roles[i] = 4;
            else if (r > 180 && g < 80 && b < 80) roles[i] = 2; // ACCENT sentinel
            else if (r < 60 && g < 60 && b < 60) roles[i] = 0;  // INK sentinel
            else if (r > 200 && g > 200 && b > 200) roles[i] = 1; // PAPER sentinel
            else roles[i] = 3; // MID sentinel
          }
          rawRoles[key] = { w: img.width, h: img.height, roles: roles };
        } catch (e) {}
        loadedCount++;
        if (loadedCount >= totalToLoad) {
          atlasReady = true;
          for (var ci = 0; ci < readyCallbacks.length; ci++) {
            try { readyCallbacks[ci](); } catch (e) {}
          }
          readyCallbacks = [];
        }
      };
      img.onerror = function () {
        loadedCount++;
        if (loadedCount >= totalToLoad) atlasReady = true;
      };
      img.src = "data:image/png;base64," + POL.ART_B64[key];
    });
  }

  function getRemappedCanvas(key, pal, opts) {
    var rec = rawRoles[key];
    if (!rec) return null;
    opts = opts || {};
    var gone = !!opts.gone;
    var cacheKey = key + "|" + (pal.id || "c") + "|" + (gone ? "1" : "0");
    if (remapCache[cacheKey]) return remapCache[cacheKey];

    var c = document.createElement("canvas");
    c.width = rec.w;
    c.height = rec.h;
    var ctx = c.getContext("2d");
    var idata = ctx.createImageData(rec.w, rec.h);
    var dst = idata.data;
    var cInk = hexToRgb(pal.ink);
    var cPaper = hexToRgb(pal.paper);
    var cAcc = hexToRgb(gone ? pal.mid : pal.accent);
    var cMid = hexToRgb(pal.mid);
    var roles = rec.roles;

    for (var i = 0; i < roles.length; i++) {
      var o = i * 4;
      var role = roles[i];
      if (role === 4) {
        dst[o + 3] = 0;
        continue;
      }
      var rgb = role === 0 ? cInk : (role === 1 ? cPaper : (role === 2 ? cAcc : cMid));
      dst[o] = rgb[0];
      dst[o + 1] = rgb[1];
      dst[o + 2] = rgb[2];
      dst[o + 3] = 255;
    }
    ctx.putImageData(idata, 0, 0);
    remapCache[cacheKey] = c;
    return c;
  }

  function drawArt(ctx, key, x, y, w, h, pal, opts) {
    var c = getRemappedCanvas(key, pal, opts);
    if (!c) return false;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c, x | 0, y | 0, (w || c.width) | 0, (h || c.height) | 0);
    return true;
  }

  POL.ArtAtlas = {
    isReady: function () { return atlasReady; },
    onReady: function (fn) {
      if (atlasReady) fn();
      else readyCallbacks.push(fn);
    },
    has: function (key) { return !!rawRoles[key]; },
    drawArt: drawArt
  };

  initAtlas();

  // Map gameplay item keys to fluid cutout sprite keys
  var ITEM_MAP = {
    carton: "sp_carton",
    boots: "sp_boots",
    perfume: "sp_perfume",
    greentop: "sp_greentop",
    ringlight: "sp_ringlight",
    book: "sp_book",
    plush: "sp_plush",
    swan: "sp_swan",
    scarf: "sp_scarf",
    keyboard: "sp_keyboard",
    bag: "sp_bag",
    coffee_lid: "sp_coffee_lid",
    postit: "sp_postit",
    lamp: "sp_lamp",
    labelmaker: "sp_labelmaker",
    deck: "sp_book",
    mail: "sp_postit",
    bottle: "sp_perfume"
  };

  var ITEM_DIMS = {
    sp_carton: [46, 40],
    sp_boots: [46, 42],
    sp_perfume: [36, 46],
    sp_greentop: [44, 46],
    sp_ringlight: [38, 48],
    sp_book: [46, 40],
    sp_plush: [44, 46],
    sp_swan: [44, 44],
    sp_scarf: [44, 46],
    sp_keyboard: [54, 34],
    sp_bag: [40, 48],
    sp_coffee_lid: [36, 26],
    sp_postit: [34, 34],
    sp_lamp: [44, 48],
    sp_labelmaker: [44, 38]
  };

  function drawItemSprite(ctx, kind, x, y, pal, opts) {
    var key = ITEM_MAP[kind] || "sp_carton";
    var dims = ITEM_DIMS[key] || [44, 42];
    if (drawArt(ctx, key, x, y, dims[0], dims[1], pal, opts)) {
      return { w: dims[0], h: dims[1] };
    }
    // Lightweight fallback before first atlas decode
    box(ctx, x, y, 26, 18, opts && opts.gone ? pal.mid : pal.surface, pal.ink);
    return { w: 26, h: 18 };
  }

  // ============================================================
  // BOOT SCENE (Ghostline 1-bit + Vermilion box-skyline art)
  // ============================================================
  function drawBoot(ctx, w, h, pal, tick) {
    var ink = pal.ink, paper = pal.paper, acc = pal.accent;
    if (!drawArt(ctx, "boot", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, ink);
    }

    // Subtle twinkling stars over the open upper-left sky
    for (var s = 0; s < 18; s++) {
      var sx = (hash(s * 5.7) * 240) | 0;
      var sy = (hash(s * 9.1) * 76) | 0;
      if ((s + (tick >> 2)) % 6 === 0) {
        px(ctx, sx, sy, 2, 2, paper);
      }
    }

    // Crisp compact title plaque in open upper-left space
    box(ctx, 16, 22, 246, 60, ink, paper);
    px(ctx, 20, 26, 238, 2, acc);
    drawPixelText(ctx, "PILE OF LIFE", 30, 36, paper, 3);
    drawPixelText(ctx, POL.lang === "en" ? "BURNOUT · HOARDING · LIMERENCE" : "KIÉGÉS · HALMOZÁS · LIMERENCIA", 30, 65, acc === ink ? paper : acc, 1);

    // Subtle compact terminal hint bottom-left
    box(ctx, 18, 96, 114, 64, ink, paper);
    drawPixelText(ctx, "SYSTEM.OS v1.4", 26, 104, paper, 1);
    drawPixelText(ctx, "> DAY 01..14", 26, 118, paper, 1);
    drawPixelText(ctx, "> 1 MONITOR", 26, 130, paper, 1);
    drawPixelText(ctx, "> 1 HEAP", 26, 142, acc === ink ? paper : acc, 1);
  }

  // ============================================================
  // DESK & LIVING PILE SCENE
  // ============================================================
  function drawDesk(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, paper = pal.paper, surf = pal.surface, acc = pal.accent;
    var min = state.clockMin || 540;
    var isEvening = min >= 1020;
    var isCollapsed = state.ending === "collapse_hot" || state.ending === "collapse_grey";

    if (!drawArt(ctx, "desk_bg", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, surf);
    }

    // Live rain streaks over evening window (left side)
    if (isEvening) {
      for (var rn = 0; rn < 14; rn++) {
        var rx = 10 + ((rn * 23 + tick * 2) % 130);
        var ry = 62 + ((rn * 17 + tick * 6) % 52);
        px(ctx, rx, ry, 1, 4, paper);
      }
    }

    // Live blinking CRT alert badge inside monitor screen
    if (state.pendingPing && (tick % 10 < 5)) {
      box(ctx, 62, 120, 26, 13, acc, paper);
      drawPixelText(ctx, "!", 75, 123, paper, 1, "center");
    } else if (state.pendingMeeting && (tick % 10 < 5)) {
      box(ctx, 56, 120, 38, 13, ink, paper);
      drawPixelText(ctx, "CALL", 75, 123, paper, 1, "center");
    }

    // Subtle rising pixel steam above the coffee mug
    if (!isCollapsed) {
      var stY = 142 - (tick % 14);
      px(ctx, 184 + ((tick >> 2) & 1), stY, 1, 3, paper);
      px(ctx, 190 - ((tick >> 2) & 1), stY + 5, 1, 3, ink);
    }

    // Fluid 5-tier Desk Plant (lush monstera vs drooping wilted plant)
    var plantKey = state.tier <= 1 ? "sp_plant_wilted" : "sp_plant_lush";
    drawArt(ctx, plantKey, 196, 114, 56, 68, pal);

    // --- THE PILE OF LIFE (Right uncluttered desk half: x 244..426) ---
    var items = state.pile || [];
    var spotIdx = -1;
    if (typeof state.spotlightIndex === "number" && state.spotlightIndex >= 0 && state.spotlightIndex < items.length) {
      spotIdx = state.spotlightIndex;
    } else {
      for (var fi = items.length - 1; fi >= 0; fi--) {
        if (items[fi].state === "waiting") {
          spotIdx = fi;
          break;
        }
      }
    }

    // Organic pyramid stacking on the clean wooden desk surface (base y=206)
    var colX = [258, 296, 336, 376];
    var colH = [0, 0, 0, 0];
    var positions = [];
    for (var pi = 0; pi < items.length; pi++) {
      var it = items[pi];
      var sKey = ITEM_MAP[it.item] || "sp_carton";
      var dims = ITEM_DIMS[sKey] || [44, 42];
      var bestC = pi % colX.length;
      for (var tc = 0; tc < colX.length; tc++) {
        if (colH[tc] + 18 < colH[bestC]) bestC = tc;
      }
      var jitter = ((hash(pi * 19.3) * 10) | 0) - 5;
      var ix = colX[bestC] + jitter;
      var iy = 208 - colH[bestC] - dims[1];
      if (isCollapsed) {
        ix = 24 + ((hash(pi * 31.7) * 356) | 0);
        iy = 138 + ((hash(pi * 53.1) * 62) | 0);
      }
      positions.push({
        x: Math.max(8, Math.min(w - dims[0] - 4, ix)),
        y: Math.max(20, iy),
        w: dims[0],
        h: dims[1],
        it: it
      });
      colH[bestC] += Math.max(18, dims[1] - 12);
    }

    // Stage spotlight BACK beam behind the waiting prop
    var hasLight = !isCollapsed && !state.greyGap && spotIdx >= 0 && positions[spotIdx];
    var spotPos = hasLight ? positions[spotIdx] : null;
    if (spotPos) {
      var tx = spotPos.x + (spotPos.w >> 1);
      var ty = spotPos.y + spotPos.h;
      var ax = Math.max(240, tx - 38);
      for (var ly = 0; ly < ty; ly++) {
        var frac = ly / Math.max(8, ty);
        var cxL = ax + (tx - ax) * frac;
        var hw = 4 + 26 * frac;
        ditherRect(ctx, (cxL - hw) | 0, ly, (hw * 2) | 0, 1, paper, surf, 3);
      }
    }

    // Subtle ground contact shadow beneath pile
    if (items.length) {
      ditherRect(ctx, 250, 204, 180, 6, ink, surf, 6);
    }

    // Draw stacked fluid sprites bottom-to-top
    for (var di = 0; di < positions.length; di++) {
      var p = positions[di];
      var isGone = p.it.state === "gone";
      drawItemSprite(ctx, p.it.item, p.x, p.y, pal, { gone: isGone });
      // Swaying accent tag on waiting/gone props
      if (p.it.state === "waiting" || p.it.state === "gone") {
        var swayX = p.x + 6 + ((p.it.state === "waiting" && ((tick >> 3) + di) % 2 === 0) ? 1 : 0);
        box(ctx, swayX, p.y - 2, 6, 8, p.it.state === "waiting" ? acc : paper, ink);
        px(ctx, swayX + 2, p.y, 2, 2, ink);
      } else if (p.it.state === "crumb" || p.it.state === "keepsake") {
        px(ctx, p.x + 4, p.y - 2, 4, 4, acc);
      }
    }

    // Stage spotlight FRONT rim, dotted edges & drifting dust motes
    if (spotPos) {
      var tx2 = spotPos.x + (spotPos.w >> 1);
      var ty2 = spotPos.y + spotPos.h;
      var ax2 = Math.max(240, tx2 - 38);
      for (var ly2 = 0; ly2 < ty2; ly2 += 2) {
        var fr = ly2 / Math.max(8, ty2);
        var cx2 = ax2 + (tx2 - ax2) * fr;
        var hw2 = 4 + 26 * fr;
        px(ctx, (cx2 - hw2) | 0, ly2, 1, 1, acc);
        px(ctx, (cx2 + hw2) | 0, ly2, 1, 1, acc);
      }
      for (var m = 0; m < 7; m++) {
        var my = (tick * 2 + m * 29) % Math.max(16, ty2);
        var mf = my / Math.max(8, ty2);
        var mcx = ax2 + (tx2 - ax2) * mf;
        var mhw = 3 + 22 * mf;
        var mx = (mcx + (hash(m * 19.1) * 2 - 1) * mhw) | 0;
        px(ctx, mx, my, 2, 1, acc);
      }
      if (state.beatCard) {
        var bw = Math.max(40, state.beatCard.text.length * 6 + 10);
        var bxC = Math.max(236, Math.min(w - bw - 4, spotPos.x + (spotPos.w >> 1) - (bw >> 1)));
        var byC = Math.max(8, spotPos.y - 18);
        box(ctx, bxC, byC, bw, 13, state.beatCard.loud ? acc : paper, ink);
        px(ctx, bxC + (bw >> 1), byC + 13, 1, 3, ink);
        drawPixelText(ctx, state.beatCard.text, bxC + (bw >> 1), byC + 3, state.beatCard.loud ? paper : ink, 1, "center");
      }
    }

    // Crisp wall counter badge top-right
    box(ctx, w - 50, 6, 44, 13, paper, ink);
    drawPixelText(ctx, items.length + (POL.lang === "en" ? " PCS" : " DB"), w - 28, 9, ink, 1, "center");
  }

  // ============================================================
  // BACKLIT CONFRONTATION SCENE (Ref: pasted_7 + World of Horror)
  // ============================================================
  function drawConfrontation(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, paper = pal.paper, acc = pal.accent;
    if (!drawArt(ctx, "confront", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, ink);
    }

    // Subtle eerie pinpoint eye glint pulse
    if (tick % 16 < 4) {
      px(ctx, 209, 86, 2, 2, acc === ink ? paper : acc);
      px(ctx, 229, 86, 2, 2, acc === ink ? paper : acc);
    }

    // Stark bottom prompt strip
    px(ctx, 0, 198, w, 38, ink);
    px(ctx, 0, 198, w, 2, acc);
    var who = state.confrontWho || "HENDRIK";
    drawPixelText(ctx, who + ": \"...\"", 20, 207, paper, 1);
    drawPixelText(ctx, POL.lang === "en" ? "> YES    > YES" : "> IGEN   > IGEN", 20, 221, acc === ink ? paper : acc, 1);
  }

  // ============================================================
  // MEETING SCENE (M1-43 with fluid colleague manga busts!)
  // ============================================================
  function drawMeeting(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, paper = pal.paper, surf = pal.surface, mid = pal.mid, acc = pal.accent, acc2 = pal.accent2;
    var m = state.meeting;
    px(ctx, 0, 0, w, h, surf);
    if (!m) return;
    var sl = m.slides[m.slideIdx] || m.slides[0];

    // Left slide frame
    box(ctx, 8, 8, 264, 178, paper, ink);
    px(ctx, 8, 8, 264, 24, acc);
    drawPixelText(ctx, POL.pickText(sl.title), 16, 16, paper, 1);

    // Diagram block
    box(ctx, 16, 40, 122, 86, surf, ink);
    if (sl.diagram === "chart_up") {
      drawLine(ctx, 24, 114, 128, 114, ink);
      drawLine(ctx, 24, 114, 24, 48, ink);
      for (var c = 0; c < 5; c++) {
        var ch = 12 + c * 11 + ((tick >> 3) % 4);
        px(ctx, 34 + c * 18, 114 - ch, 11, ch, c === 4 ? acc : ink);
      }
      drawLine(ctx, 32, 102, 122, 54, acc);
    } else if (sl.diagram === "arrows_circle") {
      box(ctx, 30, 52, 34, 20, paper, ink);
      box(ctx, 90, 52, 34, 20, paper, ink);
      box(ctx, 60, 92, 34, 20, acc, ink);
      drawLine(ctx, 64, 62, 90, 62, ink);
      drawLine(ctx, 107, 72, 94, 92, ink);
      drawLine(ctx, 60, 102, 47, 72, ink);
    } else if (sl.diagram === "pyramid") {
      box(ctx, 64, 48, 26, 18, acc, ink);
      box(ctx, 48, 68, 58, 20, paper, ink);
      box(ctx, 30, 90, 94, 24, surf, ink);
      drawPixelText(ctx, "KPI", 77, 54, paper, 1, "center");
    } else {
      box(ctx, 24, 52, 28, 16, paper, ink);
      box(ctx, 96, 52, 28, 16, acc, ink);
      box(ctx, 24, 94, 28, 16, paper, ink);
      box(ctx, 96, 94, 28, 16, paper, ink);
      drawLine(ctx, 52, 60, 96, 102, ink);
      drawLine(ctx, 96, 60, 52, 102, acc);
      drawLine(ctx, 52, 60, 96, 60, mid);
    }

    var bullets = POL.pickText(sl.bullets) || [];
    for (var bi = 0; bi < bullets.length; bi++) {
      drawPixelText(ctx, String(bullets[bi]).slice(0, 20), 146, 48 + bi * 16, ink, 1);
    }
    px(ctx, 16, 162, 248, 1, mid);
    drawPixelText(ctx, "HALVORSEN GROUP · " + (m.slideIdx + 1) + "/" + m.slides.length, 16, 170, mid, 1);

    if (m.mode === "drift") {
      ditherRect(ctx, 10, 10, 260, 174, paper, ink, 8);
      box(ctx, 36, 56, 208, 76, paper, ink);
      px(ctx, 36, 56, 208, 14, acc);
      drawPixelText(ctx, POL.lang === "en" ? "SOMEWHERE ELSE" : "VALAHOL MÁSHOL", 140, 60, paper, 1, "center");
      drawPixelText(ctx, "...", 140, 92, ink, 2, "center");
    }

    box(ctx, 8, 192, 264, 36, paper, ink);
    px(ctx, 9, 193, 4, 34, m.cueShown && m.mode !== "listen" ? acc : acc2);
    var capText = m.cueShown && m.mode !== "listen" ? m.cueText : POL.pickText(sl.caption);
    drawPixelText(ctx, String(capText).slice(0, 38), 18, 200, m.cueShown && m.mode !== "listen" ? acc : ink, 1);
    drawPixelText(ctx, String(capText).slice(38, 76), 18, 212, ink, 1);

    // Right 2x3 camera tiles with fluid colleague busts!
    var people = ["me"].concat(m.cast || []).slice(0, 6);
    for (var ti = 0; ti < people.length; ti++) {
      var who = people[ti];
      var tx = 282 + (ti % 2) * 76;
      var ty = 8 + ((ti / 2) | 0) * 68;
      var tw = 72, th = 64;
      var isSpk = (who === sl.who);
      var isCrush = state.crush && who === state.crush.name;
      if (who === "me") {
        box(ctx, tx, ty, tw, th, ink, ink);
        drawPixelText(ctx, "CAM OFF", tx + 36, ty + 24, mid, 1, "center");
      } else {
        box(ctx, tx, ty, tw, th, paper, ink);
        var colIdx = 0;
        var colList = (POL.DATA && POL.DATA.crushes) || [];
        for (var ci = 0; ci < colList.length; ci++) {
          if (colList[ci].name === who) { colIdx = ci % 6; break; }
        }
        drawArt(ctx, "col_" + colIdx, tx + 2, ty + 2, 68, 52, pal);
      }
      px(ctx, tx + 2, ty + th - 14, tw - 4, 12, ink);
      drawPixelText(ctx, who === "me" ? (POL.lang === "en" ? "ME" : "ÉN") : who.split(" ")[0], tx + 6, ty + th - 11, paper, 1);
      if (isSpk || (isCrush && m.mode === "watch")) {
        ctx.strokeStyle = acc;
        ctx.lineWidth = 2;
        ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);
      }
      if (!isSpk && who !== "me") {
        box(ctx, tx + tw - 12, ty + th - 12, 9, 9, acc, ink);
        drawPixelText(ctx, "X", tx + tw - 7, ty + th - 10, paper, 1, "center");
      }
    }

    box(ctx, 282, 212, 148, 14, paper, ink);
    var prog = Math.min(1, m.slideT / 6.0);
    px(ctx, 284, 214, (144 * prog) | 0, 10, acc);
  }

  // ============================================================
  // 8 FLUID DAYDREAM VIGNETTES (M1-44)
  // ============================================================
  function drawDaydream(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, paper = pal.paper, acc = pal.accent;
    var dd = state.daydream;
    var id = dd ? dd.id : "espresso";
    if (!drawArt(ctx, "dd_" + id, 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, paper);
    }

    // Subtle atmospheric pixel animations
    if (id === "awning" || id === "tram") {
      for (var r = 0; r < 22; r++) {
        px(ctx, (r * 31 + tick * 3) % w, (r * 23 + tick * 8) % h, 1, 5, paper);
      }
    } else if (id === "espresso" || id === "kitchen") {
      var st = tick % 16;
      px(ctx, 200 + ((tick >> 2) & 1), 120 - st, 2, 5, paper);
      px(ctx, 232 - ((tick >> 2) & 1), 128 - st, 2, 5, paper);
    } else if (id === "bar" || id === "toast") {
      if (tick % 6 < 3) px(ctx, 218, 134, 3, 3, acc);
    }

    // Crisp title badge
    var titleStr = POL.pickText(dd ? dd.title : "");
    var tw = Math.min(w - 24, titleStr.length * 6 + 16);
    box(ctx, 10, 10, tw, 18, ink, paper);
    drawPixelText(ctx, titleStr, 18, 16, paper, 1);

    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(3, 3, w - 6, h - 6);
  }

  // ============================================================
  // 1-BIT DUNGEON ROOM LABYRINTH (fluid cluttered corridor + lantern)
  // ============================================================
  function drawLabyrinth(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, paper = pal.paper, acc = pal.accent;
    if (!drawArt(ctx, "labyrinth_bg", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, paper);
    }

    // Subtle warm lantern flame flicker pulse on left
    if (tick % 6 < 3) {
      px(ctx, 73, 178, 2, 4, paper);
      px(ctx, 71, 180, 6, 2, acc === ink ? paper : acc);
    }

    var lab = state.lab || { step: 0, item: null };
    var bounce = (tick % 12 < 6) ? 0 : 2;
    if (lab.encounter && lab.encounter.type === "sentimental") {
      var ex = 178, ey = 66 + bounce;
      box(ctx, ex - 6, ey - 6, 96, 96, paper, ink);
      ctx.strokeStyle = acc;
      ctx.lineWidth = 2;
      ctx.strokeRect(ex - 4, ey - 4, 92, 92);
      var sk = ITEM_MAP[lab.encounter.item.item] || "sp_plush";
      drawArt(ctx, sk, ex + 4, ey + 4, 76, 76, pal);
    } else if (lab.encounter && lab.encounter.type === "trash") {
      box(ctx, 184, 114 + bounce, 72, 22, ink, paper);
      drawPixelText(ctx, POL.lang === "en" ? "TRASH" : "SZEMÉT", 220, 121 + bounce, paper, 1, "center");
    } else {
      box(ctx, 192, 112, 56, 22, ink, paper);
      drawPixelText(ctx, ">>>", 220, 119, paper, 1, "center");
    }

    // Crisp Game Boy HUD bar top
    var labMood = state.greyGap ? (POL.lang === "en" ? "GREY" : "SZÜRKE") :
      (state.tier >= 4 ? (POL.lang === "en" ? "CALM" : "NYUGODT") :
      (state.tier === 3 ? (POL.lang === "en" ? "FINE" : "EGÉSZ JÓ") :
      (state.tier === 2 ? (POL.lang === "en" ? "TAUT" : "FESZÜLT") :
      (state.tier === 1 ? (POL.lang === "en" ? "WIRED" : "TÚLPÖRGÖTT") : (POL.lang === "en" ? "HOLLOW" : "ÜRES")))));
    box(ctx, 10, 8, 420, 22, paper, ink);
    drawPixelText(ctx, (POL.lang === "en" ? "ROOM " : "SZOBA ") + (lab.step + 1) + "/5", 20, 16, ink, 1);
    drawPixelText(ctx, (POL.lang === "en" ? "ENERGY: " : "ERŐ: ") + labMood, 220, 16, ink, 1, "center");
    drawPixelText(ctx, (POL.lang === "en" ? "TRASH " : "SZEMÉT ") + (lab.trashCleared || 0), 420, 16, ink, 1, "right");
  }

  // ============================================================
  // 5 FLUID ENDING TABLEAUX (M1-48)
  // ============================================================
  function drawEnding(ctx, w, h, pal, state) {
    var ink = pal.ink, paper = pal.paper, acc = pal.accent;
    var endId = state.ending || "enough";
    var isEn = POL.lang === "en";
    var artKey = "end_enough";
    var usePal = pal;
    var banner = isEn ? "JUST FOR ME. STILL GOOD." : "CSAK MAGAMNAK. MÉG MINDIG JÓ.";

    if (endId === "collapse_hot") {
      artKey = "end_collapse_hot";
      banner = isEn ? "EMPTY SEATS" : "ÜRES NÉZŐTÉR";
    } else if (endId === "collapse_grey") {
      artKey = "end_collapse_hot";
      usePal = { id: "grey_end", ink: "#121214", paper: "#7d7d7a", mid: "#444446", accent: "#565658" };
      banner = isEn ? "SWITCHED OFF" : "LEKAPCSOLVA";
    } else if (endId === "they_leave") {
      artKey = "end_they_leave";
      banner = isEn ? "GOOD LUCK IN LISBON!" : "SOK SIKERT LISSZABONBAN!";
    } else if (endId === "new_job") {
      artKey = "end_new_job";
      banner = isEn ? "18:00 · NO MESSAGES" : "18:00 · NINCS ÜZENET";
    }

    if (!drawArt(ctx, artKey, 0, 0, w, h, usePal)) {
      px(ctx, 0, 0, w, h, ink);
    }

    // Clean framed caption ribbon at bottom
    box(ctx, 18, h - 28, w - 36, 20, ink, paper);
    px(ctx, 20, h - 26, 4, 16, acc === ink ? paper : acc);
    drawPixelText(ctx, banner, w >> 1, h - 21, paper, 1, "center");
  }

  // ============================================================
  // FLUID PROTAGONIST PORTRAIT (112x112, 4 emotional states!)
  // ============================================================
  function drawPortrait(ctx, w, h, pal, state, tick) {
    var ink = pal.ink, acc = pal.accent;
    var bob = (tick % 26 < 13) ? 0 : 1;
    var isHot = state.crush && state.crush.heat >= 4;
    var isWired = state.tier <= 1 || (state.crush && state.crush.heat >= 8);
    var isGrey = !!state.greyGap || state.ending === "collapse_grey";
    var isDead = state.ending === "collapse_hot";

    var key = "portrait_calm";
    if (isGrey || isDead) key = "portrait_grey";
    else if (isWired) key = "portrait_wired";
    else if (isHot) key = "portrait_crush";

    px(ctx, 0, 0, w, h, pal.paper);
    if (!drawArt(ctx, key, 0, bob, w, h, pal)) {
      ditherRect(ctx, 0, 0, w, h, pal.surface, pal.mid, 3);
    }

    // Subtle floating pixel sparkle when crush is glowing
    if (isHot && !isGrey && !isDead) {
      var hy = 12 - (tick % 8);
      px(ctx, 94, hy, 2, 6, acc);
      px(ctx, 92, hy + 2, 6, 2, acc);
    }

    // Subtle horizontal glitch slice when burned out / wired
    if (isWired && (tick % 18 === 0)) {
      var gy = 26 + ((tick * 13) % 56);
      px(ctx, 0, gy, w, 2, acc);
    }

    // Crisp corner brackets
    px(ctx, 2, 2, 8, 2, ink); px(ctx, 2, 2, 2, 8, ink);
    px(ctx, w - 10, 2, 8, 2, ink); px(ctx, w - 4, 2, 2, 8, ink);
  }

  // ============================================================
  // FLUID WIN95 BLUE/WHITE CRYING SKULL FOR ERROR POPUPS
  // ============================================================
  function drawSkullPopup(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    var w = canvas.width, h = canvas.height;
    px(ctx, 0, 0, w, h, "#0e2cf0");
    ditherRect(ctx, 0, 0, w, h, "#0e2cf0", "#1b46ff", 3);
    var skullPal = {
      id: "skull_win95",
      ink: "#07082e",
      paper: "#ffffff",
      mid: "#5d84ff",
      accent: "#9ad0ff"
    };
    if (!drawArt(ctx, "sp_skull", 2, 2, w - 4, h - 4, skullPal)) {
      box(ctx, 26, 20, 44, 52, "#ffffff", "#07082e");
    }
  }

  POL.PixelArt = {
    drawBoot: drawBoot,
    drawDesk: drawDesk,
    drawConfrontation: drawConfrontation,
    drawMeeting: drawMeeting,
    drawDaydream: drawDaydream,
    drawLabyrinth: drawLabyrinth,
    drawEnding: drawEnding,
    drawPortrait: drawPortrait,
    drawSkullPopup: drawSkullPopup,
    drawPixelText: drawPixelText,
    drawItemSprite: drawItemSprite,
    ditherRect: ditherRect
  };
})();
