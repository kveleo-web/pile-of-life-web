/* PILE OF LIFE — Main Application Controller & 12fps Pixel Render Loop */
(function () {
  window.POL = window.POL || {};

  var state = null;
  var animTick = 0;
  var lastFrame = 0;
  var accumDraw = 0;
  var crtOn = true;

  var BOOT_PROP_POOL = [
    "carton", "boots", "perfume", "greentop", "ringlight", "book",
    "plush", "swan", "scarf", "keyboard", "bag", "lamp", "postit",
    "coffee_lid", "labelmaker"
  ];
  var BOOT_DROP_QUIPS_HU = [
    "HÁTHA!", "AKCIÓS VOLT", "JÓL ÁLL", "MAJD HOLNAP", "SZÉP DOBOZ", "ÉSZREVESZI?", "CSAK EGYET!", "JÓ LESZ MÉG",
    "BONTATLAN", "ELFÉR MÉG", "UTOLSÓ DB", "KÁVÉ MELLÉ", "LEGENDA", "CSAK KÉK", "SZOMBATON?", "MEGÉRKEZETT",
    "MÉG EGY", "NEM BÁNTAM", "ÚJ DOBOZ", "JÓ A FÉNYE"
  ];
  var BOOT_DROP_QUIPS_EN = [
    "IN CASE!", "ON SALE", "FITS ME", "TOMORROW", "NICE BOX", "NOTICED?", "JUST ONE!", "GOOD BACKUP",
    "UNOPENED", "STILL FITS", "LAST ONE", "DESK VIBE", "LEGEND", "NICE COLOR", "SATURDAY?", "DELIVERED",
    "ONE MORE", "NO REGRETS", "FRESH BOX", "GOOD LIGHT"
  ];

  var bootState = {
    pile: [
      { kind: "carton", dropY: 0 },
      { kind: "book", dropY: 0 },
      { kind: "postit", dropY: 0 }
    ],
    quip: "",
    quipTimer: 0,
    hoverStart: false,
    logShown: 1,
    noteIdx: 0
  };

  function currentBootNote() {
    var pool = POL.UI_STRINGS && POL.UI_STRINGS[POL.lang] && POL.UI_STRINGS[POL.lang].bootNotes;
    if (Array.isArray(pool) && pool.length) {
      return pool[bootState.noteIdx % pool.length];
    }
    return POL.t("bootNote");
  }

  function moodWord(st) {
    if (st.greyGap) return POL.t("moodGrey");
    if (st.tier >= 4) return POL.t("moodCalm");
    if (st.tier === 3) return POL.t("moodFine");
    if (st.tier === 2) return POL.t("moodTaut");
    if (st.tier === 1) return POL.t("moodWired");
    return POL.t("moodHollow");
  }

  function sceneTitle(st) {
    switch (st.sceneMode) {
      case "confrontation": return POL.t("winSceneConfront");
      case "meeting": return POL.t("winSceneMeeting");
      case "daydream": return POL.t("winSceneDaydream");
      case "labyrinth": return POL.t("winSceneLabyrinth");
      case "ending": return POL.t("winSceneEnding");
      default: return POL.t("winScene");
    }
  }

  function activeAppLabel(st) {
    switch (st.view) {
      case "ping": return POL.t("hubPing");
      case "postbox": return POL.t("hubPostbox");
      case "meeting": return POL.t("hubMeeting");
      case "daydream": return POL.t("winSceneDaydream");
      case "browser": return POL.t("hubBrowser");
      case "hobby": return POL.t("hubHobby");
      case "home": return POL.t("hubHome");
      case "heap": return POL.t("hubHeap");
      case "stay": return POL.t("stayTitle");
      case "labyrinth": return POL.t("winSceneLabyrinth");
      case "repack": return POL.t("repackTitle");
      case "summary": return POL.t("summaryTitle", { day: st.day });
      default: return POL.t("winAppHub");
    }
  }

  function dropBootProp() {
    POL.Audio.play("buy");
    bootState.noteIdx++;
    if (bootState.pile.length >= 12) {
      bootState.pile = [
        { kind: "carton", dropY: 34 },
        { kind: "plush", dropY: 48 }
      ];
      bootState.quip = POL.lang === "en" ? "WHOOPS! AGAIN!" : "UPSZ! ÚJRA!";
      bootState.quipTimer = 2.4;
      POL.Audio.play("blow");
    } else {
      var kind = BOOT_PROP_POOL[(bootState.pile.length * 5 + animTick) % BOOT_PROP_POOL.length];
      bootState.pile.push({ kind: kind, dropY: 46 });
      var list = POL.lang === "en" ? BOOT_DROP_QUIPS_EN : BOOT_DROP_QUIPS_HU;
      bootState.quip = list[(bootState.pile.length + animTick) % list.length];
      bootState.quipTimer = 2.2;
    }
    var boxBtn = document.getElementById("btn-boot-box");
    if (boxBtn) boxBtn.textContent = POL.t("bootAddBox", { n: bootState.pile.length });
    var noteEl = document.getElementById("boot-note");
    if (noteEl) noteEl.textContent = currentBootNote();
    drawCanvases();
  }

  function updateBootUI() {
    var titleEl = document.getElementById("boot-title");
    if (titleEl) titleEl.textContent = POL.t("bootWinTitle");
    var logTitle = document.getElementById("boot-log-title");
    if (logTitle) logTitle.textContent = POL.t("bootLogTitle");
    var vibeTitle = document.getElementById("boot-vibe-title");
    if (vibeTitle) vibeTitle.textContent = POL.t("bootVibeTitle");
    var modeTag = document.getElementById("boot-mode-tag");
    if (modeTag) modeTag.textContent = POL.t("bootModeTag");

    document.getElementById("boot-premise").textContent = POL.t("bootPremise");
    document.getElementById("boot-sub").textContent = POL.t("bootSub");
    document.getElementById("btn-boot-start").textContent = (state && state.started) ? POL.t("bootResume") : POL.t("bootStart");
    document.getElementById("boot-lang-hu").classList.toggle("active", POL.lang === "hu");
    document.getElementById("boot-lang-en").classList.toggle("active", POL.lang === "en");

    var bootAud = document.getElementById("boot-btn-audio");
    if (bootAud) bootAud.textContent = POL.Audio.isEnabled() ? POL.t("menuAudioOn") : POL.t("menuAudioOff");
    var bootCrt = document.getElementById("boot-btn-crt");
    if (bootCrt) bootCrt.textContent = crtOn ? POL.t("menuCrtOn") : POL.t("menuCrtOff");

    var boxBtn = document.getElementById("btn-boot-box");
    if (boxBtn) boxBtn.textContent = POL.t("bootAddBox", { n: bootState.pile.length });
    var popBtn = document.getElementById("btn-boot-popup");
    if (popBtn) popBtn.textContent = POL.t("bootDemoPopup");
    var noteEl = document.getElementById("boot-note");
    if (noteEl) noteEl.textContent = currentBootNote();

    // Staggered boot check log
    var logList = document.getElementById("boot-log-list");
    if (logList) {
      var keys = ["bootLog1", "bootLog2", "bootLog3", "bootLog4", "bootLog5"];
      var shown = Math.min(keys.length, Math.max(1, bootState.logShown));
      logList.innerHTML = keys.slice(0, shown).map(function (k, idx) {
        var warn = (idx === 1 || idx === 4) ? " warn" : "";
        return '<div class="boot-log-line' + warn + '">' + POL.UI.esc(POL.t(k)) + '</div>';
      }).join("");
    }

    // Live STÍLUS.CFG palette selector
    var vibeList = document.getElementById("boot-vibe-list");
    if (vibeList) {
      var swatches = POL.SWATCH_PALETTES || ["vermilion", "bone_crimson", "cobalt_crash", "amber_lcd", "ghostline", "nocturne"];
      var rows = swatches.map(function (id) {
        var p = POL.PALETTES[id];
        var active = (POL.paletteMode === id || (POL.paletteMode === "auto" && POL.activePaletteId === id)) ? " active" : "";
        var chipBg = id === "amber_lcd" ? p.paper
          : (id === "ghostline" ? "linear-gradient(135deg,#f4f3ec 50%,#101012 50%)"
          : (id === "nocturne" ? "linear-gradient(135deg,#16151d 55%,#ff4136 55%)" : p.accent));
        return '<button type="button" class="vibe-btn' + active + '" data-palette-pick="' + id + '">' +
          '<span>' + POL.UI.esc(POL.SWATCH_LABELS[id] || id) + '</span>' +
          '<span class="vibe-chip" style="background:' + chipBg + ';border-color:' + p.ink + ';"></span>' +
        '</button>';
      });
      var autoAct = POL.paletteMode === "auto" ? " active" : "";
      rows.push(
        '<button type="button" class="vibe-btn' + autoAct + '" data-palette-pick="auto">' +
          '<span>' + POL.UI.esc(POL.t("bootAutoLabel")) + '</span>' +
          '<span class="vibe-chip" style="background:linear-gradient(135deg,#eb4c1e 50%,#0e2cf0 50%);"></span>' +
        '</button>'
      );
      vibeList.innerHTML = rows.join("");
    }
  }

  function updateMenus() {
    document.getElementById("lbl-menu-palette").textContent = POL.t("menuPalette");
    document.getElementById("lbl-menu-demo").textContent = POL.t("menuDemo");
    document.getElementById("lbl-menu-help").textContent = POL.t("menuHelp");
    document.getElementById("btn-audio").textContent = POL.Audio.isEnabled() ? POL.t("menuAudioOn") : POL.t("menuAudioOff");
    document.getElementById("btn-crt").textContent = crtOn ? POL.t("menuCrtOn") : POL.t("menuCrtOff");
    document.getElementById("btn-lang").textContent = POL.lang.toUpperCase() + " ⇄";

    var palMenu = document.getElementById("dd-palette");
    palMenu.innerHTML = POL.PALETTE_LIST.map(function (id) {
      var label = id === "auto" ? POL.t("paletteAuto") : POL.pickText(POL.PALETTES[id].label);
      var sel = POL.paletteMode === id ? " selected" : "";
      return '<button type="button" class="menu-dropdown-item' + sel + '" data-palette-pick="' + id + '">' + POL.UI.esc(label) + '</button>';
    }).join("");

    var demoMenu = document.getElementById("dd-demo");
    demoMenu.innerHTML =
      '<button type="button" class="menu-dropdown-item" data-demo="popups">' + POL.UI.esc(POL.t("demoPopups")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="daydream">' + POL.UI.esc(POL.t("demoDaydream")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="labyrinth">' + POL.UI.esc(POL.t("demoLabyrinth")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="reveal">' + POL.UI.esc(POL.t("demoReveal")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="meeting">' + POL.UI.esc(POL.t("demoMeeting")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="confront">' + POL.UI.esc(POL.t("demoConfront")) + '</button>' +
      '<div class="menu-sep"></div>' +
      '<button type="button" class="menu-dropdown-item" data-demo="end-enough">' + POL.UI.esc(POL.t("demoEndEnough")) + '</button>' +
      '<button type="button" class="menu-dropdown-item" data-demo="reset">' + POL.UI.esc(POL.t("demoReset")) + '</button>';

    updateBootUI();
  }

  function renderUI() {
    var palId = POL.resolvePalette(state);
    POL.applyPalette(palId);
    updateMenus();

    document.getElementById("menubar-clock").textContent = POL.t("dayFmt", { day: state.day, clock: state.clockStr });
    document.getElementById("win-scene-title").textContent = sceneTitle(state);
    document.getElementById("win-app-title").textContent = activeAppLabel(state);
    document.getElementById("win-portrait-title").textContent = POL.t("winPortrait");
    document.getElementById("win-status-title").textContent = POL.t("winStatus");
    document.getElementById("win-heap-title").textContent = POL.t("winHeap", { n: state.pile.length });
    document.getElementById("win-log-title").textContent = POL.t("winLog");

    // Left rail widgets
    var wDesk = document.getElementById("win-desktop-title");
    if (wDesk) wDesk.textContent = POL.t("winDesktop");
    var wDoss = document.getElementById("win-dossier-title");
    if (wDoss) wDoss.textContent = state.crush ? POL.t("winDossier") : POL.t("winMemo");
    var wPulse = document.getElementById("win-pulse-title");
    if (wPulse) wPulse.textContent = POL.t("winPulse");
    var pBpm = document.getElementById("pulse-bpm");
    var pOver = document.getElementById("pulse-overthink");
    var heatNow = state.crush ? state.crush.heat : 0;
    var bpmVal = state.greyGap ? 54 : Math.min(142, Math.round(68 + heatNow * 4.5 + (4 - (state.tier || 3)) * 6 + state.doubt * 3));
    var overVal = state.greyGap ? 8 : Math.min(99, Math.max(4, Math.round(10 + heatNow * 7 + state.doubt * 6 + state.pile.length * 1.5)));
    if (pBpm) pBpm.textContent = state.greyGap ? POL.t("pulseFlatline") : (bpmVal + " BPM");
    if (pOver) pOver.textContent = POL.t("pulseOverthink", { p: overVal });

    var wCal = document.getElementById("win-cal-title");
    if (wCal) wCal.textContent = POL.t("winCalendar");
    var dIcons = document.getElementById("desktop-icons");
    if (dIcons) dIcons.innerHTML = POL.UI.renderDesktopIcons(state);
    var dBox = document.getElementById("dossier-box");
    if (dBox) dBox.innerHTML = POL.UI.renderDossier(state);
    var cGrid = document.getElementById("calendar-grid");
    if (cGrid) cGrid.innerHTML = POL.UI.renderCalendar(state);

    // Scene caption bar
    var pillMood = document.getElementById("pill-mood");
    pillMood.textContent = moodWord(state);
    pillMood.className = "scene-pill" + (state.tier <= 1 ? " hot" : (state.greyGap ? " dim" : ""));
    document.getElementById("scene-pal-label").textContent = palId.toUpperCase().replace("_", " ");
    var hintEl = document.getElementById("scene-hot-hint");
    if (hintEl) hintEl.textContent = state.sceneMode === "desk" ? POL.t("sceneHotHint") : "";
    document.getElementById("scene-cash-label").textContent = "€" + Math.round(state.cash);

    // Toast
    var toastEl = document.getElementById("os-toast");
    if (state.toast) {
      toastEl.classList.add("visible");
      document.getElementById("toast-title").textContent = state.toast.title;
      document.getElementById("toast-body").textContent = state.toast.body;
    } else {
      toastEl.classList.remove("visible");
    }

    // Meters
    document.getElementById("lbl-stat-mood").textContent = POL.t("statMood");
    document.getElementById("val-stat-mood").textContent = moodWord(state);
    document.getElementById("bar-stat-mood").style.width = Math.round(state.mood) + "%";

    document.getElementById("lbl-stat-fire").textContent = POL.t("statFire");
    var heat = state.crush ? Math.round(state.crush.heat) : 0;
    document.getElementById("val-stat-fire").textContent = heat + "/10";
    var fireBar = document.getElementById("bar-stat-fire");
    fireBar.style.width = (heat * 10) + "%";
    fireBar.classList.toggle("hot-pulse", heat >= 7);

    document.getElementById("lbl-stat-money").textContent = POL.t("statMoney");
    document.getElementById("val-stat-money").textContent = "€" + Math.round(state.cash);

    document.getElementById("player-track").textContent = POL.Audio.getTrackName(state);
    document.getElementById("eq-bars").classList.toggle("playing", POL.Audio.isEnabled() && state.started);

    // Side panels
    document.getElementById("condition-list").innerHTML = POL.UI.renderConditions(state);
    document.getElementById("heap-chips").innerHTML = POL.UI.renderHeapChips(state);

    // Active app window
    document.getElementById("app-container").innerHTML = POL.UI.renderApp(state);

    // Live re-translate any open error popups
    if (POL.UI.refreshPopups) POL.UI.refreshPopups();

    // Log window
    document.title = POL.lang === "en" ? "PILE OF LIFE — Pixel-Art Game (EN / HU)" : "PILE OF LIFE — Pixelart Játék (HU / EN)";
    document.getElementById("log-box").innerHTML = state.log.map(function (entry) {
      var txt = entry.raw ? POL.pickText(entry.raw, entry.vars) : entry.text;
      return '<div class="log-line"><span class="log-time">[' + POL.UI.esc(entry.t) + ']</span><span class="log-text ' + POL.UI.esc(entry.kind) + '">' + POL.UI.esc(txt) + '</span></div>';
    }).join("");

    // Bottom Taskbar
    var tStart = document.getElementById("lbl-taskbar-start");
    if (tStart) tStart.textContent = POL.t("taskStart");
    var tPopup = document.getElementById("lbl-taskbar-popup");
    if (tPopup) tPopup.textContent = POL.t("taskPopup");
    var tApp = document.getElementById("taskbar-active-app");
    if (tApp) tApp.textContent = activeAppLabel(state);
    var tTicker = document.getElementById("taskbar-ticker");
    if (tTicker) {
      var latest = state.log.length ? (state.log[0].raw ? POL.pickText(state.log[0].raw, state.log[0].vars) : state.log[0].text) : "PILE_OF_LIFE.OS v2.1";
      tTicker.textContent = POL.Audio.getTrackName(state) + " · " + latest;
    }
    var tSw = document.getElementById("taskbar-swatches");
    if (tSw) tSw.innerHTML = POL.UI.renderTaskbarSwatches();

    // Ending overlay
    var endOv = document.getElementById("ending-overlay");
    if (state.ending) {
      endOv.classList.remove("hidden");
      document.getElementById("ending-win").innerHTML = POL.UI.renderEndingCard(state);
      var ec = document.getElementById("ending-canvas");
      if (ec) {
        var ectx = ec.getContext("2d");
        ectx.imageSmoothingEnabled = false;
        POL.PixelArt.drawEnding(ectx, ec.width, ec.height, POL.getPalette(), state, animTick);
      }
    } else {
      endOv.classList.add("hidden");
    }

    drawCanvases();
  }

  function drawCanvases() {
    var pal = POL.getPalette();
    var bootOv = document.getElementById("boot-overlay");
    if (!bootOv.classList.contains("hidden")) {
      var bc = document.getElementById("boot-canvas");
      if (bc) {
        var bctx = bc.getContext("2d");
        bctx.imageSmoothingEnabled = false;
        POL.PixelArt.drawBoot(bctx, bc.width, bc.height, pal, animTick, bootState);
      }
      var bpc = document.getElementById("boot-portrait-canvas");
      if (bpc && POL.PixelArt.drawBootPortrait) {
        var bpctx = bpc.getContext("2d");
        bpctx.imageSmoothingEnabled = false;
        var bMode = bootState.hoverStart ? "crush" : (bootState.pile.length >= 8 ? "wired" : "calm");
        POL.PixelArt.drawBootPortrait(bpctx, bpc.width, bpc.height, pal, bMode, animTick);
      }
    }

    var sc = document.getElementById("scene-canvas");
    if (sc) {
      var ctx = sc.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      var w = sc.width, h = sc.height;
      if (state.sceneMode === "confrontation") POL.PixelArt.drawConfrontation(ctx, w, h, pal, state, animTick);
      else if (state.sceneMode === "meeting") POL.PixelArt.drawMeeting(ctx, w, h, pal, state, animTick);
      else if (state.sceneMode === "daydream") POL.PixelArt.drawDaydream(ctx, w, h, pal, state, animTick);
      else if (state.sceneMode === "labyrinth") POL.PixelArt.drawLabyrinth(ctx, w, h, pal, state, animTick);
      else if (state.sceneMode === "ending") POL.PixelArt.drawEnding(ctx, w, h, pal, state, animTick);
      else POL.PixelArt.drawDesk(ctx, w, h, pal, state, animTick);
    }

    var pc = document.getElementById("portrait-canvas");
    if (pc) {
      var pctx = pc.getContext("2d");
      pctx.imageSmoothingEnabled = false;
      POL.PixelArt.drawPortrait(pctx, pc.width, pc.height, pal, state, animTick);
    }

    var pulseC = document.getElementById("pulse-canvas");
    if (pulseC && POL.PixelArt.drawPulse) {
      var plctx = pulseC.getContext("2d");
      plctx.imageSmoothingEnabled = false;
      POL.PixelArt.drawPulse(plctx, pulseC.width, pulseC.height, pal, state, animTick);
    }

    var cc = document.getElementById("crush-canvas");
    if (cc && state.crush && POL.PixelArt.drawColleagueBust) {
      var cctx = cc.getContext("2d");
      cctx.imageSmoothingEnabled = false;
      var colIdx = 0;
      var colList = (POL.DATA && POL.DATA.crushes) || [];
      for (var ci = 0; ci < colList.length; ci++) {
        if (colList[ci].name === state.crush.name) { colIdx = ci % 8; break; }
      }
      POL.PixelArt.drawColleagueBust(cctx, cc.width, cc.height, pal, colIdx, state.crush.heat, animTick);
    }

    // Mini colleague avatars inside Ping & Postbox headers
    var avatars = document.querySelectorAll(".mini-avatar");
    if (avatars.length && POL.PixelArt.drawColleagueBust) {
      for (var ai = 0; ai < avatars.length; ai++) {
        var av = avatars[ai];
        var avIdx = parseInt(av.getAttribute("data-col-idx"), 10) || 0;
        var avCtx = av.getContext("2d");
        avCtx.imageSmoothingEnabled = false;
        POL.PixelArt.drawColleagueBust(avCtx, av.width, av.height, pal, avIdx, state.crush ? state.crush.heat : 0, animTick);
      }
    }

    // Mini prop thumbnails inside Cartgrave, Scentvault, Heap, Repack cards
    var thumbs = document.querySelectorAll(".mini-prop");
    if (thumbs.length && POL.PixelArt.drawPropThumb) {
      for (var ti = 0; ti < thumbs.length; ti++) {
        var th = thumbs[ti];
        var pk = th.getAttribute("data-prop-key") || "carton";
        var pg = th.getAttribute("data-prop-gone") === "1";
        var thCtx = th.getContext("2d");
        thCtx.imageSmoothingEnabled = false;
        POL.PixelArt.drawPropThumb(thCtx, th.width, th.height, pk, pal, pg);
      }
    }

    if (state.ending) {
      var ec = document.getElementById("ending-canvas");
      if (ec) {
        var ectx = ec.getContext("2d");
        ectx.imageSmoothingEnabled = false;
        POL.PixelArt.drawEnding(ectx, ec.width, ec.height, pal, state, animTick);
      }
    }
  }

  function closeMenus() {
    var dds = document.querySelectorAll(".menu-dropdown");
    for (var i = 0; i < dds.length; i++) dds[i].classList.remove("open");
  }

  function handleAction(action, val) {
    POL.Audio.play("click");
    switch (action) {
      case "go-hub":
        state.view = "hub";
        state.sceneMode = "desk";
        state.activeBuyer = null;
        renderUI();
        break;
      case "open-ping": state.openPing(); break;
      case "ping-reply": state.replyPing(val); break;
      case "open-mail": state.openPostbox(); break;
      case "send-mail": state.sendMail(val); break;
      case "open-meeting": state.startMeeting(); break;
      case "meet-mode": state.setMeetingMode(val); break;
      case "meet-next": state.nextMeetingSlide(); break;
      case "dd-choose": state.chooseDaydream(parseInt(val, 10)); break;
      case "dd-close": state.closeDaydream(); break;
      case "open-browser": state.view = "browser"; state.sceneMode = "desk"; renderUI(); break;
      case "br-tab": state.browserTab = val; renderUI(); break;
      case "buy-cart": state.buyCartgrave(val); break;
      case "buy-scent": state.buyScentvault(val); break;
      case "watch-clip": state.watchClip(parseInt(val, 10)); break;
      case "apply-job":
        var parts = val.split("|");
        state.applyJob(parts[0], parts[1]);
        break;
      case "iv-ans": state.answerInterview(val === "own"); break;
      case "accept-offer": state.acceptOffer(); break;
      case "stalk-crush": state.stalkCrush(); break;
      case "read-forum": state.readThreadbare(); break;
      case "open-buyer": state.openBuyerChat(); break;
      case "ans-buyer": state.answerBuyer(val === "calm"); break;
      case "close-buyer": state.activeBuyer = null; renderUI(); break;
      case "open-hobby": state.view = "hobby"; state.sceneMode = "desk"; renderUI(); break;
      case "hobby-small": state.doHobbySmall(); break;
      case "hobby-deep": state.doHobbyDeep(); break;
      case "open-home": state.view = "home"; state.sceneMode = "desk"; renderUI(); break;
      case "do-care": state.doSelfCare(val); break;
      case "open-heap": state.view = "heap"; state.sceneMode = "desk"; renderUI(); break;
      case "spot-prop":
        state.spotlightIndex = parseInt(val, 10);
        state.sceneMode = "desk";
        if (state.pile[state.spotlightIndex]) {
          state.setBeat(state.pile[state.spotlightIndex].forName ? (state.pile[state.spotlightIndex].forName + "?") : "!", false);
        }
        POL.Audio.play("sweep");
        renderUI();
        break;
      case "pass-time": state.addMinutes(45); break;
      case "start-evening": state.startEvening(); break;
      case "stay-choose": state.resolveStayLate(val === "yes"); break;
      case "stay-done": state.stayResult = ""; state.startLabyrinth(); break;
      case "lab-step": state.stepLabyrinth(val); break;
      case "lab-skip": state.startRepack(); break;
      case "rp-sel": state.repack.selectedUid = parseInt(val, 10); renderUI(); break;
      case "rp-box": state.repackItem(val); break;
      case "rp-finish": state.finishDay(); break;
      case "next-morning": state.nextMorning(); break;
      case "restart-run":
        POL.UI.clearPopups();
        state.startRun();
        break;
    }
  }

  function handleDemo(kind) {
    closeMenus();
    if (!state.started) {
      document.getElementById("boot-overlay").classList.add("hidden");
      state.startRun();
    }
    switch (kind) {
      case "popups":
        POL.UI.spawnPopupCascade();
        break;
      case "daydream":
        state.openDaydream();
        break;
      case "labyrinth":
        state.startLabyrinth();
        break;
      case "reveal":
        if (!state.crush) state.handleKindWord("Hendrik Vos", "legenda", true);
        state.resolveMorningReveal("crumb");
        state.view = "heap";
        state.sceneMode = "desk";
        renderUI();
        break;
      case "meeting":
        state.startMeeting();
        break;
      case "confront":
        state.confrontWho = state.crush ? state.crush.first : "Hendrik";
        state.pendingPing = POL.DATA.pingThreads[0];
        state.activePing = {
          thread: POL.DATA.pingThreads[0],
          roundIdx: 0,
          messages: [{ who: "Hendrik Vos", me: false, text: POL.pickText(POL.DATA.pingThreads[0].rounds[0].in) }],
          finished: false,
          trap: true
        };
        state.view = "ping";
        state.sceneMode = "confrontation";
        renderUI();
        break;
      case "end-enough":
        state.triggerEnding("enough");
        break;
      case "reset":
        POL.UI.clearPopups();
        state.startRun();
        break;
    }
  }

  function loop(ts) {
    if (!lastFrame) lastFrame = ts;
    var dt = Math.min(0.1, (ts - lastFrame) / 1000);
    lastFrame = ts;
    accumDraw += dt;

    if (state) {
      var prevToast = !!state.toast;
      state.tickIdle(dt);
      if (state.meeting && !state.meeting.finished && state.view === "meeting") {
        state.meeting.slideT += dt;
        if (state.meeting.slideT >= 6.0) {
          state.nextMeetingSlide();
        }
      }
      if (prevToast !== !!state.toast) renderUI();
    }

    // Boot screen drop physics & staggered BOOT_CHECK.LOG
    var bootOv = document.getElementById("boot-overlay");
    if (bootOv && !bootOv.classList.contains("hidden")) {
      if (bootState.quipTimer > 0) {
        bootState.quipTimer -= dt;
        if (bootState.quipTimer <= 0) bootState.quip = "";
      }
      for (var bi = 0; bi < bootState.pile.length; bi++) {
        if (bootState.pile[bi].dropY > 0) {
          bootState.pile[bi].dropY = Math.max(0, bootState.pile[bi].dropY - dt * 160);
        }
      }
    }

    // Authentic ~10-12fps pixel animation cadence
    if (accumDraw >= 0.085) {
      accumDraw = 0;
      animTick++;
      if (bootOv && !bootOv.classList.contains("hidden") && bootState.logShown < 5 && animTick % 4 === 0) {
        bootState.logShown++;
        updateBootUI();
      }
      drawCanvases();
      if (state && state.view === "browser" && state.browserTab === "cartgrave" && animTick % 12 === 0) {
        renderUI();
      }
    }
    requestAnimationFrame(loop);
  }

  function triggerFx(kind) {
    if (kind === "blow") {
      var sh = document.getElementById("os-shell");
      if (sh) {
        sh.classList.remove("fx-shake");
        void sh.offsetWidth;
        sh.classList.add("fx-shake");
        setTimeout(function () { sh.classList.remove("fx-shake"); }, 240);
      }
    } else if (kind === "crumb") {
      var sw = document.querySelector(".scene-win");
      if (sw) {
        sw.classList.remove("fx-glow");
        void sw.offsetWidth;
        sw.classList.add("fx-glow");
        setTimeout(function () { sw.classList.remove("fx-glow"); }, 380);
      }
    }
  }

  function init() {
    state = POL.createState();
    state.on(function (ev, data) {
      if (ev === "sound") POL.Audio.play(data);
      else if (ev === "fx") triggerFx(data);
      else if (ev === "popup_auto") {
        POL.UI.spawnPopup(POL.DATA.errorPopups[animTick % POL.DATA.errorPopups.length]);
        triggerFx("blow");
      } else renderUI();
    });

    // Global delegated click handler
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      var palBtn = t.closest && t.closest("[data-palette-pick]");
      if (palBtn) {
        POL.paletteMode = palBtn.getAttribute("data-palette-pick");
        closeMenus();
        renderUI();
        return;
      }
      var demoBtn = t.closest && t.closest("[data-demo]");
      if (demoBtn) {
        handleDemo(demoBtn.getAttribute("data-demo"));
        return;
      }
      var actBtn = t.closest && t.closest("[data-action]");
      if (actBtn && !actBtn.disabled) {
        handleAction(actBtn.getAttribute("data-action"), actBtn.getAttribute("data-val") || "");
        return;
      }
      if (!t.closest || !t.closest(".menu-wrap")) closeMenus();
    });

    document.getElementById("btn-menu-palette").addEventListener("click", function () {
      var dd = document.getElementById("dd-palette");
      var wasOpen = dd.classList.contains("open");
      closeMenus();
      if (!wasOpen) dd.classList.add("open");
    });

    document.getElementById("btn-menu-demo").addEventListener("click", function () {
      var dd = document.getElementById("dd-demo");
      var wasOpen = dd.classList.contains("open");
      closeMenus();
      if (!wasOpen) dd.classList.add("open");
    });

    document.getElementById("btn-menu-help").addEventListener("click", function () {
      closeMenus();
      document.getElementById("help-title").textContent = POL.t("helpTitle");
      document.getElementById("help-body").textContent = POL.t("helpBody");
      document.getElementById("help-overlay").classList.remove("hidden");
    });

    document.getElementById("btn-help-close").addEventListener("click", function () {
      document.getElementById("help-overlay").classList.add("hidden");
    });

    document.getElementById("btn-audio").addEventListener("click", function () {
      POL.Audio.toggle(function () { return state; });
      renderUI();
    });

    document.getElementById("btn-crt").addEventListener("click", function () {
      crtOn = !crtOn;
      document.getElementById("os-shell").classList.toggle("crt-on", crtOn);
      renderUI();
    });

    document.getElementById("btn-lang").addEventListener("click", function () {
      POL.lang = POL.lang === "hu" ? "en" : "hu";
      renderUI();
    });

    // Bottom taskbar controls
    document.getElementById("btn-taskbar-start").addEventListener("click", function () {
      POL.Audio.play("click");
      bootState.logShown = 5;
      document.getElementById("boot-overlay").classList.remove("hidden");
      renderUI();
    });

    document.getElementById("btn-taskbar-popup").addEventListener("click", function () {
      POL.UI.spawnPopupCascade();
    });

    // Clickable desk hotspots & interactive lore on main scene canvas
    document.getElementById("scene-canvas").addEventListener("click", function (ev) {
      if (state.sceneMode !== "desk") return;
      var rect = ev.currentTarget.getBoundingClientRect();
      var cx = (ev.clientX - rect.left) * (440 / Math.max(1, rect.width));
      var cy = (ev.clientY - rect.top) * (236 / Math.max(1, rect.height));
      POL.Audio.play("click");

      var inspectSpot = null;
      if (cx >= 10 && cx <= 158 && cy >= 10 && cy <= 80) inspectSpot = "window";
      else if (cx >= 166 && cx <= 298 && cy >= 14 && cy <= 80) inspectSpot = "corkboard";
      else if (cx >= 308 && cx <= 348 && cy >= 20 && cy <= 60) inspectSpot = "clock";
      else if (cx >= 168 && cx <= 202 && cy >= 144 && cy <= 184) inspectSpot = "mug";

      if (inspectSpot && POL.DATA && POL.DATA.deskInspect && POL.DATA.deskInspect[inspectSpot]) {
        var lineObj = state.pickFresh("inspect_" + inspectSpot, POL.DATA.deskInspect[inspectSpot]);
        if (lineObj) {
          state.addLog(lineObj, "thought");
          state.showToast(POL.t("inspectToastTitle"), POL.pickText(lineObj), "");
          renderUI();
          return;
        }
      }

      if (cx < 170) {
        if (state.pendingPing) state.openPing();
        else if (state.pendingMeeting) state.startMeeting();
        else if (state.pendingMail) state.openPostbox();
        else { state.view = "browser"; renderUI(); }
      } else if (cx < 250) {
        state.view = "home";
        renderUI();
      } else {
        state.view = "heap";
        renderUI();
      }
    });

    // Start Screen controls
    document.getElementById("boot-lang-hu").addEventListener("click", function () {
      POL.lang = "hu";
      renderUI();
    });

    document.getElementById("boot-lang-en").addEventListener("click", function () {
      POL.lang = "en";
      renderUI();
    });

    document.getElementById("boot-btn-audio").addEventListener("click", function () {
      POL.Audio.toggle(function () { return state; });
      renderUI();
    });

    document.getElementById("boot-btn-crt").addEventListener("click", function () {
      crtOn = !crtOn;
      document.getElementById("os-shell").classList.toggle("crt-on", crtOn);
      renderUI();
    });

    document.getElementById("boot-canvas").addEventListener("click", dropBootProp);
    document.getElementById("btn-boot-box").addEventListener("click", dropBootProp);
    var bootNoteEl = document.getElementById("boot-note");
    if (bootNoteEl) {
      bootNoteEl.addEventListener("click", function () {
        POL.Audio.play("click");
        bootState.noteIdx++;
        bootNoteEl.textContent = currentBootNote();
      });
    }
    document.getElementById("btn-boot-popup").addEventListener("click", function () {
      POL.UI.spawnPopupCascade();
    });
    document.getElementById("btn-boot-help").addEventListener("click", function () {
      document.getElementById("help-title").textContent = POL.t("helpTitle");
      document.getElementById("help-body").textContent = POL.t("helpBody");
      document.getElementById("help-overlay").classList.remove("hidden");
    });

    var startBtn = document.getElementById("btn-boot-start");
    startBtn.addEventListener("mouseenter", function () { bootState.hoverStart = true; drawCanvases(); });
    startBtn.addEventListener("mouseleave", function () { bootState.hoverStart = false; drawCanvases(); });
    startBtn.addEventListener("click", function () {
      POL.UI.clearPopups();
      document.getElementById("boot-overlay").classList.add("hidden");
      if (!state.started) {
        POL.Audio.startAmbient(function () { return state; });
        POL.Audio.play("ping");
        state.startRun();
      } else {
        POL.Audio.play("click");
        renderUI();
      }
    });

    document.getElementById("os-toast").addEventListener("click", function () {
      var target = state.toast && state.toast.targetView;
      state.clearToast();
      if (target === "ping") state.openPing();
      else if (target === "heap") { state.view = "heap"; state.sceneMode = "desk"; renderUI(); }
      else if (target === "browser") { state.view = "browser"; state.browserTab = "connectinn"; state.sceneMode = "desk"; renderUI(); }
    });

    document.getElementById("btn-player-toggle").addEventListener("click", function () {
      POL.Audio.toggle(function () { return state; });
      renderUI();
    });

    // Keyboard shortcuts (Escape closes popups/menus/help)
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeMenus();
        document.getElementById("help-overlay").classList.add("hidden");
        POL.UI.clearPopups();
      } else if (state.view === "labyrinth" && (ev.key === "ArrowUp" || ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
        state.stepLabyrinth(ev.key === "ArrowUp" ? "up" : (ev.key === "ArrowLeft" ? "left" : "right"));
      }
    });

    if (POL.ArtAtlas && POL.ArtAtlas.onReady) {
      POL.ArtAtlas.onReady(drawCanvases);
    }
    renderUI();
    requestAnimationFrame(loop);
  }

  POL.getState = function () { return state; };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
