/* منصة التدريب — محرّك الموقع */
(function () {
  "use strict";

  var K = { attempts: "train.attempts.v2", bookmarks: "train.bookmarks.v1", theme: "train.theme", name: "train.name" };
  var MAX_ATTEMPTS = 40;
  var STORE = {};            // sectionId -> [banks]
  var ALL = null;            // promise cache

  /* ---------------- utils ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function qs(n) {
    var m = new RegExp("[?&]" + n + "=([^&]*)").exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtTime(s) { s = Math.max(0, s | 0); var h = (s / 3600) | 0, m = ((s % 3600) / 60) | 0; return (h ? h + ":" + pad(m) : m) + ":" + pad(s % 60); }
  function fmtDate(ts) { var d = new Date(ts); return d.toLocaleDateString("ar-EG-u-nu-latn", { day: "2-digit", month: "short" }) + " · " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function fmtDateLong(ts) { return new Date(ts).toLocaleDateString("ar-EG-u-nu-latn", { year: "numeric", month: "long", day: "numeric" }); }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^\w\u0600-\u06FF\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.innerHTML = "<div></div>"; document.body.appendChild(t); }
    var d = t.firstChild; d.textContent = msg; d.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { d.classList.remove("on"); }, 2200);
  }
  function lsGet(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- icons ---------------- */
  var I = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v13H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19"/><path d="M9 8.5h6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 13a8.4 8.4 0 1 1-10-10 7 7 0 0 0 10 10z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M8 5.5v13l11-6.5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" width="14" height="14"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" width="16" height="16"><path d="M6 4h12v17l-6-4.2L6 21z"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M6 4h12v17l-6-4.2L6 21z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><circle cx="12" cy="9" r="5"/><path d="m8.5 13.5-1 7.5 4.5-2.6L16.5 21l-1-7.5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>',
    radio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2.4"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 16.5a6.4 6.4 0 0 0 0-9M4.5 4.5a10.6 10.6 0 0 0 0 15M19.5 19.5a10.6 10.6 0 0 0 0-15"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21a9 9 0 1 0-9-9"/><path d="M12 12 3.6 6.8"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
    sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 9h17M3.5 15h17M9 3.5v17M15 3.5v17"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.8 6.6 8.2 6 8.2-6"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" width="14" height="14"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" width="16" height="16"><path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M7 16h10v4.5H7z"/></svg>'
  };

  /* ---------------- theme + chrome ---------------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    lsSet(K.theme, t);
    var b = $("#themeBtn");
    if (b) b.innerHTML = t === "dark" ? I.sun : I.moon;
  }
  function initTheme() {
    var saved = lsGet(K.theme, null);
    var sys = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved || sys);
  }
  function chrome(active) {
    var nav = [
      { href: "index.html", t: "الرئيسية", k: "home" },
      { href: "index.html#sections", t: "الأقسام", k: "sections" },
      { href: "search.html", t: "بحث", k: "search" },
      { href: "search.html?view=bookmarks", t: "المحفوظات", k: "bm" }
    ];
    var host = $("#chrome");
    if (!host) return;
    host.innerHTML = '<header class="app"><div class="wrap head">' +
      '<a class="logo" href="index.html"><span class="mark">' + I.logo + '</span>' +
      '<span>منصة التدريب<small>CNS/ATSEP والوظيفة المكتبية</small></span></a>' +
      '<nav class="main">' + nav.map(function (n) {
        return '<a href="' + n.href + '"' + (active === n.k ? ' class="on"' : '') + '>' + n.t + '</a>';
      }).join("") + '</nav>' +
      '<div class="headtools">' +
      '<form class="searchmini" action="search.html" method="get">' + I.search +
      '<input name="q" placeholder="ابحث فى الأسئلة…" aria-label="بحث"></form>' +
      '<button class="iconbtn" id="themeBtn" aria-label="تبديل الوضع الليلى"></button></div>' +
      '</div></header>';
    $("#themeBtn").onclick = function () {
      applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    };
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  }
  function foot() {
    var f = $("#foot");
    if (f) f.innerHTML = '<div class="wrap"><span>كل سؤال مذكور معه مرجعه: FAA AIM، Microsoft Support، Microsoft Writing Style Guide.</span>' +
      '<span>النتائج تُحفظ فى هذا المتصفح فقط · الإصدار 3</span></div>';
  }

  /* ---------------- data ---------------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error("تعذر تحميل " + src)); };
      document.head.appendChild(s);
    });
  }
  window.registerBank = function (sid, bank) { (STORE[sid] = STORE[sid] || []).push(bank); };
  function index() { return window.SECTION_INDEX || { site: { title: "منصة التدريب" }, sections: [] }; }
  function loadSection(id) {
    if (STORE[id]) return Promise.resolve(STORE[id]);
    var meta = index().sections.filter(function (s) { return s.id === id; })[0];
    if (!meta) return Promise.reject(new Error("قسم غير معروف"));
    return loadScript(meta.file).then(function () { return STORE[id] || []; });
  }
  function loadAll() {
    if (ALL) return ALL;
    ALL = Promise.all(index().sections.map(function (s) { return loadSection(s.id); })).then(function () { return STORE; });
    return ALL;
  }
  function bankOf(sectionId, bankId) {
    var banks = STORE[sectionId] || [];
    for (var i = 0; i < banks.length; i++) if (banks[i].id === bankId) return banks[i];
    return null;
  }
  function totalQuestions() { var n = 0; for (var k in STORE) STORE[k].forEach(function (b) { n += b.questions.length; }); return n; }
  function totalBanks() { var n = 0; for (var k in STORE) n += STORE[k].length; return n; }

  /* ---------------- attempts + bookmarks ---------------- */
  function attempts() { return lsGet(K.attempts, []); }
  function saveAttempt(a) { var l = attempts(); l.unshift(a); lsSet(K.attempts, l.slice(0, MAX_ATTEMPTS)); }
  function attemptById(id) { return attempts().filter(function (a) { return a.id === id; })[0] || null; }
  function bestOf(bankId) {
    var l = attempts().filter(function (a) { return a.bank === bankId; });
    return l.length ? l.reduce(function (m, a) { return a.percent > m.percent ? a : m; }, l[0]) : null;
  }
  function bookmarks() { return lsGet(K.bookmarks, []); }
  function isBookmarked(section, bank, i) { return bookmarks().some(function (b) { return b.section === section && b.bank === bank && b.i === i; }); }
  function toggleBookmark(section, bank, i) {
    var l = bookmarks(), at = -1;
    l.forEach(function (b, k) { if (b.section === section && b.bank === bank && b.i === i) at = k; });
    if (at >= 0) { l.splice(at, 1); lsSet(K.bookmarks, l); return false; }
    l.unshift({ section: section, bank: bank, i: i, ts: Date.now() });
    lsSet(K.bookmarks, l); return true;
  }

  /* ---------------- stats ---------------- */
  function stats() {
    var l = attempts(), answered = 0, correct = 0;
    l.forEach(function (a) { answered += a.total; correct += a.correct; });
    var days = {}; l.forEach(function (a) { days[dayKey(a.ts)] = 1; });
    var streak = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var k = dayKey(d.getTime());
      if (days[k]) { streak++; d.setDate(d.getDate() - 1); }
      else if (streak === 0) { d.setDate(d.getDate() - 1); if (!days[dayKey(d.getTime())]) break; }
      else break;
    }
    var perSection = {};
    l.forEach(function (a) {
      var s = perSection[a.section] || (perSection[a.section] = { correct: 0, total: 0, attempts: 0 });
      s.correct += a.correct; s.total += a.total; s.attempts++;
    });
    return {
      attempts: l.length, answered: answered, correct: correct,
      accuracy: answered ? Math.round(correct / answered * 100) : 0,
      streak: streak, perSection: perSection, list: l
    };
  }
  function chartSVG(list, n) {
    var data = list.slice(0, n || 10).reverse();
    if (!data.length) return "";
    var w = 100, h = 100, bw = w / (data.length * 1.7);
    var bars = data.map(function (a, i) {
      var bh = Math.max(3, a.percent);
      var x = i * (w / data.length) + (w / data.length - bw) / 2;
      return '<rect class="sparkbar' + (i === data.length - 1 ? " last" : "") + '" x="' + x.toFixed(1) + '" y="' + (h - bh) +
        '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="1.6"></rect>';
    }).join("");
    return '<svg class="chart" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + bars + '</svg>';
  }

  /* ---------------- home ---------------- */
  function pageHome() {
    chrome("home"); foot();
    var s = stats(), root = $("#root");
    root.innerHTML =
      '<section class="hero"><h1>تدرّب، اختبر نفسك، واعرف نتيجتك فى الحال</h1>' +
      '<p>نماذج اختيار من متعدد مجابة بالشرح والمصدر، مع نتيجة فورية ومراجعة كل سؤال، وإحصاءات تتابع تقدّمك.</p>' +
      '<div class="row"><a class="btn white lg" href="exam.html?mode=all">' + I.play + ' ابدأ امتحانًا شاملًا</a>' +
      '<a class="btn outline-white" href="#sections">تصفّح الأقسام</a></div>' +
      '<div class="stats"><div class="stat"><b class="num" id="hBanks">—</b><span>نموذجًا</span></div>' +
      '<div class="stat"><b class="num" id="hQs">—</b><span>سؤالًا</span></div>' +
      '<div class="stat"><b class="num">' + s.streak + '</b><span>يوم متتابع</span></div></div></section>' +
      '<div class="sechead"><h2>لوحة تقدّمك</h2><span class="muted small">محفوظة فى هذا المتصفح</span></div>' +
      '<div class="grid g3">' +
      '<div class="tile"><div class="k">' + I.chart + ' دقة الإجابات</div><div class="v num">' + s.accuracy + '<small>%</small></div>' +
      '<div class="bar' + (s.accuracy >= 70 ? " good" : "") + '" style="margin-top:10px"><i style="width:' + s.accuracy + '%"></i></div></div>' +
      '<div class="tile"><div class="k">' + I.check + ' إجابات صحيحة</div><div class="v num">' + s.correct + '<small>/ ' + s.answered + '</small></div>' +
      '<div class="muted small" style="margin-top:6px">من ' + s.attempts + ' محاولة</div></div>' +
      '<div class="tile"><div class="k">' + I.calendar + ' سلسلة التدريب</div><div class="v num">' + s.streak + '<small> يوم</small></div>' +
      '<div class="muted small" style="margin-top:6px">' + (s.streak ? "واصل يوميًا" : "ابدأ اليوم لتسجيل السلسلة") + '</div></div>' +
      '</div>' +
      '<div class="grid g2" style="margin-top:18px">' +
      '<div class="card"><div class="between"><h3>تقدّمك عبر المحاولات</h3><span class="chip grey">آخر ' + Math.min(10, s.attempts) + '</span></div>' +
      (s.attempts ? chartSVG(s.list, 10) : '<div class="empty">لا محاولات بعد — أول اختبار سيرسم هنا.</div>') + '</div>' +
      '<div class="card"><div class="between"><h3>أفضل نتائجك</h3><a class="link" href="#sections">كل النماذج</a></div>' +
      '<div class="list" id="bestList"><div class="empty">جارٍ التحميل…</div></div></div>' +
      '</div>' +
      '<div class="sechead" id="sections"><h2>الأقسام</h2><span class="muted small">قابلة للتوسّع بإضافة ملف بيانات</span></div>' +
      '<div class="grid auto" id="secGrid"></div>' +
      '<div class="sechead"><h2>آخر المحاولات</h2><a class="link" href="exam.html?mode=all">امتحان شامل</a></div>' +
      '<div class="card"><div class="list" id="recent"></div></div>';

    loadAll().then(function () {
      $("#hBanks").textContent = totalBanks();
      $("#hQs").textContent = totalQuestions();
      $("#secGrid").innerHTML = index().sections.map(function (meta) {
        var banks = STORE[meta.id] || [];
        var qs = banks.reduce(function (a, b) { return a + b.questions.length; }, 0);
        var st = s.perSection[meta.id];
        var acc = st && st.total ? Math.round(st.correct / st.total * 100) : null;
        return '<a class="card hover" href="section.html?id=' + encodeURIComponent(meta.id) + '" style="display:block;color:inherit">' +
          '<div class="row" style="align-items:flex-start"><div class="secicon">' + (I[meta.icon] || I.grid) + '</div>' +
          '<div style="flex:1"><h3>' + esc(meta.title) + '</h3>' +
          '<p class="small muted" style="margin:6px 0 0">' + esc(meta.desc) + '</p></div></div>' +
          '<div class="row" style="margin-top:14px;gap:8px;flex-wrap:wrap">' +
          '<span class="chip">' + banks.length + ' نماذج</span><span class="chip grey">' + qs + ' سؤالًا</span>' +
          (acc === null ? '<span class="chip grey">لم تبدأ</span>'
            : '<span class="chip ' + (acc >= 70 ? "good" : "warn") + '">دقتك ' + acc + '%</span>') + '</div></a>';
      }).join("");

      var best = attempts().slice().sort(function (a, b) { return b.percent - a.percent; }).slice(0, 5);
      $("#bestList").innerHTML = best.length ? best.map(function (a) {
        return '<a class="item" href="result.html?a=' + encodeURIComponent(a.id) + '"><span class="chip ' + (a.percent >= (a.pass || 70) ? "good" : "warn") + '">' +
          a.percent + '%</span><span class="t">' + esc(a.title) + '</span><span class="end muted small">' + fmtDate(a.ts) + '</span></a>';
      }).join("") : '<div class="empty">لا نتائج بعد.</div>';

      $("#recent").innerHTML = s.list.length ? s.list.slice(0, 8).map(function (a) {
        return '<a class="item" href="result.html?a=' + encodeURIComponent(a.id) + '">' +
          '<span class="chip ' + (a.percent >= (a.pass || 70) ? "good" : "bad") + '">' + a.correct + '/' + a.total + '</span>' +
          '<span><span class="t">' + esc(a.title) + '</span><br><span class="s">' + fmtDate(a.ts) + ' · ' + fmtTime(a.seconds) + '</span></span>' +
          '<span class="end muted small">' + a.percent + '%</span></a>';
      }).join("") : '<div class="empty">لا محاولات محفوظة بعد.</div>';
    }).catch(function (e) { $("#secGrid").innerHTML = '<div class="empty">تعذر تحميل البيانات: ' + esc(e.message) + '</div>'; });
  }

  /* ---------------- section ---------------- */
  function pageSection() {
    chrome("sections"); foot();
    var id = qs("id");
    var meta = index().sections.filter(function (s) { return s.id === id; })[0];
    var root = $("#root");
    if (!meta) { root.innerHTML = '<div class="empty">القسم غير موجود. <a href="index.html">العودة للرئيسية</a></div>'; return; }
    root.innerHTML = '<div class="row small muted" style="gap:8px"><a href="index.html">الرئيسية</a><span>/</span><span>' + esc(meta.short || meta.title) + '</span></div>' +
      '<div class="row" style="margin:12px 0 6px;align-items:flex-start;gap:14px"><div class="secicon">' + (I[meta.icon] || I.grid) + '</div>' +
      '<div><h1>' + esc(meta.title) + '</h1><p class="muted" style="margin-top:6px">' + esc(meta.desc) + '</p></div></div>' +
      '<div class="row" style="margin:10px 0 22px;flex-wrap:wrap"><span class="chip" id="cCount">…</span>' +
      '<a class="btn sm" href="exam.html?mode=all">' + I.play + ' امتحان شامل</a></div>' +
      '<div class="grid" id="banks"></div>';
    loadSection(id).then(function (banks) {
      $("#cCount").textContent = banks.length + " نماذج · " + banks.reduce(function (a, b) { return a + b.questions.length; }, 0) + " سؤالًا";
      $("#banks").innerHTML = banks.map(function (b) {
        var best = bestOf(b.id), n = attempts().filter(function (a) { return a.bank === b.id; }).length;
        return '<div class="card bank"><div><h3>' + esc(b.title) + '</h3>' +
          '<p class="small muted" style="margin:6px 0 0">' + esc(b.desc || "") + '</p>' +
          '<div class="meta"><span class="chip grey">' + b.questions.length + ' سؤالًا</span>' +
          '<span class="chip grey">' + I.clock + ' ' + (b.minutes || 20) + ' دقيقة</span>' +
          '<span class="chip grey">النجاح ' + (b.pass || 70) + '%</span>' +
          (best ? '<span class="chip ' + (best.percent >= (b.pass || 70) ? "good" : "warn") + '">أفضل ' + best.percent + '%</span>' : '') +
          (n ? '<span class="chip grey">' + n + ' محاولة</span>' : '') + '</div></div>' +
          '<div class="actions">' +
          (best ? '<div class="ring ' + (best.percent >= (b.pass || 70) ? "good" : "") + '" style="--p:' + best.percent + '"><div class="in">' + best.percent + '%</div></div>' : '') +
          '<a class="btn" href="exam.html?section=' + encodeURIComponent(id) + '&bank=' + encodeURIComponent(b.id) + '">' + I.play + ' ابدأ</a>' +
          '<a class="btn ghost" href="exam.html?section=' + encodeURIComponent(id) + '&bank=' + encodeURIComponent(b.id) + '&mode=study">مراجعة</a>' +
          '</div></div>';
      }).join("");
    }).catch(function (e) { $("#banks").innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
  }

  /* ---------------- exam ---------------- */
  function shuffle(a, rnd) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function buildBank(sectionId, bankId, mode) {
    if (mode === "all") {
      return loadAll().then(function () {
        var pool = [];
        for (var sid in STORE) STORE[sid].forEach(function (b) {
          b.questions.forEach(function (q, i) { pool.push({ q: q, section: sid, bank: b.id }); });
        });
        var rnd = rng(Date.now() % 1000000007);
        shuffle(pool, rnd);
        var picked = pool.slice(0, Math.min(20, pool.length));
        return {
          virtual: true, id: "__all", title: "امتحان شامل", desc: "٢٠ سؤالًا عشوائية من كل الأقسام",
          minutes: 20, pass: 70,
          questions: picked.map(function (p) {
            return { q: p.q.q, o: p.q.o, a: p.q.a, e: p.q.e, s: p.q.s, u: p.q.u, from: p.section + "/" + p.bank };
          })
        };
      });
    }
    if (mode === "wrong") {
      var at = attemptById(qs("a"));
      if (!at) return Promise.reject(new Error("لا توجد محاولة سابقة"));
      var wrong = at.items.filter(function (it) { return it.chosen !== it.a; });
      if (!wrong.length) return Promise.reject(new Error("لا أسئلة خاطئة فى هذه المحاولة"));
      return Promise.resolve({
        virtual: true, id: "__wrong", title: "أعد الأسئلة الخاطئة فقط", desc: at.title,
        minutes: Math.max(5, Math.ceil(wrong.length * 1.2)), pass: at.pass || 70,
        questions: wrong.map(function (it) { return { q: it.q, o: it.o, a: it.a, e: it.e, s: it.s, u: it.u, from: it.from }; })
      });
    }
    return loadSection(sectionId).then(function () {
      var b = bankOf(sectionId, bankId);
      if (!b) throw new Error("النموذج غير موجود");
      return b;
    });
  }

  function pageExam() {
    chrome(""); foot();
    var sectionId = qs("section"), bankId = qs("bank"), mode = qs("mode");
    var root = $("#root");
    root.innerHTML = '<div class="empty">جارٍ التحميل…</div>';
    buildBank(sectionId, bankId, mode).then(function (bank) {
      if (mode === "study") return study(bank, sectionId);
      intro(bank, sectionId);
    }).catch(function (e) { root.innerHTML = '<div class="empty">' + esc(e.message) + ' <a href="index.html">العودة للرئيسية</a></div>'; });

    function study(bank, sid) {
      var html = '<div class="row small muted" style="gap:8px"><a href="index.html">الرئيسية</a><span>/</span>' +
        (sid && sid !== "all" ? '<a href="section.html?id=' + encodeURIComponent(sid) + '">' + esc((index().sections.filter(function (s) { return s.id === sid; })[0] || {}).short || "") + '</a><span>/</span>' : '') +
        '<span>' + esc(bank.title) + '</span></div>' +
        '<div class="between" style="margin:12px 0 18px;flex-wrap:wrap"><div><h1>' + esc(bank.title) + ' — مراجعة الإجابات</h1>' +
        '<p class="muted">كل الأسئلة مع الإجابة الصحيحة والشرح والمصدر.</p></div>' +
        '<a class="btn" href="exam.html?section=' + encodeURIComponent(sid) + '&bank=' + encodeURIComponent(bank.id) + '">' + I.play + ' ابدأ الاختبار</a></div>';
      html += '<div class="review">' + bank.questions.map(function (q, i) {
        return '<div class="rev"><div class="top"><span class="chip grey">سؤال ' + (i + 1) + '</span>' +
          (q.from ? '<span class="chip">' + esc(q.from) + '</span>' : '') +
          '<button class="iconbtn" style="margin-inline-start:auto" data-bm="' + i + '" aria-label="حفظ السؤال">' +
          (isBookmarked(sid, bank.id, i) ? I.bookmarkFill : I.bookmark) + '</button></div>' +
          '<div class="q" dir="auto">' + esc(q.q) + '</div>' +
          q.o.map(function (t, k) {
            return '<div class="opt' + (k === q.a ? " correct" : "") + '"><span class="ltr">' + "ABCD".charAt(k) + '</span><span class="txt" dir="auto">' + esc(t) + '</span></div>';
          }).join("") +
          '<div class="expl">' + esc(q.e) + '</div>' +
          '<div class="src">' + esc((bank.src && bank.src.label) || "") + ' — ' + esc(q.s) +
          (q.u ? ' · <a href="' + esc(q.u) + '" target="_blank" rel="noopener">فتح المرجع</a>' : '') + '</div></div>';
      }).join("") + '</div>';
      root.innerHTML = html;
      $$("[data-bm]", root).forEach(function (b) {
        b.onclick = function () {
          var on = toggleBookmark(sid, bank.id, +b.getAttribute("data-bm"));
          b.innerHTML = on ? I.bookmarkFill : I.bookmark; toast(on ? "حُفظ السؤال" : "أُزيل من المحفوظات");
        };
      });
    }

    function intro(bank, sid) {
      var best = bank.virtual ? null : bestOf(bank.id);
      root.innerHTML = '<div class="row small muted" style="gap:8px"><a href="index.html">الرئيسية</a><span>/</span><span>' + esc(bank.title) + '</span></div>' +
        '<div class="card pad-lg" style="margin-top:14px;max-width:780px">' +
        '<div class="row" style="gap:14px;align-items:flex-start"><div class="secicon">' + I.play + '</div><div>' +
        '<h1>' + esc(bank.title) + '</h1><p class="muted" style="margin-top:6px">' + esc(bank.desc || "") + '</p></div></div>' +
        '<div class="row" style="margin:18px 0;gap:8px;flex-wrap:wrap">' +
        '<span class="chip">' + bank.questions.length + ' سؤالًا</span>' +
        '<span class="chip grey">' + (bank.minutes || 20) + ' دقيقة</span>' +
        '<span class="chip grey">النجاح ' + (bank.pass || 70) + '%</span>' +
        (best ? '<span class="chip ' + (best.percent >= (bank.pass || 70) ? "good" : "warn") + '">أفضل نتيجة ' + best.percent + '%</span>' : '') + '</div>' +
        '<p class="small muted">الخيارات تُخلط فى كل محاولة، والمؤقّت يبدأ عند الضغط. عند انتهاء الوقت يُسلَّم الاختبار تلقائيًا.</p>' +
        '<div class="row" style="margin-top:16px;flex-wrap:wrap"><button class="btn lg" id="start">' + I.play + ' ابدأ الآن</button>' +
        '<a class="btn ghost" href="exam.html?section=' + encodeURIComponent(sid) + '&bank=' + encodeURIComponent(bank.id) + '&mode=study">مراجعة الإجابات</a></div></div>';
      $("#start").onclick = function () { run(bank, sid); };
      if (qs("auto") === "1") run(bank, sid);
    }

    function run(bank, sid) {
      document.body.classList.add("exam-mode");
      var rnd = rng(Date.now() % 1000000007);
      var disp = bank.questions.map(function (q) {
        var order = q.o.map(function (_, k) { return k; }); shuffle(order, rnd);
        return { order: order };
      });
      var ans = bank.questions.map(function () { return null; });
      var cur = 0, total = bank.questions.length, limit = (bank.minutes || 20) * 60, remain = limit;
      var started = Date.now(), done = false, timer = null;

      function answered() { return ans.filter(function (a) { return a !== null; }).length; }
      function paint() {
        var q = bank.questions[cur], d = disp[cur];
        root.innerHTML = '<div class="exam-top"><span class="pill">' + esc(bank.title) + '</span>' +
          '<span class="pill">سؤال <span class="num">' + (cur + 1) + '</span> / <span class="num">' + total + '</span></span>' +
          '<span class="pill">أُجيب <span class="num">' + answered() + '</span></span>' +
          '<span class="pill timer" id="timer">' + fmtTime(remain) + '</span>' +
          '<button class="btn sm ghost" id="quit" style="margin-inline-start:auto">خروج</button></div>' +
          '<div class="exam"><div class="qcard"><div class="qhead"><span class="n">سؤال ' + (cur + 1) + ' من ' + total + '</span>' +
          '<button class="iconbtn" id="bm" style="margin-inline-start:auto" aria-label="حفظ">' +
          (isBookmarked(sid, bank.id, cur) ? I.bookmarkFill : I.bookmark) + '</button></div>' +
          '<div class="qtext" dir="auto">' + esc(q.q) + '</div>' +
          d.order.map(function (orig, pos) {
            return '<label class="opt' + (ans[cur] === orig ? " sel" : "") + '" data-pos="' + pos + '">' +
              '<span class="ltr">' + "ABCD".charAt(pos) + '</span><span class="txt" dir="auto">' + esc(q.o[orig]) + '</span></label>';
          }).join("") +
          '<div class="qfoot"><button class="btn ghost" id="prev"' + (cur === 0 ? " disabled" : "") + '>السابق</button>' +
          '<span class="spacer"></span>' +
          (cur < total - 1 ? '<button class="btn" id="next">التالى</button>' : '<button class="btn" id="finish">إنهاء وتسليم</button>') +
          '</div></div>' +
          '<aside class="palette"><h4>خريطة الأسئلة</h4><div class="pal" id="pal"></div>' +
          '<div class="legend"><span>■ أخضر: أُجيب</span><span>□ إطار: السؤال الحالى</span></div>' +
          '<button class="btn ghost" id="submit" style="width:100%;margin-top:14px">تسليم</button></aside></div>';

        var pal = $("#pal");
        for (var i = 0; i < total; i++) {
          var b = document.createElement("button");
          b.textContent = i + 1;
          if (ans[i] !== null) b.className = "done";
          if (i === cur) b.className += " cur";
          b.onclick = (function (n) { return function () { cur = n; paint(); }; })(i);
          pal.appendChild(b);
        }
        $$(".opt", root).forEach(function (o) {
          o.onclick = function () { ans[cur] = d.order[+o.getAttribute("data-pos")]; paint(); };
        });
        $("#prev").onclick = function () { cur--; paint(); };
        if ($("#next")) $("#next").onclick = function () { cur++; paint(); };
        if ($("#finish")) $("#finish").onclick = submit;
        $("#submit").onclick = submit;
        $("#quit").onclick = function () { if (confirm("سيتم إلغاء المحاولة الحالية. متابعة؟")) { clearInterval(timer); location.href = "index.html"; } };
        $("#bm").onclick = function () {
          var on = toggleBookmark(sid, bank.id, cur);
          $("#bm").innerHTML = on ? I.bookmarkFill : I.bookmark; toast(on ? "حُفظ السؤال" : "أُزيل من المحفوظات");
        };
        tick();
      }
      function tick() {
        var t = $("#timer"); if (!t) return;
        t.textContent = fmtTime(remain);
        if (remain <= 60) t.classList.add("low");
      }
      function submit() {
        var left = total - answered();
        if (left > 0 && !confirm("لم تُجب عن " + left + " سؤالًا. هل تريد التسليم الآن؟")) return;
        finish(false);
      }
      function finish(auto) {
        if (done) return; done = true;
        clearInterval(timer);
        window.onbeforeunload = null;
        var correct = 0;
        var items = bank.questions.map(function (q, i) {
          var ok = ans[i] === q.a; if (ok) correct++;
          return { q: q.q, o: q.o, a: q.a, e: q.e, s: q.s, u: q.u, chosen: ans[i], from: q.from };
        });
        var percent = Math.round(correct / total * 100);
        var rec = {
          id: uid(), ts: Date.now(), section: sid || "all", bank: bank.id, title: bank.title,
          mode: mode || "bank", correct: correct, total: total, percent: percent,
          seconds: Math.min(limit, Math.round((Date.now() - started) / 1000)),
          pass: bank.pass || 70, auto: !!auto, items: items
        };
        saveAttempt(rec);
        location.href = "result.html?a=" + encodeURIComponent(rec.id);
      }
      paint();
      timer = setInterval(function () {
        remain--;
        if (remain <= 0) { remain = 0; finish(true); return; }
        tick();
      }, 1000);
      window.onbeforeunload = function () { if (!done) return "الاختبار جارٍ — تغيير الصفحة يلغى المحاولة."; };
    }
  }

  /* ---------------- result ---------------- */
  function pageResult() {
    chrome(""); foot();
    var a = attemptById(qs("a")), root = $("#root");
    if (!a) { root.innerHTML = '<div class="empty">النتيجة غير موجودة على هذا المتصفح. <a href="index.html">الرئيسية</a></div>'; return; }
    var pass = a.percent >= (a.pass || 70);
    root.innerHTML = '<div class="row small muted" style="gap:8px"><a href="index.html">الرئيسية</a><span>/</span><span>النتيجة</span></div>' +
      '<div class="card pad-lg" style="margin-top:12px"><div class="result-hero">' +
      '<div class="bigring ' + (pass ? "pass" : "fail") + '" style="--p:' + a.percent + '"><div class="in"><b class="num">' + a.percent + '%</b><span>' + a.correct + ' من ' + a.total + '</span></div></div>' +
      '<div style="flex:1;min-width:260px"><h1>' + (pass ? "نتيجة جيدة" : "تحتاج مراجعة") + '</h1>' +
      '<p class="muted">' + esc(a.title) + ' · ' + fmtDate(a.ts) + (a.auto ? " · سُلّم تلقائيًا لانتهاء الوقت" : "") + '</p>' +
      '<div class="grid g3" style="margin-top:14px">' +
      '<div class="tile"><div class="k">صحيحة</div><div class="v num" style="color:var(--good)">' + a.correct + '</div></div>' +
      '<div class="tile"><div class="k">خاطئة</div><div class="v num" style="color:var(--bad)">' + (a.total - a.correct) + '</div></div>' +
      '<div class="tile"><div class="k">الزمن</div><div class="v num">' + fmtTime(a.seconds) + '</div></div>' +
      '</div>' +
      '<div class="row" style="margin-top:16px;flex-wrap:wrap">' +
      '<a class="btn" href="exam.html?section=' + encodeURIComponent(a.section) + '&bank=' + encodeURIComponent(a.bank) + '">' + I.refresh + ' إعادة</a>' +
      (a.total - a.correct > 0 ? '<a class="btn ghost" href="exam.html?mode=wrong&a=' + encodeURIComponent(a.id) + '">أعد الأسئلة الخاطئة</a>' : '') +
      (pass ? '<a class="btn ghost" href="certificate.html?a=' + encodeURIComponent(a.id) + '">' + I.award + ' شهادة</a>'
            : '<span class="btn ghost" style="opacity:.55;cursor:not-allowed" title="الشهادة تُمنح عند ' + (a.pass || 70) + '% أو أعلى">' + I.award + ' الشهادة عند ' + (a.pass || 70) + '% أو أعلى</span>') +
      '<a class="btn ghost" href="index.html">الرئيسية</a></div></div></div></div>' +
      '<div class="sechead"><h2>مراجعة الأسئلة</h2><span class="muted small">' + a.total + ' سؤالًا</span></div>' +
      '<div class="review">' + a.items.map(function (it, i) {
        var ok = it.chosen === it.a;
        return '<div class="rev"><div class="top"><span class="chip ' + (ok ? "good" : "bad") + '">' + (ok ? "صحيحة" : "خاطئة") + '</span>' +
          '<span class="chip grey">سؤال ' + (i + 1) + '</span>' + (it.from ? '<span class="chip">' + esc(it.from) + '</span>' : '') + '</div>' +
          '<div class="q" dir="auto">' + esc(it.q) + '</div>' +
          it.o.map(function (t, k) {
            var cls = "opt";
            if (k === it.a) cls += " correct"; else if (k === it.chosen) cls += " wrong";
            return '<div class="' + cls + '"><span class="ltr">' + "ABCD".charAt(k) + '</span><span class="txt" dir="auto">' + esc(t) + '</span></div>';
          }).join("") +
          '<div class="small" style="margin-top:8px"><b>إجابتك:</b> <span dir="auto">' + (it.chosen === null ? "لم تُجب" : esc(it.o[it.chosen])) + '</span></div>' +
          '<div class="expl">' + esc(it.e) + '</div>' +
          '<div class="src">' + esc(it.s) + (it.u ? ' · <a href="' + esc(it.u) + '" target="_blank" rel="noopener">فتح المرجع</a>' : '') + '</div></div>';
      }).join("") + '</div>';
  }

  /* ---------------- certificate ---------------- */
  function pageCertificate() {
    chrome(""); foot();
    var a = attemptById(qs("a")), root = $("#root");
    if (!a) { root.innerHTML = '<div class="empty">الشهادة غير متاحة. <a href="index.html">الرئيسية</a></div>'; return; }
    var need = a.pass || 70;
    if (a.percent < need) {
      root.innerHTML = '<div class="row small muted" style="gap:8px"><a href="index.html">الرئيسية</a><span>/</span><span>الشهادة</span></div>' +
        '<div class="card pad-lg" style="margin-top:14px;max-width:640px;text-align:center">' +
        '<div class="secicon" style="margin:0 auto 12px">' + I.award + '</div>' +
        '<h1 style="font-size:22px">الشهادة تُمنح عند ' + need + '% أو أعلى</h1>' +
        '<p class="muted">نتيجتك فى «' + esc(a.title) + '» هى <b class="num">' + a.percent + '%</b>، وهى أقل من حد النجاح (' + need + '%).</p>' +
        '<div class="row" style="justify-content:center;margin-top:16px">' +
        '<a class="btn" href="exam.html?section=' + encodeURIComponent(a.section) + '&bank=' + encodeURIComponent(a.bank) + '">' + I.refresh + ' أعد المحاولة</a>' +
        '<a class="btn ghost" href="result.html?a=' + encodeURIComponent(a.id) + '">مراجعة الأسئلة</a></div></div>';
      return;
    }
    var name = lsGet(K.name, "") || "";
    root.innerHTML = '<div class="between no-print" style="margin-bottom:16px;flex-wrap:wrap;gap:10px">' +
      '<div><h1 style="font-size:22px">شهادة النتيجة</h1><p class="muted small">اكتب اسمك ثم اطبع أو احفظ كـPDF.</p></div>' +
      '<div class="row"><input id="nm" class="btn ghost" style="min-width:240px;text-align:right;cursor:text" placeholder="الاسم كما يظهر فى الشهادة" value="' + esc(name) + '">' +
      '<button class="btn" id="pr">' + I.print + ' طباعة</button><a class="btn ghost" href="result.html?a=' + encodeURIComponent(a.id) + '">رجوع</a></div></div>' +
      '<div class="cert"><div class="frame"></div><div class="inner">' +
      '<div class="sub">TRAINING PLATFORM · CERTIFICATE OF ACHIEVEMENT</div>' +
      '<h1>شهادة إتمام اختبار</h1>' +
      '<p class="muted" style="margin-top:6px">تشهد منصة التدريب بأن</p>' +
      '<div class="name" id="nmOut">' + (name ? esc(name) : "—") + '</div>' +
      '<p>قد أتمّ اختبار</p><h2 style="color:#1552b8">' + esc(a.title) + '</h2>' +
      '<div class="score">' + a.percent + '%</div>' +
      '<p class="muted">' + a.correct + ' إجابة صحيحة من ' + a.total + ' · ' + fmtTime(a.seconds) + '</p>' +
      '<div class="seal">منصة<br>التدريب</div>' +
      '<div class="meta"><span>التاريخ: ' + fmtDateLong(a.ts) + '</span><span>الرقم: ' + esc(a.id) + '</span></div>' +
      '</div></div>';
    var nm = $("#nm");
    nm.oninput = function () { lsSet(K.name, nm.value); $("#nmOut").textContent = nm.value || "—"; };
    $("#pr").onclick = function () { window.print(); };
  }

  /* ---------------- search + bookmarks ---------------- */
  function pageSearch() {
    chrome(qs("view") === "bookmarks" ? "bm" : "search"); foot();
    var view = qs("view"), root = $("#root"), q = qs("q");
    root.innerHTML = '<h1>' + (view === "bookmarks" ? "الأسئلة المحفوظة" : "البحث فى كل الأسئلة") + '</h1>' +
      '<p class="muted">' + (view === "bookmarks" ? "قائمة مراجعة سريعة لما حفظته." : "ابحث بالعربية أو بالإنجليزية فى نص الأسئلة والخيارات والشروح.") + '</p>' +
      (view === "bookmarks" ? '' : '<form class="searchbox" style="margin:16px 0 22px" action="search.html" method="get">' + I.search +
        '<input name="q" value="' + esc(q) + '" placeholder="مثال: VOR، glide slope، VLOOKUP، إشارات ضوئية…" autofocus></form>') +
      '<div id="out"><div class="empty">جارٍ التحميل…</div></div>';

    loadAll().then(function () {
      var out = $("#out");
      if (view === "bookmarks") {
        var bm = bookmarks();
        if (!bm.length) { out.innerHTML = '<div class="empty">لا أسئلة محفوظة بعد. اضغط أيقونة الحفظ بجانب أى سؤال.</div>'; return; }
        out.innerHTML = bm.map(function (b) {
          var bank = bankOf(b.section, b.bank); if (!bank) return "";
          var qq = bank.questions[b.i]; if (!qq) return "";
          var sec = (index().sections.filter(function (s) { return s.id === b.section; })[0] || {}).short || b.section;
          return '<div class="hit"><div class="meta">' + esc(sec) + ' · ' + esc(bank.title) + '</div>' +
            '<div style="font-weight:600;margin-bottom:8px">' + esc(qq.q) + '</div>' +
            qq.o.map(function (t, k) { return '<div class="small" style="margin:3px 0;color:' + (k === qq.a ? "var(--good)" : "var(--muted)") + '">' + (k === qq.a ? "✓ " : "") + esc(t) + '</div>'; }).join("") +
            '<div class="expl">' + esc(qq.e) + '</div>' +
            '<div class="row" style="margin-top:10px"><a class="btn sm ghost" href="exam.html?section=' + encodeURIComponent(b.section) + '&bank=' + encodeURIComponent(b.bank) + '&mode=study">فتح النموذج</a>' +
            '<button class="btn sm ghost" data-del="' + [b.section, b.bank, b.i].join("|") + '">إزالة</button></div></div>';
        }).join("");
        $$("[data-del]", out).forEach(function (btn) {
          btn.onclick = function () {
            var p = btn.getAttribute("data-del").split("|");
            toggleBookmark(p[0], p[1], +p[2]); btn.closest(".hit").remove(); toast("أُزيل من المحفوظات");
          };
        });
        return;
      }
      var terms = norm(q).split(" ").filter(Boolean);
      if (!terms.length) { out.innerHTML = '<div class="empty">اكتب كلمة للبحث.</div>'; return; }
      var hits = [];
      for (var sid in STORE) STORE[sid].forEach(function (bank) {
        bank.questions.forEach(function (qq, i) {
          var hay = norm(qq.q + " " + qq.o.join(" ") + " " + qq.e);
          var score = 0, ok = true;
          terms.forEach(function (t) { if (hay.indexOf(t) >= 0) score += (norm(qq.q).indexOf(t) >= 0 ? 3 : 1); else ok = false; });
          if (ok) hits.push({ sid: sid, bank: bank, q: qq, i: i, score: score });
        });
      });
      hits.sort(function (a, b) { return b.score - a.score; });
      if (!hits.length) { out.innerHTML = '<div class="empty">لا نتائج لـ«' + esc(q) + '».</div>'; return; }
      out.innerHTML = '<p class="muted small">' + hits.length + ' نتيجة</p>' + hits.slice(0, 60).map(function (h) {
        var hl = esc(h.q.q);
        terms.forEach(function (t) { hl = hl.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), '<span class="hl">$1</span>'); });
        return '<div class="hit"><div class="meta">' + esc(h.bank.title) + ' · سؤال ' + (h.i + 1) + '</div>' +
          '<div style="font-weight:600;margin-bottom:8px">' + hl + '</div>' +
          '<div class="small muted" style="margin-bottom:8px">' + esc(h.q.e).slice(0, 160) + '…</div>' +
          '<div class="row"><a class="btn sm ghost" href="exam.html?section=' + encodeURIComponent(h.sid) + '&bank=' + encodeURIComponent(h.bank.id) + '&mode=study">عرض فى النموذج</a>' +
          '<button class="btn sm ghost" data-bm="' + [h.sid, h.bank.id, h.i].join("|") + '">' +
          (isBookmarked(h.sid, h.bank.id, h.i) ? "محفوظ ✓" : "حفظ") + '</button></div></div>';
      }).join("");
      $$("[data-bm]", out).forEach(function (btn) {
        btn.onclick = function () {
          var p = btn.getAttribute("data-bm").split("|");
          var on = toggleBookmark(p[0], p[1], +p[2]);
          btn.textContent = on ? "محفوظ ✓" : "حفظ"; toast(on ? "حُفظ السؤال" : "أُزيل");
        };
      });
    });
  }

  /* ---------------- boot ---------------- */
  function registerSW() {
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }
  function boot() {
    initTheme();
    var page = document.body.getAttribute("data-page");
    if (page === "home") pageHome();
    else if (page === "section") pageSection();
    else if (page === "exam") pageExam();
    else if (page === "result") pageResult();
    else if (page === "certificate") pageCertificate();
    else if (page === "search") pageSearch();
    registerSW();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
