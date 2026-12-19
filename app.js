/* محرّك الموقع — لا يحتاج تعديلًا عند إضافة أقسام أو نماذج جديدة. */
(function () {
  "use strict";

  var STORE = {};                 // sectionId -> [banks]
  var ATTEMPTS_KEY = "train.attempts.v1";
  var MAX_ATTEMPTS = 60;

  window.registerBank = function (sectionId, bank) {
    if (!STORE[sectionId]) STORE[sectionId] = [];
    STORE[sectionId].push(bank);
  };

  /* ---------- utilities ---------- */
  function qs(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtTime(sec) {
    sec = Math.max(0, sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ":" + pad(m) : m) + ":" + pad(s);
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString("ar-EG", { day: "2-digit", month: "short" }) + " " +
           pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res;
      s.onerror = function () { rej(new Error("تعذر تحميل " + src)); };
      document.head.appendChild(s);
    });
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  /* ---------- local storage (results / progress) ---------- */
  function getAttempts() {
    try { return JSON.parse(localStorage.getItem(ATTEMPTS_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveAttempt(a) {
    var list = getAttempts();
    list.unshift(a);
    if (list.length > MAX_ATTEMPTS) list = list.slice(0, MAX_ATTEMPTS);
    try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function bestFor(bankId) {
    var list = getAttempts().filter(function (a) { return a.bank === bankId; });
    if (!list.length) return null;
    return list.reduce(function (m, a) { return a.percent > m.percent ? a : m; }, list[0]);
  }
  function countFor(bankId) {
    return getAttempts().filter(function (a) { return a.bank === bankId; }).length;
  }

  /* ---------- data ---------- */
  function sectionMeta(id) {
    var idx = window.SECTION_INDEX;
    if (!idx) return null;
    for (var i = 0; i < idx.sections.length; i++) if (idx.sections[i].id === id) return idx.sections[i];
    return null;
  }
  function ensureSection(id) {
    if (STORE[id]) return Promise.resolve(STORE[id]);
    var meta = sectionMeta(id);
    if (!meta) return Promise.reject(new Error("قسم غير معروف"));
    return loadScript(meta.file).then(function () { return STORE[id] || []; });
  }
  function findBank(sectionId, bankId) {
    var banks = STORE[sectionId] || [];
    for (var i = 0; i < banks.length; i++) if (banks[i].id === bankId) return banks[i];
    return null;
  }

  /* ---------- header ---------- */
  function header() {
    var t = (window.SECTION_INDEX && window.SECTION_INDEX.site.title) || "منصة التدريب";
    return '<header class="top"><div class="wrap top-in">' +
      '<div class="logo">ت</div>' +
      '<div class="brand">' + esc(t) + '<small>تدريب واختبارات — CNS/ATSEP والوظيفة المكتبية</small></div>' +
      '<nav><a href="index.html">الرئيسية</a><a href="index.html#attempts">نتائجى</a></nav>' +
      '</div></header>';
  }
  function shell(inner) {
    document.body.innerHTML = header() + '<main class="wrap">' + inner + '</main>' +
      '<div class="foot">الأسئلة والإجابات مأخوذة من مراجع مقروءة ومذكورة مع كل سؤال — FAA AIM، Microsoft Support، Microsoft Writing Style Guide. ' +
      'النتائج تُحفظ فى هذا المتصفح فقط.</div>';
  }

  /* ---------- home ---------- */
  function renderHome() {
    var idx = window.SECTION_INDEX;
    if (!idx) return;
    var html = '<h1>' + esc(idx.site.title) + '</h1><p class="lead">' + esc(idx.site.subtitle) + '</p>';
    html += '<div class="chips" id="chips"></div>';
    html += '<h2>الأقسام</h2><div class="grid">';
    idx.sections.forEach(function (s) {
      html += '<div class="card" data-sec="' + esc(s.id) + '">' +
        '<h3><a href="section.html?id=' + encodeURIComponent(s.id) + '">' + esc(s.title) + '</a></h3>' +
        '<p class="meta">' + esc(s.desc) + '</p>' +
        '<div class="meta" data-count>جارٍ حساب عدد النماذج…</div>' +
        '<div class="actions"><a class="btn" href="section.html?id=' + encodeURIComponent(s.id) + '">فتح القسم</a></div>' +
        '</div>';
    });
    html += '</div>';
    html += '<h2 id="attempts">آخر محاولاتى</h2><div class="card"><ul class="attempts" id="attempts-list"></ul></div>';
    shell(html);

    var totalBanks = 0, totalQ = 0;
    idx.sections.forEach(function (s) {
      ensureSection(s.id).then(function (banks) {
        var q = banks.reduce(function (a, b) { return a + b.questions.length; }, 0);
        totalBanks += banks.length; totalQ += q;
        var card = document.querySelector('[data-sec="' + s.id + '"] [data-count]');
        if (card) card.textContent = banks.length + " نماذج · " + q + " سؤالًا";
        var chips = document.getElementById("chips");
        if (chips) chips.innerHTML = '<span class="chip">' + totalBanks + ' نموذجًا</span>' +
          '<span class="chip">' + totalQ + ' سؤالًا</span><span class="chip">نتيجة فورية بعد التسليم</span>';
      }).catch(function () {
        var card = document.querySelector('[data-sec="' + s.id + '"] [data-count]');
        if (card) card.textContent = "تعذر تحميل بيانات القسم";
      });
    });
    renderAttemptsList();
  }

  function renderAttemptsList() {
    var ul = document.getElementById("attempts-list");
    if (!ul) return;
    var list = getAttempts();
    if (!list.length) { ul.innerHTML = '<li class="empty">لا توجد محاولات محفوظة بعد. ابدأ اختبارًا وستُحفظ نتيجته هنا.</li>'; return; }
    ul.innerHTML = list.slice(0, 12).map(function (a) {
      var cls = a.percent >= 70 ? "good" : "bad";
      return '<li><a href="exam.html?section=' + encodeURIComponent(a.section) + '&bank=' + encodeURIComponent(a.bank) + '">' +
        esc(a.title) + '</a><span class="badge ' + cls + '">' + a.correct + '/' + a.total + ' · ' + a.percent + '%</span>' +
        '<span class="when">' + esc(fmtDate(a.ts)) + '</span></li>';
    }).join("");
  }

  /* ---------- section page ---------- */
  function renderSection(sectionId) {
    var meta = sectionMeta(sectionId);
    if (!meta) { shell('<p class="empty">القسم غير موجود. <a href="index.html">العودة للرئيسية</a></p>'); return; }
    shell('<p class="meta"><a href="index.html">الرئيسية</a> / ' + esc(meta.short || meta.title) + '</p>' +
      '<h1>' + esc(meta.title) + '</h1><p class="lead">' + esc(meta.desc) + '</p>' +
      '<div class="grid" id="banks"><div class="card"><p class="empty">جارٍ تحميل النماذج…</p></div></div>');
    ensureSection(sectionId).then(function (banks) {
      var box = document.getElementById("banks");
      if (!banks.length) { box.innerHTML = '<div class="card"><p class="empty">لا توجد نماذج فى هذا القسم بعد.</p></div>'; return; }
      box.innerHTML = banks.map(function (b) {
        var best = bestFor(b.id), n = countFor(b.id);
        var bestTxt = best ? '<span class="badge good">أفضل نتيجة ' + best.percent + '%</span>' : '<span class="badge">لم تُجرَّب بعد</span>';
        var cntTxt = n ? '<span class="badge">' + n + ' محاولة محفوظة</span>' : '';
        return '<div class="card bank">' +
          '<div class="info"><h3>' + esc(b.title) + '</h3>' +
          '<p class="meta">' + esc(b.desc || "") + '</p>' +
          '<div class="meta">' + b.questions.length + ' سؤالًا · ' + (b.minutes || 20) + ' دقيقة · النجاح من ' + (b.pass || 70) + '% ' +
          bestTxt + ' ' + cntTxt + '</div></div>' +
          '<div class="side">' +
          '<a class="btn" href="exam.html?section=' + encodeURIComponent(sectionId) + '&bank=' + encodeURIComponent(b.id) + '">ابدأ الاختبار</a>' +
          '<a class="btn ghost" href="exam.html?section=' + encodeURIComponent(sectionId) + '&bank=' + encodeURIComponent(b.id) + '&mode=study">مراجعة الإجابات</a>' +
          '</div></div>';
      }).join("");
    }).catch(function (e) {
      document.getElementById("banks").innerHTML = '<div class="card"><p class="empty">تعذر تحميل النماذج: ' + esc(e.message) + '</p></div>';
    });
  }

  /* ---------- exam page ---------- */
  function renderExam(sectionId, bankId, mode) {
    shell('<p class="empty">جارٍ تحميل النموذج…</p>');
    ensureSection(sectionId).then(function () {
      var bank = findBank(sectionId, bankId);
      if (!bank) { shell('<p class="empty">النموذج غير موجود. <a href="section.html?id=' + esc(sectionId) + '">العودة للقسم</a></p>'); return; }
      if (mode === "study") return renderStudy(sectionId, bank);
      renderIntro(sectionId, bank);
    }).catch(function (e) {
      shell('<p class="empty">تعذر تحميل النموذج: ' + esc(e.message) + '</p>');
    });
  }

  function renderStudy(sectionId, bank) {
    var rand = rng(20260101 + bank.questions.length);
    var html = '<p class="meta"><a href="index.html">الرئيسية</a> / <a href="section.html?id=' + esc(sectionId) + '">' +
      esc((sectionMeta(sectionId) || {}).short || "") + '</a> / ' + esc(bank.title) + '</p>' +
      '<h1>' + esc(bank.title) + ' — مراجعة الإجابات</h1>' +
      '<p class="lead">كل الأسئلة مع الإجابة الصحيحة والشرح والمصدر. ' +
      '<a class="btn" style="margin-inline-start:10px" href="exam.html?section=' + encodeURIComponent(sectionId) + '&bank=' + encodeURIComponent(bank.id) + '">ابدأ الاختبار</a></p>';
    bank.questions.forEach(function (q, i) {
      var opts = q.o.map(function (t, k) { return { t: t, k: k }; });
      html += '<div class="rev"><div class="qnum">سؤال ' + (i + 1) + ' من ' + bank.questions.length + '</div>' +
        '<div class="qtext">' + esc(q.q) + '</div>';
      opts.forEach(function (o) {
        var cls = o.k === q.a ? "opt correct" : "opt";
        html += '<div class="' + cls + '"><span class="k">' + (o.k === q.a ? "✓" : "") + '</span><span>' + esc(o.t) + '</span></div>';
      });
      html += '<div class="expl">' + esc(q.e) + '</div>' +
        '<div class="src">المصدر: ' + esc((bank.src && bank.src.label) || "") + ' — ' + esc(q.s) +
        (q.u ? ' · <a href="' + esc(q.u) + '" target="_blank" rel="noopener">فتح المرجع</a>' : '') + '</div></div>';
    });
    shell(html);
  }

  function renderIntro(sectionId, bank) {
    var best = bestFor(bank.id);
    var html = '<p class="meta"><a href="index.html">الرئيسية</a> / <a href="section.html?id=' + esc(sectionId) + '">' +
      esc((sectionMeta(sectionId) || {}).short || "") + '</a> / ' + esc(bank.title) + '</p>' +
      '<div class="card"><h1>' + esc(bank.title) + '</h1>' +
      '<p class="lead">' + esc(bank.desc || "") + '</p>' +
      '<div class="chips"><span class="chip">' + bank.questions.length + ' سؤالًا</span>' +
      '<span class="chip">' + (bank.minutes || 20) + ' دقيقة</span>' +
      '<span class="chip">النجاح من ' + (bank.pass || 70) + '%</span>' +
      (best ? '<span class="chip">أفضل نتيجة سابقة ' + best.percent + '%</span>' : '') + '</div>' +
      '<p class="meta">الأسئلة بترتيبها، والخيارات تُخلط فى كل محاولة. المؤقّت يبدأ عند الضغط على الزر، والنتيجة تظهر فور التسليم مع مراجعة كل سؤال.</p>' +
      '<div class="actions"><button class="btn big" id="start">ابدأ الاختبار الآن</button>' +
      '<a class="btn ghost" href="exam.html?section=' + encodeURIComponent(sectionId) + '&bank=' + encodeURIComponent(bank.id) + '&mode=study">مراجعة الإجابات أولًا</a></div></div>';
    shell(html);
    document.getElementById("start").onclick = function () { runExam(sectionId, bank); };
  }

  function runExam(sectionId, bank) {
    var rand = rng(Date.now() % 1000000007);
    var display = bank.questions.map(function (q) {
      var idxs = q.o.map(function (_, k) { return k; });
      shuffle(idxs, rand);
      return { order: idxs, correctPos: idxs.indexOf(q.a) };
    });
    var answers = bank.questions.map(function () { return null; });
    var cur = 0;
    var total = bank.questions.length;
    var limit = (bank.minutes || 20) * 60;
    var remain = limit;
    var startedAt = Date.now();
    var timerId = null;
    var finished = false;

    var page = document.createElement("div");
    document.querySelector("main").innerHTML = "";
    document.querySelector("main").appendChild(page);

    function answeredCount() { return answers.filter(function (a) { return a !== null; }).length; }

    function paint() {
      var q = bank.questions[cur];
      var d = display[cur];
      var optsHtml = d.order.map(function (origIdx, pos) {
        var sel = answers[cur] === origIdx;
        return '<label class="opt' + (sel ? " sel" : "") + '" data-pos="' + pos + '">' +
          '<input type="radio" name="opt" ' + (sel ? "checked" : "") + ' value="' + origIdx + '">' +
          '<span class="k">' + "ABCD".charAt(pos) + '</span><span>' + esc(q.o[origIdx]) + '</span></label>';
      }).join("");
      page.innerHTML =
        '<div class="exambar"><span class="t">' + esc(bank.title) + '</span>' +
        '<span class="badge">سؤال ' + (cur + 1) + ' من ' + total + '</span>' +
        '<span class="badge">أُجيب ' + answeredCount() + '</span>' +
        '<span class="timer" id="timer">' + fmtTime(remain) + '</span></div>' +
        '<div class="layout"><div class="qcard"><div class="qnum">سؤال ' + (cur + 1) + '</div>' +
        '<div class="qtext">' + esc(q.q) + '</div>' + optsHtml +
        '<div class="nav">' +
        '<button class="btn plain" id="prev"' + (cur === 0 ? " disabled" : "") + '>السابق</button>' +
        '<span class="spacer"></span>' +
        (cur < total - 1 ? '<button class="btn" id="next">التالى</button>'
                         : '<button class="btn" id="finish">إنهاء وتسليم</button>') +
        '</div></div>' +
        '<div class="palette"><h4>خريطة الأسئلة</h4><div class="pal" id="pal"></div>' +
        '<div class="legend">الأخضر: تمت الإجابة · الإطار: السؤال الحالى</div>' +
        '<div class="nav" style="margin-top:12px"><button class="btn ghost" id="submit">تسليم وإنهاء</button></div></div></div>';

      var pal = document.getElementById("pal");
      for (var i = 0; i < total; i++) {
        var b = document.createElement("button");
        b.textContent = i + 1;
        if (answers[i] !== null) b.className = "done";
        if (i === cur) b.className += " cur";
        b.onclick = (function (n) { return function () { cur = n; paint(); }; })(i);
        pal.appendChild(b);
      }
      page.querySelectorAll(".opt").forEach(function (el) {
        el.onclick = function () {
          var v = parseInt(el.getAttribute("data-pos"), 10);
          answers[cur] = d.order[v];
          paint();
        };
      });
      var p = document.getElementById("prev"); if (p) p.onclick = function () { cur--; paint(); };
      var n = document.getElementById("next"); if (n) n.onclick = function () { cur++; paint(); };
      var f = document.getElementById("finish"); if (f) f.onclick = function () { trySubmit(); };
      document.getElementById("submit").onclick = function () { trySubmit(); };
      updateTimer();
    }

    function updateTimer() {
      var t = document.getElementById("timer");
      if (!t) return;
      t.textContent = fmtTime(remain);
      if (remain <= 60) t.className = "timer low";
    }

    function trySubmit() {
      var left = total - answeredCount();
      if (left > 0 && !window.confirm("لم تُجب عن " + left + " سؤالًا. هل تريد التسليم الآن؟")) return;
      finish(false);
    }

    function finish(auto) {
      if (finished) return;
      finished = true;
      if (timerId) clearInterval(timerId);
      window.onbeforeunload = null;
      var correct = 0;
      bank.questions.forEach(function (q, i) { if (answers[i] === q.a) correct++; });
      var percent = Math.round((correct / total) * 100);
      var seconds = Math.min(limit, Math.round((Date.now() - startedAt) / 1000));
      saveAttempt({
        bank: bank.id, section: sectionId, title: bank.title,
        correct: correct, total: total, percent: percent, seconds: seconds, ts: Date.now()
      });
      renderResult(sectionId, bank, { answers: answers, display: display, correct: correct, percent: percent, seconds: seconds, auto: auto });
    }

    function tick() {
      remain--;
      if (remain <= 0) { remain = 0; updateTimer(); finish(true); return; }
      updateTimer();
    }

    window.onbeforeunload = function () { if (!finished) return "الاختبار جارٍ، وتغيير الصفحة سيلغى المحاولة."; };

    paint();
    timerId = setInterval(tick, 1000);
  }

  function renderResult(sectionId, bank, r) {
    var total = bank.questions.length;
    var passed = r.percent >= (bank.pass || 70);
    var html = '<p class="meta"><a href="index.html">الرئيسية</a> / <a href="section.html?id=' + esc(sectionId) + '">' +
      esc((sectionMeta(sectionId) || {}).short || "") + '</a> / ' + esc(bank.title) + '</p>';
    html += '<div class="card"><div class="score">' +
      '<div class="ring" style="--p:' + r.percent + '"><div class="in"><b>' + r.percent + '%</b><span>' + r.correct + ' من ' + total + '</span></div></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + (passed ? "ناجح" : "لم تصل لحد النجاح") + '</b><span>حد النجاح ' + (bank.pass || 70) + '%</span></div>' +
      '<div class="stat"><b>' + r.correct + '</b><span>إجابة صحيحة</span></div>' +
      '<div class="stat"><b>' + (total - r.correct) + '</b><span>إجابة غير صحيحة</span></div>' +
      '<div class="stat"><b>' + fmtTime(r.seconds) + '</b><span>الزمن المستغرق</span></div>' +
      '</div></div>' +
      (r.auto ? '<p class="badge warn">انتهى الوقت وسُلّم الاختبار تلقائيًا.</p>' : '') +
      '<div class="actions" style="margin-top:14px">' +
      '<button class="btn" id="again">إعادة الاختبار</button>' +
      '<a class="btn ghost" href="section.html?id=' + encodeURIComponent(sectionId) + '">نماذج القسم</a>' +
      '<a class="btn plain" href="index.html">الرئيسية</a></div></div>';
    html += '<h2>مراجعة الأسئلة</h2>';
    bank.questions.forEach(function (q, i) {
      var chosen = r.answers[i];
      var ok = chosen === q.a;
      var d = r.display[i];
      var opts = d.order.map(function (origIdx, pos) {
        var cls = "opt";
        if (origIdx === q.a) cls += " correct";
        else if (origIdx === chosen) cls += " wrong";
        var mark = origIdx === q.a ? "✓" : (origIdx === chosen ? "✗" : "");
        return '<div class="' + cls + '"><span class="k">' + "ABCD".charAt(pos) + '</span><span>' + esc(q.o[origIdx]) +
          '</span><span class="k" style="margin-inline-start:auto">' + mark + '</span></div>';
      }).join("");
      html += '<div class="rev"><div class="qnum">سؤال ' + (i + 1) + ' <span class="badge ' + (ok ? "good" : "bad") + '">' +
        (ok ? "صحيحة" : "غير صحيحة") + '</span></div>' +
        '<div class="qtext">' + esc(q.q) + '</div>' + opts +
        '<div class="ans">إجابتك: <b>' + (chosen === null ? "لم تُجب" : esc(q.o[chosen])) + '</b></div>' +
        '<div class="ans">الإجابة الصحيحة: <b>' + esc(q.o[q.a]) + '</b></div>' +
        '<div class="expl">' + esc(q.e) + '</div>' +
        '<div class="src">المصدر: ' + esc((bank.src && bank.src.label) || "") + ' — ' + esc(q.s) +
        (q.u ? ' · <a href="' + esc(q.u) + '" target="_blank" rel="noopener">فتح المرجع</a>' : '') + '</div></div>';
    });
    shell(html);
    document.getElementById("again").onclick = function () {
      location.href = "exam.html?section=" + encodeURIComponent(sectionId) + "&bank=" + encodeURIComponent(bank.id) + "&r=" + Date.now();
    };
  }

  /* ---------- boot ---------- */
  function boot() {
    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    else if (page === "section") renderSection(qs("id"));
    else if (page === "exam") renderExam(qs("section"), qs("bank"), qs("mode"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
