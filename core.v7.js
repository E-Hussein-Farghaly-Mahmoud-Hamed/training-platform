/* منصة التدريب — النواة v7: أدوات، تخزين، تحميل بيانات JSON، أيقونات، الهيكل العام، الرئيسية */
window.TP = (function () {
  "use strict";
  var TP = {};
  TP.pages = {};

  /* ---------- أدوات عامة ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function qs(n) { try { return new URLSearchParams(location.search).get(n) || ""; } catch (e) { return ""; } }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtTime(s) { s = Math.max(0, s | 0); var m = (s / 60) | 0; return pad(m) + ":" + pad(s % 60); }
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString("ar-EG-u-nu-latn", { day: "2-digit", month: "short" }) + " · " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function fmtDateLong(ts) { return new Date(ts).toLocaleDateString("ar-EG-u-nu-latn", { year: "numeric", month: "long", day: "numeric" }); }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayKey() { return dayKey(Date.now()); }
  function dayNum() { return Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000); }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه")
      .replace(/\s+/g, " ").trim();
  }
  function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }
  function countTo(el, to, dur) {
    if (!el) return;
    var start = performance.now(), from = 0;
    function step(t) {
      var k = clamp((t - start) / (dur || 600), 0, 1);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { el.textContent = to.toLocaleString("en-US"); }, 1200);
  }

  /* ---------- تخزين ---------- */
  var K = { theme: "train.theme", attempts: "train.v7.attempts", bm: "train.v7.bookmarks", cards: "train.v7.cards", plan: "train.v7.plan" };
  function lsGet(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var MAX_ATTEMPTS = 200;

  function attempts() { return lsGet(K.attempts, []); }
  function saveAttempt(a) { var l = attempts(); l.unshift(a); lsSet(K.attempts, l.slice(0, MAX_ATTEMPTS)); }
  function attemptById(id) { return attempts().filter(function (a) { return a.id === id; })[0] || null; }
  function attemptsOf(s, m) {
    return attempts().filter(function (a) { return (!s || a.s === s) && (!m || a.m === m); });
  }
  function bestOf(s, m) {
    var l = attemptsOf(s, m).map(function (a) { return a.pct; });
    return l.length ? Math.max.apply(null, l) : null;
  }
  function bookmarks() { return lsGet(K.bm, []); }
  function isBookmarked(s, m, i) {
    return bookmarks().some(function (b) { return b.s === s && b.m === m && b.i === i; });
  }
  function toggleBookmark(s, m, i) {
    var l = bookmarks(), hit = -1;
    l.forEach(function (b, k) { if (b.s === s && b.m === m && b.i === i) hit = k; });
    if (hit >= 0) l.splice(hit, 1); else l.unshift({ s: s, m: m, i: i, ts: Date.now() });
    lsSet(K.bm, l);
    return hit < 0;
  }
  function cardState() { return lsGet(K.cards, {}); }
  function setCardState(bank, idx, v) {
    var all = cardState();
    if (!all[bank]) all[bank] = {};
    if (v) all[bank][idx] = v; else delete all[bank][idx];
    lsSet(K.cards, all);
  }
  function planDone() { return lsGet(K.plan, {}); }
  function markPlanDay(day) { var d = planDone(); d[day] = Date.now(); lsSet(K.plan, d); }

  function stats() {
    var l = attempts(), answered = 0, correct = 0, byDay = {}, bySec = {};
    l.forEach(function (a) {
      answered += a.total; correct += a.correct;
      var dk = dayKey(a.ts); byDay[dk] = byDay[dk] || { n: 0, c: 0, q: 0 };
      byDay[dk].n++; byDay[dk].c += a.correct; byDay[dk].q += a.total;
      bySec[a.s] = bySec[a.s] || { n: 0, c: 0, q: 0 };
      bySec[a.s].n++; bySec[a.s].c += a.correct; bySec[a.s].q += a.total;
    });
    var streak = 0, d = new Date();
    for (;;) {
      var k = dayKey(d.getTime());
      if (byDay[k]) { streak++; d.setDate(d.getDate() - 1); } else if (streak === 0 && k === todayKey()) { d.setDate(d.getDate() - 1); } else break;
    }
    return { n: l.length, answered: answered, correct: correct, acc: pct(correct, answered), byDay: byDay, bySec: bySec, streak: streak, last: l[0] || null };
  }
  function masteryOf(secId, totalQ) {
    var s = stats().bySec[secId];
    if (!s || !totalQ) return 0;
    var coverage = clamp(s.q / totalQ, 0, 1), acc = s.c / Math.max(1, s.q);
    return Math.round(coverage * acc * 100);
  }

  /* ---------- بيانات ---------- */
  var cache = {};
  function loadJSON(path) {
    if (cache[path]) return cache[path];
    cache[path] = fetch(path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("تعذّر تحميل " + path + " (" + r.status + ")");
      return r.json();
    }).catch(function (e) { delete cache[path]; throw e; });
    return cache[path];
  }
  function index() { return loadJSON("index.json"); }
  function secMeta(id) {
    return index().then(function (ix) {
      return ix.sections.filter(function (s) { return s.id === id; })[0] || null;
    });
  }
  function section(id) {
    return secMeta(id).then(function (m) {
      if (!m) throw new Error("قسم غير معروف: " + id);
      if (m.status !== "live" || !m.file) throw new Error("هذا القسم لم يُنشر بعد");
      return loadJSON(m.file);
    });
  }
  function glossary() { return loadJSON("glossary.json"); }
  function cards() { return loadJSON("cards.json"); }
  function plan() { return loadJSON("plan.json"); }
  function articles() { return loadJSON("articles.json"); }
  function liveSections(ix) { return ix.sections.filter(function (s) { return s.status === "live"; }); }
  function totalQ(ix) { return liveSections(ix).reduce(function (n, s) { return n + (s.questions || 0); }, 0); }
  function totalModels(ix) { return liveSections(ix).reduce(function (n, s) { return n + (s.models || 0); }, 0); }
  function findModel(sec, mid) {
    if (!sec) return null;
    return sec.models.filter(function (m) { return m.id === mid; })[0] || null;
  }

  /* ---------- أيقونات ---------- */
  var IC = {
    home: '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><path d="M20.5 20.5 16.6 16.6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    cards: '<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4"/>',
    sheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a15 15 0 0 1 0 19 15 15 0 0 1 0-19"/>',
    chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V13M12 13l-5.4 4M12 13l5.4 4"/>',
    bolt: '<path d="M13 2 3 14h8l-1 8 10-12h-8z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    plane: '<path d="M2.5 13.5 21 4l-4 9.5-4 1.5-2 5-2-4.5-4.5-1z"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    tasks: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
    money: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l4 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8a5 5 0 0 1 0 8"/>',
    headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="4" height="6" rx="2"/><rect x="18" y="14" width="4" height="6" rx="2"/>',
    sparkles: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    letters: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    flame: '<path d="M12 2c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z"/>',
    print: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/>',
    arrow: '<path d="M15 18l-6-6 6-6"/>',
    left: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    play: '<path d="M6 3l14 9-14 9z"/>',
    refresh: '<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    doc: '<path d="M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    truck: '<path d="M1 4h13v11H1z"/><path d="M14 8h4l3 3v4h-7z"/><circle cx="5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.5a3 3 0 0 1 0 5.8M17.5 20a6 6 0 0 0-2-4.5"/>',
    vest: '<path d="M8 3 4 5v6c0 4 4 7 8 9 4-2 8-5 8-9V5l-4-2-2 3h-4z"/><path d="M12 8v8"/>'
  };
  function icon(n, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.grid) + "</svg>";
  }

  /* ---------- الثيم والهيكل ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var b = $("#themeBtn");
    if (b) { b.innerHTML = icon(t === "dark" ? "sun" : "moon"); b.setAttribute("aria-label", t === "dark" ? "الوضع النهاري" : "الوضع الليلي"); }
  }
  function initTheme() {
    var t = "light";
    try { var raw = localStorage.getItem(K.theme); t = raw ? JSON.parse(raw) : (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) {}
    applyTheme(t);
  }
  function toggleTheme() {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    lsSet(K.theme, t); applyTheme(t);
  }

  var NAV = [
    { href: "index.html", label: "الرئيسية", icon: "home", key: "home" },
    { href: "sections.html", label: "الأقسام", icon: "grid", key: "sections" },
    { href: "glossary.html", label: "القاموس", icon: "book", key: "glossary" },
    { href: "cards.html", label: "البطاقات", icon: "cards", key: "cards" },
    { href: "articles.html", label: "المقالات", icon: "file", key: "articles" },
    { href: "plan.html", label: "الخطة", icon: "calendar", key: "plan" }
  ];
  function chrome() {
    var page = document.body.getAttribute("data-page") || "";
    var h = $("#chrome");
    if (!h) return;
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.key === page ? ' class="on"' : "") + '>' + n.label + "</a>";
    }).join("");
    h.innerHTML =
      '<header class="app"><div class="wrap head">' +
        '<a class="logo" href="index.html"><span class="mark">' + icon("target") + '</span>' +
          '<span>منصة التدريب<small>اختبارات · قاموس · بطاقات · خطة</small></span></a>' +
        '<nav class="main">' + links + "</nav>" +
        '<div class="headtools">' +
          '<form class="searchmini" action="search.html" role="search">' + icon("search") +
            '<input name="q" type="search" placeholder="ابحث فى المنصة…" aria-label="بحث"></form>' +
          '<a class="iconbtn" href="bookmarks.html" aria-label="المحفوظات" title="المحفوظات">' + icon("bookmark") + "</a>" +
          '<button class="iconbtn" id="themeBtn" type="button" aria-label="تبديل الوضع"></button>' +
        "</div></div></header>" +
      '<nav class="bottomnav" aria-label="تنقّل سريع">' +
        '<a href="index.html"' + (page === "home" ? ' class="on"' : "") + ">" + icon("home") + "<span>الرئيسية</span></a>" +
        '<a href="sections.html"' + (page === "sections" || page === "section" ? ' class="on"' : "") + ">" + icon("grid") + "<span>الأقسام</span></a>" +
        '<a href="search.html"' + (page === "search" ? ' class="on"' : "") + ">" + icon("search") + "<span>بحث</span></a>" +
        '<a href="bookmarks.html"' + (page === "bookmarks" ? ' class="on"' : "") + ">" + icon("bookmark") + "<span>المحفوظات</span></a>" +
        '<a href="plan.html"' + (page === "plan" ? ' class="on"' : "") + ">" + icon("calendar") + "<span>الخطة</span></a>" +
      "</nav>";
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    var tb = $("#themeBtn"); if (tb) tb.onclick = toggleTheme;
  }
  function foot() {
    var f = $("#foot");
    if (!f) return;
    f.innerHTML = '<div class="wrap between" style="flex-wrap:wrap;gap:10px">' +
      '<span>منصة التدريب — كل سؤال بمصدر موثّق. الإصدار 7</span>' +
      '<span class="row" style="gap:14px"><a href="sections.html">الأقسام</a><a href="glossary.html">القاموس</a><a href="plan.html">الخطة</a></span>' +
      "</div>";
  }
  function head(title, desc) {
    if (title) document.title = title;
    var m = $('meta[name="description"]');
    if (m && desc) m.setAttribute("content", desc);
  }
  function setHTML(html) { var r = $("#root"); if (r) r.innerHTML = html; }
  function loading(msg) { setHTML('<div class="card pad-lg center muted" style="margin:40px auto;max-width:520px">' + esc(msg || "جارٍ التحميل…") + "</div>"); }
  function fail(e) {
    setHTML('<div class="card pad-lg" style="margin:40px auto;max-width:640px"><h2>تعذّر تحميل الصفحة</h2><p class="muted">' + esc(e && e.message ? e.message : e) + '</p><p><a class="btn" href="index.html">العودة للرئيسية</a></p></div>');
  }

  /* ---------- قطع واجهة مشتركة ---------- */
  function pill(text, kind) { return '<span class="chip ' + (kind || "") + '">' + esc(text) + "</span>"; }
  function bar(p, cls) { return '<div class="bar ' + (cls || "") + '"><i style="width:' + clamp(p, 0, 100) + '%"></i></div>'; }
  function secCard(s, st) {
    var live = s.status === "live";
    var m = live ? masteryOf(s.id, s.questions) : 0;
    return '<a class="card hover seccard' + (live ? "" : " soon") + '" href="' + (live ? "section.html?s=" + encodeURIComponent(s.id) : "sections.html#soon") + '">' +
      '<div class="between"><span class="secicon">' + icon(s.icon || "grid") + "</span>" +
        (live ? '<span class="chip grey num">' + (s.questions || 0) + " سؤالًا</span>" : '<span class="chip warn">قريبًا</span>') + "</div>" +
      '<h3>' + esc(s.title) + "</h3>" +
      '<div class="small muted latin">' + esc(s.titleEn || "") + "</div>" +
      '<p class="small">' + esc(s.desc || "") + "</p>" +
      (live ? '<div class="mastery"><div class="between small muted"><span>إتقانك</span><span class="num">' + m + '%</span></div>' + bar(m) + "</div>" +
        '<div class="between small muted" style="margin-top:10px"><span class="num">' + (s.models || 0) + " نموذجًا</span><span class=\"row\" style=\"gap:4px\">ادخل " + icon("arrow", "ic14") + "</span></div>"
        : '<div class="small muted" style="margin-top:10px">' + (s.models || 0) + " نموذجًا — يُنشر بعد مراجعة مصادره</div>") +
      "</a>";
  }

  /* ---------- الرئيسية ---------- */
  TP.pages.home = function () {
    head("منصة التدريب — اختبارات مجابة بالشرح والمصدر");
    var st = stats();
    index().then(function (ix) {
      var live = liveSections(ix), nq = totalQ(ix), nm = totalModels(ix);
      var last = st.last;
      var html =
        '<section class="hero"><div class="hero-grid">' +
          "<div>" +
            '<span class="pill light">' + live.length + " قسمًا متاحًا · " + nq + " سؤالًا موثّقًا</span>" +
            "<h1>تدرّب على الاختبارات الحقيقية، واعرف سبب كل إجابة</h1>" +
            "<p>أسئلة اختيار من متعدد بمصدر مكتوب، نتيجة فورية، مراجعة كل سؤال، قاموس مصطلحات، بطاقات مراجعة، وخطة تدريب سبعة أيام.</p>" +
            '<form class="herosearch" action="search.html" role="search">' + icon("search") +
              '<input name="q" type="search" placeholder="ابحث فى كل الأسئلة والمصطلحات والمقالات…" aria-label="بحث شامل"><button type="submit">بحث</button></form>' +
            '<div class="row" style="margin-top:16px;flex-wrap:wrap">' +
              '<a class="btn white" href="exam.html?s=all&amp;m=__all">' + icon("play", "ic16") + " اختبار شامل 20 سؤالًا</a>" +
              '<a class="btn outline-white" href="sections.html">تصفح الأقسام</a></div>' +
            '<div class="hero-stats">' +
              '<div><b class="num">' + nq + '</b><span>سؤالًا مجابًا بالشرح</span></div>' +
              '<div><b class="num">' + nm + '</b><span>نموذج اختبار</span></div>' +
              '<div><b class="num">' + live.length + '</b><span>قسمًا متاحًا</span></div>' +
            "</div>" +
          "</div>" +
          '<div class="hero-visual">' + heroSVG() + "</div>" +
        "</div></section>" +

        '<div class="grid g2" style="margin-top:18px">' +
          '<div class="card">' +
            '<div class="between"><h3>' + (last ? "تابع من حيث توقفت" : "ابدأ من هنا") + "</h3>" + icon("clock", "ic18 muted") + "</div>" +
            (last
              ? '<p class="small muted" style="margin-top:6px">آخر محاولة: ' + esc(last.title || "") + " — " + last.pct + "% (" + fmtDate(last.ts) + ")</p>" +
                '<div class="row" style="margin-top:12px;flex-wrap:wrap"><a class="btn" href="result.html?a=' + encodeURIComponent(last.id) + '">راجع النتيجة</a>' +
                '<a class="btn ghost" href="exam.html?s=' + encodeURIComponent(last.s) + "&amp;m=" + encodeURIComponent(last.m) + '">أعد المحاولة</a></div>'
              : '<p class="small muted" style="margin-top:6px">لا توجد محاولات بعد. اختبار قصير من 10 أسئلة يكفي لتظهر إحصاءاتك.</p>' +
                '<div class="row" style="margin-top:12px;flex-wrap:wrap"><a class="btn" href="section.html?s=' + (live[0] ? live[0].id : "cns") + '">ابدأ بأول قسم</a>' +
                '<a class="btn ghost" href="plan.html">شاهد خطة 7 أيام</a></div>') +
          "</div>" +
          '<div class="card" id="qod"><div class="between"><h3>سؤال اليوم</h3>' + icon("sparkles", "ic18 muted") + '</div><p class="small muted">جارٍ التحميل…</p></div>' +
        "</div>" +

        '<div class="sechead"><h2>الأقسام</h2><a class="link" href="sections.html">كل الأقسام (' + live.length + ")</a></div>" +
        '<div class="grid auto secgrid">' + live.map(function (s) { return secCard(s); }).join("") + "</div>" +

        '<div class="grid g3" style="margin-top:18px">' +
          '<div class="card" id="planCard"><div class="between"><h3>خطة التدريب</h3><a class="link small" href="plan.html">كل الأيام</a></div><p class="small muted">جارٍ التحميل…</p></div>' +
          '<div class="card" id="glossCard"><div class="between"><h3>مصطلح اليوم</h3><a class="link small" href="glossary.html">القاموس</a></div><p class="small muted">جارٍ التحميل…</p></div>' +
          '<div class="card" id="aodCard"><div class="between"><h3>مقال اليوم</h3><a class="link small" href="articles.html">المقالات</a></div><p class="small muted">جارٍ التحميل…</p></div>' +
        "</div>" +

        '<div class="sechead"><h2>مقالات مختارة</h2><a class="link" href="articles.html">كل المقالات</a></div>' +
        '<div class="grid auto" id="artRow"><div class="card muted small">جارٍ التحميل…</div></div>' +

        '<div class="sechead"><h2>إحصاءاتك</h2><span class="small muted">تُحفظ على جهازك</span></div>' +
        '<div class="grid g3">' +
          statTile("محاولات", st.n, "clock") + statTile("أسئلة أجبتها", st.answered, "tasks") + statTile("دقّة الإجابة", st.acc + "%", "target") +
        "</div>" +
        '<div class="grid g2" style="margin-top:18px">' +
          '<div class="card"><h3>آخر 14 يومًا</h3>' + spark(st.byDay, st.n) + "</div>" +
          '<div class="card"><h3>الإتقان لكل قسم</h3>' + masteryList(live) + "</div>" +
        "</div>";

      setHTML(html);

      /* سؤال اليوم: يُحمَّل ملف قسم واحد فقط */
      var seed = dayNum();
      var pickSec = live[seed % live.length];
      section(pickSec.id).then(function (sec) {
        var all = [];
        sec.models.forEach(function (m) { m.questions.forEach(function (q, i) { all.push({ m: m.id, mt: m.title, i: i, q: q }); }); });
        var item = all[seed % all.length];
        var box = $("#qod"); if (!box || !item) return;
        box.innerHTML = '<div class="between"><h3>سؤال اليوم</h3><span class="chip grey">' + esc(pickSec.short || pickSec.id) + "</span></div>" +
          '<p class="qtext small" style="margin-top:8px">' + esc(item.q.q) + "</p>" +
          '<div class="optlist" id="qodOpts">' + item.q.options.map(function (o, i) {
            return '<button class="opt" type="button" data-i="' + i + '">' + esc(o) + "</button>";
          }).join("") + "</div>" +
          '<div id="qodExp"></div>';
        $$("#qodOpts .opt").forEach(function (b) {
          b.onclick = function () {
            var i = +b.getAttribute("data-i"), ok = i === item.q.answer;
            $$("#qodOpts .opt").forEach(function (x, k) {
              x.disabled = true;
              if (k === item.q.answer) x.classList.add("correct");
              if (k === i && !ok) x.classList.add("wrong");
            });
            $("#qodExp").innerHTML = '<div class="expl"><b>' + (ok ? "إجابة صحيحة" : "الإجابة الصحيحة: " + esc(item.q.options[item.q.answer])) + "</b>" +
              "<p>" + esc(item.q.explain || "") + "</p>" + srcLine(item.q) + "</div>";
          };
        });
      }).catch(function () {});

      /* الخطة */
      plan().then(function (days) {
        var d = clamp(st.n ? Object.keys(st.byDay).length : 1, 1, days.length);
        var day = days[d - 1];
        var box = $("#planCard"); if (!box) return;
        box.innerHTML = '<div class="between"><h3>خطة التدريب — اليوم ' + day.day + "</h3><a class=\"link small\" href=\"plan.html\">كل الأيام</a></div>" +
          '<p class="small muted">' + esc(day.title) + "</p>" +
          '<ul class="list">' + day.banks.map(function (b) {
            return "<li>" + icon("check", "ic16") + "<span>" + esc(b.t) + ' <span class="muted small num">(' + b.q + " سؤالًا)</span></span></li>";
          }).join("") + "</ul>" +
          '<a class="btn sm" href="plan.html">ابدأ مهام اليوم</a>';
      }).catch(function () {});

      /* مصطلح اليوم */
      glossary().then(function (g) {
        var box = $("#glossCard"); if (!box) return;
        var t = g.terms[dayNum() % g.terms.length];
        box.innerHTML = '<div class="between"><h3>مصطلح اليوم</h3><a class="link small" href="glossary.html">' + g.terms.length + " مصطلحًا</a></div>" +
          '<div class="termhead"><b class="latin">' + esc(t.a || t.f) + '</b><span class="small muted">' + esc(g.domains[t.d] || "") + "</span></div>" +
          '<div class="small muted latin">' + esc(t.f || "") + "</div>" +
          "<p>" + esc(t.ar || "") + "</p>" +
          '<a class="link small" href="glossary.html?q=' + encodeURIComponent(t.a || "") + '">ابحث عنه فى القاموس</a>';
      }).catch(function () {});

      /* المقالات */
      articles().then(function (list) {
        var items = list.articles.slice(0, 3);
        var row = $("#artRow"); var labels = ix.fields || {};
        row.innerHTML = items.map(function (a) {
          return '<a class="card hover artcard" href="article.html?id=' + encodeURIComponent(a.id) + '">' +
            '<span class="chip grey">' + esc(labels[a.field] || a.field || "مقال") + "</span>" +
            "<h3>" + esc(a.title) + "</h3>" +
            '<p class="small">' + esc(a.summary || "") + "</p>" +
            '<div class="small muted">' + a.minutes + " دقائق قراءة</div></a>";
        }).join("");
        var aod = $("#aodCard");
        if (aod && list.articles.length) {
          var a = list.articles[dayNum() % list.articles.length];
          aod.innerHTML = '<div class="between"><h3>مقال اليوم</h3><a class="link small" href="articles.html">' + list.articles.length + " مقالًا</a></div>" +
            '<span class="chip grey" style="margin-top:6px">' + esc(labels[a.field] || a.field || "مقال") + "</span>" +
            '<h3 style="margin-top:8px;font-size:16px">' + esc(a.title) + "</h3>" +
            '<p class="small muted">' + esc(a.summary || "") + "</p>" +
            '<a class="btn sm" href="article.html?id=' + encodeURIComponent(a.id) + '">اقرأ المقال</a>';
        }
      }).catch(function () { var row = $("#artRow"); if (row) row.innerHTML = '<div class="card muted small">تعذّر تحميل المقالات</div>'; });
    }).catch(fail);
  };

  function statTile(label, val, ic) {
    return '<div class="card stat"><span class="secicon sm">' + icon(ic) + '</span><div><b class="num">' + esc(val) + "</b><span>" + esc(label) + "</span></div></div>";
  }
  function masteryList(live) {
    return '<div class="stack" style="margin-top:12px">' + live.map(function (s) {
      var m = masteryOf(s.id, s.questions);
      return '<div><div class="between small"><span>' + esc(s.short || s.title) + '</span><span class="num muted">' + m + "%</span></div>" + bar(m) + "</div>";
    }).join("") + "</div>";
  }
  function spark(byDay, n) {
    if (!n) return '<div class="emptystate">لا محاولات بعد — أول اختبار يظهر هنا كأعمدة يومية.</div>';
    var days = [], d = new Date();
    for (var i = 13; i >= 0; i--) {
      var x = new Date(d.getTime() - i * 86400000), k = dayKey(x.getTime());
      days.push({ k: k, q: byDay[k] ? byDay[k].q : 0 });
    }
    var max = Math.max.apply(null, days.map(function (x) { return x.q; }).concat([1]));
    return '<div class="spark">' + days.map(function (x, i) {
      var h = Math.round((x.q / max) * 100);
      return '<div class="sparkcol" title="' + x.k + ": " + x.q + ' سؤالًا"><i style="height:' + (x.q ? Math.max(6, h) : 3) + '%" class="' + (i === days.length - 1 ? "last" : "") + '"></i></div>';
    }).join("") + '</div><div class="between small muted"><span>قبل 14 يومًا</span><span>اليوم</span></div>';
  }
  function srcLine(q) {
    if (!q || !q.source) return "";
    var s = q.source, u = q.sourceUrl || (typeof s === "object" ? s.url : "");
    var label = typeof s === "object" ? (s.label || s.url || "") : s;
    return '<div class="src">' + icon("doc", "ic14") + "<span>المصدر: " + esc(label) + "</span>" +
      (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">فتح المصدر</a>' : "") + "</div>";
  }
  function heroSVG() {
    return '<svg viewBox="0 0 320 260" role="img" aria-label="رسم رادار وشبكة">' +
      '<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset="1" stop-color="#ffffff" stop-opacity=".04"/></linearGradient></defs>' +
      '<circle cx="160" cy="130" r="104" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.4"/>' +
      '<circle cx="160" cy="130" r="76" fill="none" stroke="#fff" stroke-opacity=".30" stroke-width="1.4"/>' +
      '<circle cx="160" cy="130" r="48" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="1.4"/>' +
      '<path d="M160 26v208M56 130h208" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/>' +
      '<path class="sweep" d="M160 130 L160 26 A104 104 0 0 1 248 78 Z" fill="url(#hg)"/>' +
      '<circle cx="196" cy="96" r="5" fill="#8ff0c4"/><circle cx="196" cy="96" r="11" fill="#8ff0c4" fill-opacity=".18"/>' +
      '<circle cx="120" cy="160" r="4" fill="#ffd166"/><circle cx="120" cy="160" r="9" fill="#ffd166" fill-opacity=".16"/>' +
      '<circle cx="160" cy="130" r="3.4" fill="#fff"/>' +
      '<g opacity=".9"><rect x="236" y="176" width="10" height="22" rx="2" fill="#fff" fill-opacity=".55"/>' +
      '<rect x="252" y="160" width="10" height="38" rx="2" fill="#fff" fill-opacity=".75"/>' +
      '<rect x="268" y="146" width="10" height="52" rx="2" fill="#fff"/></g>' +
      "</svg>";
  }

  TP.util = { $: $, $$: $$, esc: esc, qs: qs, pad: pad, fmtTime: fmtTime, fmtDate: fmtDate, fmtDateLong: fmtDateLong,
    dayKey: dayKey, todayKey: todayKey, norm: norm, uid: uid, pct: pct, clamp: clamp, toast: toast, icon: icon,
    lsGet: lsGet, lsSet: lsSet, K: K, attempts: attempts, saveAttempt: saveAttempt, attemptById: attemptById,
    attemptsOf: attemptsOf, bestOf: bestOf, bookmarks: bookmarks, isBookmarked: isBookmarked, toggleBookmark: toggleBookmark,
    cardState: cardState, setCardState: setCardState, planDone: planDone, markPlanDay: markPlanDay, stats: stats,
    masteryOf: masteryOf, loadJSON: loadJSON, index: index, secMeta: secMeta, section: section, glossary: glossary, cards: cards,
    plan: plan, articles: articles, liveSections: liveSections, totalQ: totalQ, totalModels: totalModels,
    findModel: findModel, pill: pill, bar: bar, secCard: secCard, srcLine: srcLine, statTile: statTile,
    setHTML: setHTML, loading: loading, fail: fail, head: head, chrome: chrome, foot: foot, initTheme: initTheme };
  return TP;
})();
