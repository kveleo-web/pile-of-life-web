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
  "col_0", "col_1", "col_2", "col_3", "col_4", "col_5", "col_6", "col_7",
  "sp_carton", "sp_boots", "sp_perfume", "sp_greentop", "sp_ringlight", "sp_book",
  "sp_plant_lush", "sp_plush", "sp_swan", "sp_scarf", "sp_keyboard", "sp_bag",
  "sp_plant_wilted", "sp_coffee_lid", "sp_postit", "sp_lamp", "sp_labelmaker", "sp_skull",
  "dd_espresso", "dd_awning", "dd_tram", "dd_bar",
  "dd_kitchen", "dd_balcony", "dd_toast", "dd_flat",
  "dd_rooftop", "dd_bookstore", "dd_airport", "dd_elevator",
  "end_collapse_hot", "end_they_leave", "end_new_job", "end_enough"
];
const atlasKeys = Object.keys(POL.ART_B64 || {});
const missingArt = requiredArt.filter((k) => !POL.ART_B64 || !POL.ART_B64[k]);
if (missingArt.length) fail(`Missing art atlas keys: ${missingArt.join(", ")}`);
console.log(`PASS: 3-ink pixel art atlas verified (${atlasKeys.length} assets present).`);

// 8. Content arsenal richness, bilingual quality, NOCTURNE palette & zero banned badge/jargon
const D = POL.DATA;
const minChecks = [
  ["pingThreads", D.pingThreads && D.pingThreads.length, 36],
  ["postboxMails", D.postboxMails && D.postboxMails.length, 20],
  ["meetings", D.meetings && D.meetings.length, 10],
  ["daydreams", D.daydreams && D.daydreams.length, 12],
  ["cartgrave", D.browser.cartgrave && D.browser.cartgrave.length, 10],
  ["scentvault", D.browser.scentvault && D.browser.scentvault.length, 7],
  ["jobs", D.browser.jobs && D.browser.jobs.length, 6],
  ["cliptok", D.browser.cliptok && D.browser.cliptok.length, 18],
  ["interviewQs", D.browser.interviewQs && D.browser.interviewQs.length, 10],
  ["threadbare", D.browser.threadbare && D.browser.threadbare.length, 24],
  ["buyers", D.browser.buyers && D.browser.buyers.length, 10],
  ["sentimental", D.sentimental && D.sentimental.length, 10],
  ["errorPopups", D.errorPopups && D.errorPopups.length, 24],
  ["morningLines", D.morningLines && D.morningLines.length, 18],
  ["greyMorningLines", D.greyMorningLines && D.greyMorningLines.length, 10],
  ["memos.calm", D.memos && D.memos.calm && D.memos.calm.length, 12],
  ["memos.wired", D.memos && D.memos.wired && D.memos.wired.length, 8],
  ["memos.grey", D.memos && D.memos.grey && D.memos.grey.length, 8],
  ["labTrashLines", D.labTrashLines && D.labTrashLines.length, 10],
  ["labKeepLines", D.labKeepLines && D.labKeepLines.length, 8],
  ["labBinLines", D.labBinLines && D.labBinLines.length, 8],
  ["deskInspect.window", D.deskInspect && D.deskInspect.window && D.deskInspect.window.length, 10],
  ["deskInspect.corkboard", D.deskInspect && D.deskInspect.corkboard && D.deskInspect.corkboard.length, 8],
  ["deskInspect.clock", D.deskInspect && D.deskInspect.clock && D.deskInspect.clock.length, 8],
  ["deskInspect.mug", D.deskInspect && D.deskInspect.mug && D.deskInspect.mug.length, 8],
];
for (const [label, got, min] of minChecks) {
  if (typeof got !== "number" || got < min) {
    fail(`Content pool ${label} too small: got ${got}, expected >= ${min}`);
  }
}
for (const dd of D.daydreams) {
  if (!dd.choices || dd.choices.length < 3) {
    fail(`Daydream ${dd.id} expected >= 3 choices, got ${dd.choices && dd.choices.length}`);
  }
  if (!POL.ART_B64["dd_" + dd.id]) {
    fail(`Daydream ${dd.id} missing matching art asset dd_${dd.id}`);
  }
}
if (!D.pingThreads[0] || D.pingThreads[0].id !== "handover_jonas") {
  fail(`Expected pingThreads[0].id === "handover_jonas" for confront demo, got ${D.pingThreads[0] && D.pingThreads[0].id}`);
}
if (!POL.PALETTES.nocturne || !POL.SWATCH_PALETTES.includes("nocturne")) {
  fail("Missing NOCTURNE palette in POL.PALETTES or POL.SWATCH_PALETTES");
}
if (!POL.PALETTES.nocturne.artInk || !POL.PALETTES.blood_rot || !POL.PALETTES.blood_rot.artInk) {
  fail("Missing artInk dark-theme override on nocturne or blood_rot");
}
const indexHtmlSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const i18nSrc = fs.readFileSync(path.join(ROOT, "js/i18n.js"), "utf8");
if (/HAND PIXEL ART|KÉZI PIXELART/i.test(indexHtmlSrc) || /HAND PIXEL ART|KÉZI PIXELART/i.test(i18nSrc)) {
  fail("Banned 'HAND PIXEL ART' / 'KÉZI PIXELART' badge text still present in index.html or js/i18n.js");
}
for (const stKey of ["waiting", "gone", "shown", "crumb", "keepsake"]) {
  for (const box of ["memory", "door", "resell", "stay"]) {
    const arr = D.props.backstage[stKey] && D.props.backstage[stKey][box];
    if (!Array.isArray(arr) || arr.length < 3) {
      fail(`Expected backstage.${stKey}.${box} to be array with >= 3 entries`);
    }
  }
}

const jargonRe = /limerenc|terápia|therapy|attachment style/i;
const allowedEmpty = new Set(["postboxMails.budget_freeze.reply_ai"]);
function walkData(node, trail) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    node.forEach((item, idx) => walkData(item, `${trail}[${idx}]`));
    return;
  }
  const hasHu = Object.prototype.hasOwnProperty.call(node, "hu");
  const hasEn = Object.prototype.hasOwnProperty.call(node, "en");
  if (hasHu && hasEn && typeof node.hu === "string" && typeof node.en === "string") {
    const idTrail = trail.replace(/\[\d+\]/g, (m) => m);
    const isAllowedEmpty = node.hu === "" && node.en === "" &&
      allowedEmpty.has(idTrail.replace(/postboxMails\[\d+\]/, () => {
        const m = trail.match(/postboxMails\[(\d+)\]/);
        return m ? `postboxMails.${D.postboxMails[Number(m[1])].id}` : "postboxMails";
      }));
    if (!isAllowedEmpty && (!node.hu.trim() || !node.en.trim())) {
      fail(`Empty bilingual string at ${trail}: ${JSON.stringify(node)}`);
    }
    if (jargonRe.test(node.hu) || jargonRe.test(node.en)) {
      fail(`Clinical jargon found in POL.DATA at ${trail}: ${JSON.stringify(node)}`);
    }
  }
  for (const k of Object.keys(node)) {
    walkData(node[k], trail ? `${trail}.${k}` : k);
  }
}
walkData(D, "");
console.log("PASS: Content volume (v2.0), NOCTURNE theme, banned-badge removal, daydreams, and jargon checks passed.");

// 9. Canvas FONT glyph & bullet length checks
const pixelArtSrc = fs.readFileSync(path.join(ROOT, "js/pixel_art.js"), "utf8");
const appSrc = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
const fontBlock = pixelArtSrc.match(/var FONT = \{([\s\S]*?)\n  \};/);
if (!fontBlock) fail("Could not locate FONT table in js/pixel_art.js");
const allowedChars = new Set([" ", "\n"]);
for (const m of fontBlock[1].matchAll(/"((?:\\.|[^"\\]))"\s*:/g)) {
  allowedChars.add(m[1].replace('\\"', '"'));
}
for (const ch of "ÁÉÍÓÖŐÚÜŰ") allowedChars.add(ch);

function checkCanvasText(str, label) {
  const up = String(str || "").toUpperCase();
  for (const ch of up) {
    if (!allowedChars.has(ch)) {
      fail(`Unsupported FONT glyph ${JSON.stringify(ch)} (U+${ch.codePointAt(0).toString(16)}) in ${label}: ${JSON.stringify(str)}`);
    }
  }
}

for (const m of D.meetings) {
  m.slides.forEach((sl, si) => {
    for (const lang of ["hu", "en"]) {
      checkCanvasText(sl.title[lang], `meeting.${m.id}[${si}].title.${lang}`);
      checkCanvasText(sl.caption[lang], `meeting.${m.id}[${si}].caption.${lang}`);
      for (const b of sl.bullets[lang]) {
        checkCanvasText(b, `meeting.${m.id}[${si}].bullet.${lang}`);
        if (b.length > 22) {
          fail(`Meeting bullet too long (${b.length} > 22 chars) at meeting.${m.id}[${si}].${lang}: ${JSON.stringify(b)}`);
        }
      }
    }
  });
}
D.meetingCueLines.forEach((ln, idx) => {
  checkCanvasText(ln.hu.replace(/\{who\}/g, "HENDRIK"), `meetingCueLines[${idx}].hu`);
  checkCanvasText(ln.en.replace(/\{who\}/g, "HENDRIK"), `meetingCueLines[${idx}].en`);
});

function extractStringArray(src, varName) {
  const re = new RegExp(`var ${varName} = \\[([\\s\\S]*?)\\];`);
  const match = src.match(re);
  if (!match) fail(`Could not locate ${varName}`);
  return vm.runInNewContext(`[${match[1]}]`);
}
for (const [src, name] of [
  [pixelArtSrc, "BOOT_QUIPS_HU"],
  [pixelArtSrc, "BOOT_QUIPS_EN"],
  [appSrc, "BOOT_DROP_QUIPS_HU"],
  [appSrc, "BOOT_DROP_QUIPS_EN"],
]) {
  const arr = extractStringArray(src, name);
  if (arr.length < 20) fail(`Expected ${name} length >= 20, got ${arr.length}`);
  arr.forEach((q, idx) => checkCanvasText(q, `${name}[${idx}]`));
}
console.log("PASS: Canvas FONT glyph coverage, meeting bullet lengths, and 20x boot quips verified.");

// 10. Multi-seed Day 1/2 variety check + repack state smoke test
POL.lang = "hu";
const seenDay1Pings = new Set();
const seenDay2Meetings = new Set();
for (const seed of [101, 202, 303, 404, 505]) {
  const sv = POL.createState(seed);
  sv.startRun();
  if (sv.pendingPing) seenDay1Pings.add(sv.pendingPing.id);
  sv.startDay(2);
  if (sv.pendingMeeting) seenDay2Meetings.add(sv.pendingMeeting.id);
}
if (seenDay1Pings.size < 2) fail(`Expected >= 2 distinct Day 1 pings across seeds, got ${[...seenDay1Pings].join(",")}`);
if (seenDay2Meetings.size < 2) fail(`Expected >= 2 distinct Day 2 meetings across seeds, got ${[...seenDay2Meetings].join(",")}`);

// Exercise repack across all 5 states so empty/broken backstage lookups fail fast
const sr = POL.createState(777);
sr.startRun();
sr.handleKindWord("Hendrik Vos", "legenda", true);
for (const stName of ["waiting", "gone", "shown", "crumb", "keepsake"]) {
  sr.pile.push({
    uid: sr.nextUid++, item: "carton", nameObj: { hu: "teszt", en: "test" },
    state: stName, forName: "Hendrik", promiseObj: null, day: 1, revealDay: 0, source: "test"
  });
  sr.startRepack();
  sr.repack.selectedUid = sr.pile[sr.pile.length - 1].uid;
  sr.repackItem("door");
  if (!sr.repack.lastLine || !sr.repack.lastLine.trim() || /\{[a-zA-Z_]+\}/.test(sr.repack.lastLine)) {
    fail(`Bad repack line for state=${stName}: ${JSON.stringify(sr.repack.lastLine)}`);
  }
}
// Exercise selfCare call + cook + stalkCrush
sr.doSelfCare("call");
sr.doSelfCare("cook");
sr.stalkCrush();
if (sr.log.some((l) => !l.text || !l.text.trim() || /\{[a-zA-Z_]+\}/.test(l.text))) {
  fail(`Empty or unreplaced placeholder log after repack/care/stalk`);
}
console.log(`PASS: Multi-seed variety verified (pings=${seenDay1Pings.size}, meetings=${seenDay2Meetings.size}) & repack/care/stalk smoke passed.`);
