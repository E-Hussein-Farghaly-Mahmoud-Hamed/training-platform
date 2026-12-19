/* pwa.v7.js — تثبيت التطبيق على الجهاز + تسجيل عامل الخدمة من الرئيسية فقط */
(function () {
  var DISMISS = "train.install.dismissed";
  var deferred = null;
  var banner = null;
  window.__pwa = { promptAvailable: false, installed: false, sw: "none", swScope: "" };

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
      if (window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches) return true;
      if (window.matchMedia && window.matchMedia("(display-mode: minimal-ui)").matches) return true;
    } catch (e) {}
    return window.navigator.standalone === true;
  }

  function dismissed() {
    try { return localStorage.getItem(DISMISS) === "1"; } catch (e) { return false; }
  }
  function setDismissed() {
    try { localStorage.setItem(DISMISS, "1"); } catch (e) {}
  }

  function style() {
    if (document.getElementById("pwa-style")) return;
    var s = document.createElement("style");
    s.id = "pwa-style";
    s.textContent = [
      ".pwa-banner{position:fixed;inset-inline:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:60;",
      "display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;",
      "background:#fff;border:1px solid #dbe3f2;box-shadow:0 10px 30px rgba(16,38,84,.18);",
      "font-family:inherit;direction:rtl;text-align:right;max-width:560px;margin-inline:auto}",
      "[data-theme=dark] .pwa-banner{background:#161b28;border-color:#28324a;box-shadow:0 10px 30px rgba(0,0,0,.5)}",
      ".pwa-banner img{width:44px;height:44px;border-radius:12px;flex:none}",
      ".pwa-banner .pwa-txt{flex:1;min-width:0}",
      ".pwa-banner strong{display:block;font-size:15px;line-height:1.5;color:#102a56}",
      "[data-theme=dark] .pwa-banner strong{color:#e8eefc}",
      ".pwa-banner span{display:block;font-size:12.5px;line-height:1.6;color:#5a6b8c;margin-top:2px}",
      "[data-theme=dark] .pwa-banner span{color:#9fb0d0}",
      ".pwa-banner .pwa-go{flex:none;border:0;border-radius:10px;background:#1552b8;color:#fff;",
      "font-family:inherit;font-size:14px;font-weight:600;padding:9px 16px;cursor:pointer}",
      ".pwa-banner .pwa-go:active{transform:scale(.98)}",
      ".pwa-banner .pwa-x{flex:none;border:0;background:transparent;color:#7b8aa8;font-size:20px;",
      "line-height:1;padding:6px;cursor:pointer;border-radius:8px}",
      ".pwa-banner[hidden]{display:none}",
      "@media(min-width:900px){.pwa-banner{bottom:18px}}"
    ].join("");
    document.head.appendChild(s);
  }

  function build() {
    if (banner) return banner;
    style();
    banner = document.createElement("div");
    banner.className = "pwa-banner";
    banner.id = "pwaBanner";
    banner.hidden = true;
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.innerHTML = '<img src="icon-192.png" alt="" width="44" height="44">' +
      '<div class="pwa-txt"><strong>ثبّت التطبيق على جهازك</strong><span id="pwaHint">افتح المنصة كتطبيق مستقل، بسرعة وبدون شريط المتصفح.</span></div>' +
      '<button class="pwa-go" id="pwaGo" type="button">تثبيت</button>' +
      '<button class="pwa-x" id="pwaNo" type="button" aria-label="إغلاق">×</button>';
    document.body.appendChild(banner);
    banner.querySelector("#pwaGo").addEventListener("click", function () {
      if (!deferred) { hide(); return; }
      var ev = deferred;
      deferred = null;
      hide();
      try {
        ev.prompt();
        if (ev.userChoice && ev.userChoice.then) {
          ev.userChoice.then(function (c) {
            window.__pwa.choice = c && c.outcome;
            if (c && c.outcome === "accepted") setDismissed();
          }).catch(function () {});
        }
      } catch (e) {}
    });
    banner.querySelector("#pwaNo").addEventListener("click", function () { setDismissed(); hide(); });
    return banner;
  }

  function show() {
    if (isStandalone() || dismissed()) return;
    build();
    banner.hidden = false;
  }
  function hide() {
    if (banner) banner.hidden = true;
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    window.__pwa.promptAvailable = true;
    show();
  });

  window.addEventListener("appinstalled", function () {
    window.__pwa.installed = true;
    window.__pwa.promptAvailable = false;
    deferred = null;
    setDismissed();
    hide();
  });

  // iOS لا يدعم beforeinstallprompt: تلميح واحد لأجهزة آيفون/آيباد غير المثبَّتة
  function isIOS() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/.test(ua)) return true;
    return /Macintosh/.test(ua) && "ontouchend" in document;
  }
  function iosHint() {
    if (!isIOS() || isStandalone() || dismissed()) return;
    build();
    var h = banner.querySelector("#pwaHint");
    if (h) h.textContent = "من زر المشاركة في Safari اختر «إضافة إلى الشاشة الرئيسية».";
    var go = banner.querySelector("#pwaGo");
    if (go) go.textContent = "حسنًا";
    banner.hidden = false;
  }

  function ready() {
    if (isStandalone()) {
      document.documentElement.classList.add("pwa-standalone");
      hide();
      return;
    }
    iosHint();
  }

  // تسجيل عامل الخدمة من الصفحة الرئيسية فقط
  var page = document.body ? document.body.getAttribute("data-page") : "";
  if (page === "home" && "serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        window.__pwa.sw = "registered";
        window.__pwa.swScope = reg.scope;
        if (reg.waiting) window.__pwa.sw = "updated";
      }).catch(function (e) {
        window.__pwa.sw = "error:" + (e && e.message ? e.message : "unknown");
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
