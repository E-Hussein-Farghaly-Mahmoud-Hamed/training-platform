/* عامل الخدمة v9 — تثبيت التطبيق، عمل بلا إنترنت للأصول، وتحديث تلقائى للصفحات والبيانات */
var CACHE = "train-v9";
/* القشرة الثابتة فقط: الصفحات والأصول والخطوط والأيقونات. بيانات الأقسام تُجلب من الشبكة أولاً. */
var SHELL = [
  "index.html", "sections.html", "section.html", "model.html", "exam.html", "result.html",
  "bookmarks.html", "glossary.html", "cards.html", "articles.html", "article.html", "plan.html",
  "search.html", "certificate.html",
  "style.v7.css", "core.v7.js", "learn.v7.js", "more.v7.js", "content.v7.js", "pwa.v7.js",
  "manifest.webmanifest",
  "fonts/plex-arabic-400.woff2", "fonts/plex-arabic-600.woff2", "fonts/plex-arabic-700.woff2",
  "fonts/plex-latin-400.woff2", "fonts/plex-latin-600.woff2", "fonts/plex-latin-700.woff2",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon-180.png",
  "index.json"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (f) {
      return c.add(new Request(f, { cache: "reload" })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("message", function (e) {
  if (e.data === "skip-waiting" && self.skipWaiting) self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* شبكة أولاً للصفحات وملفات البيانات: لا نسخة قديمة عند المستخدم */
  var fresh = req.mode === "navigate" || /\.html$/.test(url.pathname) || /\.json$/.test(url.pathname);
  if (fresh) {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html", { ignoreSearch: true });
        return Response.error();
      });
    }));
    return;
  }

  /* كاش أولاً للأصول الثابتة */
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    });
  }));
});
