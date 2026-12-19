/* منصة التدريب — صفحات التعلّم v7: الأقسام، القسم، النموذج، الاختبار */
(function () {
  "use strict";
  var TP = window.TP, U = TP.util;
  var $ = U.$, $$ = U.$$, esc = U.esc, icon = U.icon;

  /* ================= الأقسام ================= */
  TP.pages.sections = function () {
    U.head("الأقسام — منصة التدريب");
    U.index().then(function (ix) {
      var live = U.liveSections(ix);
      U.setHTML(
        '<div class="between" style="flex-wrap:wrap;gap:12px"><div><h1>الأقسام</h1>' +
        '<p class="muted">' + live.length + " قسمًا متاحًا الآن، كل سؤال فيها بإجابة مؤكدة وشرح ومصدر موثّق.</p></div>" +
        '<div class="searchbox" style="max-width:340px">' + icon("search") + '<input id="secq" type="search" placeholder="فلترة الأقسام…" aria-label="فلترة"></div></div>' +
        '<div class="grid auto secgrid" id="secgrid" style="margin-top:18px">' + live.map(function (s) { return U.secCard(s); }).join("") + "</div>" +
        '<div class="card flat small muted" id="soon" style="margin-top:18px">' + icon("clock", "ic16") +
        " أقسام جديدة تُضاف تِباعًا بمصادر موثّقة.</div>"
      );
      var input = $("#secq"), grid = $("#secgrid");
      input.oninput = function () {
        var q = U.norm(input.value);
        $$(".seccard", grid).forEach(function (a, i) {
          var s = live[i];
          var hit = !q || U.norm(s.title + " " + (s.titleEn || "") + " " + (s.desc || "") + " " + (s.short || "")).indexOf(q) >= 0;
          a.classList.toggle("hide", !hit);
        });
      };
    }).catch(U.fail);
  };

  /* ================= القسم ================= */
  TP.pages.section = function () {
    var sid = U.qs("s");
    U.index().then(function (ix) {
      var meta = ix.sections.filter(function (s) { return s.id === sid; })[0];
      if (!meta) throw new Error("قسم غير معروف");
      if (meta.status !== "live") {
        U.setHTML('<div class="card pad-lg"><h1>' + esc(meta.title) + '</h1><p class="muted">' + esc(meta.desc || "") +
          '</p><p class="chip warn">قيد الإعداد</p><p><a class="btn ghost" href="sections.html">كل الأقسام</a></p></div>');
        return;
      }
      U.head(meta.title + " — منصة التدريب");
      return U.section(sid).then(function (sec) {
        var st = U.stats(), mastery = U.masteryOf(sec.id, meta.questions);
        var attempts = U.attemptsOf(sec.id, null);
        var html =
          '<div class="row" style="gap:10px"><a class="link small row" style="gap:4px" href="sections.html">' + icon("arrow", "ic14") + " الأقسام</a></div>" +
          '<div class="sechero card pad-lg" style="margin-top:10px"><div class="between" style="align-items:flex-start;gap:16px;flex-wrap:wrap">' +
            '<div class="row" style="gap:14px;align-items:flex-start"><span class="secicon lg">' + icon(sec.icon || "grid") + "</span>" +
            "<div><h1>" + esc(sec.title) + '</h1><div class="small muted latin">' + esc(sec.titleEn || "") + "</div>" +
            '<p style="margin-top:8px;max-width:60ch">' + esc(sec.desc || "") + "</p>" +
            '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">' + U.pill(sec.models.length + " نموذجًا", "grey") +
            U.pill(meta.questions + " سؤالًا", "grey") + U.pill("إتقانك " + mastery + "%", mastery >= 70 ? "good" : "") + "</div></div></div>" +
            '<div class="stack" style="min-width:200px"><a class="btn" href="exam.html?s=' + sec.id + '&amp;m=__all">' + icon("play", "ic16") + " اختبار القسم كاملًا</a>" +
            '<a class="btn ghost" href="cards.html?s=' + sec.id + '">بطاقات المراجعة</a></div>' +
          "</div></div>" +

          '<div class="sechead"><h2>النماذج</h2><span class="small muted">' + sec.models.length + " نموذجًا · " + attempts.length + " محاولة على هذا القسم</span></div>" +
          '<div class="grid auto" id="modelGrid"></div>' +
          '<div class="center" style="margin-top:16px"><button class="btn ghost" id="moreModels" type="button"></button></div>' +

          (sec.models.some(function (m) { return m.src; }) ?
            '<div class="card flat" style="margin-top:20px"><h3>المصادر الأساسية</h3><ul class="list">' +
            uniqSources(sec).map(function (s) {
              return "<li>" + icon("doc", "ic16") + "<span>" + esc(s.label) + (s.url ? ' — <a href="' + esc(s.url) + '" target="_blank" rel="noopener">فتح</a>' : "") + "</span></li>";
            }).join("") + "</ul></div>" : "");
        U.setHTML(html);

        /* تحميل تدريجى: 12 نموذجًا فى المرة، مهما كان عدد النماذج فى القسم */
        var PAGE = 12, shown = PAGE;
        var grid = $("#modelGrid"), more = $("#moreModels");
        function drawModels() {
          grid.innerHTML = sec.models.slice(0, shown).map(function (m) { return modelCard(sec, m); }).join("");
          var left = sec.models.length - shown;
          if (left > 0) {
            more.style.display = "";
            more.textContent = "عرض " + Math.min(PAGE, left) + " نموذجًا إضافيًا (بقى " + left + ")";
          } else {
            more.style.display = "none";
          }
        }
        more.onclick = function () { shown += PAGE; drawModels(); };
        drawModels();
      });
    }).catch(U.fail);
  };

  function uniqSources(sec) {
    var seen = {}, out = [];
    sec.models.forEach(function (m) {
      if (m.src && m.src.label && !seen[m.src.label]) { seen[m.src.label] = 1; out.push(m.src); }
    });
    return out;
  }

  function modelCard(sec, m) {
    var best = U.bestOf(sec.id, m.id), n = m.questions.length;
    var pass = m.pass || 70;
    return '<div class="card hover">' +
      '<div class="between"><h3>' + esc(m.title) + "</h3>" + (best != null ? '<span class="chip ' + (best >= pass ? "good" : "grey") + ' num">أفضل ' + best + "%</span>" : "") + "</div>" +
      (m.desc ? '<p class="small muted" style="margin-top:6px">' + esc(m.desc) + "</p>" : "") +
      '<div class="row small muted" style="gap:12px;margin-top:8px;flex-wrap:wrap"><span class="row" style="gap:4px">' + icon("tasks", "ic14") + '<span class="num">' + n + " سؤالًا</span></span>" +
      (m.minutes ? '<span class="row" style="gap:4px">' + icon("clock", "ic14") + '<span class="num">' + m.minutes + " دقيقة</span></span>" : "") +
      '<span class="row" style="gap:4px">' + icon("target", "ic14") + '<span class="num">النجاح ' + pass + "%</span></span></div>" +
      '<div class="row" style="margin-top:14px;gap:8px;flex-wrap:wrap">' +
        '<a class="btn sm" href="exam.html?s=' + sec.id + "&amp;m=" + m.id + '">ابدأ الاختبار</a>' +
        '<a class="btn ghost sm" href="model.html?s=' + sec.id + "&amp;m=" + m.id + '">تفاصيل</a>' +
        '<a class="btn ghost sm" href="cards.html?s=' + sec.id + "&amp;m=" + m.id + '">بطاقات</a>' +
      "</div></div>";
  }

  /* ================= النموذج ================= */
  TP.pages.model = function () {
    var sid = U.qs("s"), mid = U.qs("m");
    U.section(sid).then(function (sec) {
      var m = U.findModel(sec, mid);
      if (!m) throw new Error("نموذج غير معروف");
      U.head(m.title + " — " + sec.title);
      var best = U.bestOf(sid, mid), pass = m.pass || 70;
      var prev = m.questions.slice(0, 2).map(function (q, i) {
        return '<div class="card flat"><div class="small muted num">سؤال ' + (i + 1) + '</div><p class="qtext small">' + esc(q.q) + "</p>" +
          '<ul class="optlist-static">' + q.options.map(function (o, k) {
            return "<li" + (k === q.answer ? ' class="correct"' : "") + ">" + esc(o) + "</li>";
          }).join("") + "</ul>" + U.srcLine(q) + "</div>";
      }).join("");
      U.setHTML(
        '<div class="row" style="gap:10px"><a class="link small row" style="gap:4px" href="section.html?s=' + sec.id + '">' + icon("arrow", "ic14") + " " + esc(sec.short || sec.title) + "</a></div>" +
        '<div class="card pad-lg" style="margin-top:10px"><h1>' + esc(m.title) + "</h1>" +
        (m.desc ? '<p class="muted">' + esc(m.desc) + "</p>" : "") +
        '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">' + U.pill(m.questions.length + " سؤالًا", "grey") +
        (m.minutes ? U.pill(m.minutes + " دقيقة", "grey") : "") + U.pill("النجاح " + pass + "%", "grey") +
        (best != null ? U.pill("أفضل نتيجة " + best + "%", best >= pass ? "good" : "warn") : U.pill("لم تُحاول بعد", "grey")) + "</div>" +
        '<div class="row" style="margin-top:16px;gap:8px;flex-wrap:wrap">' +
          '<a class="btn" href="exam.html?s=' + sec.id + "&amp;m=" + m.id + '">' + icon("play", "ic16") + " ابدأ الاختبار</a>" +
          '<a class="btn ghost" href="cards.html?s=' + sec.id + "&amp;m=" + m.id + '">بطاقات المراجعة</a>' +
          (U.attemptsOf(sec.id, m.id).length ? '<a class="btn ghost" href="result.html?a=' + U.attemptsOf(sec.id, m.id)[0].id + '">آخر نتيجة</a>' : "") +
        "</div></div>" +
        '<div class="sechead"><h2>معاينة أول سؤالين</h2><span class="small muted">بالإجابة الصحيحة للتوضيح</span></div>' +
        '<div class="grid g2">' + prev + "</div>"
      );
    }).catch(U.fail);
  };

  /* ================= الاختبار ================= */
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  TP.pages.exam = function () {
    var sid = U.qs("s"), mid = U.qs("m"), wrong = U.qs("wrong");
    U.index().then(function (ix) {
      if (sid === "all" || !sid) return buildAll(ix);
      return U.section(sid).then(function (sec) { return buildOne(sec, mid); });
    }).catch(U.fail);

    function key(q) { return String(q.q || "").replace(/\s+/g, " ").trim(); }

    function buildAll(ix) {
      var live = U.liveSections(ix);
      Promise.all(live.map(function (s) { return U.section(s.id); })).then(function (secs) {
        /* سحب متوازن: جولة على كل قسم بالتناوب، بلا تكرار نص السؤال */
        var queues = secs.map(function (sec) {
          var arr = [];
          sec.models.forEach(function (m) {
            m.questions.forEach(function (q, i) { arr.push({ s: sec.id, st: sec.short || sec.title, m: m.id, mt: m.title, qi: i, q: q }); });
          });
          return shuffle(arr);
        });
        var items = [], seenText = {};
        var guard = 0;
        while (items.length < 20 && guard++ < 500) {
          var added = false;
          for (var k = 0; k < queues.length && items.length < 20; k++) {
            while (queues[k].length) {
              var it = queues[k].pop(), kk = key(it.q);
              if (seenText[kk]) continue;
              seenText[kk] = 1; items.push(it); added = true; break;
            }
          }
          if (!added) break;
        }
        U.head("اختبار شامل — منصة التدريب");
        start({ title: "اختبار شامل عشوائي", s: "all", m: "__all", items: items, minutes: 20, pass: 70 });
      }).catch(U.fail);
    }

    function buildOne(sec, mid) {
      var m = U.findModel(sec, mid);
      if (!m) return U.fail(new Error("نموذج غير معروف"));
      var seenT = {};
      var items = m.questions.map(function (q, i) { return { s: sec.id, st: sec.short || sec.title, m: m.id, mt: m.title, qi: i, q: q }; })
        .filter(function (it) {
          var kk = key(it.q);
          if (seenT[kk]) return false;   /* لا سؤال مكرر داخل النموذج */
          seenT[kk] = 1; return true;
        });
      if (wrong) {
        var keep = wrong.split(",").map(function (x) { return +x; });
        var seenW = {};
        items = items.filter(function (it) {
          if (keep.indexOf(it.qi) < 0) return false;
          var kk = key(it.q);
          if (seenW[kk]) return false;   /* ولا فى إعادة الأخطاء */
          seenW[kk] = 1; return true;
        });
      }
      if (!items.length) return U.fail(new Error("لا أسئلة فى هذا الاختبار"));
      U.head((wrong ? "إعادة الأخطاء — " : "") + m.title);
      start({ title: (wrong ? "إعادة الأخطاء: " : "") + m.title, s: sec.id, m: m.id, items: items, minutes: wrong ? 0 : (m.minutes || 0), pass: m.pass || 70 });
    }

    function start(cfg) {
      var items = cfg.items, picks = new Array(items.length).fill(-1), cur = 0;
      var total = items.length, left = cfg.minutes ? cfg.minutes * 60 : 0, t0 = Date.now(), tick = null, done = false;

      U.setHTML(
        '<div class="exam">' +
          '<div class="exam-top card">' +
            '<div class="between" style="gap:10px;flex-wrap:wrap"><div><div class="small muted">' + esc(cfg.s === "all" ? "اختبار شامل" : cfg.title) + "</div>" +
              '<h2 id="exTitle" style="font-size:18px">' + esc(cfg.title) + "</h2></div>" +
              '<div class="row" style="gap:8px">' +
                (cfg.minutes ? '<span class="pill timer" id="exTimer">' + U.fmtTime(left) + "</span>" : '<span class="pill">بلا مؤقت</span>') +
                '<button class="iconbtn" id="exMark" type="button" aria-label="حفظ السؤال">' + icon("bookmark") + "</button>" +
              "</div></div>" +
            '<div class="exam-progress"><i id="exBar" style="width:0%"></i></div>' +
            '<div class="between small muted" style="margin-top:6px"><span id="exCount">السؤال 1 من ' + total + '</span><span id="exAnswered">0 مُجاب</span></div>' +
          "</div>" +
          '<div class="qcard card" id="exQ"></div>' +
          '<div class="palette card"><div class="small muted" style="margin-bottom:8px">تنقّل سريع</div><div class="pal" id="exPal"></div></div>' +
          '<div class="between" style="margin-top:14px;gap:8px;flex-wrap:wrap">' +
            '<div class="row" style="gap:8px"><button class="btn ghost" id="exPrev" type="button">' + icon("arrow", "ic16") + " السابق</button>" +
            '<button class="btn" id="exNext" type="button">التالي ' + icon("left", "ic16") + "</button></div>" +
            '<button class="btn ghost" id="exSubmit" type="button">تسليم وإنهاء</button>' +
          "</div>" +
          '<div class="card flat small muted" style="margin-top:12px">اختصارات: <b class="latin">1–4</b> لاختيار الإجابة، <b class="latin">Enter</b> للسؤال التالي، <b class="latin">←</b>/<b class="latin">→</b> للتنقّل.</div>' +
        "</div>"
      );

      function render() {
        var it = items[cur], q = it.q;
        $("#exCount").textContent = "السؤال " + (cur + 1) + " من " + total;
        $("#exAnswered").textContent = picks.filter(function (p) { return p >= 0; }).length + " مُجاب";
        $("#exBar").style.width = Math.round(((cur + 1) / total) * 100) + "%";
        $("#exQ").innerHTML =
          '<div class="qhead"><span class="chip grey">' + esc(it.st) + '</span><span class="chip">' + esc(it.mt) + "</span></div>" +
          '<p class="qtext">' + esc(q.q) + "</p>" +
          '<div class="optlist">' + q.options.map(function (o, k) {
            return '<button class="opt' + (picks[cur] === k ? " sel" : "") + '" type="button" data-k="' + k + '"><b class="num">' + (k + 1) + "</b><span>" + esc(o) + "</span></button>";
          }).join("") + "</div>" +
          '<div class="qfoot"><span class="small muted">اختر إجابة واحدة</span>' +
          '<span class="row" style="gap:6px"><b class="num small muted">' + (cur + 1) + "/" + total + "</b></span></div>";
        $$("#exQ .opt").forEach(function (b) {
          b.onclick = function () {
            picks[cur] = +b.getAttribute("data-k");
            render(); palette();
          };
        });
        $("#exPrev").disabled = cur === 0;
        $("#exNext").textContent = cur === total - 1 ? "الأخير" : "التالي";
        var marked = U.isBookmarked(it.s, it.m, it.qi);
        $("#exMark").classList.toggle("on", marked);
        $("#exMark").onclick = function () {
          var on = U.toggleBookmark(it.s, it.m, it.qi);
          $("#exMark").classList.toggle("on", on);
          U.toast(on ? "حُفظ السؤال فى المحفوظات" : "أُزيل من المحفوظات");
        };
      }
      function palette() {
        $("#exPal").innerHTML = items.map(function (it, i) {
          var cls = i === cur ? "cur" : (picks[i] >= 0 ? "done" : "");
          return '<button class="palbtn ' + cls + '" type="button" data-i="' + i + '">' + (i + 1) + "</button>";
        }).join("");
        $$("#exPal .palbtn").forEach(function (b) {
          b.onclick = function () { cur = +b.getAttribute("data-i"); render(); palette(); };
        });
      }
      function go(d) { cur = U.clamp(cur + d, 0, total - 1); render(); palette(); }
      $("#exPrev").onclick = function () { go(-1); };
      $("#exNext").onclick = function () { go(1); };
      $("#exSubmit").onclick = submit;

      document.onkeydown = function (e) {
        if (e.target && /input|textarea/i.test(e.target.tagName)) return;
        if (/^[1-9]$/.test(e.key)) { var k = +e.key - 1; if (k < items[cur].q.options.length) { picks[cur] = k; render(); palette(); } }
        else if (e.key === "Enter") { e.preventDefault(); if (cur === total - 1) submit(); else go(1); }
        else if (e.key === "ArrowLeft") go(1);
        else if (e.key === "ArrowRight") go(-1);
      };

      if (cfg.minutes) {
        tick = setInterval(function () {
          left--; var el = $("#exTimer"); if (el) { el.textContent = U.fmtTime(left); el.classList.toggle("low", left <= 60); }
          if (left <= 0) { clearInterval(tick); U.toast("انتهى الوقت — يُسلَّم الاختبار"); submit(); }
        }, 1000);
      }

      function submit() {
        if (done) return; done = true;
        if (tick) clearInterval(tick);
        document.onkeydown = null;
        var correct = 0;
        var answers = items.map(function (it, i) {
          var ok = picks[i] === it.q.answer;
          if (ok) correct++;
          return { s: it.s, m: it.m, qi: it.qi, pick: picks[i], ok: ok };
        });
        var rec = {
          id: U.uid(), s: cfg.s, m: cfg.m, title: cfg.title, ts: Date.now(),
          dur: Math.round((Date.now() - t0) / 1000), total: total, correct: correct,
          pct: U.pct(correct, total), pass: cfg.pass, answers: answers
        };
        U.saveAttempt(rec);
        location.href = "result.html?a=" + encodeURIComponent(rec.id);
      }
      render(); palette();
    }
  };
})();
