/* PILE OF LIFE — Zero-Dependency Web Audio Retro Synthesizer */
(function () {
  window.POL = window.POL || {};

  var audioCtx = null;
  var enabled = true;
  var musicTimer = null;
  var musicStep = 0;

  function ensureCtx() {
    if (!enabled) return null;
    if (typeof window === "undefined") return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      try { audioCtx = new AC(); } catch (e) { return null; }
    }
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function tone(freq, dur, type, vol, slide) {
    var ctx = ensureCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "square";
    osc.frequency.setValueAtTime(freq, now);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slide), now + dur);
    gain.gain.setValueAtTime(vol || 0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  var SFX = {
    click: function () { tone(620, 0.045, "square", 0.025, 420); },
    ping: function () {
      tone(880, 0.07, "square", 0.03);
      setTimeout(function () { tone(1174, 0.09, "square", 0.025); }, 65);
    },
    mail: function () {
      tone(523, 0.08, "triangle", 0.04);
      setTimeout(function () { tone(659, 0.09, "triangle", 0.035); }, 70);
    },
    erase: function () { tone(240, 0.09, "sawtooth", 0.025, 110); },
    error: function () {
      tone(190, 0.14, "sawtooth", 0.04, 140);
      setTimeout(function () { tone(150, 0.16, "square", 0.03, 95); }, 110);
    },
    crumb: function () {
      tone(523, 0.09, "triangle", 0.045);
      setTimeout(function () { tone(659, 0.09, "triangle", 0.045); }, 80);
      setTimeout(function () { tone(784, 0.14, "triangle", 0.05); }, 160);
    },
    blow: function () {
      tone(220, 0.18, "sawtooth", 0.045, 92);
      setTimeout(function () { tone(146, 0.25, "sawtooth", 0.04, 68); }, 140);
    },
    sweep: function () { tone(330, 0.24, "sine", 0.03, 520); },
    step: function () { tone(180, 0.03, "square", 0.02, 120); },
    letGo: function () {
      tone(392, 0.1, "sine", 0.04);
      setTimeout(function () { tone(587, 0.16, "sine", 0.035); }, 90);
    },
    collapse: function () {
      tone(320, 0.35, "sawtooth", 0.045, 65);
      setTimeout(function () { tone(190, 0.45, "square", 0.035, 50); }, 180);
    }
  };

  function getTrackName(state) {
    if (!state) return "01_OFFICE_HUM.MID";
    if (state.ending === "collapse_hot" || state.ending === "collapse_grey") return "99_SIGNAL_LOST.RAW";
    if (state.greyGap) return "03_GREY_GAP.WAV";
    if (state.view === "daydream") return "05_SOMEWHERE_ELSE.MOD";
    if (state.view === "labyrinth") return "06_ROOM_2115.GBS";
    if (state.crush && state.crush.heat >= 7) return "04_01AM_THREADBARE.RAW";
    if (state.crush) return "02_LIMERENCE_LOOP.MOD";
    return "01_OFFICE_HUM.MID";
  }

  function startAmbient(getState) {
    stopAmbient();
    if (!enabled) return;
    var scales = {
      calm: [261.6, 329.6, 392.0, 493.9],
      crush: [293.7, 349.2, 440.0, 523.3],
      grey: [220.0, 261.6, 293.7, 329.6],
      wired: [311.1, 369.9, 466.2, 554.4]
    };
    musicTimer = setInterval(function () {
      if (!enabled || !audioCtx || audioCtx.state !== "running") return;
      var st = getState ? getState() : null;
      var sc = scales.calm;
      if (st && st.greyGap) sc = scales.grey;
      else if (st && st.crush && st.crush.heat >= 7) sc = scales.wired;
      else if (st && st.crush) sc = scales.crush;
      var freq = sc[musicStep % sc.length] * (musicStep % 8 === 0 ? 0.5 : 1);
      tone(freq, 0.42, "triangle", 0.012);
      musicStep++;
    }, 680);
  }

  function stopAmbient() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  POL.Audio = {
    play: function (name) {
      if (enabled && SFX[name]) {
        try { SFX[name](); } catch (e) {}
      }
    },
    isEnabled: function () { return enabled; },
    toggle: function (getState) {
      enabled = !enabled;
      if (enabled) {
        ensureCtx();
        startAmbient(getState);
        SFX.click();
      } else {
        stopAmbient();
      }
      return enabled;
    },
    startAmbient: startAmbient,
    stopAmbient: stopAmbient,
    getTrackName: getTrackName
  };
})();
