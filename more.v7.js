/* منصة التدريب — صفحات v7: النتيجة، المحفوظات، القاموس، البطاقات، المقالات، الخطة، البحث، الشهادة */
(function () {
  "use strict";
  var TP = window.TP, U = TP.util;
  var $ = U.$, $$ = U.$$, esc = U.esc, icon = U.icon;

  function loadSectionsFor(ids) {
    var uniq = ids.filter(function (v, i, a) { return a.indexOf(v) === i; });
    return Promise.all(uniq.map(function (id) { return U.section(id).then(function (s) { return [id, s]; }); }))
      .then(function (pairs) { var map = {}; pairs.forEach(function (p) { map[p[0]] = p[1]; }); return map; });
  }
  function questionOf(map, s, m, qi) {
    var sec = map[s]; if (!sec) return null;
    var mod = U.findModel(sec, m); if (!mod) return null;
    return mod.questions[qi] || null;
  }

  /* ================= النتيجة ================= */
  TP.pages.result = function () {
    var a = U.attemptById(U.qs("a"));
    if (!a) return U.setHTML('<div class="card pad-lg center"><h1>لا توجد نتيجة</h1><p class="muted">المحاولة غير موجودة على هذا الجهاز.</p><a class="btn" href="sections.html">ابدأ اختبارًا</a></div>');
    U.head("نتيجة " + a.pct + "% — منصة التدريب");
    var passed = a.pct >= (a.pass || 70);
    var ids = a.answers.map(function (x) { return x.s; });
    loadSectionsFor(ids).then(function (map) {
      var wrongIdx = a.answers.filter(function (x) { return !x.ok; }).map(function (x) { return x.qi; });
      var wrongList = wrongIdx.join(",");
      var review = a.answers.map(function (x, i) {
        var q = questionOf(map, x.s, x.m, x.qi);
        if (!q) return "";
        var sec = map[x.s], mod = U.findModel(sec, x.m);
        var marked = U.isBookmarked(x.s, x.m, x.qi);
        return '<div class="card rev">' +
          '<div class="between"><span class="small muted row" style="gap:6px">' + icon(x.ok ? "check" : "x", "ic16 " + (x.ok ? "ok" : "no")) +
            '<span class="num">سؤال ' + (i + 1) + "</span> · " + esc(mod ? mod.title : "") + '</span>' +
            '<span class="chip ' + (x.ok ? "good" : "bad") + '">' + (x.ok ? "صحيحة" : "خطأ") + "</span></div>" +
          '<p class="qtext small" style="margin-top:8px">' + esc(q.q) + "</p>" +
          '<ul class="optlist-static">' + q.options.map(function (o, k) {
            var cls = k === q.answer ? "correct" : (k === x.pick ? "wrong" : "");
            return "<li class=\"" + cls + "\">" + esc(o) + (k === x.pick ? ' <span class="tag">إجابتك</span>' : "") + "</li>";
          }).join("") + "</ul>" +
          '<div class="expl"><b>الشرح</b><p>' + esc(q.explain || "") + "</p>" + U.srcLine(q) + "</div>" +
          '<div class="row" style="margin-top:8px"><button class="btn ghost sm" data-bm="' + x.s + "|" + x.m + "|" + x.qi + '">' +
            (marked ? "إزالة من المحفوظات" : "حفظ السؤال") + "</button>" +
            '<a class="btn ghost sm" href="model.html?s=' + x.s + "&amp;m=" + x.m + '">فتح النموذج</a></div>' +
          "</div>";
      }).join("");

      var C = 2 * Math.PI * 54, off = C * (1 - a.pct / 100);
      U.setHTML(
        '<div class="result-hero card pad-lg">' +
          '<div class="between" style="gap:18px;flex-wrap:wrap;align-items:center">' +
            '<div class="row" style="gap:18px">' +
              '<div class="ring ' + (passed ? "pass" : "fail") + '"><svg viewBox="0 0 120 120">' +
                '<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="10"/>' +
                '<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" ' +
                'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 60 60)"/>' +
                '</svg><b class="num">' + a.pct + "%</b></div>" +
              "<div><h1>" + (passed ? "أحسنت — اجتزت الاختبار" : "لم تجتز بعد") + "</h1>" +
              '<p class="muted">' + esc(a.title) + "</p>" +
              '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">' + U.pill(a.correct + " من " + a.total + " صحيحة", "grey") +
              U.pill("النجاح " + (a.pass || 70) + "%", "grey") + U.pill(U.fmtTime(a.dur), "grey") + U.pill(U.fmtDate(a.ts), "grey") + "</div></div>" +
            "</div>" +
            '<div class="stack" style="min-width:220px">' +
              (passed ? '<a class="btn" href="certificate.html?a=' + a.id + '">' + icon("trophy", "ic16") + " شهادة الإتمام</a>" : "") +
              (wrongIdx.length ? '<a class="btn ' + (passed ? "ghost" : "") + '" href="exam.html?s=' + a.s + "&amp;m=" + a.m + "&amp;wrong=" + wrongList + '">أعد الأخطاء فقط (' + wrongIdx.length + ")</a>" : "") +
              '<a class="btn ghost" href="exam.html?s=' + a.s + "&amp;m=" + a.m + '">' + icon("refresh", "ic16") + " أعد الاختبار كاملًا</a>" +
              '<a class="btn ghost" href="' + (a.s === "all" ? "sections.html" : "section.html?s=" + a.s) + '">رجوع</a>' +
            "</div></div></div>" +
        (passed ? "" : '<div class="card flat" style="margin-top:14px;border-color:var(--warn);background:var(--warn-bg)"><b>الشهادة تُمنح عند ' + (a.pass || 70) + '% أو أعلى.</b> <span class="small">نتيجتك ' + a.pct + "% — راجع الأخطاء ثم أعد المحاولة.</span></div>") +
        '<div class="sechead"><h2>مراجعة الأسئلة</h2><span class="small muted">' + a.total + " سؤالًا</span></div>" +
        '<div class="stack">' + review + "</div>"
      );
      $$("[data-bm]").forEach(function (b) {
        b.onclick = function () {
          var p = b.getAttribute("data-bm").split("|");
          var on = U.toggleBookmark(p[0], p[1], +p[2]);
          b.textContent = on ? "إزالة من المحفوظات" : "حفظ السؤال";
        };
      });
    }).catch(U.fail);
  };

  /* ================= الشهادة ================= */
  TP.pages.certificate = function () {
    var a = U.attemptById(U.qs("a"));
    if (!a) return U.setHTML('<div class="card pad-lg center"><h1>لا شهادة</h1><p class="muted">المحاولة غير موجودة.</p><a class="btn" href="sections.html">ابدأ اختبارًا</a></div>');
    var pass = a.pass || 70;
    if (a.pct < pass) {
      return U.setHTML('<div class="card pad-lg center" style="max-width:560px;margin:40px auto"><h1>الشهادة غير متاحة</h1>' +
        '<p class="muted">الشهادة تُمنح عند ' + pass + "% أو أعلى. نتيجتك " + a.pct + "%.</p>" +
        '<div class="row" style="justify-content:center;gap:8px;margin-top:12px"><a class="btn" href="result.html?a=' + a.id + '">مراجعة النتيجة</a>' +
        '<a class="btn ghost" href="exam.html?s=' + a.s + "&amp;m=" + a.m + '">أعد المحاولة</a></div></div>');
    }
    var name = U.lsGet("train.v7.name", "");
    U.setHTML(
      '<div class="certwrap"><div class="cert" id="cert">' +
        '<div class="cert-top"><span class="mark">' + icon("target") + "</span><span>منصة التدريب</span></div>" +
        "<h1>شهادة إتمام اختبار</h1>" +
        '<p class="cert-line">تشهد المنصة بأن</p>' +
        '<div class="cert-name" id="certName">' + esc(name || "اكتب اسمك هنا") + "</div>" +
        '<p class="cert-line">قد اجتاز بنجاح</p>' +
        "<h2>" + esc(a.title) + "</h2>" +
        '<div class="cert-grid"><div><b class="num">' + a.pct + '%</b><span>النتيجة</span></div>' +
        '<div><b class="num">' + a.correct + "/" + a.total + "</b><span>الإجابات الصحيحة</span></div>" +
        '<div><b class="num">' + U.fmtDateLong(a.ts) + "</b><span>التاريخ</span></div></div>" +
        '<div class="cert-foot">حد النجاح ' + pass + "% · هذه الشهادة تُصدر آليًا من محاولة موثّقة على المنصة</div>" +
      "</div></div>" +
      '<div class="row" style="justify-content:center;gap:8px;margin-top:16px;flex-wrap:wrap">' +
        '<input class="nameinput" id="nameInput" placeholder="اسمك كما يظهر فى الشهادة" value="' + esc(name) + '">' +
        '<button class="btn" id="saveName">حفظ الاسم</button>' +
        '<button class="btn ghost" onclick="window.print()">' + icon("print", "ic16") + " طباعة / PDF</button>" +
        '<a class="btn ghost" href="result.html?a=' + a.id + '">رجوع للنتيجة</a></div>'
    );
    $("#saveName").onclick = function () {
      var v = $("#nameInput").value.trim();
      U.lsSet("train.v7.name", v);
      $("#certName").textContent = v || "اكتب اسمك هنا";
      U.toast("حُفظ الاسم");
    };
  };

  /* ================= المحفوظات ================= */
  TP.pages.bookmarks = function () {
    var list = U.bookmarks();
    U.head("المحفوظات — منصة التدريب");
    if (!list.length) {
      return U.setHTML('<h1>المحفوظات</h1><div class="card pad-lg center" style="margin-top:14px"><p class="muted">لا أسئلة محفوظة بعد. أثناء الاختبار أو المراجعة اضغط أيقونة الحفظ بجانب السؤال.</p><a class="btn" href="sections.html">ابدأ التدريب</a></div>');
    }
    loadSectionsFor(list.map(function (b) { return b.s; })).then(function (map) {
      var html = list.map(function (b, n) {
        var q = questionOf(map, b.s, b.m, b.i);
        if (!q) return "";
        var sec = map[b.s], mod = U.findModel(sec, b.m);
        return '<div class="card rev"><div class="between"><span class="small muted">' + esc(sec.short || sec.title) + " · " + esc(mod ? mod.title : "") + "</span>" +
          '<button class="btn ghost sm" data-del="' + n + '">إزالة</button></div>' +
          '<p class="qtext small" style="margin-top:8px">' + esc(q.q) + "</p>" +
          '<ul class="optlist-static">' + q.options.map(function (o, k) { return "<li" + (k === q.answer ? ' class="correct"' : "") + ">" + esc(o) + "</li>"; }).join("") + "</ul>" +
          '<div class="expl"><p>' + esc(q.explain || "") + "</p>" + U.srcLine(q) + "</div></div>";
      }).join("");
      U.setHTML("<h1>المحفوظات</h1><p class=\"muted\">" + list.length + ' سؤالًا محفوظًا على هذا الجهاز.</p><div class="stack" style="margin-top:14px">' + html + "</div>");
      $$("[data-del]").forEach(function (b) {
        b.onclick = function () {
          var l = U.bookmarks(); l.splice(+b.getAttribute("data-del"), 1); U.lsSet(U.K.bm, l); TP.pages.bookmarks();
        };
      });
    }).catch(U.fail);
  };

  /* ================= القاموس ================= */
  TP.pages.glossary = function () {
    U.head("قاموس المصطلحات — منصة التدريب");
    U.glossary().then(function (g) {
      g.terms = g.terms.filter(Boolean);
      var doms = Object.keys(g.domains);
      U.setHTML(
        '<div class="between" style="flex-wrap:wrap;gap:12px"><div><h1>قاموس المصطلحات</h1>' +
        '<p class="muted">' + g.terms.length + " مصطلحًا بشرح عربى وتوسيع إنجليزى، مرتبطًا بمجالات المنصة.</p></div>" +
        '<div class="searchbox" style="max-width:380px">' + icon("search") + '<input id="gq" type="search" placeholder="ابحث بالاختصار أو الاسم أو الشرح…" aria-label="بحث"></div></div>' +
        '<div class="chips" id="gdoms" style="margin-top:14px"><button class="chip on" data-d="">الكل (' + g.terms.length + ")</button>" +
        doms.map(function (d) {
          var n = g.terms.filter(function (t) { return t.d === d; }).length;
          return '<button class="chip" data-d="' + d + '">' + esc(g.domains[d]) + " (" + n + ")</button>";
        }).join("") + "</div>" +
        '<div class="grid auto" id="glist" style="margin-top:16px"></div>' +
        '<div class="small muted center" id="gcount" style="margin-top:14px"></div>'
      );
      var dom = "", q = U.qs("q");
      $("#gq").value = q;
      function draw() {
        var qq = U.norm($("#gq").value);
        var items = g.terms.filter(function (t) {
          if (dom && t.d !== dom) return false;
          if (!qq) return true;
          return U.norm([t.a, t.f, t.ar, g.domains[t.d]].join(" ")).indexOf(qq) >= 0;
        });
        $("#glist").innerHTML = items.length ? items.map(function (t) {
          return '<div class="card term"><div class="between"><b class="latin termabbr">' + esc(t.a || "") + '</b><span class="chip grey small">' + esc(g.domains[t.d] || "") + "</span></div>" +
            '<div class="small muted latin">' + esc(t.f || "") + "</div><p>" + esc(t.ar || "") + "</p></div>";
        }).join("") : '<div class="card center muted">لا نتائج مطابقة</div>';
        $("#gcount").textContent = items.length + " من " + g.terms.length + " مصطلحًا";
      }
      $("#gq").oninput = draw;
      $$("#gdoms .chip").forEach(function (b) {
        b.onclick = function () {
          dom = b.getAttribute("data-d");
          $$("#gdoms .chip").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); draw();
        };
      });
      draw();
    }).catch(U.fail);
  };

  /* ================= البطاقات ================= */
  TP.pages.cards = function () {
    var sid = U.qs("s"), mid = U.qs("m");
    U.head("بطاقات المراجعة — منصة التدريب");
    Promise.all([U.index(), U.cards()]).then(function (res) {
      var ix = res[0], C = res[1];
      var banks = [];
      U.liveSections(ix).forEach(function (s) {
        if (!C.cards) return;
        Object.keys(C.cards).forEach(function (b) {
          if (b.charAt(0) === s.id.charAt(0) && C.cards[b] && C.cards[b].length) banks.push({ s: s.id, st: s.short || s.title, b: b, n: C.cards[b].length });
        });
      });
      var bankIds = Object.keys(C.cards).filter(function (b) { return C.cards[b] && C.cards[b].length; });
      var active = mid && C.cards[mid] ? mid : (sid ? bankIds.filter(function (b) { return b.charAt(0) === sid.charAt(0); })[0] : bankIds[0]);
      if (!active) throw new Error("لا بطاقات");
      var secId = (ix.sections.filter(function (s) { return active.indexOf(s.id.charAt(0)) === 0; })[0] || {}).id || sid;
      var list = C.cards[active], idx = 0, flipped = false, st = U.cardState();
      var know = (st[active] || {});

      function draw() {
        var card = list[idx], state = know[idx];
        var doneN = Object.keys(know).length;
        U.setHTML(
          '<div class="between" style="flex-wrap:wrap;gap:12px"><div><h1>بطاقات المراجعة</h1>' +
          '<p class="muted">اضغط البطاقة لقلبها. «أعرفها» تُخفى من المراجعة، و«أراجعها» تُبقيها.</p></div>' +
          '<div class="searchbox" style="max-width:300px">' + icon("filter") + '<select id="bankSel">' +
          bankIds.map(function (b) {
            var sec = ix.sections.filter(function (s) { return b.indexOf(s.id.charAt(0)) === 0; })[0];
            return '<option value="' + b + '"' + (b === active ? " selected" : "") + ">" + esc(b + " · " + (sec ? sec.short : "")) + "</option>";
          }).join("") + "</select></div></div>" +
          '<div class="grid g3" style="margin-top:16px">' + U.statTile("بطاقات البنك", list.length, "cards") +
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
          '<div class="center" style="margin-top:14px;max-width:420px;margin-inline:auto"><div class="between small muted"><span>تقدّم الإتقان</span><span class="num">' + U.pct(doneN, list.length) + '%</span></div>' + U.bar(U.pct(doneN, list.length)) + "</div>"
        );
        $("#flash").onclick = function () { flipped = !flipped; draw(); };
        $("#prevCard").onclick = function () { idx = (idx - 1 + list.length) % list.length; flipped = false; draw(); };
        $("#nextCard").onclick = function () { idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#knowBtn").onclick = function () { U.setCardState(active, idx, "know"); know[idx] = "know"; idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#revBtn").onclick = function () { U.setCardState(active, idx, "review"); know[idx] = "review"; idx = (idx + 1) % list.length; flipped = false; draw(); };
        $("#bankSel").onchange = function () { location.href = "cards.html?s=" + secId + "&m=" + this.value; };
      }
      draw();
    }).catch(U.fail);
  };

  /* ================= المقالات ================= */
  TP.pages.articles = function () {
    U.head("المقالات — منصة التدريب");
    U.articles().then(function (d) {
      U.setHTML('<h1>المقالات</h1><p class="muted">' + d.articles.length + ' مقالًا قصيرًا يشرح فكرة عملية من أسئلة المنصة، بمصدر فى النهاية.</p>' +
        '<div class="grid auto" style="margin-top:16px">' + d.articles.map(function (a) {
          return '<a class="card hover artcard" href="article.html?id=' + encodeURIComponent(a.id) + '"><div class="between"><span class="chip grey">' + esc(a.tag || "مقال") + "</span>" +
            '<span class="small muted num">' + a.minutes + " د</span></div><h3>" + esc(a.title) + "</h3><p class=\"small\">" + esc(a.summary || "") + "</p></a>";
        }).join("") + "</div>");
    }).catch(U.fail);
  };

  TP.pages.article = function () {
    var id = U.qs("id");
    U.articles().then(function (d) {
      var a = d.articles.filter(function (x) { return x.id === id; })[0] || d.articles[0];
      if (!a) throw new Error("لا مقال");
      U.head(a.title + " — منصة التدريب");
      var body = (a.body || []).map(function (b) {
        if (b.h) return "<h2>" + esc(b.h) + "</h2>";
        if (b.ul) return "<ul class=\"list\">" + b.ul.map(function (li) { return "<li>" + icon("check", "ic16") + "<span>" + esc(li) + "</span></li>"; }).join("") + "</ul>";
        return "<p>" + esc(b.p || "") + "</p>";
      }).join("");
      U.setHTML('<div class="row"><a class="link small row" style="gap:4px" href="articles.html">' + icon("arrow", "ic14") + " المقالات</a></div>" +
        '<article class="card pad-lg" style="margin-top:10px;max-width:760px"><span class="chip grey">' + esc(a.tag || "مقال") + "</span>" +
        "<h1 style=\"margin-top:10px\">" + esc(a.title) + "</h1>" +
        '<div class="small muted">' + a.minutes + " دقائق قراءة · " + esc(a.date || "") + "</div>" +
        '<div class="artbody">' + body + "</div>" +
        (a.source ? '<div class="src">' + icon("doc", "ic14") + "<span>المصدر: " + esc(a.source) + "</span>" +
          (a.sourceUrl ? '<a href="' + esc(a.sourceUrl) + '" target="_blank" rel="noopener">فتح المصدر</a>' : "") + "</div>" : "") +
        "</article>");
    }).catch(U.fail);
  };

  /* ================= الخطة ================= */
  TP.pages.plan = function () {
    U.head("خطة التدريب — منصة التدريب");
    Promise.all([U.plan(), U.index()]).then(function (res) {
      var days = res[0], ix = res[1], done = U.planDone();
      var currentDay = 1;
      for (var i = 1; i <= days.length; i++) if (!done[i]) { currentDay = i; break; }
      U.setHTML('<h1>خطة التدريب — 7 أيام</h1>' +
        '<p class="muted">كل يوم بنك أو بنكان. تُعلَّم المهمة تلقائيًا عند إتمام محاولة على بنكها، ويمكنك تعليمها يدويًا.</p>' +
        '<div class="grid g2" style="margin-top:16px">' + days.map(function (d) {
          var isDone = !!done[d.day], isCur = d.day === currentDay;
          return '<div class="card' + (isCur ? " planCur" : "") + '"><div class="between"><h3>اليوم ' + d.day + " — " + esc(d.title) + "</h3>" +
            (isDone ? '<span class="chip good">مكتمل</span>' : isCur ? '<span class="chip">اليوم</span>' : "") + "</div>" +
            '<ul class="list">' + d.banks.map(function (b) {
              var best = b.b === "__all" ? null : U.bestOf(b.s, b.b);
              var link = b.b === "__all" ? "exam.html?s=all&amp;m=__all" : "exam.html?s=" + b.s + "&amp;m=" + b.b;
              return "<li>" + icon(best != null ? "check" : "play", "ic16 " + (best != null ? "ok" : "")) +
                '<span><a href="' + link + '">' + esc(b.t) + '</a> <span class="muted small num">(' + b.q + " سؤالًا" + (best != null ? " · أفضل " + best + "%" : "") + ")</span></span></li>";
            }).join("") + "</ul>" +
            '<div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn sm" href="' + (d.banks[0].b === "__all" ? "exam.html?s=all&amp;m=__all" : "exam.html?s=" + d.banks[0].s + "&amp;m=" + d.banks[0].b) + '">ابدأ اليوم</a>' +
            (isDone ? "" : '<button class="btn ghost sm" data-day="' + d.day + '">علّم كمكتمل</button>') + "</div></div>";
        }).join("") + "</div>");
      $$("[data-day]").forEach(function (b) {
        b.onclick = function () { U.markPlanDay(+b.getAttribute("data-day")); TP.pages.plan(); };
      });
    }).catch(U.fail);
  };

  /* ================= البحث ================= */
  TP.pages.search = function () {
    U.head("بحث — منصة التدريب");
    var q0 = U.qs("q");
    U.setHTML('<h1>بحث شامل</h1><form class="searchbox big" action="search.html" style="margin-top:12px">' + icon("search") +
      '<input id="sq" name="q" type="search" placeholder="اكتب كلمة: VOR، PivotTable، phishing…" value="' + esc(q0) + '" aria-label="بحث"><button type="submit">بحث</button></form>' +
      '<div id="sres" style="margin-top:18px"></div>');
    $("#sq").focus();
    var run = function () {
      var q = $("#sq").value.trim();
      if (!q) { $("#sres").innerHTML = '<div class="card muted center">اكتب كلمة للبحث فى الأسئلة والمصطلحات والمقالات.</div>'; return; }
      $("#sres").innerHTML = '<div class="card muted center">جارٍ البحث…</div>';
      Promise.all([U.index(), U.glossary(), U.articles()]).then(function (res) {
        var ix = res[0], g = res[1], arts = res[2];
        var nq = U.norm(q);
        return Promise.all(U.liveSections(ix).map(function (s) { return U.section(s.id); })).then(function (secs) {
          var qhits = [];
          secs.forEach(function (sec) {
            sec.models.forEach(function (m) {
              m.questions.forEach(function (qq, i) {
                if (U.norm(qq.q + " " + qq.options.join(" ") + " " + qq.explain).indexOf(nq) >= 0)
                  qhits.push({ sec: sec, m: m, i: i, q: qq });
              });
            });
          });
          var ghits = g.terms.filter(Boolean).filter(function (t) { return U.norm([t.a, t.f, t.ar].join(" ")).indexOf(nq) >= 0; });
          var ahits = arts.articles.filter(function (a) { return U.norm(a.title + " " + (a.summary || "")).indexOf(nq) >= 0; });
          var total = qhits.length + ghits.length + ahits.length;
          $("#sres").innerHTML = '<div class="small muted">' + total + ' نتيجة عن «' + esc(q) + "»</div>" +
            (qhits.length ? '<div class="sechead"><h2>أسئلة (' + qhits.length + ")</h2></div>" + qhits.slice(0, 40).map(function (h) {
              return '<div class="card hit"><div class="small muted">' + esc(h.sec.short || h.sec.title) + " · " + esc(h.m.title) + "</div>" +
                '<p class="qtext small" style="margin-top:6px">' + esc(h.q.q) + "</p>" +
                '<ul class="optlist-static"><li class="correct">' + esc(h.q.options[h.q.answer]) + "</li></ul>" +
                '<div class="row" style="gap:8px;margin-top:8px"><a class="btn ghost sm" href="exam.html?s=' + h.sec.id + "&amp;m=" + h.m.id + '">اختبار النموذج</a>' +
                '<a class="btn ghost sm" href="model.html?s=' + h.sec.id + "&amp;m=" + h.m.id + '">تفاصيل</a></div></div>';
            }).join("") : "") +
            (ghits.length ? '<div class="sechead"><h2>مصطلحات (' + ghits.length + ")</h2></div>" +
              '<div class="grid auto">' + ghits.slice(0, 24).map(function (t) {
                return '<div class="card term"><b class="latin termabbr">' + esc(t.a || "") + '</b><div class="small muted latin">' + esc(t.f || "") + "</div><p>" + esc(t.ar || "") + "</p></div>";
              }).join("") + "</div>" : "") +
            (ahits.length ? '<div class="sechead"><h2>مقالات (' + ahits.length + ")</h2></div>" + ahits.map(function (a) {
              return '<a class="card hover hit" href="article.html?id=' + a.id + '"><h3>' + esc(a.title) + '</h3><p class="small muted">' + esc(a.summary || "") + "</p></a>";
            }).join("") : "") +
            (!total ? '<div class="card center muted">لا نتائج — جرّب كلمة أقصر أو بالإنجليزية.</div>' : "");
        });
      }).catch(U.fail);
    };
    $("#sq").onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); run(); } };
    if (q0) run(); else $("#sres").innerHTML = '<div class="card muted center">اكتب كلمة للبحث فى الأسئلة والمصطلحات والمقالات.</div>';
  };

  /* ================= التشغيل ================= */
  document.addEventListener("DOMContentLoaded", function () {
    U.initTheme();
    U.chrome();
    U.foot();
    var page = document.body.getAttribute("data-page") || "home";
    var fn = TP.pages[page] || TP.pages.home;
    try { fn(); } catch (e) { U.fail(e); }
  });
})();
