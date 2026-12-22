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
    "_": [".....", ".....", ".....", ".....", ".....", ".....", "#####"],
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
    var cInk = hexToRgb(pal.artInk || pal.ink);
    var cPaper = hexToRgb(pal.artPaper || pal.paper);
    var cAcc = hexToRgb(gone ? (pal.artMid || pal.mid) : pal.accent);
    var cMid = hexToRgb(pal.artMid || pal.mid);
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
  // BOOT SCENE (480x248 live-palette interactive diorama!)
  // ============================================================
  var BOOT_QUIPS_HU = [
    "HÁTHA...", "LEGENDA", "AKCIÓS VOLT", "THX!", "18:00?", "ÉSZREVESZI",
    "CSAK EGYET", "MAJD HOLNAP", "KÉSZ VAN", "GÉPEL...", "LÁTTA", "SZÉP DOBOZ",
    "GYORS SYNC?", "V7_FINAL", "MÉG EGY KÁVÉ", "MARAD", "01:42", "KÖSZI.",
    "NINCS HELY", "LESZ MÉG"
  ];
  var BOOT_QUIPS_EN = [
    "IN CASE...", "LEGEND", "ON SALE", "THX!", "18:00?", "NOTICED",
    "JUST ONE", "TOMORROW", "IT'S FINE", "TYPING...", "SEEN", "NICE BOX",
    "QUICK SYNC?", "V7_FINAL", "MORE COFFEE", "STAYS", "01:42", "NOTED.",
    "LOW SPACE", "ONE MORE"
  ];

  function drawBoot(ctx, w, h, pal, tick, bootState) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, surf = pal.artMid || pal.surface || paper, acc = pal.accent;
    var accLit = (acc === ink) ? paper : acc;
    var bs = bootState || {};

    if (!drawArt(ctx, "boot", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, ink);
    }

    // Distant blinking red aviation beacons on skyline antennas & tallest cardboard tower tips
    if (tick % 12 < 6) {
      px(ctx, 130, 92, 3, 3, accLit);
      px(ctx, 414, 87, 3, 3, accLit);
    }
    if ((tick + 4) % 14 < 5) {
      px(ctx, 301, 32, 3, 3, accLit);
      px(ctx, 352, 60, 2, 2, accLit);
    }

    // Subtle 2-frame wind flutter on protagonist scarf tail (x=180..198, y=166..178)
    if ((tick >> 3) & 1) {
      px(ctx, 180, 174, 4, 2, accLit);
      px(ctx, 184, 172, 4, 2, accLit);
    } else {
      px(ctx, 179, 176, 4, 2, accLit);
      px(ctx, 183, 173, 4, 2, accLit);
    }

    // Subtle twinkling stars in quiet upper sky
    for (var s = 0; s < 24; s++) {
      var sx = (hash(s * 5.7) * (w - 20)) | 0;
      var sy = (hash(s * 9.1) * 90) | 0;
      if ((s + (tick >> 2)) % 7 === 0) {
        px(ctx, sx, sy, 2, 2, s % 4 === 0 ? accLit : paper);
      }
    }

    // Subtle dotted spotlight beam sweeping softly over the right foreground staging shoulder
    var spotTipX = 362 + ((Math.sin(tick * 0.08) * 24) | 0);
    for (var ly = 0; ly < 236; ly += 3) {
      var fr = ly / 236;
      var cxL = 372 + (spotTipX - 372) * fr;
      var hw = 10 + 78 * fr;
      px(ctx, (cxL - hw) | 0, ly, 1, 1, accLit);
      px(ctx, (cxL + hw) | 0, ly, 1, 1, accLit);
    }

    // Interactive living prop tower on the right foreground shoulder (slots 306, 358, 412; base y=234)
    var pile = bs.pile || [];
    if (pile.length) {
      ditherRect(ctx, 276, 232, 178, 5, ink, surf, 6);
    }
    var wobble = pile.length >= 7 ? Math.round(Math.sin(tick * 0.35) * Math.min(3, (pile.length - 6))) : 0;
    var slots = [306, 358, 412];
    var colH = [0, 0, 0];
    var topPos = null;
    for (var pi = 0; pi < pile.length; pi++) {
      var item = pile[pi];
      var kind = typeof item === "string" ? item : item.kind;
      var sKey = ITEM_MAP[kind] || "sp_carton";
      var dims = ITEM_DIMS[sKey] || [44, 42];
      var best = pi % slots.length;
      for (var tc = 0; tc < slots.length; tc++) {
        if (colH[tc] + 20 < colH[best]) best = tc;
      }
      var jitter = ((hash(pi * 23.1) * 12) | 0) - 6;
      var dropY = (typeof item === "object" && item.dropY) ? (item.dropY | 0) : 0;
      var tierFactor = Math.max(0, (colH[best] / 36));
      var ix = (slots[best] - (dims[0] >> 1) + jitter + ((wobble * tierFactor) | 0)) | 0;
      var iy = Math.max(40, 234 - colH[best] - dims[1] - dropY);
      drawItemSprite(ctx, kind, ix, iy, pal, {});
      if (pi === pile.length - 1 || !topPos || iy < topPos.y) {
        topPos = { x: ix + (dims[0] >> 1), y: iy };
      }
      colH[best] += Math.max(20, dims[1] - 12);
    }

    // Playful comic speech bubble above tower or protagonist
    var quips = POL.lang === "en" ? BOOT_QUIPS_EN : BOOT_QUIPS_HU;
    var activeQuip = bs.quip || ((tick % 56 < 28) ? quips[((tick / 56) | 0) % quips.length] : "");
    if (activeQuip) {
      var bw = Math.max(54, activeQuip.length * 6 + 14);
      var bxQ = bs.quip && topPos
        ? Math.max(210, Math.min(w - bw - 8, topPos.x - (bw >> 1)))
        : 174;
      var byQ = bs.quip && topPos
        ? Math.max(82, topPos.y - 22)
        : 122;
      box(ctx, bxQ, byQ, bw, 17, paper, ink);
      px(ctx, bxQ + 1, byQ + 1, 3, 15, acc);
      px(ctx, bxQ + (bw >> 1), byQ + 17, 4, 4, ink);
      drawPixelText(ctx, activeQuip, bxQ + (bw >> 1) + 2, byQ + 5, ink, 1, "center");
    }

    // Chunky 3D Playful Title Logo ("PILE OF LIFE") in quiet upper-left night sky!
    var titleTxt = "PILE OF LIFE";
    var baseX = 24;
    var baseY = 23;
    var tScale = 3;
    var stepW = 6 * tScale;
    px(ctx, 12, 10, 14, 3, accLit); px(ctx, 12, 10, 3, 14, accLit);
    px(ctx, 276, 10, 14, 3, accLit); px(ctx, 287, 10, 3, 14, accLit);
    px(ctx, 24, 14, 214, 2, accLit);
    box(ctx, 244, 7, 34, 13, acc, paper);
    drawPixelText(ctx, "V2.1", 261, 10, paper, 1, "center");

    for (var ti = 0; ti < titleTxt.length; ti++) {
      var ch = titleTxt[ti];
      if (ch === " ") continue;
      var bounce = Math.round(Math.sin(tick * 0.24 + ti * 0.52));
      var lx = baseX + ti * stepW;
      var lyC = baseY + bounce;
      drawPixelText(ctx, ch, lx + 4, lyC + 4, ink, tScale);
      drawPixelText(ctx, ch, lx + 2, lyC + 2, accLit, tScale);
      drawPixelText(ctx, ch, lx, lyC, paper, tScale);
    }

    // Crisp subtitle ribbon beneath logo
    var subStr = POL.lang === "en" ? "BURNOUT · HOARDING · LIMERENCE" : "KIÉGÉS · HALMOZÁS · LIMERENCIA";
    box(ctx, 22, 54, 222, 18, ink, paper);
    px(ctx, 24, 56, 4, 14, accLit);
    drawPixelText(ctx, subStr, 34, 60, paper, 1);
  }

  // ============================================================
  // DESK & LIVING PILE SCENE (native 440x236 exact alignment!)
  // ============================================================
  function drawDesk(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, surf = pal.artMid || pal.surface || paper, acc = pal.accent;
    var accLit = (acc === ink) ? paper : acc;
    var min = state.clockMin || 540;
    var isAfternoon = min >= 720 && min < 1020;
    var isDusk = min >= 1020 && min < 1170;
    var isNight = min >= 1170;
    var isCollapsed = state.ending === "collapse_hot" || state.ending === "collapse_grey";

    if (!drawArt(ctx, "desk_bg", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, paper);
    }

    // Live time-of-day sky progression inside left window (14..152, 54..122)
    if (isNight) {
      ditherRect(ctx, 14, 54, 140, 70, ink, surf, 3);
      box(ctx, 126, 22, 12, 12, paper, ink);
      px(ctx, 130, 22, 8, 8, ink);
      for (var ns = 0; ns < 9; ns++) {
        if ((ns + (tick >> 2)) % 3 === 0) {
          px(ctx, 18 + ((ns * 17) % 128), 58 + ((ns * 11) % 34), 2, 2, ns % 3 === 0 ? accLit : paper);
        }
      }
      if (state.tier <= 1 || state.greyGap) {
        for (var rn = 0; rn < 16; rn++) {
          var rx = 18 + ((rn * 23 + tick * 2) % 126);
          var ry = 56 + ((rn * 17 + tick * 6) % 62);
          px(ctx, rx, ry, 1, 5, paper);
        }
      }
    } else if (isDusk) {
      ditherRect(ctx, 14, 54, 140, 24, ink, surf, 6);
      px(ctx, 14, 78, 140, 3, accLit);
      for (var dw = 0; dw < 6; dw++) {
        if ((dw + (tick >> 3)) % 2 === 0) {
          px(ctx, 22 + dw * 21, 96 + (dw % 3) * 8, 2, 3, accLit);
        }
      }
    } else {
      var clX = 20 + ((tick >> 1) % 98);
      px(ctx, clX, 60, 24, 4, paper);
      px(ctx, clX + 4, 56, 14, 4, paper);
      if (isAfternoon) {
        drawLine(ctx, 22, 56, 36, 70, paper);
        drawLine(ctx, 118, 58, 134, 74, paper);
      }
    }
    // Live blinking radio mast aviation beacon inside window
    if (tick % 12 < 6) {
      px(ctx, 53, 36, 3, 3, accLit);
    }

    // Live animated hands on the round wall clock (centered EXACTLY at 328, 40)
    var hr = ((min / 60) % 12);
    var mn = min % 60;
    var hrAng = (hr / 12) * Math.PI * 2 - Math.PI / 2;
    var mnAng = (mn / 60) * Math.PI * 2 - Math.PI / 2;
    drawLine(ctx, 328, 40, 328 + Math.round(Math.cos(hrAng) * 7), 40 + Math.round(Math.sin(hrAng) * 7), ink);
    drawLine(ctx, 328, 40, 328 + Math.round(Math.cos(mnAng) * 11), 40 + Math.round(Math.sin(mnAng) * 11), accLit);
    px(ctx, 327, 39, 3, 3, ink);

    // Live blinking CRT power LED (108, 158)
    px(ctx, 108, 158, 5, 3, (tick % 18 < 14) ? accLit : surf);

    // Live CRT screen inside monitor (opening: 44..116, 92..152 -> center x=80)
    if (state.pendingPing) {
      if (tick % 10 < 5) {
        box(ctx, 67, 112, 26, 13, acc, paper);
        drawPixelText(ctx, "!", 80, 115, paper, 1, "center");
      }
      // Subtle animated typing dots along bottom of CRT
      var dotCount = ((tick >> 2) % 3) + 1;
      for (var diDot = 0; diDot < dotCount; diDot++) {
        px(ctx, 72 + diDot * 6, 136, 3, 3, paper);
      }
    } else if (state.pendingMeeting && (tick % 10 < 5)) {
      box(ctx, 61, 114, 38, 13, ink, paper);
      drawPixelText(ctx, "CALL", 80, 117, paper, 1, "center");
    } else if (state.pendingMail && (tick % 12 < 6)) {
      box(ctx, 61, 114, 38, 13, acc, paper);
      drawPixelText(ctx, "MAIL", 80, 117, paper, 1, "center");
    } else if (tick % 8 < 4) {
      drawPixelText(ctx, ">_", 52, 122, paper, 1);
    }

    // Two-curl rising pixel steam above the coffee mug (origin 181, 144)
    if (!isCollapsed) {
      var stY1 = 144 - (tick % 16);
      var stY2 = 142 - ((tick + 8) % 16);
      px(ctx, 179 + ((tick >> 2) & 1), stY1, 2, 3, paper);
      px(ctx, 185 - ((tick >> 2) & 1), stY2, 2, 3, surf);
      px(ctx, 182 + ((tick >> 3) & 1), stY1 + 4, 2, 2, paper);
    }

    // Ambient floating dust motes softly inside right lamp cone (x=345..412)
    if (!isCollapsed && !state.greyGap) {
      for (var dm = 0; dm < 6; dm++) {
        var dmy = 22 + ((tick + dm * 23) % 118);
        var dmx = 345 + (((hash(dm * 17.3) * 67) | 0) + ((Math.sin(tick * 0.08 + dm) * 4) | 0));
        px(ctx, dmx, dmy, 1, 1, (dm % 2 === 0) ? paper : accLit);
      }
    }

    // 4-ink Desk Plant (lush monstera vs drooping wilted plant)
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

    // Stage spotlight BACK beam anchored to the ceiling rig (ax=378, ay=18)
    var hasLight = !isCollapsed && !state.greyGap && spotIdx >= 0 && positions[spotIdx];
    var spotPos = hasLight ? positions[spotIdx] : null;
    if (spotPos) {
      var tx = spotPos.x + (spotPos.w >> 1);
      var ty = spotPos.y + spotPos.h;
      var ax = 378;
      var ay = 18;
      for (var ly = ay; ly < ty; ly++) {
        var frac = (ly - ay) / Math.max(8, ty - ay);
        var cxL = ax + (tx - ax) * frac;
        var hw = 10 + 26 * frac;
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
      var ax2 = 378;
      var ay2 = 18;
      for (var ly2 = ay2; ly2 < ty2; ly2 += 2) {
        var fr = (ly2 - ay2) / Math.max(8, ty2 - ay2);
        var cx2 = ax2 + (tx2 - ax2) * fr;
        var hw2 = 10 + 26 * fr;
        px(ctx, (cx2 - hw2) | 0, ly2, 1, 1, acc);
        px(ctx, (cx2 + hw2) | 0, ly2, 1, 1, acc);
      }
      for (var m = 0; m < 7; m++) {
        var my = ay2 + ((tick * 2 + m * 29) % Math.max(16, ty2 - ay2));
        var mf = (my - ay2) / Math.max(8, ty2 - ay2);
        var mcx = ax2 + (tx2 - ax2) * mf;
        var mhw = 8 + 20 * mf;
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

    // Crisp heap counter badge bottom-right on desk front edge
    box(ctx, w - 50, h - 19, 44, 13, ink, paper);
    drawPixelText(ctx, items.length + (POL.lang === "en" ? " PCS" : " DB"), w - 28, h - 16, paper, 1, "center");
  }

  // ============================================================
  // BACKLIT CONFRONTATION SCENE (Ref: pasted_7 + World of Horror)
  // ============================================================
  function drawConfrontation(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    if (!drawArt(ctx, "confront", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, ink);
    }

    // Subtle eerie pinpoint eye glint pulse (aligned to 440x236 eyes at 206,84 & 234,84)
    if (tick % 16 < 4) {
      px(ctx, 207, 83, 3, 3, acc === ink ? paper : acc);
      px(ctx, 235, 83, 3, 3, acc === ink ? paper : acc);
    }

    // Stark bottom prompt strip
    px(ctx, 0, 198, w, 38, ink);
    px(ctx, 0, 198, w, 2, acc);
    var who = state.confrontWho || "HENDRIK";
    drawPixelText(ctx, who + ": \"...\"", 20, 207, paper, 1);
    drawPixelText(ctx, POL.lang === "en" ? "> YES    > YES" : "> IGEN   > IGEN", 20, 221, acc === ink ? paper : acc, 1);
  }

  // ============================================================
  // MEETING SCENE (M1-43 with 8 unique colleague busts!)
  // ============================================================
  function drawMeeting(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, surf = pal.surface, mid = pal.artMid || pal.mid, acc = pal.accent, acc2 = pal.accent2;
    if (pal.artInk) surf = "#d3c9b2";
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
    var capText = String(m.cueShown && m.mode !== "listen" ? m.cueText : POL.pickText(sl.caption) || "");
    var capWords = capText.split(/\s+/);
    var capLine1 = "", capLine2 = "";
    for (var wi = 0; wi < capWords.length; wi++) {
      var wd = capWords[wi];
      if (!capLine2 && (capLine1 ? capLine1.length + 1 + wd.length : wd.length) <= 39) {
        capLine1 = capLine1 ? (capLine1 + " " + wd) : wd;
      } else if ((capLine2 ? capLine2.length + 1 + wd.length : wd.length) <= 39) {
        capLine2 = capLine2 ? (capLine2 + " " + wd) : wd;
      } else {
        break;
      }
    }
    drawPixelText(ctx, capLine1, 18, 200, m.cueShown && m.mode !== "listen" ? acc : ink, 1);
    if (capLine2) drawPixelText(ctx, capLine2, 18, 212, ink, 1);

    // Right 2x3 camera tiles with all 8 unique colleague busts!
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
          if (colList[ci].name === who) { colIdx = ci % 8; break; }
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
  // 12 DAYDREAM VIGNETTES (M1-44)
  // ============================================================
  function drawDaydream(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    var dd = state.daydream;
    var id = dd ? dd.id : "espresso";
    if (!drawArt(ctx, "dd_" + id, 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, paper);
    }

    // Subtle atmospheric pixel animations for all 12 daydreams
    if (id === "awning" || id === "tram") {
      for (var r = 0; r < 22; r++) {
        px(ctx, (r * 31 + tick * 3) % w, (r * 23 + tick * 8) % h, 1, 5, paper);
      }
    } else if (id === "espresso" || id === "kitchen") {
      var st = tick % 16;
      px(ctx, 200 + ((tick >> 2) & 1), 120 - st, 2, 5, paper);
      px(ctx, 232 - ((tick >> 2) & 1), 128 - st, 2, 5, paper);
    } else if (id === "bar" || id === "toast") {
      if (tick % 6 < 3) px(ctx, 218, 114, 4, 4, acc === ink ? paper : acc);
    } else if (id === "rooftop") {
      if (tick % 12 < 6) {
        px(ctx, 82, 56, 3, 3, acc === ink ? paper : acc);
        px(ctx, 356, 62, 3, 3, paper);
      }
      for (var rs = 0; rs < 8; rs++) {
        if ((rs + (tick >> 2)) % 4 === 0) {
          px(ctx, 20 + rs * 54, 14 + (rs % 3) * 14, 2, 2, paper);
        }
      }
    } else if (id === "bookstore") {
      for (var br = 0; br < 14; br++) {
        px(ctx, 130 + ((br * 19 + tick * 2) % 180), 26 + ((br * 17 + tick * 7) % 140), 1, 6, paper);
      }
    } else if (id === "airport") {
      if (tick % 8 < 4) px(ctx, 366, 46, 8, 4, acc === ink ? paper : acc);
      if (tick % 14 < 7) px(ctx, 78, 128, 4, 2, acc === ink ? paper : acc);
    } else if (id === "elevator") {
      if (tick % 18 < 14) px(ctx, 148, 16, 144, 4, paper);
      if (tick % 10 < 5) px(ctx, 394, 108, 6, 4, acc === ink ? paper : acc);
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
  // 1-BIT DUNGEON ROOM LABYRINTH (native 440x236 corridor + lantern)
  // ============================================================
  function drawLabyrinth(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    if (!drawArt(ctx, "labyrinth_bg", 0, 0, w, h, pal)) {
      px(ctx, 0, 0, w, h, paper);
    }

    // Warm lantern flame flicker pulse on left (aligned to native 440x236 lantern at 72,170)
    if (tick % 6 < 3) {
      px(ctx, 71, 166, 3, 6, paper);
      px(ctx, 68, 169, 8, 3, acc === ink ? paper : acc);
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
  // 5 ENDING TABLEAUX (M1-48)
  // ============================================================
  function drawEnding(ctx, w, h, pal, state) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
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

    box(ctx, 18, h - 28, w - 36, 20, ink, paper);
    px(ctx, 20, h - 26, 4, 16, acc === ink ? paper : acc);
    drawPixelText(ctx, banner, w >> 1, h - 21, paper, 1, "center");
  }

  // ============================================================
  // PROTAGONIST PORTRAIT (72x72 -> 112x112, 4 emotional states!)
  // ============================================================
  function drawPortrait(ctx, w, h, pal, state, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    var bob = (tick % 26 < 13) ? 0 : 1;
    var isHot = state.crush && state.crush.heat >= 4;
    var isWired = state.tier <= 1 || (state.crush && state.crush.heat >= 8);
    var isGrey = !!state.greyGap || state.ending === "collapse_grey";
    var isDead = state.ending === "collapse_hot";

    var key = "portrait_calm";
    if (isGrey || isDead) key = "portrait_grey";
    else if (isWired) key = "portrait_wired";
    else if (isHot) key = "portrait_crush";

    px(ctx, 0, 0, w, h, paper);
    if (!drawArt(ctx, key, 0, bob, w, h, pal)) {
      ditherRect(ctx, 0, 0, w, h, pal.surface, pal.artMid || pal.mid, 3);
    }

    if (isHot && !isGrey && !isDead) {
      var hy = 12 - (tick % 8);
      px(ctx, 94, hy, 2, 6, acc);
      px(ctx, 92, hy + 2, 6, 2, acc);
    }

    if (isWired && (tick % 18 === 0)) {
      var gy = 26 + ((tick * 13) % 56);
      px(ctx, 0, gy, w, 2, acc);
    }

    px(ctx, 2, 2, 8, 2, ink); px(ctx, 2, 2, 2, 8, ink);
    px(ctx, w - 10, 2, 8, 2, ink); px(ctx, w - 4, 2, 2, 8, ink);
  }

  // ============================================================
  // WIN95 BLUE/WHITE CRYING SKULL FOR ERROR POPUPS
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

  // ============================================================
  // COLLEAGUE BUST (supports all 8 unique busts: col_0 .. col_7)
  // ============================================================
  function drawColleagueBust(ctx, w, h, pal, colIdx, heat, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    px(ctx, 0, 0, w, h, paper);
    var idx = ((colIdx || 0) % 8 + 8) % 8;
    if (!drawArt(ctx, "col_" + idx, 0, 0, w, h, pal)) {
      ditherRect(ctx, 0, 0, w, h, paper, pal.artMid || pal.mid, 3);
    }
    if (heat >= 5 && (tick % 12 < 6)) {
      px(ctx, w - 12, 6, 2, 6, acc === ink ? paper : acc);
      px(ctx, w - 14, 8, 6, 2, acc === ink ? paper : acc);
    }
    px(ctx, 1, 1, 6, 2, ink); px(ctx, 1, 1, 2, 6, ink);
    px(ctx, w - 7, 1, 6, 2, ink); px(ctx, w - 3, 1, 2, 6, ink);
    px(ctx, 1, h - 3, 6, 2, ink); px(ctx, 1, h - 7, 2, 6, ink);
    px(ctx, w - 7, h - 3, 6, 2, ink); px(ctx, w - 3, h - 7, 2, 6, ink);
  }

  // ============================================================
  // START SCREEN REACTIVE PROTAGONIST PORTRAIT (112x112)
  // ============================================================
  function drawBootPortrait(ctx, w, h, pal, mode, tick) {
    var ink = pal.artInk || pal.ink, paper = pal.artPaper || pal.paper, acc = pal.accent;
    var bob = (tick % 24 < 12) ? 0 : 1;
    var key = mode === "crush" ? "portrait_crush" : (mode === "wired" ? "portrait_wired" : "portrait_calm");
    px(ctx, 0, 0, w, h, paper);
    if (!drawArt(ctx, key, 0, bob, w, h, pal)) {
      ditherRect(ctx, 0, 0, w, h, pal.surface || paper, pal.artMid || pal.mid, 3);
    }
    if (mode === "crush") {
      var hy = 12 - (tick % 8);
      px(ctx, 94, hy, 2, 6, acc);
      px(ctx, 92, hy + 2, 6, 2, acc);
    } else if (mode === "wired" && (tick % 16 === 0)) {
      px(ctx, 0, 28 + ((tick * 11) % 52), w, 2, acc);
    }
    px(ctx, 2, 2, 8, 2, ink); px(ctx, 2, 2, 2, 8, ink);
    px(ctx, w - 10, 2, 8, 2, ink); px(ctx, w - 4, 2, 2, 8, ink);
  }

  // ============================================================
  // MINI PROP THUMBNAIL (for Cartgrave, Scentvault, Heap, Repack cards)
  // ============================================================
  function drawPropThumb(ctx, w, h, itemKey, pal, gone) {
    var aInk = pal.artInk || pal.ink, aPaper = pal.artPaper || pal.paper, aMid = pal.artMid || pal.mid;
    px(ctx, 0, 0, w, h, aPaper);
    ditherRect(ctx, 0, 0, w, h, aPaper, aMid, 2);
    var key = ITEM_MAP[itemKey] || "sp_carton";
    var rec = rawRoles[key];
    if (!rec) {
      box(ctx, 6, 8, w - 12, h - 16, gone ? aMid : aPaper, aInk);
      return;
    }
    var maxW = w - 6, maxH = h - 6;
    var scale = Math.min(maxW / rec.w, maxH / rec.h);
    var dw = Math.max(8, Math.round(rec.w * scale));
    var dh = Math.max(8, Math.round(rec.h * scale));
    var ox = Math.floor((w - dw) / 2);
    var oy = Math.floor((h - dh) / 2);
    drawArt(ctx, key, ox, oy, dw, dh, pal, { gone: !!gone });
  }

  // ============================================================
  // LIVE CRT OSCILLOSCOPE (PULZUS.EXE left-rail widget!)
  // ============================================================
  function drawPulse(ctx, w, h, pal, state, tick) {
    var acc = (pal.accent === pal.ink) ? "#efe6d0" : pal.accent;
    var lineCol = state.greyGap ? "#8c8c88" : (state.tier <= 1 ? "#ff4136" : acc);
    px(ctx, 0, 0, w, h, "#0d0c12");
    // Dim CRT graticule grid
    ctx.fillStyle = "rgba(239, 230, 208, 0.10)";
    for (var gx = 16; gx < w; gx += 16) ctx.fillRect(gx, 0, 1, h);
    for (var gy = 11; gy < h; gy += 11) ctx.fillRect(0, gy, w, 1);

    var heat = state.crush ? state.crush.heat : 0;
    var stress = state.greyGap ? 0.18 : Math.min(1.5, 0.35 + heat * 0.08 + (4 - (state.tier || 3)) * 0.18);
    var period = Math.max(18, Math.round(44 - heat * 1.8 - (4 - (state.tier || 3)) * 2.5));
    var midY = (h >> 1) + 2;
    var prevY = midY;
    var scanX = (tick * 4) % w;

    for (var x = 0; x < w; x++) {
      var phase = ((x + tick * 2) % period) / period;
      var dy = 0;
      if (state.greyGap) {
        dy = Math.round(Math.sin((x + tick) * 0.12) * 1.5);
      } else if (phase > 0.18 && phase < 0.24) {
        dy = -Math.round(3 * stress);
      } else if (phase >= 0.24 && phase < 0.28) {
        dy = Math.round(4 * stress);
      } else if (phase >= 0.28 && phase < 0.34) {
        dy = -Math.round(13 * stress);
      } else if (phase >= 0.34 && phase < 0.40) {
        dy = Math.round(7 * stress);
      } else if (phase >= 0.50 && phase < 0.62) {
        dy = -Math.round(Math.sin(((phase - 0.50) / 0.12) * Math.PI) * 3.5 * stress);
      }
      var y = Math.max(3, Math.min(h - 4, midY + dy));
      // Subtle dim tail behind scan head
      var dist = (scanX - x + w) % w;
      var col = dist < 10 ? "#efe6d0" : (dist < 42 ? lineCol : "rgba(239, 230, 208, 0.35)");
      var y0 = Math.min(prevY, y), y1 = Math.max(prevY, y);
      px(ctx, x, y0, 1, y1 - y0 + 1, col);
      prevY = y;
    }
    // Glowing lead scan pixel dot
    px(ctx, scanX - 1, Math.max(2, prevY - 1), 3, 3, "#efe6d0");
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
    drawColleagueBust: drawColleagueBust,
    drawBootPortrait: drawBootPortrait,
    drawSkullPopup: drawSkullPopup,
    drawPixelText: drawPixelText,
    drawItemSprite: drawItemSprite,
    drawPropThumb: drawPropThumb,
    drawPulse: drawPulse,
    ditherRect: ditherRect
  };
})();
