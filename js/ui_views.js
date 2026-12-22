/* PILE OF LIFE — Interactive Retro-OS Views & Cascading Error Popups */
(function () {
  window.POL = window.POL || {};

  function esc(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function backBtnHtml() {
    return '<button type="button" class="px-btn small" data-action="go-hub">' + esc(POL.t("hubBack")) + '</button>';
  }

  // Crisp 16x16 hand-plotted inline pixel SVG icons
  var ICONS = {
    ping: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M2 3h12v8H7l-3 3v-3H2V3zm2 2v4h8V5H4zm1 1h2v2H5V6zm4 0h2v2H9V6z"/></svg>',
    mail: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M1 3h14v10H1V3zm2 2v6h10V5H3zm1 0l4 4 4-4H4z"/></svg>',
    meeting: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M1 4h10v8H1V4zm2 2v4h6V6H3zm9 1l3-2v6l-3-2V7z"/></svg>',
    browser: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M1 2h14v12H1V2zm2 4v6h10V6H3zm0-2v1h2V4H3zm3 0v1h2V4H6z"/></svg>',
    hobby: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M7 1h2v4h4v2h-3v2h2v4H9v-2H7v2H4V9h2V7H3V5h4V1z"/></svg>',
    home: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M7 2h2v2h2v2h2v2h-1v6H4V8H3V6h2V4h2V2zm-1 7v3h4V9H6z"/></svg>',
    heap: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M5 2h6v5H5V2zm2 2v1h2V4H7zM2 8h5v6H2V8zm7 0h5v6H9V8zm-5 2v2h1v-2H4zm7 0v2h1v-2h-1z"/></svg>',
    next: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M2 7h8V4h2v2h2v4h-2v2h-2V9H2V7z"/></svg>',
    evening: '<svg class="px-svg-ico" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M6 2h4v2H8v2H6v4h2v2h2v2H6v-2H4v-2H2V6h2V4h2V2z"/></svg>'
  };

  function iconHtml(name) {
    return ICONS[name] || ICONS.heap;
  }

  function renderHub(state) {
    var pingAlert = state.pendingPing ? " has-alert" : "";
    var mailAlert = state.pendingMail ? " has-alert" : "";
    var meetAlert = state.pendingMeeting ? " has-alert" : "";
    var waitProps = state.pile.filter(function (p) { return p.state === "waiting"; }).length;
    var readyEvening = state.clockMin >= 960;

    return (
      '<div class="cmd-grid">' +
        '<button type="button" class="cmd-tile' + pingAlert + '" data-action="open-ping">' +
          iconHtml("ping") +
          '<span>' + esc(POL.t("hubPing")) + '</span>' +
          '<span class="tile-sub">' + esc(state.pendingPing ? POL.t("subWaiting") : POL.t("subIdle")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile' + mailAlert + '" data-action="open-mail">' +
          iconHtml("mail") +
          '<span>' + esc(POL.t("hubPostbox")) + '</span>' +
          '<span class="tile-sub">' + esc(state.pendingMail ? POL.t("subWaiting") : POL.t("subIdle")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile' + meetAlert + '" data-action="open-meeting">' +
          iconHtml("meeting") +
          '<span>' + esc(POL.t("hubMeeting")) + '</span>' +
          '<span class="tile-sub">' + esc(state.pendingMeeting ? POL.t("subCall") : POL.t("subIdle")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile" data-action="open-browser">' +
          iconHtml("browser") +
          '<span>' + esc(POL.t("hubBrowser")) + '</span>' +
          '<span class="tile-sub">' + esc(POL.t("subTabs")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile" data-action="open-hobby">' +
          iconHtml("hobby") +
          '<span>' + esc(POL.t("hubHobby")) + '</span>' +
          '<span class="tile-sub">' + esc(state.hobby ? POL.t("subStage", { s: state.hobby.stage + 1 }) : POL.t("subNone")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile" data-action="open-home">' +
          iconHtml("home") +
          '<span>' + esc(POL.t("hubHome")) + '</span>' +
          '<span class="tile-sub">' + esc(POL.t("subCare")) + '</span>' +
        '</button>' +
        '<button type="button" class="cmd-tile" data-action="open-heap">' +
          iconHtml("heap") +
          '<span>' + esc(POL.t("hubHeap")) + '</span>' +
          '<span class="tile-sub">' + esc(waitProps > 0 ? waitProps + " · " + POL.t("stWaiting") : state.pile.length + (POL.lang === "en" ? " pcs" : " db")) + '</span>' +
        '</button>' +
        (readyEvening
          ? '<button type="button" class="cmd-tile evening-tile" data-action="start-evening">' +
              iconHtml("evening") +
              '<span>' + esc(POL.t("hubEvening")) + '</span>' +
              '<span class="tile-sub">' + esc(POL.t("hubEveningSub")) + '</span>' +
            '</button>'
          : '<button type="button" class="cmd-tile" data-action="pass-time">' +
              iconHtml("next") +
              '<span>' + esc(POL.t("hubNext")) + '</span>' +
              '<span class="tile-sub">' + esc(POL.t("hubNextSub")) + '</span>' +
            '</button>') +
      '</div>' +
      (readyEvening ? '' :
        '<div class="space-between mt-6 small-text muted">' +
          '<span>' + esc(state.crush ? ("● " + state.crush.name + " · " + POL.t("condCrushSub", { h: Math.round(state.crush.heat) })) : POL.t("condNone")) + '</span>' +
          '<button type="button" class="px-btn small" data-action="start-evening">' + esc(POL.t("hubEvening")) + '</button>' +
        '</div>')
    );
  }

  function colIdxFor(name) {
    var list = (POL.DATA && POL.DATA.crushes) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === name || list[i].first === name) return i % 8;
    }
    return -1;
  }

  function avatarHtml(name) {
    var idx = colIdxFor(name);
    if (idx < 0) return "";
    return '<canvas class="mini-avatar" data-col-idx="' + idx + '" width="48" height="40"></canvas>';
  }

  function propThumbHtml(itemKey, gone) {
    return '<canvas class="mini-prop" data-prop-key="' + esc(itemKey || "carton") + '" data-prop-gone="' + (gone ? "1" : "0") + '" width="36" height="36"></canvas>';
  }

  function renderPing(state) {
    var ap = state.activePing;
    var whoHtml = ap
      ? '<span class="app-head-identity">' + avatarHtml(ap.thread.contact) + '<span class="app-title">' + esc(POL.t("pingTitle")) + ' · ' + esc(ap.thread.contact) + '</span></span>'
      : '<span class="app-title">' + esc(POL.t("pingTitle")) + '</span>';
    var head = '<div class="app-header-bar">' + whoHtml + backBtnHtml() + '</div>';
    if (!ap) {
      return head + '<p class="muted">' + esc(POL.t("pingEmpty")) + '</p>';
    }
    var msgs = ap.messages.map(function (m) {
      return '<div class="chat-bubble' + (m.me ? " me" : "") + '">' +
        '<div class="chat-who">' + esc(m.me ? (POL.lang === "en" ? "me" : "én") : m.who) + '</div>' +
        '<div>' + esc(m.text) + '</div>' +
      '</div>';
    }).join("");

    var actions = "";
    if (ap.finished) {
      actions = '<div class="flex-row"><button type="button" class="px-btn primary" data-action="go-hub">' + esc(POL.t("pingDone")) + '</button></div>';
    } else if (ap.trap) {
      // Backlit "> yes / > yes" psychological trap (Ref 7!)
      actions = '<div class="choice-row">' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="fold"><span class="choice-tag">&gt;</span>' + esc(POL.t("pingTrapYes")) + '</button>' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="fold"><span class="choice-tag">&gt;</span>' + esc(POL.t("pingTrapYes")) + '</button>' +
      '</div>';
    } else {
      var rd = ap.thread.rounds[ap.roundIdx];
      actions = '<div class="choice-row">' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="calm"><span class="choice-tag">' + esc(POL.t("pingCalm")) + (rd.kindOnCalm ? " ★" : "") + '</span>' + esc(POL.pickText(rd.calm)) + '</button>' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="fold"><span class="choice-tag">' + esc(POL.t("pingFold")) + (rd.kindOnFold ? " ★" : "") + '</span>' + esc(POL.pickText(rd.fold)) + '</button>' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="sharp"><span class="choice-tag">' + esc(POL.t("pingSharp")) + '</span>' + esc(POL.pickText(rd.sharp)) + '</button>' +
        '<button type="button" class="choice-btn" data-action="ping-reply" data-val="ai"><span class="choice-tag">' + esc(POL.t("pingAi")) + '</span>' + esc(POL.pickText(rd.ai)) + '</button>' +
      '</div>';
    }

    return head + '<div class="chat-feed">' + msgs + '</div>' + actions;
  }

  function renderPostbox(state) {
    var m = state.activeMail;
    var whoHtml = m
      ? '<span class="app-head-identity">' + avatarHtml(m.from) + '<span class="app-title">' + esc(POL.t("mailTitle")) + ' · ' + esc(m.from) + '</span></span>'
      : '<span class="app-title">' + esc(POL.t("mailTitle")) + '</span>';
    var head = '<div class="app-header-bar">' + whoHtml + backBtnHtml() + '</div>';
    if (!m) return head + '<p class="muted">' + esc(POL.t("mailEmpty")) + '</p>';
    var erasing = state.tier <= 0;
    return head +
      '<div class="mail-card">' +
        '<div class="mail-meta"><strong>' + esc(POL.t("mailFrom")) + '</strong> ' + esc(m.from) + ' · <strong>' + esc(POL.t("mailSubject")) + '</strong> ' + esc(POL.pickText(m.subject)) + '</div>' +
        '<div>' + esc(POL.pickText(m.body)) + '</div>' +
      '</div>' +
      '<div class="typing-box' + (erasing ? " erasing" : "") + '">' + esc(erasing ? POL.t("mailErasing") : POL.pickText(state.tier >= 2 ? m.draft : m.draft_hedged)) + '</div>' +
      '<div class="flex-row">' +
        '<button type="button" class="px-btn primary" data-action="send-mail" data-val="own"' + (erasing ? " disabled" : "") + '>' + esc(POL.t("mailSendOwn")) + '</button>' +
        '<button type="button" class="px-btn" data-action="send-mail" data-val="hedged">' + esc(POL.t("mailSendHedged")) + '</button>' +
        '<button type="button" class="px-btn" data-action="send-mail" data-val="ai">' + esc(POL.t("mailSendAi")) + '</button>' +
      '</div>';
  }

  function renderMeeting(state) {
    var m = state.meeting;
    if (!m) return renderHub(state);
    var head = '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("meetTitle", { title: POL.pickText(m.title) })) + '</span><span class="scene-pill">' + esc(POL.t("meetSlide", { i: m.slideIdx + 1, n: m.slides.length })) + '</span></div>';
    if (m.finished) {
      return head +
        '<div class="mail-card">' + esc(m.endLine) + '</div>' +
        '<button type="button" class="px-btn primary" data-action="go-hub">' + esc(POL.t("meetFinish")) + '</button>';
    }
    var hasCrush = state.crush && m.cast.indexOf(state.crush.name) >= 0;
    var blinkListen = (m.cueShown && m.mode !== "listen") ? " blink-alert" : "";
    return head +
      '<div class="small-text mb-6">' + esc(POL.pickText(m.slides[m.slideIdx].caption)) + '</div>' +
      '<div class="flex-row">' +
        '<button type="button" class="px-btn' + (m.mode === "listen" ? " invert" : "") + blinkListen + '" data-action="meet-mode" data-val="listen">' + esc(POL.t("meetListen")) + '</button>' +
        (hasCrush ? '<button type="button" class="px-btn' + (m.mode === "watch" ? " primary" : "") + '" data-action="meet-mode" data-val="watch">' + esc(POL.t("meetWatch", { who: state.crush.first })) + '</button>' : '') +
        '<button type="button" class="px-btn" data-action="meet-mode" data-val="drift">' + esc(POL.t("meetDrift")) + '</button>' +
        '<button type="button" class="px-btn small" data-action="meet-next">' + esc(POL.t("meetNext")) + '</button>' +
      '</div>';
  }

  function renderDaydream(state) {
    var dd = state.daydream;
    if (!dd) return renderHub(state);
    var head = '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("daydreamTitle")) + '</span><span class="scene-pill hot">' + esc(POL.pickText(dd.title)) + '</span></div>';
    if (dd.outcome) {
      var outTxt = dd.outcome.repeat ? POL.t("daydreamRepeat") : POL.pickText(dd.outcome);
      return head +
        '<div class="mail-card"><em>' + esc(outTxt) + '</em></div>' +
        '<button type="button" class="px-btn primary" data-action="dd-close">' + esc(POL.t("daydreamClose")) + '</button>';
    }
    if (dd.repeat) {
      return head +
        '<div class="mail-card muted">' + esc(POL.t("daydreamRepeat")) + '</div>' +
        '<button type="button" class="px-btn" data-action="dd-close">' + esc(POL.t("daydreamClose")) + '</button>';
    }
    var choices = dd.def.choices.map(function (ch, idx) {
      return '<button type="button" class="choice-btn" data-action="dd-choose" data-val="' + idx + '">' + esc(POL.pickText(ch.label)) + '</button>';
    }).join("");
    return head + '<p class="mb-6"><em>' + esc(POL.pickText(dd.def.setup)) + '</em></p><div class="choice-stack">' + choices + '</div>';
  }

  function renderBrowser(state) {
    var tab = state.browserTab || "cartgrave";
    var tabs = ["cartgrave", "scentvault", "cliptok", "connectinn", "threadbare", "secondly"];
    var labels = {
      cartgrave: "tabCartgrave", scentvault: "tabScentvault", cliptok: "tabCliptok",
      connectinn: "tabConnectinn", threadbare: "tabThreadbare", secondly: "tabSecondly"
    };
    var tabBar = '<div class="browser-tabs">' + tabs.map(function (k) {
      return '<button type="button" class="px-btn small' + (k === tab ? " active-tab" : "") + '" data-action="br-tab" data-val="' + k + '">' + esc(POL.t(labels[k])) + '</button>';
    }).join("") + '</div>';

    var urlMap = {
      cartgrave: "http://cartgrave.shop/flash-deals",
      scentvault: "http://scentvault.co/it-list",
      cliptok: "http://cliptok.tv/for-you",
      connectinn: "http://connectinn.work/jobs",
      threadbare: "http://threadbare.net/" + POL.t("forumBoard"),
      secondly: "http://secondly.app/inbox"
    };

    var content = "";
    if (tab === "cartgrave") {
      content = '<div class="space-between mb-6 small-text"><span class="scene-pill hot">' + esc(POL.t("shopDealTimer", { s: Math.max(0, Math.ceil(state.cart.dealLeft)) })) + '</span><span>' + esc(POL.t("shopStock", { n: state.cart.stock })) + '</span></div>' +
        '<div class="shop-grid">' + POL.DATA.browser.cartgrave.map(function (it) {
          var bought = !!state.cart.bought[it.id];
          return '<div class="item-card' + (it.inCase ? " incase" : "") + '">' +
            '<div class="item-card-head">' + propThumbHtml(it.item, false) +
              '<div class="item-card-top"><strong>' + esc(POL.pickText(it.name)) + '</strong>' + (it.inCase ? '<span class="item-card-badge">' + esc(POL.t("shopInCase")) + '</span>' : '') + '</div>' +
            '</div>' +
            '<button type="button" class="px-btn small' + (bought ? "" : " primary") + '" data-action="buy-cart" data-val="' + it.id + '"' + (bought ? " disabled" : "") + '>' + esc(bought ? POL.t("shopBought") : POL.t("shopBuy", { p: it.price })) + '</button>' +
          '</div>';
        }).join("") + '</div>';
    } else if (tab === "scentvault") {
      content = '<div class="shop-grid">' + POL.DATA.browser.scentvault.map(function (it) {
        var bought = !!state.scentBought[it.id];
        return '<div class="item-card' + (it.isIt ? " incase" : "") + '">' +
          '<div class="item-card-head">' + propThumbHtml(it.item, false) +
            '<div class="item-card-top"><strong>' + esc(POL.pickText(it.name)) + '</strong>' + (it.isIt ? '<span class="item-card-badge">IT</span>' : '') + '</div>' +
          '</div>' +
          '<button type="button" class="px-btn small' + (bought ? "" : " primary") + '" data-action="buy-scent" data-val="' + it.id + '"' + (bought ? " disabled" : "") + '>' + esc(bought ? POL.t("shopBought") : POL.t("shopBuy", { p: it.price })) + '</button>' +
        '</div>';
      }).join("") + '</div>';
    } else if (tab === "cliptok") {
      content = '<div class="shop-grid">' + POL.DATA.browser.cliptok.map(function (cl, idx) {
        var seen = !!state.watchedClips[idx];
        return '<div class="item-card"><strong>' + esc(POL.pickText(cl.title)) + '</strong>' +
          '<button type="button" class="px-btn small" data-action="watch-clip" data-val="' + idx + '"' + (seen ? " disabled" : "") + '>' + esc(seen ? POL.t("clipWatched") : POL.t("clipWatch")) + '</button>' +
        '</div>';
      }).join("") + '</div>';
    } else if (tab === "connectinn") {
      var crushCard = "";
      if (state.crush) {
        var col = state.findColleague(state.crush.name);
        crushCard = '<div class="profile-card">' +
          '<div class="space-between"><strong>' + esc(col.name) + '</strong><span class="scene-pill hot">' + esc(POL.pickText(col.role)) + '</span></div>' +
          '<div class="small-text muted">' + esc(POL.pickText(col.headline)) + '</div>' +
          '<div class="profile-grid">' +
            '<div class="profile-sub"><h4>' + esc(POL.t("connLikes")) + '</h4>' + POL.pickText(col.likes).map(esc).join("<br>") + '</div>' +
            '<div class="profile-sub"><h4>' + esc(POL.t("connDislikes")) + '</h4>' + POL.pickText(col.dislikes).map(esc).join("<br>") + '</div>' +
          '</div>' +
          '<div class="mt-6"><button type="button" class="px-btn small primary" data-action="stalk-crush"' + (state.stalkedToday ? " disabled" : "") + '>' + esc(POL.t("connStalk")) + '</button></div>' +
        '</div>';
      }
      var ivHtml = "";
      if (state.activeOffer) {
        ivHtml = '<div class="mail-card"><strong>OFFER: ' + esc(state.activeOffer.company) + ' — ' + esc(POL.pickText(state.activeOffer.title)) + '</strong>' +
          '<div class="flex-row mt-6"><button type="button" class="px-btn primary" data-action="accept-offer">' + esc(POL.t("connAcceptOffer")) + '</button></div></div>';
      } else if (state.activeInterview) {
        var ivQs = (state.activeInterview.questions && state.activeInterview.questions.length)
          ? state.activeInterview.questions
          : POL.DATA.browser.interviewQs;
        var q = ivQs[state.activeInterview.qIdx] || ivQs[0];
        ivHtml = '<div class="mail-card"><strong>' + esc(POL.t("connInterviewTitle", { company: state.activeInterview.job.company })) + '</strong>' +
          '<p class="mb-6">' + esc(POL.pickText(q.q)) + '</p>' +
          '<div class="choice-row">' +
            '<button type="button" class="choice-btn" data-action="iv-ans" data-val="own"><span class="choice-tag">' + esc(POL.t("connOwnAns")) + '</span>' + esc(POL.pickText(q.own)) + '</button>' +
            '<button type="button" class="choice-btn" data-action="iv-ans" data-val="pol"><span class="choice-tag">' + esc(POL.t("connPolAns")) + '</span>' + esc(POL.pickText(q.pol)) + '</button>' +
          '</div></div>';
      }
      var jobsHtml = '<div class="shop-grid">' + POL.DATA.browser.jobs.map(function (j) {
        var app = state.applications.filter(function (a) { return a.job.id === j.id; })[0];
        return '<div class="item-card">' +
          '<div><strong>' + esc(POL.pickText(j.title)) + '</strong><div class="small-text muted">' + esc(j.company) + ' · ' + esc(j.pay) + '</div><div class="small-text">' + esc(POL.pickText(j.line)) + '</div></div>' +
          (app ? '<span class="scene-pill">' + esc(app.status) + '</span>' :
            '<div class="flex-row"><button type="button" class="px-btn small primary" data-action="apply-job" data-val="' + j.id + '|own">' + esc(POL.t("connApplyOwn")) + '</button>' +
            '<button type="button" class="px-btn small" data-action="apply-job" data-val="' + j.id + '|easy">' + esc(POL.t("connApplyEasy")) + '</button></div>') +
        '</div>';
      }).join("") + '</div>';
      content = crushCard + ivHtml + jobsHtml;
    } else if (tab === "threadbare") {
      var tbPosts = POL.DATA.browser.threadbare;
      var shown = [];
      if (state.forumIdx >= tbPosts.length) {
        for (var fi = state.forumIdx - 4; fi <= state.forumIdx; fi++) {
          shown.push(tbPosts[((fi % tbPosts.length) + tbPosts.length) % tbPosts.length]);
        }
      } else {
        var tbEnd = Math.min(tbPosts.length, Math.max(2, state.forumIdx + 1));
        var tbStart = Math.max(0, tbEnd - 5);
        shown = tbPosts.slice(tbStart, tbEnd);
      }
      content = '<div class="mail-card"><strong>' + esc(POL.t("forumBoard")) + '</strong>' +
        shown.map(function (p) { return '<p class="small-text">▸ ' + esc(POL.pickText(p)) + '</p>'; }).join("") +
        '</div><button type="button" class="px-btn primary" data-action="read-forum">' + esc(POL.t("forumRead")) + '</button>';
    } else if (tab === "secondly") {
      if (state.activeBuyer) {
        var ab = state.activeBuyer;
        var low = Math.max(2, Math.floor(ab.listing.price / 2));
        content = '<div class="mail-card"><strong>' + esc(ab.buyer.name) + '</strong><p>' + esc(POL.pickText(ab.buyer.q, { item: POL.pickText(ab.listing.nameObj), price: ab.listing.price, low: low })) + '</p></div>' +
          (ab.done ? '<p><strong>' + esc(ab.result) + '</strong></p><button type="button" class="px-btn small" data-action="close-buyer">OK</button>' :
            '<div class="choice-row">' +
              '<button type="button" class="choice-btn" data-action="ans-buyer" data-val="calm"><span class="choice-tag">' + esc(POL.t("secCalm")) + '</span>' + esc(POL.pickText(ab.buyer.calm, { price: ab.listing.price, low: low })) + '</button>' +
              '<button type="button" class="choice-btn" data-action="ans-buyer" data-val="fold"><span class="choice-tag">' + esc(POL.t("secFold")) + '</span>' + esc(POL.pickText(ab.buyer.fold, { price: ab.listing.price, low: low })) + '</button>' +
            '</div>');
      } else if (!state.listings.length) {
        content = '<p class="muted">' + esc(POL.t("secEmpty")) + '</p>';
      } else {
        content = '<div class="space-between mail-card"><span>' + esc(POL.pickText(state.listings[0].nameObj)) + ' · €' + state.listings[0].price + '</span><button type="button" class="px-btn small primary" data-action="open-buyer">' + esc(POL.lang === "en" ? "buyer message" : "vevő üzenete") + '</button></div>';
      }
    }

    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("hubBrowser")) + '</span>' + backBtnHtml() + '</div>' +
      tabBar + '<div class="browser-url"><span>' + esc(urlMap[tab]) + '</span><span>[OK]</span></div>' + content;
  }

  function renderHobby(state) {
    var head = '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("hubHobby")) + '</span>' + backBtnHtml() + '</div>';
    if (!state.hobby) return head + '<p class="muted">' + esc(POL.t("hobbyEmpty")) + '</p>';
    var def = state.getHobbyDef(state.hobby.id);
    var st = def.stages[state.hobby.stage];
    var pips = def.stages.map(function (s, idx) {
      var cls = idx < state.hobby.stage ? "done" : (idx === state.hobby.stage ? "curr" : "");
      return '<div class="stage-pip ' + cls + '">' + (idx + 1) + '</div>';
    }).join("");
    var needsGear = (state.hobby.stage === 1 && !state.hobby.gearBought);
    return head +
      '<div class="space-between"><strong>' + esc(POL.pickText(def.name)) + ' — ' + esc(POL.pickText(st.name)) + '</strong>' +
      (state.hobby.hers ? '<span class="scene-pill hot">' + esc(POL.t("condHobbyMine")) + '</span>' : '') + '</div>' +
      '<div class="stage-track">' + pips + '</div>' +
      (state.hobby.hers ? '<p class="small-text"><strong>' + esc(POL.t("hobbyMineBadge")) + '</strong></p>' : '') +
      '<div class="flex-row">' +
        '<button type="button" class="px-btn primary" data-action="hobby-small">' + esc(POL.t("hobbySmall")) + '</button>' +
        '<button type="button" class="px-btn" data-action="hobby-deep"' + (state.hobby.stage >= 4 ? " disabled" : "") + '>' +
          esc(needsGear ? POL.t("hobbyGear", { g: POL.pickText(def.gear.name), p: def.gear.price }) : POL.t("hobbyDeep")) +
        '</button>' +
      '</div>';
  }

  function renderHome(state) {
    var habits = Object.keys(state.habits).filter(function (k) { return state.habits[k] >= 2; }).length;
    var cards = POL.DATA.selfCare.map(function (a) {
      var used = state.careToday[a.id] >= a.perDay;
      return '<div class="item-card">' +
        '<div class="item-card-top"><strong>' + esc(POL.pickText(a.name)) + '</strong><span class="small-text muted">' + a.min + 'p' + (a.price ? " · €" + a.price : "") + '</span></div>' +
        '<div class="small-text muted">' + esc(state.habits[a.id] >= 2 ? POL.t("homeStreak", { n: state.habits[a.id] }) : (state.careToday[a.id] + "/" + a.perDay)) + '</div>' +
        '<button type="button" class="px-btn small' + (used ? "" : " primary") + '" data-action="do-care" data-val="' + a.id + '"' + (used ? " disabled" : "") + '>' + esc(used ? POL.t("homeDone") : "OK") + '</button>' +
      '</div>';
    }).join("");
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("homeTitle")) + '</span>' + backBtnHtml() + '</div>' +
      '<div class="shop-grid">' + cards + '</div>' +
      '<p class="small-text muted mt-6">' + esc(habits > 0 ? POL.t("condHabit") + ": " + habits : POL.t("homeEmptyHabit")) + '</p>';
  }

  function renderHeap(state) {
    var stLabel = {
      waiting: "stWaiting", shown: "stShown", crumb: "stCrumb",
      keepsake: "stKeepsake", gone: "stGone", stuff: "stStuff"
    };
    var rows = state.pile.map(function (p, idx) {
      var active = state.spotlightIndex === idx;
      return '<button type="button" class="repack-card' + (active ? " selected" : "") + '" data-action="spot-prop" data-val="' + idx + '">' +
        '<div class="repack-card-row">' + propThumbHtml(p.item, p.state === "gone") +
          '<div>' +
            '<div class="rc-state">' + esc(POL.t(stLabel[p.state] || "stStuff")) + (p.forName ? " · " + esc(p.forName) : "") + '</div>' +
            '<div><strong>' + esc(POL.pickText(p.nameObj)) + '</strong></div>' +
            (p.promiseObj ? '<div class="small-text muted">' + esc(POL.pickText(p.promiseObj)) + '</div>' : '') +
          '</div>' +
        '</div>' +
      '</button>';
    }).join("");
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("heapTitle")) + '</span>' + backBtnHtml() + '</div>' +
      '<p class="small-text muted mb-6">' + esc(POL.t("heapSpotHint")) + '</p>' +
      '<div class="repack-tray">' + rows + '</div>';
  }

  function renderStay(state) {
    var first = state.crush ? state.crush.first : "Hendrik";
    var asks = POL.DATA.stayLate.asks;
    var q = POL.pickText(state.stayAsk || asks[state.day % asks.length], { first: first });
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("stayTitle")) + ' · ' + esc(first) + '</span></div>' +
      '<div class="mail-card">' + esc(state.stayResult || q) + '</div>' +
      (state.stayResult
        ? '<button type="button" class="px-btn primary" data-action="stay-done">' + esc(POL.t("stayDone")) + '</button>'
        : '<div class="flex-row">' +
            '<button type="button" class="px-btn primary" data-action="stay-choose" data-val="yes">' + esc(POL.t("stayYes")) + '</button>' +
            '<button type="button" class="px-btn" data-action="stay-choose" data-val="no">' + esc(POL.t("stayNo")) + '</button>' +
          '</div>');
  }

  function renderLabyrinth(state) {
    var lab = state.lab;
    if (!lab) return renderHub(state);
    var isSent = lab.encounter && lab.encounter.type === "sentimental";
    var msg = lab.lastMsg ? POL.pickText(lab.lastMsg) : (isSent ? POL.pickText(lab.sentItem.text) : POL.t("labClear") + ": " + lab.trashCleared);
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("labTitle", { step: lab.step + 1 })) + '</span><button type="button" class="px-btn small" data-action="lab-skip">' + esc(POL.t("labToRepack")) + '</button></div>' +
      '<div class="mail-card">' + esc(msg) + '</div>' +
      (isSent
        ? '<div class="choice-row">' +
            '<button type="button" class="lab-key" data-action="lab-step" data-val="keep">' + esc(POL.t("labKeep")) + '</button>' +
            '<button type="button" class="lab-key action" data-action="lab-step" data-val="bin">' + esc(POL.t("labBin")) + '</button>' +
          '</div>'
        : '<div class="lab-pad">' +
            '<button type="button" class="lab-key" data-action="lab-step" data-val="left">' + esc(POL.t("labLeft")) + '</button>' +
            '<button type="button" class="lab-key action" data-action="lab-step" data-val="up">' + esc(POL.t("labUp")) + '</button>' +
            '<button type="button" class="lab-key" data-action="lab-step" data-val="right">' + esc(POL.t("labRight")) + '</button>' +
          '</div>');
  }

  function renderRepack(state) {
    var rp = state.repack;
    if (!rp) return renderHub(state);
    var cards = rp.items.map(function (it) {
      var sel = it.uid === rp.selectedUid;
      return '<button type="button" class="repack-card' + (sel ? " selected" : "") + '" data-action="rp-sel" data-val="' + it.uid + '">' +
        '<div class="repack-card-row">' + propThumbHtml(it.item, it.state === "gone") +
          '<div>' +
            '<div class="rc-state">' + esc(it.state) + (it.forName ? " · " + esc(it.forName) : "") + '</div>' +
            '<div><strong>' + esc(POL.pickText(it.nameObj)) + '</strong></div>' +
          '</div>' +
        '</div>' +
      '</button>';
    }).join("");
    var disabled = (!rp.selectedUid || rp.done >= rp.energy) ? " disabled" : "";
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("repackTitle")) + '</span><span class="scene-pill">' + rp.done + "/" + rp.energy + '</span></div>' +
      '<p class="small-text muted mb-6">' + esc(POL.t("repackSub", { e: rp.energy })) + '</p>' +
      (rp.lastLine ? '<div class="mail-card"><em>' + esc(rp.lastLine) + '</em></div>' : '') +
      '<div class="repack-tray">' + (cards || '<span class="muted small-text">—</span>') + '</div>' +
      '<div class="flex-row">' +
        '<button type="button" class="px-btn" data-action="rp-box" data-val="memory"' + disabled + '>' + esc(POL.t("repackMemory")) + '</button>' +
        '<button type="button" class="px-btn primary" data-action="rp-box" data-val="door"' + disabled + '>' + esc(POL.t("repackDoor")) + '</button>' +
        '<button type="button" class="px-btn" data-action="rp-box" data-val="resell"' + disabled + '>' + esc(POL.t("repackResell")) + '</button>' +
        '<button type="button" class="px-btn" data-action="rp-box" data-val="stay"' + disabled + '>' + esc(POL.t("repackStay")) + '</button>' +
        '<button type="button" class="px-btn invert" data-action="rp-finish">' + esc(POL.t("repackDone")) + '</button>' +
      '</div>';
  }

  function renderSummary(state) {
    var sm = state.lastSummary || { day: state.day, restored: 0, debt: 0, heapCount: state.pile.length };
    return '<div class="app-header-bar"><span class="app-title">' + esc(POL.t("summaryTitle", { day: sm.day })) + '</span></div>' +
      '<div class="mail-card">' +
        '<div class="space-between"><span>' + esc(POL.t("summarySleep")) + '</span><strong>+' + sm.restored + '</strong></div>' +
        '<div class="space-between"><span>' + esc(POL.t("summaryDebt")) + '</span><strong>-' + sm.debt + '</strong></div>' +
        '<div class="space-between"><span>' + esc(POL.t("endingStatsHeap")) + '</span><strong>' + sm.heapCount + '</strong></div>' +
      '</div>' +
      '<button type="button" class="px-btn primary" data-action="next-morning">' + esc(sm.day >= 14 ? POL.t("summaryFinishRun") : POL.t("summaryNextDay")) + '</button>';
  }

  function renderApp(state) {
    switch (state.view) {
      case "ping": return renderPing(state);
      case "postbox": return renderPostbox(state);
      case "meeting": return renderMeeting(state);
      case "daydream": return renderDaydream(state);
      case "browser": return renderBrowser(state);
      case "hobby": return renderHobby(state);
      case "home": return renderHome(state);
      case "heap": return renderHeap(state);
      case "stay": return renderStay(state);
      case "labyrinth": return renderLabyrinth(state);
      case "repack": return renderRepack(state);
      case "summary": return renderSummary(state);
      default: return renderHub(state);
    }
  }

  function renderConditions(state) {
    var tags = [];
    if (state.greyGap) {
      tags.push('<div class="cond-tag grey"><span>' + esc(POL.t("condGrey")) + '</span><small>' + esc(POL.t("condGreySub")) + '</small></div>');
    }
    if (state.crush) {
      tags.push('<div class="cond-tag alert"><span>' + esc(state.crush.name) + '</span><small>' + esc(POL.t("condCrushSub", { h: Math.round(state.crush.heat) })) + '</small></div>');
    }
    var waitN = state.pile.filter(function (p) { return p.state === "waiting"; }).length;
    if (waitN > 0) {
      tags.push('<div class="cond-tag alert"><span>' + esc(POL.t("condPropsWait")) + '</span><small>' + esc(POL.t("condPropsWaitSub", { n: waitN })) + '</small></div>');
    }
    if (state.doubt > 0) {
      tags.push('<div class="cond-tag"><span>' + esc(POL.t("condDoubt")) + '</span><small>×' + state.doubt + '</small></div>');
    }
    var habN = Object.keys(state.habits).filter(function (k) { return state.habits[k] >= 2; }).length;
    if (habN > 0) {
      tags.push('<div class="cond-tag"><span>' + esc(POL.t("condHabit")) + '</span><small>' + habN + '</small></div>');
    }
    if (state.cash < 0) {
      tags.push('<div class="cond-tag alert"><span>' + esc(POL.t("condOverdraft")) + '</span><small>€' + Math.round(state.cash) + '</small></div>');
    }
    if (state.stats.missedDecisions > 0) {
      tags.push('<div class="cond-tag"><span>' + esc(POL.t("condMissed")) + '</span><small>×' + state.stats.missedDecisions + '</small></div>');
    }
    if (state.hobby && state.hobby.hers) {
      tags.push('<div class="cond-tag"><span>' + esc(POL.t("condHobbyMine")) + '</span><small>✓</small></div>');
    }
    if (!tags.length) return '<div class="small-text muted">' + esc(POL.t("condNone")) + '</div>';
    return tags.join("");
  }

  function renderHeapChips(state) {
    if (!state.pile.length) return '<div class="small-text muted">' + esc(POL.t("heapEmpty")) + '</div>';
    return state.pile.map(function (p, idx) {
      var cls = p.state === "waiting" ? "waiting" : (p.state === "crumb" || p.state === "keepsake" ? "crumb" : (p.state === "gone" ? "gone" : ""));
      return '<button type="button" class="heap-chip ' + cls + '" data-action="spot-prop" data-val="' + idx + '">' + esc(POL.pickText(p.nameObj)) + '</button>';
    }).join("");
  }

  function renderEndingCard(state) {
    var def = POL.DATA.endings[state.ending] || POL.DATA.endings.enough;
    var ppl = state.peopleHistory.length ? state.peopleHistory.join(" → ") : POL.t("endingNobody");
    var kept = POL.pickText(state.getLongestKeptProp());
    return (
      '<div class="os-win-titlebar accent-bar"><span class="win-title-text">' + esc(POL.pickText(def.title)) + '</span></div>' +
      '<div class="ending-canvas-wrap"><canvas id="ending-canvas" width="440" height="236"></canvas></div>' +
      '<div class="os-win-body">' +
        '<p><strong>' + esc(POL.pickText(def.image)) + '</strong></p>' +
        '<p class="muted">' + esc(POL.pickText(def.epilogue)) + '</p>' +
        '<div class="mail-card">' +
          '<div class="space-between"><span>' + esc(POL.t("endingPeople")) + '</span><strong>' + esc(ppl) + '</strong></div>' +
          '<div class="space-between"><span>' + esc(POL.t("endingKeptProp")) + '</span><strong>' + esc(kept) + '</strong></div>' +
          '<div class="space-between"><span>' + esc(POL.t("endingStatsDays")) + '</span><strong>' + state.day + '</strong></div>' +
          '<div class="space-between"><span>' + esc(POL.t("endingStatsProps")) + ' / ' + esc(POL.t("endingStatsCrumbs")) + '</span><strong>' + state.stats.propsBought + ' / ' + state.stats.crumbs + '</strong></div>' +
          '<div class="space-between"><span>' + esc(POL.t("endingStatsSelf")) + ' / ' + esc(POL.t("endingStatsAi")) + '</span><strong>' + state.stats.selfReplies + ' / ' + state.stats.aiReplies + '</strong></div>' +
          '<div class="space-between"><span>' + esc(POL.t("endingStatsHeap")) + '</span><strong>' + state.pile.length + '</strong></div>' +
        '</div>' +
        '<button type="button" class="px-btn primary" data-action="restart-run">' + esc(POL.t("endingReplay")) + '</button>' +
      '</div>'
    );
  }

  // ============================================================
  // CASCADING WIN95 ERROR POPUPS (Ref 3: pasted_3.png homage)
  // ============================================================
  var popupCount = 0;

  function spawnPopup(def, opts) {
    opts = opts || {};
    var layer = document.getElementById("popup-layer");
    if (!layer) return;
    popupCount++;
    var idx = popupCount;
    var vw = window.innerWidth || 960;
    var vh = window.innerHeight || 640;
    var w = def.kind === "skull" ? 248 : 224;
    var h = def.kind === "skull" ? 200 : 112;
    var left = typeof opts.x === "number" ? opts.x : Math.max(12, Math.min(vw - w - 16, 40 + ((idx * 47) % Math.max(120, vw - w - 60))));
    var top = typeof opts.y === "number" ? opts.y : Math.max(40, Math.min(vh - h - 20, 62 + ((idx * 37) % Math.max(120, vh - h - 100))));

    var el = document.createElement("div");
    el.className = "err-popup " + def.kind;
    el.style.left = left + "px";
    el.style.top = top + "px";
    el.style.zIndex = String(800 + (idx % 100));
    el._polDef = def;

    var bodyInner = def.kind === "skull"
      ? '<canvas class="err-skull-canvas" width="96" height="96"></canvas><div class="err-msg">' + esc(POL.pickText(def.text)) + '</div>'
      : '<div class="err-msg">' + esc(POL.pickText(def.text)) + '</div>';

    var btns = '<button type="button" class="err-btn" data-pop="a">' + esc(POL.pickText(def.btnA)) + '</button>' +
      (def.btnB ? '<button type="button" class="err-btn" data-pop="b">' + esc(POL.pickText(def.btnB)) + '</button>' : '');

    el.innerHTML =
      '<div class="err-bar"><span>' + esc(def.title) + '</span><button type="button" class="err-x" data-pop="x">X</button></div>' +
      '<div class="err-body">' + bodyInner + '<div class="err-btns">' + btns + '</div></div>';

    layer.appendChild(el);
    if (def.kind === "skull") {
      POL.PixelArt.drawSkullPopup(el.querySelector(".err-skull-canvas"));
    }
    POL.Audio.play("error");

    var spawnedTwin = false;
    el.addEventListener("click", function (ev) {
      var role = ev.target && ev.target.getAttribute("data-pop");
      if (!role) return;
      if (def.cheeky && role === "a" && !spawnedTwin && !opts.isTwin) {
        spawnedTwin = true;
        spawnPopup(POL.DATA.errorPopups[0], { x: Math.min(vw - 230, left + 28), y: Math.min(vh - 130, top + 28), isTwin: true });
        return;
      }
      el.remove();
      POL.Audio.play("click");
    });
  }

  function refreshPopups() {
    var layer = document.getElementById("popup-layer");
    if (!layer) return;
    var nodes = layer.querySelectorAll(".err-popup");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var def = el._polDef;
      if (!def) continue;
      var msgEl = el.querySelector(".err-msg");
      if (msgEl) msgEl.textContent = POL.pickText(def.text);
      var btnA = el.querySelector('[data-pop="a"]');
      if (btnA) btnA.textContent = POL.pickText(def.btnA);
      var btnB = el.querySelector('[data-pop="b"]');
      if (btnB && def.btnB) btnB.textContent = POL.pickText(def.btnB);
    }
  }

  function spawnPopupCascade() {
    var list = POL.DATA.errorPopups;
    var count = 5;
    for (var i = 0; i < count; i++) {
      (function (idx) {
        setTimeout(function () {
          spawnPopup(list[(popupCount + idx) % list.length], {
            x: Math.min((window.innerWidth || 960) - 255, 60 + idx * 54),
            y: Math.min((window.innerHeight || 640) - 210, 74 + idx * 36)
          });
        }, idx * 140);
      })(i);
    }
  }

  function clearPopups() {
    var layer = document.getElementById("popup-layer");
    if (layer) layer.innerHTML = "";
  }

  function renderDesktopIcons(state) {
    var readyEvening = state.clockMin >= 960;
    var items = [
      { id: "ping", action: "open-ping", label: POL.t("hubPing"), alert: !!state.pendingPing, active: state.view === "ping" },
      { id: "mail", action: "open-mail", label: POL.t("hubPostbox"), alert: !!state.pendingMail, active: state.view === "postbox" },
      { id: "meeting", action: "open-meeting", label: POL.t("hubMeeting"), alert: !!state.pendingMeeting, active: state.view === "meeting" },
      { id: "browser", action: "open-browser", label: POL.t("hubBrowser"), alert: false, active: state.view === "browser" },
      { id: "hobby", action: "open-hobby", label: POL.t("hubHobby"), alert: false, active: state.view === "hobby" },
      { id: "home", action: "open-home", label: POL.t("hubHome"), alert: false, active: state.view === "home" },
      { id: "heap", action: "open-heap", label: POL.t("hubHeap"), alert: false, active: state.view === "heap" },
      readyEvening
        ? { id: "evening", action: "start-evening", label: POL.lang === "en" ? "NIGHT" : "ESTE", alert: true, active: state.view === "stay" || state.view === "labyrinth" || state.view === "repack" }
        : { id: "next", action: "pass-time", label: POL.lang === "en" ? "+45M" : "+45P", alert: false, active: false }
    ];
    return items.map(function (it) {
      var cls = "desk-icon" + (it.active ? " active" : (it.alert ? " has-alert" : ""));
      return '<button type="button" class="' + cls + '" data-action="' + it.action + '">' +
        (it.alert ? '<span class="alert-dot"></span>' : '') +
        iconHtml(it.id) +
        '<span>' + esc(it.label) + '</span>' +
      '</button>';
    }).join("");
  }

  function renderDossier(state) {
    if (state.crush) {
      var col = state.findColleague(state.crush.name) || { role: "" };
      var word = state.crush.seedWord || (POL.lang === "en" ? "nice" : "kedves");
      return '<div class="dossier-card">' +
        '<canvas id="crush-canvas" width="68" height="56"></canvas>' +
        '<div class="dossier-meta">' +
          '<strong>' + esc(state.crush.name) + '</strong>' +
          '<span class="muted">' + esc(POL.pickText(col.role)) + '</span>' +
          '<span class="scene-pill hot">' + esc(POL.t("condCrushSub", { h: Math.round(state.crush.heat) })) + '</span>' +
          '<span class="small-text muted">' + esc(POL.t("dossierQuote")) + '</span>' +
          '<span class="dossier-quote">„' + esc(word) + '”</span>' +
        '</div>' +
      '</div>';
    }
    var memoTier = state.greyGap ? "grey" : (state.tier <= 1 ? "wired" : "calm");
    var memoPool = POL.DATA && POL.DATA.memos && POL.DATA.memos[memoTier];
    var memoTxt = (memoPool && memoPool.length)
      ? POL.pickText(memoPool[(Math.max(1, state.day) - 1) % memoPool.length])
      : POL.t(state.greyGap ? "memoGrey" : (state.tier <= 1 ? "memoHeat" : "memoEmpty"));
    return '<div class="sticky-memo">' + esc(memoTxt) + '</div>';
  }

  function renderCalendar(state) {
    var cells = [];
    for (var d = 1; d <= 14; d++) {
      var cls = "cal-cell" + (d < state.day ? " past" : (d === state.day ? " today" : "")) + (d === 8 ? " monday" : "");
      cells.push('<div class="' + cls + '">' + (d === 8 ? "8★" : d) + '</div>');
    }
    return '<div class="cal-grid">' + cells.join("") + '</div>' +
      '<div class="cal-legend"><span>' + esc(POL.t("statDay")) + ' ' + state.day + '/14</span><span>' + esc(POL.t("calDayHint")) + '</span></div>';
  }

  function renderTaskbarSwatches() {
    var list = POL.SWATCH_PALETTES || ["vermilion", "bone_crimson", "cobalt_crash", "amber_lcd", "ghostline", "nocturne"];
    var autoSel = POL.paletteMode === "auto" ? " selected" : "";
    var btns = ['<button type="button" class="swatch-btn' + autoSel + '" data-palette-pick="auto" title="AUTO" style="background:var(--surface);color:var(--ink);">A</button>'];
    list.forEach(function (id) {
      var p = POL.PALETTES[id];
      var sel = POL.paletteMode === id ? " selected" : "";
      var chipBg = id === "amber_lcd" ? p.paper
        : (id === "ghostline" ? "linear-gradient(135deg,#f4f3ec 50%,#101012 50%)"
        : (id === "nocturne" ? "linear-gradient(135deg,#16151d 55%,#ff4136 55%)" : p.accent));
      btns.push(
        '<button type="button" class="swatch-btn' + sel + '" data-palette-pick="' + id + '" title="' + esc(POL.SWATCH_LABELS[id] || id) + '" style="background:' + chipBg + ';border-color:' + p.ink + ';"></button>'
      );
    });
    return btns.join("");
  }

  POL.UI = {
    esc: esc,
    renderApp: renderApp,
    renderConditions: renderConditions,
    renderHeapChips: renderHeapChips,
    renderEndingCard: renderEndingCard,
    renderDesktopIcons: renderDesktopIcons,
    renderDossier: renderDossier,
    renderCalendar: renderCalendar,
    renderTaskbarSwatches: renderTaskbarSwatches,
    spawnPopup: spawnPopup,
    spawnPopupCascade: spawnPopupCascade,
    refreshPopups: refreshPopups,
    clearPopups: clearPopups
  };
})();
