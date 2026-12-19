/* عامل الخدمة — عمل بلا إنترنت */
var CACHE = "train-v2";
var FILES = [
  "./", "index.html", "section.html", "exam.html", "result.html", "certificate.html", "search.html",
  "style.css", "app.js", "sections.js", "cns.js", "office.js",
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
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return caches.match("index.html"); });
    })
  );
});
