/* PILE OF LIFE — Palette System (7 palettes inspired by the 9 visual references) */
(function () {
  window.POL = window.POL || {};

  var PALETTES = {
    bone_crimson: {
      id: "bone_crimson",
      label: { hu: "WORLD OF HORROR (csont/vér)", en: "WORLD OF HORROR (bone/crimson)" },
      paper: "#e8dfc5",
      surface: "#d8ceb2",
      mid: "#8c836e",
      ink: "#141214",
      accent: "#c92a2a",
      accent2: "#3a4b3c"
    },
    vermilion: {
      id: "vermilion",
      label: { hu: "VERMILION OS (meleg retro)", en: "VERMILION OS (warm retro)" },
      paper: "#e2d7be",
      surface: "#d4c7aa",
      mid: "#807666",
      ink: "#141418",
      accent: "#e45424",
      accent2: "#1b46b0"
    },
    cobalt_crash: {
      id: "cobalt_crash",
      label: { hu: "COBALT CRASH (kék összeomlás)", en: "COBALT CRASH (win95 blue)" },
      paper: "#f4f5fa",
      surface: "#e1e4f2",
      mid: "#4b589c",
      ink: "#07070c",
      accent: "#0e2cf0",
      accent2: "#07070c"
    },
    amber_lcd: {
      id: "amber_lcd",
      label: { hu: "AMBER LCD (borostyán kijelző)", en: "AMBER LCD (marine pocket)" },
      paper: "#e6861b",
      surface: "#cf7514",
      mid: "#8c4c0a",
      ink: "#140a02",
      accent: "#140a02",
      accent2: "#f7a948"
    },
    ghostline: {
      id: "ghostline",
      label: { hu: "GHOSTLINE 1-BIT (fekete-fehér)", en: "GHOSTLINE 1-BIT (stipple mac)" },
      paper: "#f1f0ea",
      surface: "#e2e1da",
      mid: "#7b7b76",
      ink: "#101012",
      accent: "#101012",
      accent2: "#555550"
    },
    grey_gap: {
      id: "grey_gap",
      label: { hu: "SZÜRKE ŰR (kihűlt)", en: "GREY GAP (accent off)" },
      paper: "#d4d4d0",
      surface: "#c2c2be",
      mid: "#7d7d79",
      ink: "#1c1c1e",
      accent: "#5a5a58",
      accent2: "#3c3c3a"
    },
    blood_rot: {
      id: "blood_rot",
      label: { hu: "ÖSSZEOMLÁS (vérvörös)", en: "COLLAPSE (blood rot)" },
      paper: "#1e090c",
      surface: "#2e0e13",
      mid: "#7c2329",
      ink: "#f2d5cf",
      accent: "#e5383b",
      accent2: "#8c1023"
    }
  };

  POL.PALETTES = PALETTES;
  POL.PALETTE_LIST = ["auto", "bone_crimson", "vermilion", "cobalt_crash", "amber_lcd", "ghostline"];
  POL.paletteMode = "auto";
  POL.activePaletteId = "vermilion";

  POL.resolvePalette = function (state) {
    if (POL.paletteMode && POL.paletteMode !== "auto" && PALETTES[POL.paletteMode]) {
      return POL.paletteMode;
    }
    if (!state) return "vermilion";
    if (state.ending === "collapse_hot" || state.ending === "collapse_grey") return "blood_rot";
    if (state.greyGap) return "grey_gap";
    if (state.view === "labyrinth") return "ghostline";
    if (state.crush && state.crush.heat >= 8) return "cobalt_crash";
    var tier = typeof state.tier === "number" ? state.tier : 4;
    if (tier <= 0) return "cobalt_crash";
    if (tier === 1) return state.clockMin >= 1020 ? "ghostline" : "bone_crimson";
    if (tier === 2) return "amber_lcd";
    if (tier === 3) return "bone_crimson";
    return "vermilion";
  };

  POL.getPalette = function (id) {
    return PALETTES[id || POL.activePaletteId] || PALETTES.vermilion;
  };

  POL.applyPalette = function (id) {
    var palId = PALETTES[id] ? id : "vermilion";
    POL.activePaletteId = palId;
    var shell = document.getElementById("os-shell");
    if (shell) {
      shell.setAttribute("data-palette", palId);
    }
    return PALETTES[palId];
  };
})();
