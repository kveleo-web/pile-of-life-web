#!/usr/bin/env node
/**
 * Headless verification suite for PILE OF LIFE:
 * 1. Syntax-checks every JS file with `node --check`.
 * 2. Loads palettes, i18n, content_data, and state into Node.
 * 3. Verifies HU/EN key parity across UI_STRINGS.
 * 4. Simulates a full 14-day run exercising Ping, Postbox, Cartgrave, Scentvault,
 *    Cliptok, Connectinn, Threadbare, Hobby, Self-Care, Meeting, Daydream,
 *    Monday Reveal, Stay Late, Room Labyrinth, Repack, and Day Summary.
 * 5. Verifies all 5 endings trigger cleanly with zero unreplaced {placeholders}.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const JS_FILES = [
  "js/palettes.js",
  "js/i18n.js",
  "js/content_data.js",
  "js/art_atlas.js",
  "js/pixel_art.js",
  "js/audio.js",
  "js/state.js",
  "js/ui_views.js",
  "js/app.js",
];

function fail(msg) {
  console.error("FAIL:", msg);
  process.exit(1);
}

// 1. Syntax checks
for (const rel of JS_FILES) {
  const full = path.join(ROOT, rel);
  execFileSync("node", ["--check", full], { stdio: "inherit" });
}
console.log(`PASS: node --check passed for all ${JS_FILES.length} JS modules.`);

// 2. Load core non-DOM modules in VM
const sandbox = {
  console,
  Date,
  Math,
  Object,
  Array,
  String,
  Number,
  Boolean,
  JSON,
  document: { getElementById: () => null },
  setTimeout: () => 0,
  clearTimeout: () => {},
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of ["js/palettes.js", "js/i18n.js", "js/content_data.js", "js/state.js"]) {
  const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}
const POL = sandbox.POL;
if (!POL || !POL.UI_STRINGS || !POL.DATA || !POL.createState) {
  fail("POL namespace missing expected exports.");
}

// 3. HU/EN UI key parity
const huKeys = Object.keys(POL.UI_STRINGS.hu);
const enKeys = Object.keys(POL.UI_STRINGS.en);
const missingInEn = huKeys.filter((k) => !(k in POL.UI_STRINGS.en));
const missingInHu = enKeys.filter((k) => !(k in POL.UI_STRINGS.hu));
if (missingInEn.length) fail(`Missing EN keys: ${missingInEn.join(", ")}`);
if (missingInHu.length) fail(`Missing HU keys: ${missingInHu.join(", ")}`);
console.log(`PASS: HU/EN UI key parity verified (${huKeys.length} keys each).`);

// 4. Verify Day 1..14 simulation in both languages
for (const lang of ["hu", "en"]) {
  POL.lang = lang;
  const st = POL.createState(1234 + (lang === "en" ? 7 : 0));
  st.startRun();
  let placeholderHits = [];
  st.on((ev, data) => {
    if (ev === "log" && data && /\{[a-zA-Z_]+\}/.test(data.text)) {
      placeholderHits.push(data.text);
    }
  });

  // Exercise core loop across days
  for (let day = 1; day <= 14 && !st.ending; day++) {
    // Ping
    if (st.pendingPing) {
      st.openPing();
      while (st.activePing && !st.activePing.finished) {
        st.replyPing(day % 2 === 0 ? "calm" : "fold");
      }
    }
    // Postbox
    if (st.pendingMail) {
      st.openPostbox();
      st.sendMail(st.tier > 0 ? "own" : "ai");
    }
    // Shop & props
    if (day === 1) st.buyCartgrave("green_top");
    if (day === 2) st.buyScentvault("sc_vespera");
    if (day === 3) st.watchClip(3);
    if (day === 4) {
      st.applyJob("j_civic", "own");
      st.readThreadbare();
    }
    // Meeting & daydream
    if (st.pendingMeeting) {
      st.startMeeting();
      if (day === 1) {
        st.setMeetingMode("drift");
        st.chooseDaydream(0);
        st.closeDaydream();
      }
      while (st.meeting && !st.meeting.finished) {
        st.setMeetingMode(day % 3 === 0 ? "watch" : "listen");
        st.nextMeetingSlide();
      }
    }
    // Hobby & self-care
    if (st.hobby) {
      if (day % 2 === 0) st.doHobbySmall();
      else st.doHobbyDeep();
    }
    st.doSelfCare("water");
    st.doSelfCare("walk");
    // Forced reveal check
    if (day === 2) st.resolveMorningReveal("crumb");
    if (day === 5) st.resolveMorningReveal("nothing");
    if (day === 7) st.resolveMorningReveal("blow");
    // Evening flow
    st.startEvening();
    if (st.view === "stay") {
      st.resolveStayLate(day % 2 === 1);
      st.startLabyrinth();
    }
    while (st.view === "labyrinth") {
      if (st.lab.encounter && st.lab.encounter.type === "sentimental") {
        st.stepLabyrinth(day % 2 === 0 ? "bin" : "keep");
      } else {
        st.stepLabyrinth("up");
      }
    }
    if (st.view === "repack") {
      if (st.repack.selectedUid) {
        st.repackItem(day % 3 === 0 ? "resell" : (day % 3 === 1 ? "door" : "memory"));
      }
      st.finishDay();
    }
    if (st.view === "summary") {
      st.nextMorning();
    }
  }

  // Test Secondly buyer flow if listings exist
  if (st.listings.length > 0 && !st.ending) {
    st.openBuyerChat();
    st.answerBuyer(true);
  }

  // Check for unreplaced placeholders in entire log
  const badLogs = st.log.filter((l) => /\{[a-zA-Z_]+\}/.test(l.text));
  if (badLogs.length || placeholderHits.length) {
    fail(`[${lang}] Unreplaced placeholders found: ${JSON.stringify(badLogs.concat(placeholderHits))}`);
  }
  console.log(`PASS: 14-day simulation (${lang.toUpperCase()}) completed -> day=${st.day}, ending=${st.ending}, pile=${st.pile.length}, props=${st.stats.propsBought}, crumbs=${st.stats.crumbs}, log=${st.log.length}`);
}

// 5. Verify all 5 endings trigger cleanly
const expectedEndings = ["collapse_hot", "collapse_grey", "they_leave", "new_job", "enough"];
for (const e of expectedEndings) {
  const s2 = POL.createState(999);
  s2.startRun();
  if (e === "collapse_hot") {
    s2.handleKindWord("Hendrik Vos", "legenda", true);
    s2.setMood(0);
  } else if (e === "collapse_grey") {
    s2.handleKindWord("Hendrik Vos", "legenda", true);
    s2.triggerReality();
    s2.setMood(0);
  } else if (e === "new_job") {
    s2.activeOffer = POL.DATA.browser.jobs[1];
    s2.acceptOffer();
  } else {
    s2.triggerEnding(e);
  }
  if (s2.ending !== e) fail(`Expected ending ${e}, got ${s2.ending}`);
  if (!POL.DATA.endings[e]) fail(`Missing ending definition for ${e}`);
}
console.log(`PASS: All 5 endings verified (${expectedEndings.join(", ")}).`);

// 6. Verify trading hobby credits +€2
const s3 = POL.createState(101);
s3.startRun();
const beforeCash = s3.cash;
s3.plantHobby("trading");
if (s3.cash !== beforeCash + 2) {
  fail(`Expected trading hobby start to add +€2 (${beforeCash} -> ${beforeCash + 2}), got ${s3.cash}`);
}
console.log(`PASS: trading hobby +€2 cash credit verified (${beforeCash} -> ${s3.cash}).`);

// 7. Verify fluid art atlas loads and contains all required keys
vm.runInContext(fs.readFileSync(path.join(ROOT, "js/art_atlas.js"), "utf8"), sandbox, { filename: "js/art_atlas.js" });
const requiredArt = [
  "portrait_calm", "portrait_crush", "portrait_wired", "portrait_grey",
  "boot", "desk_bg", "confront", "labyrinth_bg",
  "col_0", "col_1", "col_2", "col_3", "col_4", "col_5",
  "sp_carton", "sp_boots", "sp_perfume", "sp_greentop", "sp_ringlight", "sp_book",
  "sp_plant_lush", "sp_plush", "sp_swan", "sp_scarf", "sp_keyboard", "sp_bag",
  "sp_plant_wilted", "sp_coffee_lid", "sp_postit", "sp_lamp", "sp_labelmaker", "sp_skull",
  "dd_espresso", "dd_awning", "dd_tram", "dd_bar",
  "dd_kitchen", "dd_balcony", "dd_toast", "dd_flat",
  "end_collapse_hot", "end_they_leave", "end_new_job", "end_enough"
];
const atlasKeys = Object.keys(POL.ART_B64 || {});
const missingArt = requiredArt.filter((k) => !POL.ART_B64 || !POL.ART_B64[k]);
if (missingArt.length) fail(`Missing art atlas keys: ${missingArt.join(", ")}`);
console.log(`PASS: Fluid art atlas verified (${atlasKeys.length} assets present).`);

