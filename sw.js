/* عامل الخدمة — عمل بلا إنترنت مع تحديث تلقائى للصفحات */
var CACHE = "train-v4";
var FILES = [
  "./", "index.html", "section.html", "exam.html", "result.html", "certificate.html", "search.html",
  "style.v3.css", "app.v3.js", "sections.v3.js", "cns.v3.js", "office.v3.js",
  "manifest.webmanifest",
  "plex-arabic-400.woff2", "plex-arabic-600.woff2", "plex-arabic-700.woff2",
  "plex-latin-400.woff2", "plex-latin-600.woff2", "plex-latin-700.woff2",
  "icon-192.png", "icon-512.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  var isDoc = req.mode === "navigate" || /\.html$/.test(url.pathname);
  if (isDoc) {
    /* الصفحات: الشبكة أولًا حتى يصل أى تحديث فورًا */
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return caches.match(req).then(function (h) { return h || caches.match("index.html"); }); })
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      });
    })
  );
});
