/* Haydar E Karrar — offline helper (service worker).
   You should not need to edit this file.
   Every page, script, config and image always comes fresh from the
   internet, so anything you change or add on the website shows up in
   the app automatically. Saved copies are only used when offline.
   If you ever want to force every installed app to start fresh,
   change the number in VERSION below. */
var VERSION = "hek-v7";
var CORE = [
  "/", "/index.html", "/read.html", "/404.html",
  "/css/style.css", "/js/config.js", "/js/main.js", "/js/read.js", "/js/app.js",
  "/manifest.webmanifest", "/assets/img/favicon.svg",
  "/assets/img/icon-192.png", "/assets/img/author.jpg",
  "/assets/img/wlmd-front.jpg", "/assets/img/wlmd-back.jpg",
  "/assets/img/goodbye-canvas-front.jpg", "/assets/img/goodbye-canvas-back.jpg",
  "/assets/img/vault-1.svg", "/assets/img/vault-2.svg", "/assets/img/vault-3.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

/* only clear this site's own old copies, never another project's */
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return /^hek-/.test(k) && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;          /* never touch other sites */
  /* other projects on this address (e.g. /dark-raptor/) look after themselves */
  if (!/^\/($|[^\/]+\.\w+$|css\/|js\/|assets\/)/.test(url.pathname)) return;
  if (/\.(mp4|webm)$/i.test(url.pathname)) return;      /* video streams normally */

  /* Everything: always ask the internet for the newest version first
     (cache: "no-cache" makes the phone check with GitHub every time).
     The saved copy is only used when there is no internet. */
  var fresh = req.mode === "navigate" ? fetch(req.url, { cache: "no-cache" }) : fetch(req, { cache: "no-cache" });
  e.respondWith(fresh.then(function (res) {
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
