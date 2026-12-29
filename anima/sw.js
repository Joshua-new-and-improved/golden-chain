// Anima offline support. The app shell is fetched fresh when online and served from cache offline;
// content packs, fonts and icons are content-hashed and kept once fetched.
const VER = "anima-3bba735c5a";
const SHELL = ["./", "index.html", "app.css", "app.js", "manifest.json", "brand/icon.svg", "brand/icon-192.png", "packs/readings.f6f509c72c.js", "packs/academy.4788dea866.js", "packs/series.e08c995293.js", "packs/terms.ef152100d7.js", "packs/questions.a5d125abf2.js", "packs/heart.fd3aa673c5.js", "packs/three.90c7f50468.js", "packs/brain.9c76a80965.json", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/newsreader-latin-400-italic.woff2", "fonts/newsreader-latin-400-normal.woff2", "fonts/newsreader-latin-600-normal.woff2", "app.css?v=d1761fc437", "app.js?v=6f91937fa1", "native.css?v=900cd344a6", "native.js?v=3f48cc1605", "polish.css?v=518807de54", "polish.js?v=3ab0c004d0"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER && k.startsWith("anima-")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if(req.method !== "GET") return;
  const url = new URL(req.url); if(url.origin !== location.origin) return;
  const p = url.pathname;
  if(/\/(packs|fonts|brand)\//.test(p)){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if(r.ok){ const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); } return r; })));
    return;
  }
  const nav = req.mode === "navigate";
  const fresh = nav ? fetch(url.href, {cache:"no-cache", credentials:"same-origin"}) : fetch(req, {cache:"no-cache"});
  e.respondWith(fresh.then(r => { if(r.ok){ const cp = r.clone(); caches.open(VER).then(c => c.put(nav ? "index.html" : req, cp)); } return r; })
    .catch(() => caches.match(nav ? "index.html" : req).then(r => r || caches.match("index.html"))));
});
