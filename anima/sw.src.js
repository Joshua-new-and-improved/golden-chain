// Anima offline support. The app shell is fetched fresh when online and served from cache offline;
// content packs, fonts and icons are content-hashed and kept once fetched.
const VER = "anima-__VER__";
const SHELL = ["./", "index.html", "app.css", "app.js", "manifest.json", "brand/icon.svg", "brand/icon-192.png", __PRECACHE__];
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
