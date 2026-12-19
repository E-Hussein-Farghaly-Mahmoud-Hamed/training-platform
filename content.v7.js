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
    U.loadJSON("data/flashcards.json").then(function (F) {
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
    Promise.all([U.articles(), U.loadJSON("data/flashcards.json")]).then(function (res) {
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
    Promise.all([U.articles(), U.loadJSON("data/flashcards.json")]).then(function (res) {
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
