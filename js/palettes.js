/* PILE OF LIFE — Palette System (7 palettes inspired by the 9 visual references) */
(function () {
  window.POL = window.POL || {};

  var PALETTES = {
    bone_crimson: {
      id: "bone_crimson",
      label: { hu: "WORLD OF HORROR (csont/vér)", en: "WORLD OF HORROR (bone/crimson)" },
      paper: "#efe5ca",
      surface: "#dfd2b2",
      mid: "#8c836e",
      ink: "#141214",
      accent: "#c8162a",
      accent2: "#3a4b3c"
    },
    vermilion: {
      id: "vermilion",
      label: { hu: "VERMILION OS (meleg retro)", en: "VERMILION OS (warm retro)" },
      paper: "#efe4c8",
      surface: "#dfd2b2",
      mid: "#8b816f",
      ink: "#141418",
      accent: "#f04819",
      accent2: "#1b49d4"
    },
    cobalt_crash: {
      id: "cobalt_crash",
      label: { hu: "COBALT CRASH (kék összeomlás)", en: "COBALT CRASH (win95 blue)" },
      paper: "#f4f5fa",
      surface: "#e1e4f2",
      mid: "#5868b0",
      ink: "#07070c",
      accent: "#0e2cf0",
      accent2: "#07070c"
    },
    amber_lcd: {
      id: "amber_lcd",
      label: { hu: "AMBER LCD (borostyán kijelző)", en: "AMBER LCD (marine pocket)" },
      paper: "#f08c18",
      surface: "#d97a10",
      mid: "#9c540b",
      ink: "#140a02",
      accent: "#140a02",
      accent2: "#ffbd59"
    },
    ghostline: {
      id: "ghostline",
      label: { hu: "GHOSTLINE 1-BIT (fekete-fehér)", en: "GHOSTLINE 1-BIT (stipple mac)" },
      paper: "#f4f3ec",
      surface: "#e2e1da",
      mid: "#7d7d77",
      ink: "#101012",
      accent: "#101012",
      accent2: "#555550"
    },
    nocturne: {
      id: "nocturne",
      label: { hu: "NOCTURNE 2AM (sötét CRT)", en: "NOCTURNE 2AM (dark CRT)" },
      paper: "#16151d",
      surface: "#21202c",
      mid: "#7d8299",
      ink: "#efe6d0",
      accent: "#ff4136",
      accent2: "#3dd6a5",
      artInk: "#0e0d15",
      artMid: "#5b617a",
      artPaper: "#e4dbc4"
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
      accent2: "#8c1023",
      artInk: "#130406",
      artMid: "#6e2228",
      artPaper: "#ecd0c9"
    }
  };

  POL.PALETTES = PALETTES;
  POL.PALETTE_LIST = ["auto", "bone_crimson", "vermilion", "cobalt_crash", "amber_lcd", "ghostline", "nocturne"];
  POL.SWATCH_PALETTES = ["vermilion", "bone_crimson", "cobalt_crash", "amber_lcd", "ghostline", "nocturne"];
  POL.SWATCH_LABELS = {
    vermilion: "VERMILION",
    bone_crimson: "HORROR",
    cobalt_crash: "COBALT 95",
    amber_lcd: "AMBER LCD",
    ghostline: "GHOSTLINE",
    nocturne: "NOCTURNE"
  };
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
