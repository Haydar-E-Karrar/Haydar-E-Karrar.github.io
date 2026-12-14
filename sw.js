/* Haydar E Karrar — offline helper (service worker).
   You should not need to edit this file.
   Pages, scripts and config always try the internet first, so your edits
   show up straight away. Images are kept on the phone for speed.
   If you ever want to force every installed app to start fresh,
   change the number in VERSION below. */
var VERSION = "hek-v2";
var CORE = [
  "/", "/index.html", "/read.html", "/404.html",
  "/css/style.css", "/js/config.js", "/js/main.js", "/js/read.js", "/js/app.js",
  "/manifest.webmanifest", "/assets/img/favicon.svg",
  "/assets/img/icon-192.png", "/assets/img/author.jpg",
  "/assets/img/wlmd-front.jpg", "/assets/img/wlmd-back.jpg",
  "/assets/img/goodbye-canvas-front.jpg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;          /* never touch other sites */
  if (/\.(mp4|webm)$/i.test(url.pathname)) return;      /* video streams normally */

  var isImage = /\.(jpe?g|png|svg|webp|gif)$/i.test(url.pathname);

  if (isImage) {
    /* cache first, then network */
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
        return res;
      });
    }));
    return;
  }

  /* network first, fall back to the saved copy when offline */
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      if (req.mode === "navigate") return caches.match("/index.html");
      return Response.error();
    });
  }));
});
