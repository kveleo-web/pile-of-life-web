/* PILE OF LIFE — Core 14-Day Psychological Simulation Engine (M1-41 .. M1-48)
 * Pure JS state machine — zero DOM calls inside simulation so Node tests can run full 14-day sims.
 */
(function () {
  window.POL = window.POL || {};

  var DAY_START_MIN = 540;  // 09:00
  var DAY_END_MIN = 1080;   // 18:00
  var MAX_DAYS = 14;

  function fmtClock(min) {
    var m = Math.max(0, Math.floor(min));
    var hh = Math.floor(m / 60) % 24;
    var mm = m % 60;
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }

  function tierFor(mood) {
    if (mood >= 78) return 4;
    if (mood >= 56) return 3;
    if (mood >= 36) return 2;
    if (mood >= 18) return 1;
    return 0;
  }

  function createRng(seed) {
    var s = seed || ((Date.now() & 0xffffff) || 42);
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function createState(seed) {
    var rng = createRng(seed);
    var listeners = [];

    function emit(ev, data) {
      for (var i = 0; i < listeners.length; i++) {
        try { listeners[i](ev, data, state); } catch (e) {}
      }
    }

    var state = {
      started: false,
      day: 1,
      clockMin: DAY_START_MIN,
      clockStr: "09:00",
      mood: 74,
      tier: 3,
      cash: 520,
      doubt: 0,
      nextDayDebt: 0,
      greyGap: false,
      greyGapDays: 0,
      view: "hub", // hub | ping | postbox | meeting | daydream | browser | hobby | home | heap | stay | labyrinth | repack | summary | ending
      sceneMode: "desk", // desk | confrontation | meeting | daydream | labyrinth | ending
      browserTab: "cartgrave",
      spotlightIndex: -1,
      beatCard: null,
      confrontWho: "",
      ending: null,
      lastSummary: null,
      toast: null,
      log: [],
      nextUid: 1,
      pile: [], // { uid, item, nameObj, state: stuff|waiting|shown|crumb|keepsake|gone, forName, promiseObj, day, revealDay, source }
      crush: null, // { name, first, role, hobby, heat, since, fedDay, seedWord }
      crushesOver: [],
      peopleHistory: [], // ["Hendrik", "—", "Mara", ...]
      hobby: null, // { id, stage, gearBought, smallDays, hers }
      hobbiesDropped: [],
      habits: { water: 0, walk: 0, cook: 0, call: 0 },
      careToday: { water: 0, walk: 0, cook: 0, call: 0 },
      cart: { dealLeft: 32, stock: 4, bought: {} },
      scentBought: {},
      watchedClips: {},
      applications: [],
      activeInterview: null,
      activeOffer: null,
      stalkedToday: false,
      forumIdx: 0,
      listings: [], // { uid, nameObj, price, item }
      activeBuyer: null,
      seenPings: {},
      seenMails: {},
      seenMeetings: {},
      stayAsk: null,
      _decks: {},
      pendingPing: null,
      activePing: null, // { thread, roundIdx, messages: [], finished, trap }
      pendingMail: null,
      activeMail: null,
      pendingMeeting: null,
      meeting: null,
      meetingsDoneToday: 0,
      asDiscussedQueue: [],
      daydreamsSeen: {},
      daydream: null,
      lab: null,
      repack: null,
      stats: {
        propsBought: 0,
        crumbs: 0,
        blows: 0,
        selfReplies: 0,
        foldReplies: 0,
        aiReplies: 0,
        missedDecisions: 0,
        hobbyMine: 0,
        letGoGone: 0
      },
      _revealBeatTimer: 0,
      _toastTimer: 0,
      _pingTimer: 6,
      _missedTotal: 0,

      on: function (fn) { listeners.push(fn); },

      pickFresh: function (bucket, arr) {
        if (!arr || !arr.length) return null;
        if (arr.length === 1) return arr[0];
        var deck = state._decks[bucket];
        if (!deck || !deck.order.length) {
          var lastIdx = deck ? deck.last : -1;
          var order = [];
          for (var i = 0; i < arr.length; i++) order.push(i);
          for (var j = order.length - 1; j > 0; j--) {
            var k = Math.floor(rng() * (j + 1));
            var tmp = order[j];
            order[j] = order[k];
            order[k] = tmp;
          }
          if (lastIdx >= 0 && order[order.length - 1] === lastIdx) {
            var sw = order[0];
            order[0] = order[order.length - 1];
            order[order.length - 1] = sw;
          }
          deck = { order: order, last: -1 };
          state._decks[bucket] = deck;
        }
        var idx = deck.order.pop();
        deck.last = idx;
        return arr[idx];
      },

      addLog: function (text, kind, vars) {
        state.log.unshift({
          t: fmtClock(state.clockMin),
          raw: text,
          vars: vars || null,
          text: typeof text === "string" ? text : POL.pickText(text, vars),
          kind: kind || "normal"
        });
        if (state.log.length > 48) state.log.pop();
        emit("log", state.log[0]);
      },

      showToast: function (title, body, targetView) {
        state.toast = { title: title, body: body, targetView: targetView || "" };
        state._toastTimer = 6.5;
        emit("toast", state.toast);
      },

      clearToast: function () {
        state.toast = null;
        emit("toast", null);
      },

      setMood: function (val) {
        state.mood = Math.max(0, Math.min(100, val));
        var oldT = state.tier;
        state.tier = tierFor(state.mood);
        if (state.mood <= 0 && !state.ending && state.started) {
          state.triggerEnding(state.greyGap ? "collapse_grey" : "collapse_hot");
        } else if (oldT !== state.tier) {
          emit("tier", state.tier);
        }
        emit("update");
      },

      addMood: function (delta) {
        state.setMood(state.mood + delta);
      },

      setBeat: function (text, loud) {
        state.beatCard = { text: text, loud: !!loud };
        state._revealBeatTimer = 4.2;
        emit("update");
      },

      effectiveDrainPerHour: function () {
        var d = 1.6; // gentle base workday drain
        var shownCount = 0, goneCount = 0, stuffCount = 0;
        for (var i = 0; i < state.pile.length; i++) {
          var st = state.pile[i].state;
          if (st === "shown") shownCount++;
          else if (st === "gone") goneCount++;
          else if (st === "stuff") stuffCount++;
        }
        d += stuffCount * 0.14 + shownCount * 0.35 + goneCount * 0.7;
        d += state.doubt * 0.35;
        if (state.cash < 0) d += 0.9;
        if (state.hobby && !state.hobby.hers && state.hobby.stage >= 3) {
          d += (state.hobby.stage - 1) * 0.55;
        }
        if (state.crush && state.crush.heat >= 4) {
          d += (state.crush.heat - 3) * 0.16;
        }
        if (state.greyGap) d *= 1.85; // the grey gap doubles office weight
        var habitCount = 0;
        Object.keys(state.habits).forEach(function (k) {
          if (state.habits[k] >= 2) habitCount++;
        });
        d *= Math.max(0.65, 1 - habitCount * 0.06);
        return d;
      },

      resetRun: function () {
        state.started = false;
        state.day = 1;
        state.clockMin = DAY_START_MIN;
        state.clockStr = "09:00";
        state.mood = 74;
        state.tier = tierFor(state.mood);
        state.cash = 520;
        state.doubt = 0;
        state.nextDayDebt = 0;
        state.greyGap = false;
        state.greyGapDays = 0;
        state.view = "hub";
        state.sceneMode = "desk";
        state.browserTab = "cartgrave";
        state.spotlightIndex = -1;
        state.beatCard = null;
        state.ending = null;
        state.lastSummary = null;
        state.toast = null;
        state.log = [];
        state.nextUid = 1;
        state.pile = [];
        state.crush = null;
        state.crushesOver = [];
        state.peopleHistory = [];
        state.hobby = null;
        state.hobbiesDropped = [];
        state.habits = { water: 0, walk: 0, cook: 0, call: 0 };
        state.careToday = { water: 0, walk: 0, cook: 0, call: 0 };
        state.cart = { dealLeft: 32, stock: 4, bought: {} };
        state.scentBought = {};
        state.watchedClips = {};
        state.applications = [];
        state.activeInterview = null;
        state.activeOffer = null;
        state.stalkedToday = false;
        state.forumIdx = 0;
        state.listings = [];
        state.activeBuyer = null;
        state.seenPings = {};
        state.seenMails = {};
        state.seenMeetings = {};
        state.stayAsk = null;
        state._decks = {};
        state.pendingPing = null;
        state.activePing = null;
        state.pendingMail = null;
        state.activeMail = null;
        state.pendingMeeting = null;
        state.meeting = null;
        state.meetingsDoneToday = 0;
        state.asDiscussedQueue = [];
        state.daydreamsSeen = {};
        state.daydream = null;
        state.lab = null;
        state.repack = null;
        state._missedTotal = 0;
        state._pingTimer = 4;
        state.stats = {
          propsBought: 0, crumbs: 0, blows: 0, selfReplies: 0, foldReplies: 0,
          aiReplies: 0, missedDecisions: 0, hobbyMine: 0, letGoGone: 0
        };
        // Seed 2 starter items so the heap already feels tangible on Day 1
        state.pile.push({
          uid: state.nextUid++, item: "carton",
          nameObj: { hu: "régi irodai doboz", en: "old shipping carton" },
          state: "stuff", forName: "", promiseObj: null, day: 1, revealDay: 0, source: "start"
        });
        state.pile.push({
          uid: state.nextUid++, item: "mail",
          nameObj: { hu: "bontatlan postakupac", en: "unopened mail stack" },
          state: "stuff", forName: "", promiseObj: null, day: 1, revealDay: 0, source: "start"
        });
        emit("update");
      },

      startRun: function () {
        state.resetRun();
        state.started = true;
        state.startDay(1);
      },

      startDay: function (d) {
        state.day = d;
        state.clockMin = DAY_START_MIN;
        state.clockStr = "09:00";
        state.view = "hub";
        state.sceneMode = "desk";
        state.careToday = { water: 0, walk: 0, cook: 0, call: 0 };
        state.stalkedToday = false;
        state.meetingsDoneToday = 0;
        state.cart.dealLeft = 32;
        state.cart.stock = 3 + Math.floor(rng() * 3);

        // Day 1 morning message ready right away (no idle dead air!)
        state.queueNextPing(true);
        if (d === 1) {
          state.queueNextMail(true);
          state.addLog({
            hu: "1. nap. ugyanaz a monitor, két doboz az asztal mellett. valaki mindjárt írni fog.",
            en: "day 1. same monitor, two boxes beside the desk. someone is about to ping."
          }, "thought");
        } else {
          // Money events (rent day 3/10, payday day 5/12)
          if (d === 3 || d === 10) {
            state.cash -= 420;
            state.addLog({ hu: "lakbér és számlák: -€420. egyenleg: €" + state.cash, en: "rent and bills: -€420. balance: €" + state.cash }, "warn");
          }
          if (d === 5 || d === 12) {
            state.cash += 700;
            state.addLog({ hu: "megjött a fizetés: +€700. egyenleg: €" + state.cash, en: "payday: +€700. balance: €" + state.cash }, "system");
          }
          if (state.cash < 0) {
            state.cash -= 8;
            state.addLog({ hu: "folyószámlahitel díj: -€8.", en: "overdraft fee: -€8." }, "warn");
          }

          // Check Connectinn job replies
          for (var ai = 0; ai < state.applications.length; ai++) {
            var app = state.applications[ai];
            if (app.status === "pending" && d >= app.due) {
              var roll = rng();
              var odds = app.style === "own" ? 0.55 : 0.14;
              if (roll < odds) {
                app.status = "interview";
                var iqPool = POL.DATA.browser.interviewQs;
                var q1 = state.pickFresh("interviewQ", iqPool);
                var q2 = state.pickFresh("interviewQ", iqPool);
                state.activeInterview = { job: app.job, qIdx: 0, ownCount: 0, questions: [q1, q2] };
                state.addLog({
                  hu: "Connectinn: interjúmeghívás a(z) " + app.job.company + " cégtől!",
                  en: "Connectinn: interview invite from " + app.job.company + "!"
                }, "crumb");
                state.showToast("Connectinn", app.job.company + " — " + POL.t("connInterviewTitle", { company: app.job.company }), "browser");
              } else {
                app.status = "rejected";
                state.addLog({ hu: "Connectinn: " + app.job.company + " — elutasítva. csendben eltűnt a hirdetés.", en: "Connectinn: " + app.job.company + " — silent rejection." }, "system");
              }
            }
          }

          // Check morning prop reveals (M1-42)
          state.resolveMorningReveal();

          // Check crush reality / grey gap progression
          if (state.crush && state.crush.heat >= 6 && d >= state.crush.since + 3 && rng() < 0.25) {
            state.triggerReality();
          } else if (state.greyGap) {
            state.greyGapDays++;
            var gm = state.pickFresh("greyMorning", POL.DATA.greyMorningLines);
            if (gm) state.addLog(gm, "thought");
          } else {
            var ml = state.pickFresh("morning", POL.DATA.morningLines);
            if (ml) state.addLog(ml, "thought");
          }

          // Morning meeting queued automatically on days >= 1
          state.queueNextMeeting();
          state.queueNextMail(false);

          // Check Day 14 end of week
          if (d > MAX_DAYS && !state.ending) {
            var hasMine = state.hobby && state.hobby.hers;
            var hot = state.crush && state.crush.heat >= 7;
            if (hasMine && !hot) {
              state.triggerEnding("enough");
            } else if (state.crush && d > MAX_DAYS) {
              state.triggerEnding("they_leave");
            } else {
              state.triggerEnding("enough");
            }
            return;
          }
        }
        // Always ensure a meeting can be entered from hub
        if (!state.pendingMeeting) state.queueNextMeeting();
        emit("update");
      },

      addMinutes: function (mins) {
        var hrs = mins / 60;
        var drain = state.effectiveDrainPerHour() * hrs;
        // Waiting props carry hope (tiny lift while waiting!)
        var waitCount = state.pile.filter(function (p) { return p.state === "waiting"; }).length;
        if (waitCount > 0) drain = Math.max(0.2, drain - waitCount * 0.2);

        state.clockMin = Math.min(DAY_END_MIN, state.clockMin + mins);
        state.clockStr = fmtClock(state.clockMin);
        state.addMood(-drain);

        if (!state.pendingPing && state.clockMin < DAY_END_MIN - 30) {
          state.queueNextPing(false);
        }
        if (state.clockMin >= 1020 && state.crush && state.crush.heat >= 7 && rng() < 0.45) {
          emit("popup_auto", "wired");
        }
        emit("update");
      },

      tickIdle: function (dt) {
        if (!state.started || state.ending) return;
        if (state._revealBeatTimer > 0) {
          state._revealBeatTimer -= dt;
          if (state._revealBeatTimer <= 0) state.beatCard = null;
        }
        if (state._toastTimer > 0) {
          state._toastTimer -= dt;
          if (state._toastTimer <= 0) state.toast = null;
        }
        // Only tick FOMO shop timer while on browser or hub
        if (state.view === "browser" && state.browserTab === "cartgrave") {
          state.cart.dealLeft -= dt;
          if (state.cart.dealLeft <= 0) {
            state.cart.dealLeft = 32;
            state.cart.stock = Math.max(1, state.cart.stock - 1);
            state.addMood(-1.2);
            state.addLog({ hu: "lemaradtál az akcióról. indult egy újabb.", en: "missed the deal. a new one started." }, "warn");
          }
        }
      },

      // ============================================================
      // CRUSH / LIMERENCE (M1-36 .. M1-48)
      // ============================================================
      findColleague: function (name) {
        var list = POL.DATA.crushes;
        for (var i = 0; i < list.length; i++) {
          if (list[i].name === name || list[i].first === name) return list[i];
        }
        return list[0];
      },

      handleKindWord: function (fromName, word, force) {
        if (!fromName || fromName === "Facilities" || fromName === "Sabine") return;
        var col = state.findColleague(fromName);
        if (!col || state.crushesOver.indexOf(col.name) >= 0) return;
        var wordStr = typeof word === "object" ? POL.pickText(word) : String(word || "");

        if (!state.crush) {
          // Grey gap makes next kind word stick almost instantly!
          var stickOdds = state.greyGap ? 0.95 : 0.72;
          if (force || rng() < stickOdds) {
            state.greyGap = false;
            state.crush = {
              name: col.name,
              first: col.first,
              role: col.role,
              hobby: col.hobby,
              heat: 2,
              since: state.day,
              fedDay: state.day,
              seedWord: wordStr
            };
            state.peopleHistory.push(col.first);
            var sl = state.pickFresh("seedLines", POL.DATA.seedLines);
            state.addLog(sl, "crumb", { word: wordStr, first: col.first });
            state.addMood(4.5);
            emit("fx", "crumb");
            // Plant mirror hobby (M1-45)
            if (!state.hobby && state.hobbiesDropped.indexOf(col.hobby) < 0) {
              state.plantHobby(col.hobby);
            }
            emit("crush", state.crush);
          }
        } else if (state.crush.name === col.name) {
          state.crush.heat = Math.min(10, state.crush.heat + 1.5);
          state.crush.fedDay = state.day;
          var fl = state.pickFresh("fedLines", POL.DATA.fedLines);
          state.addLog(fl, "crumb", { word: wordStr, first: col.first });
          state.addMood(3.5);
          emit("fx", "crumb");
          if (state.crush.heat >= 8) {
            emit("popup_auto", "heat");
          }
        }
      },

      coldCrushCheck: function (fromName) {
        if (!state.crush || state.crush.name !== fromName) return;
        var cl = state.pickFresh("coldLines", POL.DATA.coldLines);
        state.addLog(cl, "thought", { word: state.crush.seedWord || "köszi", first: state.crush.first });
        state.addMood(-1.5);
      },

      triggerReality: function () {
        if (!state.crush) return;
        var col = state.findColleague(state.crush.name);
        var line = state.pickFresh("reality_" + col.first, col.reality);
        state.addLog(line, "blow", { first: col.first });
        state.showToast(col.first, POL.pickText(line, { first: col.first }), "heap");
        state.crushesOver.push(col.name);
        state.peopleHistory.push("—");
        // Mark their props as gone (heaviest weight in room!)
        for (var i = 0; i < state.pile.length; i++) {
          if (state.pile[i].forName === col.first) {
            state.pile[i].state = "gone";
          }
        }
        // Mirror hobby loses its audience (M1-45)
        if (state.hobby && state.hobby.id === col.hobby && !state.hobby.hers) {
          if (state.hobby.smallDays >= 2) {
            state.hobby.hers = true;
            state.stats.hobbyMine++;
            var hObj = state.getHobbyDef(state.hobby.id);
            state.addLog(hObj.mineLine, "crumb");
          } else {
            var hObj2 = state.getHobbyDef(state.hobby.id);
            state.addLog(hObj2.collapseLine, "blow");
            state.hobbiesDropped.push(state.hobby.id);
            state.hobby = null;
          }
        }
        state.crush = null;
        state.greyGap = true;
        state.greyGapDays = 0;
        state.addMood(-9);
        emit("sound", "blow");
        emit("fx", "blow");
        emit("popup_auto", "reality");
        emit("update");
      },

      // ============================================================
      // PROPS & MONDAY REVEAL (M1-41 & M1-42)
      // ============================================================
      addProp: function (item, nameObj, source, forceWaiting) {
        var forCrush = state.crush;
        var isProp = !!(forCrush || forceWaiting);
        var promise = null;
        if (isProp) {
          var first = forCrush ? forCrush.first : (POL.lang === "en" ? "someone" : "valaki");
          var pr = state.pickFresh("promises", POL.DATA.props.promises);
          promise = {
            hu: pr.hu.replace("{first}", first),
            en: pr.en.replace("{first}", first)
          };
        }
        var p = {
          uid: state.nextUid++,
          item: item,
          nameObj: nameObj,
          state: isProp ? "waiting" : "stuff",
          forName: forCrush ? forCrush.first : "",
          promiseObj: promise,
          day: state.day,
          revealDay: isProp ? (state.day + 1 + Math.floor(rng() * 2)) : 0,
          source: source || "shop"
        };
        state.pile.push(p);
        if (isProp) {
          state.stats.propsBought++;
          state.spotlightIndex = state.pile.length - 1;
          state.setBeat((forCrush ? forCrush.first : "?") + "?", false);
          state.addLog(POL.pickText(nameObj) + " — " + POL.pickText(promise), "thought");
        } else {
          state.addLog(POL.pickText(nameObj) + " → " + POL.t("winHeap", { n: state.pile.length }), "system");
        }
        emit("update");
        return p;
      },

      resolveMorningReveal: function (forcedOutcome) {
        var idx = -1;
        for (var i = 0; i < state.pile.length; i++) {
          var p = state.pile[i];
          if (p.state === "waiting" && (forcedOutcome || state.day >= p.revealDay)) {
            idx = i;
            break;
          }
        }
        if (idx === -1) {
          if (forcedOutcome) {
            var np = state.addProp("greentop", { hu: "a zöld felső", en: "the green top" }, "demo", true);
            idx = state.pile.indexOf(np);
          } else {
            return null;
          }
        }
        var prop = state.pile[idx];
        var who = prop.forName || (state.crush ? state.crush.first : "Hendrik");
        var r = rng();
        var blowOdds = 0.06 + Math.max(0, (state.crush ? state.crush.heat : 0) - 5) * 0.02;
        var outcome = forcedOutcome || (r < 0.28 ? "crumb" : (r < 0.28 + blowOdds ? "blow" : "nothing"));

        var pool = POL.DATA.props.reveals[outcome];
        var rawLine = state.pickFresh("reveal_" + outcome, pool);
        var vars = { prop: POL.pickText(prop.nameObj), first: who };
        var line = POL.pickText(rawLine, vars);
        state.spotlightIndex = idx;

        if (outcome === "crumb") {
          prop.state = "crumb";
          state.stats.crumbs++;
          state.addMood(7.5);
          if (state.crush) state.crush.heat = Math.min(10, state.crush.heat + 2);
          state.setBeat("!", true);
          emit("sound", "crumb");
          emit("fx", "crumb");
          // Drop keepsake onto heap!
          var ks = state.pickFresh("keepsakes", POL.DATA.props.keepsakes);
          state.pile.push({
            uid: state.nextUid++,
            item: ks.item,
            nameObj: {
              hu: ks.name.hu.replace("{first}", who),
              en: ks.name.en.replace("{first}", who)
            },
            state: "keepsake",
            forName: who,
            promiseObj: null,
            day: state.day,
            revealDay: 0,
            source: "keepsake"
          });
          state.addLog(rawLine, "crumb", vars);
          state.showToast(who + " · !", line, "heap");
        } else if (outcome === "blow") {
          prop.state = "shown";
          state.stats.blows++;
          state.doubt++;
          state.addMood(-6);
          if (state.crush) state.crush.heat = Math.max(0, state.crush.heat - 2);
          state.setBeat("OH.", true);
          emit("sound", "blow");
          emit("fx", "blow");
          state.addLog(rawLine, "blow", vars);
          state.showToast(who + " · ...", line, "heap");
        } else {
          prop.state = "shown";
          state.addMood(-2);
          state.setBeat("...", false);
          emit("sound", "sweep");
          state.addLog(rawLine, "thought", vars);
          state.showToast(who, line, "heap");
        }
        emit("update");
        return { outcome: outcome, line: line, prop: prop };
      },

      // ============================================================
      // PING & POSTBOX
      // ============================================================
      queueNextPing: function (forceFirst) {
        var list = POL.DATA.pingThreads;
        var avail = list.filter(function (th) { return !state.seenPings[th.id] && (forceFirst ? th.day <= 2 : th.day <= state.day + 1); });
        if (!avail.length) {
          avail = list.filter(function (th) { return !state.seenPings[th.id]; });
        }
        if (!avail.length) return;
        var pick = avail[Math.floor(rng() * avail.length)];
        state.pendingPing = pick;
        state.showToast("PING · " + pick.contact.split(" ")[0], POL.pickText(pick.toast), "ping");
        emit("sound", "ping");
      },

      openPing: function () {
        if (!state.pendingPing) {
          state.view = "ping";
          state.sceneMode = "desk";
          emit("update");
          return;
        }
        var th = state.pendingPing;
        var isTrap = state.tier <= 0; // Ref 7: backlit "> yes / > yes" trap!
        state.activePing = {
          thread: th,
          roundIdx: 0,
          messages: [{ who: th.contact, me: false, text: POL.pickText(th.rounds[0].in) }],
          finished: false,
          trap: isTrap
        };
        state.confrontWho = th.contact.split(" ")[0];
        state.view = "ping";
        state.sceneMode = isTrap ? "confrontation" : "desk";
        state.clearToast();
        emit("update");
      },

      replyPing: function (choice) {
        var ap = state.activePing;
        if (!ap || ap.finished) return;
        var rd = ap.thread.rounds[ap.roundIdx];
        var myText = POL.pickText(rd[choice]);
        var afterText = POL.pickText(rd["after_" + choice]);
        ap.messages.push({ who: "me", me: true, text: myText });
        ap.messages.push({ who: ap.thread.contact, me: false, text: afterText });

        if (choice === "calm") {
          state.stats.selfReplies++;
          state.addMood(2.0);
          if (rd.kindOnCalm) state.handleKindWord(ap.thread.contact, rd.kindOnCalm);
          else state.coldCrushCheck(ap.thread.contact);
        } else if (choice === "fold") {
          state.stats.foldReplies++;
          state.addMood(-2.5);
          state.nextDayDebt += 2.5;
          if (rd.kindOnFold) state.handleKindWord(ap.thread.contact, rd.kindOnFold);
        } else if (choice === "sharp") {
          state.stats.selfReplies++;
          state.addMood(-4.5);
          state.doubt++;
          state.coldCrushCheck(ap.thread.contact);
        } else if (choice === "ai") {
          state.stats.aiReplies++;
          state.addMood(-1.0);
          state.nextDayDebt += 2;
        }

        if (ap.thread.crushVariant && state.crush && ap.roundIdx === 0) {
          state.addLog(ap.thread.crushVariant, "thought", { first: state.crush.first });
        }

        state.addMinutes(12);
        if (ap.roundIdx + 1 < ap.thread.rounds.length) {
          ap.roundIdx++;
          var nextRd = ap.thread.rounds[ap.roundIdx];
          ap.messages.push({ who: ap.thread.contact, me: false, text: POL.pickText(nextRd.in) });
        } else {
          ap.finished = true;
          state.seenPings[ap.thread.id] = true;
          state.pendingPing = null;
          state.sceneMode = "desk";
        }
        emit("sound", "click");
        emit("update");
      },

      queueNextMail: function (forceFirst) {
        var list = POL.DATA.postboxMails;
        var avail = list.filter(function (m) { return !state.seenMails[m.id] && (forceFirst ? m.day <= 2 : m.day <= state.day + 1); });
        if (!avail.length) {
          avail = list.filter(function (m) { return !state.seenMails[m.id]; });
        }
        if (!avail.length) return;
        state.pendingMail = avail[Math.floor(rng() * avail.length)];
      },

      openPostbox: function () {
        state.activeMail = state.pendingMail;
        state.view = "postbox";
        state.sceneMode = "desk";
        emit("update");
      },

      sendMail: function (kind) {
        var m = state.activeMail;
        if (!m) return;
        if (state.tier <= 0 && kind === "own") {
          // Own words erase themselves at tier 0!
          emit("sound", "erase");
          state.addLog(POL.t("mailErasing"), "warn");
          return;
        }
        if (kind === "own") {
          state.stats.selfReplies++;
          state.addMood(3.0);
          state.addLog(m.from.split(" ")[0] + ": " + POL.pickText(m.reply_own), "system");
        } else if (kind === "hedged") {
          state.stats.foldReplies++;
          state.nextDayDebt += m.debt_hedged;
          state.addMood(-1.5);
          state.addLog(m.from.split(" ")[0] + ": " + POL.pickText(m.reply_hedged), "warn");
        } else {
          state.stats.aiReplies++;
          state.nextDayDebt += m.debt_ai;
          state.addMood(-2.0);
          if (m.kindOnAi) state.handleKindWord(m.from, m.kindOnAi);
          var rep = POL.pickText(m.reply_ai);
          if (rep) state.addLog(m.from.split(" ")[0] + ": " + rep, "warn");
        }
        state.seenMails[m.id] = true;
        state.pendingMail = null;
        state.activeMail = null;
        state.addMinutes(18);
        emit("sound", "mail");
        state.view = "hub";
        emit("update");
      },

      // ============================================================
      // MEETINGS & INTERACTIVE DAYDREAMS (M1-43 & M1-44)
      // ============================================================
      queueNextMeeting: function () {
        var list = POL.DATA.meetings;
        var avail = list.filter(function (m) { return !state.seenMeetings[m.id]; });
        if (!avail.length) {
          state.seenMeetings = {};
          avail = list;
        }
        state.pendingMeeting = avail[Math.floor(rng() * avail.length)];
      },

      startMeeting: function (forced) {
        var m = forced || state.pendingMeeting || POL.DATA.meetings[0];
        var cast = m.cast.slice();
        if (state.crush && cast.indexOf(state.crush.name) < 0) {
          cast[cast.length - 1] = state.crush.name;
        }
        state.meeting = {
          id: m.id,
          title: m.title,
          key: m.key,
          cast: cast,
          slides: m.slides,
          missedAsk: m.missedAsk,
          slideIdx: 0,
          slideT: 0,
          mode: "listen",
          missed: false,
          cueShown: false,
          cueText: "",
          finished: false,
          endLine: ""
        };
        state.view = "meeting";
        state.sceneMode = "meeting";
        emit("sound", "ping");
        emit("update");
      },

      setMeetingMode: function (mode) {
        if (!state.meeting || state.meeting.finished) return;
        state.meeting.mode = mode;
        if (mode === "drift") {
          state.openDaydream();
          return;
        }
        emit("sound", "click");
        emit("update");
      },

      nextMeetingSlide: function () {
        var m = state.meeting;
        if (!m || m.finished) return;
        var sl = m.slides[m.slideIdx];
        if (m.mode === "listen") {
          state.addMood(-0.8);
        } else if (m.mode === "watch") {
          state.addMood(1.2);
          if (state.crush) state.crush.heat = Math.min(10, state.crush.heat + 0.5);
          if (rng() < 0.35) {
            var gl = state.pickFresh("meetingGlimmers", POL.DATA.meetingGlimmers);
            state.addLog(gl, "crumb");
            state.addMood(3.0);
            emit("sound", "crumb");
          }
        } else if (m.mode === "drift") {
          state.addMood(1.5);
        }

        if (m.slideIdx === m.key && m.mode !== "listen") {
          m.missed = true;
        }

        if (m.slideIdx + 1 >= m.slides.length) {
          m.finished = true;
          state.seenMeetings[m.id] = true;
          state.meetingsDoneToday++;
          state.pendingMeeting = null;
          state.addMinutes(30);
          if (m.missed) {
            state.stats.missedDecisions++;
            state._missedTotal++;
            state.nextDayDebt += m.missedAsk.debt;
            if (state._missedTotal % 2 === 0) state.doubt++;
            m.endLine = POL.t("meetEndMissed", { k: m.key + 1 });
            state.addLog(m.missedAsk.who.split(" ")[0] + ": " + POL.pickText(m.missedAsk.line), "warn");
          } else {
            m.endLine = POL.t("meetEndCaught");
            state.addLog(m.endLine, "system");
          }
        } else {
          m.slideIdx++;
          m.slideT = 0;
          m.cueShown = false;
          if (m.slideIdx === m.key && m.mode !== "listen") {
            var spk = (m.slides[m.slideIdx].who || "Hendrik").split(" ")[0];
            var cueL = state.pickFresh("meetingCues", POL.DATA.meetingCueLines);
            m.cueShown = true;
            m.cueText = POL.pickText(cueL, { who: spk });
          }
        }
        emit("update");
      },

      openDaydream: function (forcedId) {
        var list = POL.DATA.daydreams;
        var dd = null;
        if (forcedId) {
          for (var i = 0; i < list.length; i++) if (list[i].id === forcedId) dd = list[i];
        } else {
          var heat = state.crush ? state.crush.heat : 0;
          var fresh = list.filter(function (d) { return !state.daydreamsSeen[d.id] && d.minHeat <= heat + 2; });
          dd = fresh.length ? fresh[Math.floor(rng() * fresh.length)] : state.pickFresh("daydreamRepeat", list);
        }
        state.daydream = {
          id: dd.id,
          def: dd,
          title: dd.title,
          repeat: !!state.daydreamsSeen[dd.id],
          outcome: null
        };
        state.view = "daydream";
        state.sceneMode = "daydream";
        emit("sound", "sweep");
        emit("update");
      },

      chooseDaydream: function (choiceIdx) {
        var dd = state.daydream;
        if (!dd || dd.outcome) return;
        if (dd.repeat) {
          dd.outcome = { repeat: true };
          state.addMood(0.5);
        } else {
          var ch = dd.def.choices[choiceIdx] || dd.def.choices[0];
          dd.outcome = ch.outcome;
          state.addMood(ch.mood);
          if (state.crush) {
            state.crush.heat = Math.min(10, Math.max(0, state.crush.heat + ch.heat));
          }
          state.daydreamsSeen[dd.id] = true;
          state.addLog({
            hu: (dd.title.hu || dd.title) + " — " + ch.outcome.hu,
            en: (dd.title.en || dd.title) + " — " + ch.outcome.en
          }, "thought");
          emit("sound", ch.heat >= 3 ? "crumb" : "sweep");
          if (ch.heat >= 3) emit("fx", "crumb");
          else if (ch.heat < 0) emit("fx", "blow");
        }
        emit("update");
      },

      closeDaydream: function () {
        state.daydream = null;
        if (state.meeting && !state.meeting.finished) {
          state.view = "meeting";
          state.sceneMode = "meeting";
          state.nextMeetingSlide();
        } else {
          state.view = "hub";
          state.sceneMode = "desk";
        }
        emit("update");
      },

      // ============================================================
      // BROWSER APPS
      // ============================================================
      buyCartgrave: function (id) {
        var it = POL.DATA.browser.cartgrave.filter(function (x) { return x.id === id; })[0];
        if (!it || state.cart.bought[id]) return false;
        if (state.cash - it.price < -250) {
          state.addLog(POL.t("shopDeclined"), "warn");
          emit("sound", "erase");
          return false;
        }
        state.cash -= it.price;
        state.cart.bought[id] = true;
        state.addProp(it.item, it.name, "shop", it.inCase && !!state.crush);
        state.addMood(2.5);
        emit("sound", "crumb");
        emit("update");
        return true;
      },

      buyScentvault: function (id) {
        var it = POL.DATA.browser.scentvault.filter(function (x) { return x.id === id; })[0];
        if (!it || state.scentBought[id]) return false;
        if (state.cash - it.price < -250) {
          state.addLog(POL.t("shopDeclined"), "warn");
          emit("sound", "erase");
          return false;
        }
        state.cash -= it.price;
        state.scentBought[id] = true;
        state.addProp("perfume", it.name, "shop", it.isIt || !!state.crush);
        state.addMood(it.isIt ? 6.0 : 3.0);
        emit("sound", "crumb");
        emit("update");
        return true;
      },

      watchClip: function (idx) {
        var cl = POL.DATA.browser.cliptok[idx];
        if (!cl || state.watchedClips[idx]) return;
        state.watchedClips[idx] = true;
        state.addMinutes(15);
        state.addMood(1.5);
        if (!state.hobby && state.hobbiesDropped.indexOf(cl.hobby) < 0) {
          state.plantHobby(cl.hobby);
        } else {
          state.addLog(POL.pickText(cl.title), "system");
        }
        emit("sound", "click");
        emit("update");
      },

      applyJob: function (jobId, style) {
        var job = POL.DATA.browser.jobs.filter(function (j) { return j.id === jobId; })[0];
        if (!job) return;
        var exists = state.applications.some(function (a) { return a.job.id === jobId; });
        if (exists) return;
        state.applications.push({ job: job, style: style, due: state.day + 1, status: "pending" });
        state.addMinutes(style === "own" ? 25 : 2);
        state.addLog("Connectinn: " + job.company + " (" + (style === "own" ? POL.t("connApplyOwn") : POL.t("connApplyEasy")) + ")", "system");
        emit("sound", "mail");
        emit("update");
      },

      answerInterview: function (own) {
        var iv = state.activeInterview;
        if (!iv) return;
        if (own) iv.ownCount++;
        iv.qIdx++;
        if (iv.qIdx >= ((iv.questions && iv.questions.length) || POL.DATA.browser.interviewQs.length)) {
          var gotOffer = iv.ownCount >= 1 || rng() < 0.35;
          if (gotOffer) {
            state.activeOffer = iv.job;
            state.addLog("Connectinn: " + iv.job.company + " — " + POL.t("connAcceptOffer"), "crumb");
            emit("sound", "crumb");
          } else {
            state.addLog({ hu: "Connectinn: " + iv.job.company + " — más mellett döntöttek.", en: "Connectinn: " + iv.job.company + " — went with another candidate." }, "system");
          }
          state.activeInterview = null;
        }
        emit("update");
      },

      acceptOffer: function () {
        if (!state.activeOffer) return;
        state.triggerEnding("new_job");
      },

      stalkCrush: function () {
        if (!state.crush || state.stalkedToday) return;
        state.stalkedToday = true;
        var col = state.findColleague(state.crush.name);
        var rd = state.pickFresh("readings_" + col.first, col.readings);
        state.crush.heat = Math.min(10, state.crush.heat + 1);
        state.addMood(1.5);
        state.addMinutes(15);
        state.addLog(rd, "thought");
        emit("sound", "sweep");
        emit("update");
      },

      readThreadbare: function () {
        var posts = POL.DATA.browser.threadbare;
        var post = posts[state.forumIdx % posts.length];
        state.forumIdx++;
        state.addMinutes(15);
        state.addMood(-1.2);
        if (state.crush) state.crush.heat = Math.min(10, state.crush.heat + 1);
        state.addLog({
          hu: "b/limerencia: " + post.hu,
          en: "b/limerence: " + post.en
        }, "thought");
        if (state.forumIdx % 2 === 0) emit("popup_auto", "forum");
        emit("sound", "error");
        emit("update");
      },

      openBuyerChat: function () {
        if (!state.listings.length || state.activeBuyer) return;
        var lst = state.listings[0];
        var b = state.pickFresh("buyers", POL.DATA.browser.buyers);
        state.activeBuyer = { listing: lst, buyer: b, done: false, result: "" };
        emit("update");
      },

      answerBuyer: function (calm) {
        var ab = state.activeBuyer;
        if (!ab || ab.done) return;
        var lst = ab.listing;
        var low = Math.max(2, Math.floor(lst.price / 2));
        if (calm) {
          state.cash += lst.price;
          ab.result = POL.pickText(ab.buyer.soldMsg, { price: lst.price, low: low });
          state.listings.shift();
          state.addMood(2.5);
          emit("sound", "letGo");
        } else {
          state.doubt++;
          ab.result = POL.pickText(ab.buyer.goneMsg, { price: lst.price, low: low });
          state.addMood(-2.0);
          emit("sound", "erase");
        }
        ab.done = true;
        state.addLog(ab.buyer.name + ": " + ab.result, "system");
        emit("update");
      },

      // ============================================================
      // HOBBIES (M1-45)
      // ============================================================
      getHobbyDef: function (id) {
        var list = POL.DATA.hobbies;
        for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
        return list[0];
      },

      plantHobby: function (id) {
        var def = state.getHobbyDef(id);
        state.hobby = { id: def.id, stage: 0, gearBought: false, smallDays: 0, hers: false };
        if (def.id === "trading") {
          state.cash += 2;
        }
        state.addLog({
          hu: def.name.hu + " — " + def.stages[0].small.hu,
          en: def.name.en + " — " + def.stages[0].small.en
        }, "thought");
      },

      doHobbySmall: function () {
        if (!state.hobby) return;
        var def = state.getHobbyDef(state.hobby.id);
        var st = def.stages[state.hobby.stage];
        state.hobby.smallDays++;
        state.addMinutes(20);
        state.addMood(state.hobby.stage >= 3 && !state.hobby.hers ? -1.0 : 4.0);
        state.addLog(POL.pickText(st.small), "system");
        if (!state.hobby.hers && state.hobby.smallDays >= 3 && !state.crush) {
          state.hobby.hers = true;
          state.stats.hobbyMine++;
          state.addLog(def.mineLine, "crumb");
          emit("sound", "crumb");
        } else {
          emit("sound", "letGo");
        }
        emit("update");
      },

      doHobbyDeep: function () {
        if (!state.hobby) return;
        var def = state.getHobbyDef(state.hobby.id);
        if (state.hobby.stage === 1 && !state.hobby.gearBought) {
          if (state.cash - def.gear.price < -250) {
            state.addLog(POL.t("shopDeclined"), "warn");
            emit("sound", "erase");
            return;
          }
          state.cash -= def.gear.price;
          state.hobby.gearBought = true;
          state.addProp(def.gear.item, def.gear.name, "hobby", !!state.crush);
        }
        if (state.hobby.stage < 4) state.hobby.stage++;
        var st = def.stages[state.hobby.stage];
        state.addMinutes(45);
        state.addMood(state.hobby.stage >= 3 ? -3.0 : 5.0);
        state.addLog(POL.pickText(st.deep), state.hobby.stage >= 3 ? "warn" : "thought");
        emit("sound", state.hobby.stage >= 3 ? "blow" : "click");
        emit("update");
      },

      // ============================================================
      // SELF-CARE (Home)
      // ============================================================
      doSelfCare: function (id) {
        var def = POL.DATA.selfCare.filter(function (x) { return x.id === id; })[0];
        if (!def || state.careToday[id] >= def.perDay) return;
        if (def.price && state.cash - def.price < -250) {
          state.addLog(POL.t("shopDeclined"), "warn");
          return;
        }
        state.cash -= def.price || 0;
        state.careToday[id]++;
        state.habits[id] = (state.habits[id] || 0) + 1;
        state.addMinutes(def.min);
        if (id === "call") {
          var c = state.pickFresh("care_call", def.calls);
          state.addMood(c.lift);
          state.addLog(c, c.lift > 0 ? "crumb" : "warn");
        } else {
          var huArr = (def.lines && def.lines.hu) || [];
          var enArr = (def.lines && def.lines.en) || [];
          var idxs = [];
          for (var li = 0; li < Math.max(huArr.length, enArr.length); li++) idxs.push(li);
          var liPick = state.pickFresh("care_" + id, idxs);
          state.addMood(def.lift);
          state.addLog({ hu: huArr[liPick] || enArr[liPick] || "", en: enArr[liPick] || huArr[liPick] || "" }, "crumb");
        }
        emit("sound", "letGo");
        emit("update");
      },

      // ============================================================
      // EVENING FLOW: Stay Late -> 1-bit Labyrinth -> Repack -> Summary
      // ============================================================
      startEvening: function () {
        state.clockMin = DAY_END_MIN;
        state.clockStr = "18:00";
        state.stayResult = "";
        if (state.crush) {
          state.confrontWho = state.crush.first;
          state.stayAsk = state.pickFresh("stayAsk", POL.DATA.stayLate.asks);
          state.view = "stay";
          state.sceneMode = "confrontation";
          emit("update");
        } else {
          state.startLabyrinth();
        }
      },

      resolveStayLate: function (stay) {
        if (!state.crush) { state.startLabyrinth(); return; }
        var first = state.crush.first;
        if (stay) {
          var o = state.pickFresh("stayOut", POL.DATA.stayLate.stayOutcomes);
          state.addMood(o.m);
          state.crush.heat = Math.min(10, Math.max(0, state.crush.heat + o.h));
          state.nextDayDebt += 3.5;
          var msg = POL.pickText(o.t, { first: first });
          state.addLog(o.t, o.m > 0 ? "crumb" : "blow", { first: first });
          emit("sound", o.m > 0 ? "crumb" : "blow");
          state.stayResult = msg;
        } else {
          var lObj = state.pickFresh("leaveOut", POL.DATA.stayLate.leaveOutcomes);
          var lm = POL.pickText(lObj, { first: first });
          state.addMood(1.5);
          state.crush.heat = Math.max(0, state.crush.heat - 1);
          state.addLog(lObj, "system", { first: first });
          emit("sound", "letGo");
          state.stayResult = lm;
        }
        emit("update");
      },

      startLabyrinth: function () {
        var sent = state.pickFresh("sentimental", POL.DATA.sentimental);
        state.lab = {
          step: 0,
          trashCleared: 0,
          encounter: { type: "trash" },
          sentItem: sent,
          lastMsg: ""
        };
        state.view = "labyrinth";
        state.sceneMode = "labyrinth";
        emit("sound", "step");
        emit("update");
      },

      stepLabyrinth: function (action) {
        var lab = state.lab;
        if (!lab) return;
        if (action === "left" || action === "right" || action === "up") {
          emit("sound", "step");
          if (lab.encounter && lab.encounter.type === "trash") {
            lab.trashCleared++;
            lab.lastMsg = state.pickFresh("labTrash", POL.DATA.labTrashLines);
          }
          lab.step++;
          if (lab.step === 3) {
            lab.encounter = { type: "sentimental", item: lab.sentItem };
            lab.lastMsg = lab.sentItem.text;
          } else if (lab.step >= 5) {
            state.startRepack();
            return;
          } else {
            lab.encounter = { type: rng() < 0.6 ? "trash" : "door" };
          }
        } else if (action === "keep" && lab.encounter && lab.encounter.type === "sentimental") {
          lab.lastMsg = state.pickFresh("labKeep", POL.DATA.labKeepLines);
          lab.step = 4;
          lab.encounter = { type: "door" };
          emit("sound", "click");
        } else if (action === "bin" && lab.encounter && lab.encounter.type === "sentimental") {
          if (state.tier <= 1) {
            // Too drained to throw sentimental item away -> lands on Pile!
            state.addProp(lab.sentItem.item, lab.sentItem.name, "room", false);
            lab.lastMsg = { hu: POL.t("labBlocked"), en: POL.t("labBlocked") };
            emit("sound", "erase");
          } else {
            state.addMood(3.5);
            lab.lastMsg = state.pickFresh("labBin", POL.DATA.labBinLines);
            emit("sound", "letGo");
          }
          lab.step = 4;
          lab.encounter = { type: "door" };
        }
        emit("update");
      },

      startRepack: function () {
        var energy = [2, 3, 4, 5, 6][state.tier] || 3;
        var items = state.pile.slice(-6).reverse();
        state.repack = {
          energy: energy,
          done: 0,
          items: items,
          selectedUid: items.length ? items[0].uid : 0,
          lastLine: ""
        };
        state.view = "repack";
        state.sceneMode = "desk";
        emit("update");
      },

      repackItem: function (box) {
        var rp = state.repack;
        if (!rp || rp.done >= rp.energy || !rp.selectedUid) return;
        var idx = -1;
        for (var i = 0; i < state.pile.length; i++) {
          if (state.pile[i].uid === rp.selectedUid) { idx = i; break; }
        }
        if (idx === -1) return;
        var it = state.pile[idx];
        var stKey = it.state === "stuff" ? "shown" : it.state;
        var pool = POL.DATA.props.backstage[stKey] || POL.DATA.props.backstage.shown;
        var rawEntry = pool[box];
        var chosen = Array.isArray(rawEntry) ? state.pickFresh("repack_" + stKey + "_" + box, rawEntry) : rawEntry;
        var rpVars = {
          prop: POL.pickText(it.nameObj),
          for: it.forName || (POL.lang === "en" ? "someone" : "valaki"),
          first: it.forName || (POL.lang === "en" ? "someone" : "valaki")
        };
        var line = POL.pickText(chosen, rpVars);
        rp.lastLine = line;
        rp.done++;
        state.addLog(chosen, box === "door" && it.state === "gone" ? "crumb" : "thought", rpVars);

        if (box !== "stay") {
          state.pile.splice(idx, 1);
          rp.items = rp.items.filter(function (x) { return x.uid !== it.uid; });
          if (box === "door") {
            if (it.state === "gone") {
              state.stats.letGoGone++;
              state.addMood(7.5); // biggest lift in evening!
            } else {
              state.addMood(2.5);
            }
          } else if (box === "resell") {
            state.listings.push({ uid: it.uid, nameObj: it.nameObj, price: it.item === "boots" || it.item === "perfume" ? 28 : 12, item: it.item });
            state.addMood(1.5);
          } else if (box === "memory") {
            state.addMood(1.5);
          }
          emit("sound", "letGo");
        } else {
          rp.items = rp.items.filter(function (x) { return x.uid !== it.uid; });
          emit("sound", "click");
        }
        rp.selectedUid = rp.items.length ? rp.items[0].uid : 0;
        emit("update");
      },

      finishDay: function () {
        var sleepRestore = Math.max(4, 24 - state.pile.length * 0.65);
        var debt = state.nextDayDebt;
        state.nextDayDebt = 0;
        state.lastSummary = {
          day: state.day,
          restored: Math.round(sleepRestore),
          debt: Math.round(debt),
          heapCount: state.pile.length
        };
        var nextMood = Math.min(82, state.mood + sleepRestore - debt);
        state.setMood(nextMood);
        if (!state.ending) {
          state.view = "summary";
          state.sceneMode = "desk";
          emit("update");
        }
      },

      nextMorning: function () {
        state.startDay(state.day + 1);
      },

      triggerEnding: function (kind) {
        if (state.ending) return;
        state.ending = kind;
        state.view = "ending";
        state.sceneMode = "ending";
        state.toast = null;
        emit("sound", kind.indexOf("collapse") === 0 ? "collapse" : "crumb");
        emit("update");
      },

      getLongestKeptProp: function () {
        if (!state.pile.length) return { hu: "egyetlen doboz", en: "one cardboard box" };
        var oldest = state.pile[0];
        for (var i = 1; i < state.pile.length; i++) {
          if (state.pile[i].day < oldest.day) oldest = state.pile[i];
        }
        return oldest.nameObj;
      }
    };

    state.resetRun();
    return state;
  }

  POL.createState = createState;
  POL.fmtClock = fmtClock;
  POL.tierFor = tierFor;
})();
