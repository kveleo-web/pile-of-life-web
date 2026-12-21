/* PILE OF LIFE — Main Application Controller & 12fps Pixel Render Loop */
(function () {
  window.POL = window.POL || {};

  var state = null;
  var animTick = 0;
  var lastFrame = 0;
  var accumDraw = 0;
  var crtOn = true;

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

    document.getElementById("boot-title").textContent = POL.t("bootTitle");
    document.getElementById("boot-premise").textContent = POL.t("bootPremise");
    document.getElementById("boot-sub").textContent = POL.t("bootSub");
    document.getElementById("btn-boot-start").textContent = POL.t("bootStart");
    document.getElementById("boot-lang-hu").classList.toggle("active", POL.lang === "hu");
    document.getElementById("boot-lang-en").classList.toggle("active", POL.lang === "en");
  }

  function renderUI() {
    var palId = POL.resolvePalette(state);
    POL.applyPalette(palId);
    updateMenus();

    document.getElementById("menubar-clock").textContent = POL.t("dayFmt", { day: state.day, clock: state.clockStr });
    document.getElementById("win-scene-title").textContent = sceneTitle(state);
    document.getElementById("win-app-title").textContent = POL.t("winAppHub");
    document.getElementById("win-portrait-title").textContent = POL.t("winPortrait");
    document.getElementById("win-status-title").textContent = POL.t("winStatus");
    document.getElementById("win-heap-title").textContent = POL.t("winHeap", { n: state.pile.length });
    document.getElementById("win-log-title").textContent = POL.t("winLog");

    // Scene caption bar
    var pillMood = document.getElementById("pill-mood");
    pillMood.textContent = moodWord(state);
    pillMood.className = "scene-pill" + (state.tier <= 1 ? " hot" : (state.greyGap ? " dim" : ""));
    document.getElementById("scene-pal-label").textContent = palId.toUpperCase().replace("_", " ");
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
    document.getElementById("bar-stat-fire").style.width = (heat * 10) + "%";

    document.getElementById("lbl-stat-money").textContent = POL.t("statMoney");
    document.getElementById("val-stat-money").textContent = "€" + Math.round(state.cash);

    document.getElementById("player-track").textContent = POL.Audio.getTrackName(state);
    document.getElementById("eq-bars").classList.toggle("playing", POL.Audio.isEnabled() && state.started);

    // Side panels
    document.getElementById("condition-list").innerHTML = POL.UI.renderConditions(state);
    document.getElementById("heap-chips").innerHTML = POL.UI.renderHeapChips(state);

    // Active app window
    document.getElementById("app-container").innerHTML = POL.UI.renderApp(state);

    // Log window
    document.title = POL.lang === "en" ? "PILE OF LIFE — Pixel-Art Game (EN / HU)" : "PILE OF LIFE — Pixelart Játék (HU / EN)";
    document.getElementById("log-box").innerHTML = state.log.map(function (entry) {
      var txt = entry.raw ? POL.pickText(entry.raw, entry.vars) : entry.text;
      return '<div class="log-line"><span class="log-time">[' + POL.UI.esc(entry.t) + ']</span><span class="log-text ' + POL.UI.esc(entry.kind) + '">' + POL.UI.esc(txt) + '</span></div>';
    }).join("");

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
        POL.PixelArt.drawBoot(bctx, bc.width, bc.height, POL.PALETTES.ghostline, animTick);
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

    // Authentic ~10-12fps pixel animation cadence
    if (accumDraw >= 0.085) {
      accumDraw = 0;
      animTick++;
      drawCanvases();
      if (state && state.view === "browser" && state.browserTab === "cartgrave" && animTick % 12 === 0) {
        renderUI();
      }
    }
    requestAnimationFrame(loop);
  }

  function init() {
    state = POL.createState();
    state.on(function (ev, data) {
      if (ev === "sound") POL.Audio.play(data);
      else if (ev === "popup_auto") POL.UI.spawnPopup(POL.DATA.errorPopups[animTick % POL.DATA.errorPopups.length]);
      else renderUI();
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

    document.getElementById("boot-lang-hu").addEventListener("click", function () {
      POL.lang = "hu";
      renderUI();
    });

    document.getElementById("boot-lang-en").addEventListener("click", function () {
      POL.lang = "en";
      renderUI();
    });

    document.getElementById("btn-boot-start").addEventListener("click", function () {
      document.getElementById("boot-overlay").classList.add("hidden");
      POL.Audio.startAmbient(function () { return state; });
      POL.Audio.play("ping");
      state.startRun();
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
