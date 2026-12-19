/* منصة التدريب — محتوى v8: البطاقات (flashcards)، المقالات (Markdown)، مقال اليوم */
(function () {
  "use strict";
  var TP = window.TP, U = TP.util;
  var $ = U.$, $$ = U.$$, esc = U.esc, icon = U.icon;

  /* ---------- عارض Markdown بسيط: ## عناوين، قوائم نقطية ومرقّمة، فقرات ---------- */
  function md(src) {
    var lines = String(src || "").replace(/\r/g, "").split("\n");
    var out = [], list = false, num = false;
    function close() {
      if (list) { out.push("</ul>"); list = false; }
      if (num) { out.push("</ol>"); num = false; }
    }
    lines.forEach(function (raw) {
      var l = raw.trim();
      if (!l) { close(); return; }
      if (/^###\s+/.test(l)) { close(); out.push("<h3>" + esc(l.replace(/^###\s+/, "")) + "</h3>"); return; }
      if (/^##\s+/.test(l)) { close(); out.push("<h2>" + esc(l.replace(/^##\s+/, "")) + "</h2>"); return; }
      if (/^#\s+/.test(l)) { close(); out.push("<h2>" + esc(l.replace(/^#\s+/, "")) + "</h2>"); return; }
      if (/^[-*•]\s+/.test(l)) {
        if (num) { out.push("</ol>"); num = false; }
        if (!list) { out.push('<ul class="list">'); list = true; }
        out.push("<li>" + icon("check", "ic16") + "<span>" + esc(l.replace(/^[-*•]\s+/, "")) + "</span></li>");
        return;
      }
      if (/^\d+[.)]\s+/.test(l)) {
        if (list) { out.push("</ul>"); list = false; }
        if (!num) { out.push('<ol class="mdol">'); num = true; }
        out.push("<li>" + esc(l.replace(/^\d+[.)]\s+/, "")) + "</li>");
        return;
      }
      close();
      out.push("<p>" + esc(l) + "</p>");
    });
    close();
    return out.join("");
  }
  TP.md = md;

  /* ---------- البطاقات ---------- */
  TP.pages.cards = function () {
    U.head("بطاقات المراجعة — منصة التدريب");
    U.loadJSON("flashcards.json").then(function (F) {
      var decks = F.decks || {}, keys = Object.keys(decks).filter(function (k) { return decks[k].length; });
      if (!keys.length) throw new Error("لا بطاقات");
      var want = U.qs("f"), field = want && decks[want] ? want : keys[0];
      var list = decks[field], idx = 0, flipped = false, st = U.cardState(), know = st[field] || {};

      function draw() {
        var card = list[idx], state = know[idx], doneN = Object.keys(know).length;
        U.setHTML(
          '<div class="between" style="flex-wrap:wrap;gap:12px"><div><h1>بطاقات المراجعة</h1>' +
          '<p class="muted">' + (F.fields[field] || field) + ' — اضغط البطاقة لقلبها، وعلّمها «أعرفها» أو «أراجعها».</p></div>' +
          '<div class="searchbox" style="max-width:320px">' + icon("filter") + '<select id="deckSel">' +
          keys.map(function (k) {
            return '<option value="' + k + '"' + (k === field ? " selected" : "") + ">" + esc(F.fields[k] || k) + " (" + decks[k].length + ")</option>";
          }).join("") + "</select></div></div>" +
          '<div class="grid g3" style="margin-top:16px">' + U.statTile("بطاقات المجال", list.length, "cards") +
            U.statTile("أتقنتها", doneN, "check") + U.statTile("الموضع", (idx + 1) + "/" + list.length, "target") + "</div>" +
          '<div class="flashwrap"><button class="flash' + (flipped ? " flip" : "") + '" id="flash" type="button">' +
            '<span class="flabel">' + (flipped ? "الظهر" : "الوجه") + "</span>" +
            "<b>" + esc(flipped ? card.b : card.f) + "</b>" +
            (state ? '<span class="chip ' + (state === "know" ? "good" : "warn") + '">' + (state === "know" ? "أتقنتها" : "للمراجعة") + "</span>" : "") +
          "</button></div>" +
          '<div class="row" style="justify-content:center;gap:8px;margin-top:14px;flex-wrap:wrap">' +
            '<button class="btn ghost" id="prevCard">' + icon("arrow", "ic16") + " السابقة</button>" +
            '<button class="btn" id="knowBtn">' + icon("check", "ic16") + " أعرفها</button>" +
            '<button class="btn ghost" id="revBtn">أراجعها</button>' +
            '<button class="btn ghost" id="nextCard">التالية ' + icon("left", "ic16") + "</button></div>" +
          '<div class="center" style="margin-top:14px;max-width:420px;margin-inline:auto"><div class="between small muted"><span>تقدّم الإتقان</span><span class="num">' + U.pct(doneN, list.length) + '%</span></div>' + U.bar(U.pct(doneN, list.length)) + "</div>" +
          '<div class="small muted center" style="margin-top:8px">' + doneN + " من " + list.length + " بطاقة فى هذا المجال</div>"
        );
        $("#flash").onclick = function () { flipped = !flipped; draw(); };
        $("#prevCard").onclick = function () { idx = (idx - 1 + list.length) % list.length; flipped = false; draw(); };
        $("#nextCard").onclick = function () { idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#knowBtn").onclick = function () { U.setCardState(field, idx, "know"); know[idx] = "know"; idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#revBtn").onclick = function () { U.setCardState(field, idx, "review"); know[idx] = "review"; idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#deckSel").onchange = function () { location.href = "cards.html?f=" + encodeURIComponent(this.value); };
      }
      draw();
    }).catch(U.fail);
  };

  /* ---------- المقالات ---------- */
  TP.pages.articles = function () {
    U.head("المقالات — منصة التدريب");
    Promise.all([U.articles(), U.loadJSON("flashcards.json")]).then(function (res) {
      var list = res[0].articles, labels = (res[1] && res[1].fields) || {};
      var fields = [];
      list.forEach(function (a) { if (a.field && fields.indexOf(a.field) < 0) fields.push(a.field); });
      var active = U.qs("f") || "";
      U.setHTML('<div class="between" style="flex-wrap:wrap;gap:12px"><div><h1>المقالات</h1>' +
        '<p class="muted">' + list.length + ' مقالًا قصيرًا يشرح فكرة عملية، وينتهى بخطوات قابلة للتنفيذ.</p></div>' +
        '<div class="searchbox" style="max-width:320px">' + icon("search") + '<input id="aq" type="search" placeholder="ابحث فى العناوين…" aria-label="بحث"></div></div>' +
        '<div class="chips" id="afields" style="margin-top:14px"><button class="chip' + (active ? "" : " on") + '" data-f="">الكل (' + list.length + ")</button>" +
        fields.map(function (f) {
          var n = list.filter(function (a) { return a.field === f; }).length;
          return '<button class="chip' + (active === f ? " on" : "") + '" data-f="' + esc(f) + '">' + esc(labels[f] || f) + " (" + n + ")</button>";
        }).join("") + "</div>" +
        '<div class="grid auto" id="alist" style="margin-top:16px"></div><div class="small muted center" id="acount" style="margin-top:14px"></div>');
      var field = active, q = "";
      function draw() {
        var items = list.filter(function (a) {
          if (field && a.field !== field) return false;
          if (q && U.norm(a.title + " " + (a.summary || "")).indexOf(U.norm(q)) < 0) return false;
          return true;
        });
        $("#alist").innerHTML = items.length ? items.map(function (a) {
          return '<a class="card hover artcard" href="article.html?id=' + encodeURIComponent(a.id) + '">' +
            '<div class="between"><span class="chip grey">' + esc(labels[a.field] || a.field || "مقال") + "</span>" +
            '<span class="small muted num">' + a.minutes + " د</span></div>" +
            "<h3>" + esc(a.title) + "</h3><p class=\"small\">" + esc(a.summary || "") + "</p></a>";
        }).join("") : '<div class="card center muted">لا مقالات مطابقة</div>';
        $("#acount").textContent = items.length + " من " + list.length + " مقالًا";
      }
      $("#aq").oninput = function () { q = this.value; draw(); };
      $$("#afields .chip").forEach(function (b) {
        b.onclick = function () {
          field = b.getAttribute("data-f");
          $$("#afields .chip").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); draw();
        };
      });
      draw();
    }).catch(U.fail);
  };

  TP.pages.article = function () {
    var id = U.qs("id");
    Promise.all([U.articles(), U.loadJSON("flashcards.json")]).then(function (res) {
      var list = res[0].articles, labels = (res[1] && res[1].fields) || {};
      var a = list.filter(function (x) { return x.id === id; })[0] || list[0];
      if (!a) throw new Error("لا مقال");
      U.head(a.title + " — منصة التدريب");
      var more = list.filter(function (x) { return x.field === a.field && x.id !== a.id; }).slice(0, 3);
      U.setHTML('<div class="row"><a class="link small row" style="gap:4px" href="articles.html">' + icon("arrow", "ic14") + " المقالات</a></div>" +
        '<article class="card pad-lg" style="margin-top:10px;max-width:780px">' +
        '<span class="chip grey">' + esc(labels[a.field] || a.field || "مقال") + "</span>" +
        '<h1 style="margin-top:10px">' + esc(a.title) + "</h1>" +
        '<div class="small muted">' + a.minutes + " دقائق قراءة</div>" +
        (a.summary ? '<p class="lead">' + esc(a.summary) + "</p>" : "") +
        '<div class="artbody">' + md(a.body) + "</div>" +
        '<div class="row" style="margin-top:18px;gap:8px;flex-wrap:wrap"><a class="btn ghost sm" href="articles.html?f=' + encodeURIComponent(a.field || "") + '">مقالات المجال</a>' +
        '<a class="btn ghost sm" href="exam.html?s=all&amp;m=__all">اختبار شامل</a></div>' +
        "</article>" +
        (more.length ? '<div class="sechead"><h2>مقالات قريبة</h2></div><div class="grid auto">' + more.map(function (x) {
          return '<a class="card hover artcard" href="article.html?id=' + encodeURIComponent(x.id) + '"><h3>' + esc(x.title) + '</h3><p class="small muted">' + esc(x.summary || "") + "</p></a>";
        }).join("") + "</div>" : ""));
    }).catch(U.fail);
  };
})();

/* ================= بحث سريع على فهرس خفيف (idx) — لا يقرأ ملفات الأقسام إلا عند الطلب ================= */
(function () {
  "use strict";
  var TP = window.TP, U = TP.util;
  var $ = U.$, $$ = U.$$, esc = U.esc, icon = U.icon;

  TP.pages.search = function () {
    U.head("بحث — منصة التدريب");
    var q0 = U.qs("q");
    U.setHTML('<h1>بحث شامل</h1>' +
      '<p class="muted">يبحث فى نص كل سؤال عبر فهرس خفيف لكل قسم، ثم يجلب تفاصيل السؤال عند الطلب فقط.</p>' +
      '<form class="searchbox big" action="search.html" style="margin-top:12px">' + icon("search") +
      '<input id="sq" name="q" type="search" placeholder="اكتب كلمة: VOR، PivotTable، phishing…" value="' + esc(q0) + '" aria-label="بحث"><button type="submit">بحث</button></form>' +
      '<div id="sres" style="margin-top:18px"></div>');
    $("#sq").focus();

    var hits = [], ghits = [], ahits = [], scanned = 0, totalSecs = 0, nq = "", running = 0;

    function detail(hit, btn) {
      btn.disabled = true;
      btn.textContent = "جارٍ التحميل…";
      U.section(hit.s).then(function (sec) {
        var m = U.findModel(sec, hit.m);
        var q = m && m.questions[hit.qi];
        if (!q) { btn.textContent = "تعذّر"; return; }
        var box = document.createElement("div");
        box.innerHTML = '<ul class="optlist-static">' + q.options.map(function (o, k) {
          return "<li" + (k === q.answer ? ' class="correct"' : "") + ">" + esc(o) + "</li>";
        }).join("") + "</ul>" + '<div class="expl"><p>' + esc(q.explain || "") + "</p>" + U.srcLine(q) + "</div>";
        btn.parentNode.replaceChild(box, btn);
      }).catch(function () { btn.textContent = "تعذّر التحميل"; btn.disabled = false; });
    }

    function paint() {
      var box = $("#sres");
      var qh = hits.slice(0, 60);
      box.innerHTML =
        '<div class="small muted">' + (running ? "جارٍ الفحص: " + scanned + " من " + totalSecs + " قسمًا… " : "") +
        hits.length + ' سؤالًا · ' + ghits.length + " مصطلحًا · " + ahits.length + " مقالًا</div>" +
        (qh.length ? '<div class="sechead"><h2>أسئلة</h2></div>' + qh.map(function (h, i) {
          return '<div class="card hit"><div class="small muted">' + esc(h.st) + " · " + esc(h.m) + "</div>" +
            '<p class="qtext small" style="margin-top:6px">' + esc(h.t) + "</p>" +
            '<div class="row" style="gap:8px;margin-top:8px"><button class="btn ghost sm" data-h="' + i + '">اعرض الإجابة</button>' +
            '<a class="btn ghost sm" href="exam.html?s=' + h.s + "&amp;m=" + h.m + '">اختبار النموذج</a></div></div>';
        }).join("") : "") +
        (ghits.length ? '<div class="sechead"><h2>مصطلحات</h2></div><div class="grid auto">' + ghits.slice(0, 24).map(function (t) {
          return '<div class="card term"><b class="latin termabbr">' + esc(t.a || "") + '</b><div class="small muted latin">' + esc(t.f || "") + "</div><p>" + esc(t.ar || "") + "</p></div>";
        }).join("") + "</div>" : "") +
        (ahits.length ? '<div class="sechead"><h2>مقالات</h2></div>' + ahits.map(function (a) {
          return '<a class="card hover hit" href="article.html?id=' + encodeURIComponent(a.id) + '"><h3>' + esc(a.title) + '</h3><p class="small muted">' + esc(a.summary || "") + "</p></a>";
        }).join("") : "") +
        (!hits.length && !ghits.length && !ahits.length && !running ? '<div class="card center muted">لا نتائج — جرّب كلمة أقصر أو بالإنجليزية.</div>' : "");
      $$("[data-h]", box).forEach(function (b) {
        b.onclick = function () { detail(hits[+b.getAttribute("data-h")], b); };
      });
    }

    function run() {
      var q = $("#sq").value.trim();
      if (!q) { $("#sres").innerHTML = '<div class="card muted center">اكتب كلمة للبحث.</div>'; return; }
      nq = U.norm(q);
      hits = []; ghits = []; ahits = []; scanned = 0; running = 1;
      $("#sres").innerHTML = '<div class="card muted center">جارٍ البحث…</div>';

      U.glossary().then(function (g) {
        ghits = (g.terms || []).filter(Boolean).filter(function (t) {
          return U.norm([t.a, t.f, t.ar].join(" ")).indexOf(nq) >= 0;
        });
        paint();
      }).catch(function () {});

      U.articles().then(function (d) {
        ahits = d.articles.filter(function (a) { return U.norm(a.title + " " + (a.summary || "")).indexOf(nq) >= 0; });
        paint();
      }).catch(function () {});

      U.index().then(function (ix) {
        var live = U.liveSections(ix);
        totalSecs = live.length;
        var left = live.length;
        if (!left) { running = 0; paint(); return; }
        live.forEach(function (s) {
          U.loadJSON(s.id + ".idx.json").catch(function () { return U.loadJSON(s.id + ".json").then(function (sec) { var rows = []; sec.models.forEach(function (m) { m.questions.forEach(function (q, i) { rows.push([m.id, i, q.q]); }); }); return rows; }); }).then(function (rows) {
            for (var i = 0; i < rows.length; i++) {
              var r = rows[i];
              if (U.norm(r[2]).indexOf(nq) >= 0) hits.push({ s: s.id, st: s.short || s.title, m: r[0], qi: r[1], t: r[2] });
            }
          }).catch(function () {}).then(function () {
            scanned++; left--;
            if (!left) running = 0;
            paint();
          });
        });
      }).catch(U.fail);
    }

    $("#sq").onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); run(); } };
    if (q0) run(); else $("#sres").innerHTML = '<div class="card muted center">اكتب كلمة للبحث فى الأسئلة والمصطلحات والمقالات.</div>';
  };
})();
