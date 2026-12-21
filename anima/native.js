/* Anima native layer: navigation stack with push/pop transitions, scroll memory, collapsing title,
   edge swipe back, pull to refresh, spring sheets with drag-to-dismiss, sliding tab capsule,
   scroll reveals and an app-style launch. Loaded before app.js; app.js calls NATIVE.transition/painted. */
"use strict";
{
const RMQ = matchMedia("(prefers-reduced-motion: reduce)");
const RM = { get matches(){ return RMQ.matches || document.documentElement.hasAttribute("data-calm"); } };
const ROOTS = new Set(["today","plan","academy","review","search"]);
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ss = { get(k){ try { return JSON.parse(sessionStorage.getItem(k)); } catch(e){ return null; } }, set(k, v){ try { sessionStorage.setItem(k, JSON.stringify(v)); } catch(e){} } };
const haptic = (ms = 8) => { try { if(typeof S !== "undefined" && S.haptics === false) return; navigator.vibrate && navigator.vibrate(ms); } catch(e){} };
const viewOf = h => (h || "#today").replace(/^#/, "").split("/")[0] || "today";
const cur = () => location.hash || "#today";
try { history.scrollRestoration = "manual"; } catch(e){}
html.classList.add("nv");

let stack = ss.get("nv-stack") || [];
if(stack[stack.length - 1] !== cur()) stack = ROOTS.has(viewOf(cur())) ? [cur()] : ["#today", cur()];
const ys = ss.get("nv-y") || {};
let dir = "none", lastDir = "none";

/* card tapped: the next push expands that card into the page (and back collapses it) */
let heroEl = null, heroTo = "", fromHash = "";
const heroPairs = {};
document.addEventListener("click", e => {
  if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = e.target.closest("a.tile, a.card"); const h = a && a.getAttribute("href");
  if(h && h.startsWith("#") && h !== cur()){ heroEl = a; heroTo = h; } else { heroEl = null; }
});
const inView = (el, pad = 0) => { const r = el.getBoundingClientRect(); return r.bottom > 60 + pad && r.top < innerHeight - pad && r.height < innerHeight * .9; };

/* direction: runs before app.js's hashchange listener because this file loads first */
addEventListener("hashchange", e => {
  const from = "#" + (e.oldURL.split("#")[1] || "today"), to = cur(); fromHash = from;
  ys[from] = scrollY; ss.set("nv-y", ys);
  if(dir === "swipe"){ stack.pop(); }
  else if(stack.length > 1 && stack[stack.length - 2] === to){ stack.pop(); dir = "back"; }
  else if(ROOTS.has(viewOf(to))){ dir = (stack.length > 1 && stack[0] === to) ? "back" : "tab"; stack = [to]; }
  else { stack.push(to); dir = "forward"; }
  if(stack.length > 40) stack = stack.slice(-40);
  ss.set("nv-stack", stack);
});

/* ---------- launch ---------- */
const firstRun = !ss.get("nv-launched");
let splash = null;
if(firstRun && !RM.matches){
  splash = document.createElement("div"); splash.className = "nv-splash"; splash.setAttribute("aria-hidden", "true");
  splash.innerHTML = '<img src="brand/icon-192.png" alt=""><b>Anima</b>';
  html.append(splash);
}
const launchT0 = performance.now();
let launching = false;
function endLaunch(){
  ss.set("nv-launched", 1);
  if(!splash || launching) return; launching = true;
  const wait = Math.max(0, 450 - (performance.now() - launchT0));
  setTimeout(() => {
    html.classList.add("nv-launch"); splash.classList.add("go");
    setTimeout(() => { if(splash) splash.remove(); splash = null; html.classList.remove("nv-launch"); }, 900);
  }, wait);
}
setTimeout(() => { if(splash) endLaunch(); }, 4000);

/* ---------- chrome: back button, compact title, tab capsule, progress, pull indicator ---------- */
const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
let inited = false, titleEl, backEl, ind, ptr, prog;
function init(){
  inited = true;
  const tin = $(".top-in");
  backEl = document.createElement("button"); backEl.type = "button"; backEl.className = "nv-back"; backEl.innerHTML = CHEV + "<span>Back</span>";
  backEl.onclick = () => { haptic(); goBack(); };
  tin.prepend(backEl);
  titleEl = document.createElement("div"); titleEl.className = "nv-title"; titleEl.setAttribute("aria-hidden", "true"); (tin.querySelector(".top-actions") ? tin.insertBefore(titleEl, tin.querySelector(".top-actions")) : tin.append(titleEl));
  const tabs = $(".tabs");
  if(tabs){ ind = document.createElement("span"); ind.className = "nv-ind"; ind.setAttribute("aria-hidden", "true"); tabs.prepend(ind);
    tabs.addEventListener("click", e => { const a = e.target.closest("a"); if(a && a.getAttribute("aria-current") === "page"){ e.preventDefault(); scrollTo({top:0, behavior: RM.matches ? "auto" : "smooth"}); } else if(a) haptic(6); });
    addEventListener("resize", () => placeInd(false)); }
  prog = document.createElement("div"); prog.className = "nv-prog"; document.body.append(prog);
  ptr = document.createElement("div"); ptr.className = "nv-ptr"; ptr.setAttribute("aria-hidden", "true");
  ptr.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/></svg>'; document.body.append(ptr);
  const setTop = () => html.style.setProperty("--toph", $(".top").offsetHeight + "px"); setTop(); addEventListener("resize", setTop);
  wrapSheets(); gestures();
  addEventListener("scroll", onScroll, {passive:true}); onScroll();
  document.addEventListener("touchstart", () => {}, {passive:true}); /* enables :active on iOS */
}
function goBack(){ if(stack.length > 1) history.back(); else location.hash = "#today"; }
let lastTab = null;
function placeInd(pop){
  if(!ind) return;
  const a = $('.tabs a[aria-current="page"]');
  if(!a){ ind.style.opacity = "0"; return; }
  ind.style.opacity = "1";
  const tb = a.parentElement.getBoundingClientRect(), r = a.getBoundingClientRect(), x1 = r.left - tb.left, w = r.width;
  const x0 = ind._x;
  ind.style.width = w + "px"; ind.style.transform = `translateX(${x1}px)`; ind._x = x1;
  if(pop && x0 !== undefined && Math.abs(x0 - x1) > 2 && !RM.matches && ind.animate){
    const lo = Math.min(x0, x1), span = (Math.abs(x1 - x0) + w) / w;
    ind.animate([{transform:`translateX(${x0}px) scale(1,1)`}, {transform:`translateX(${lo}px) scale(${Math.min(span, 2.4)},.86)`, offset:.42}, {transform:`translateX(${x1}px) scale(1.06,.96)`, offset:.78}, {transform:`translateX(${x1}px) scale(1,1)`}], {duration:440, easing:"cubic-bezier(.32,.72,0,1)"});
  }
  if(pop && lastTab !== a && !RM.matches){ a.classList.remove("nv-pop"); void a.offsetWidth; a.classList.add("nv-pop"); }
  lastTab = a;
}
let ticking = false, scrolledOn = null;
function onScroll(){
  if(ticking) return; ticking = true;
  requestAnimationFrame(() => { ticking = false; const on = scrollY > 4; if(on !== scrolledOn){ scrolledOn = on; html.toggleAttribute("data-scrolled", on); } });
}
let titleIO = null;
/* clear the bar's small title at once on navigation, so the last page's name never lingers */
function snapTitle(){
  if(!titleEl){ delete html.dataset.collapsed; return; }
  const snap = [titleEl, $(".help-btn"), $(".hud")].filter(Boolean);
  snap.forEach(el => el.style.transition = "none"); delete html.dataset.collapsed; titleEl.textContent = ""; void titleEl.offsetWidth;
  requestAnimationFrame(() => requestAnimationFrame(() => snap.forEach(el => el.style.transition = "")));
}
function watchTitle(label){
  if(titleIO) titleIO.disconnect();
  const h = $("#main h1"); titleEl.textContent = h ? h.textContent.trim() : label;
  if(!h) return;
  const topH = $(".top").offsetHeight;
  titleIO = new IntersectionObserver(([en]) => { if(!en.isIntersecting && en.boundingClientRect.top < topH) html.dataset.collapsed = ""; else delete html.dataset.collapsed; }, {rootMargin: `-${topH}px 0px 0px 0px`, threshold: 0});
  titleIO.observe(h);
}

/* ---------- reveal on scroll ---------- */
let revIO = null;
let pending = [];
function reveal(prep){
  if(RM.matches || !("IntersectionObserver" in window)) return;
  if(prep){ if(revIO) revIO.disconnect(); const H = innerHeight; pending = $$("#main > .fade > *").filter(k => k.offsetTop > H * .92 + scrollY); pending.forEach(k => k.classList.add("nv-rv")); return; }
  const below = pending.filter(k => k.isConnected); pending = [];
  let batch = 0, raf = 0;
  revIO = new IntersectionObserver(ents => {
    ents.forEach(en => { if(!en.isIntersecting) return; const el = en.target; el.style.setProperty("--d", (batch++ * .06) + "s"); el.classList.add("in"); revIO.unobserve(el);
      el.addEventListener("transitionend", () => { el.classList.remove("nv-rv", "in"); el.style.removeProperty("--d"); }, {once:true}); });
    cancelAnimationFrame(raf); raf = requestAnimationFrame(() => batch = 0);
  }, {rootMargin: "0px 0px -6% 0px"});
  below.forEach(k => revIO.observe(k));
}

/* ---------- transitions ---------- */
const main = () => $("#main");
let settled = Promise.resolve();
const afterAnim = fn => settled.then(() => requestAnimationFrame(() => requestAnimationFrame(fn)));
async function transition(paint){
  const d = dir; lastDir = d; dir = "none";
  snapTitle();
  if(RM.matches || d === "none"){ settled = Promise.resolve(); paint(); return; }
  if(d === "swipe"){ paint(); const m = main(); m.style.transform = ""; const a = m.animate([{transform:"translate3d(-28%,0,0)", opacity:.55}, {transform:"none", opacity:1}], {duration:300, easing:"cubic-bezier(.32,.72,0,1)"}); settled = a.finished.catch(() => {}); return; }
  if(document.startViewTransition && d === "forward" && heroEl && heroTo === cur() && heroEl.isConnected && inView(heroEl)){
    const card = heroEl, origin = fromHash; heroEl = null;
    card.style.viewTransitionName = "hero"; html.dataset.nav = "expand";
    try {
      const t = document.startViewTransition(() => {
        paint();
        const f = $("#main > .fade"); if(f){ f.style.viewTransitionName = "hero"; f.style.maxHeight = Math.max(200, innerHeight - f.getBoundingClientRect().top) + "px"; f.style.overflow = "hidden"; }
        heroPairs[cur()] = origin;
      });
      t.ready.catch(() => {}); settled = t.finished.catch(() => {});
      await t.updateCallbackDone;
      t.finished.catch(() => {}).finally(() => { const f = $("#main > .fade"); if(f){ f.style.viewTransitionName = ""; f.style.maxHeight = ""; f.style.overflow = ""; } if(html.dataset.nav === "expand") delete html.dataset.nav; });
    } catch(e){ delete html.dataset.nav; paint(); }
    return;
  }
  heroEl = null;
  const back = fromHash;
  if(document.startViewTransition && d === "back" && heroPairs[back] === cur() && scrollY < 160){
    const old = $("#main > .fade");
    if(old){ old.style.viewTransitionName = "hero"; old.style.maxHeight = Math.max(200, innerHeight - old.getBoundingClientRect().top) + "px"; old.style.overflow = "hidden"; }
    html.dataset.nav = "collapse"; delete heroPairs[back];
    try {
      const t = document.startViewTransition(() => {
        paint();
        const tile = $$("#main a.tile, #main a.card").find(a => a.getAttribute("href") === back && inView(a));
        if(tile) tile.style.viewTransitionName = "hero"; else html.dataset.nav = "back";
      });
      t.ready.catch(() => {}); settled = t.finished.catch(() => {});
      await t.updateCallbackDone;
      t.finished.catch(() => {}).finally(() => { $$("#main a.tile, #main a.card").forEach(a => a.style.viewTransitionName = ""); delete html.dataset.nav; });
    } catch(e){ delete html.dataset.nav; }
    return;
  }
  if(document.startViewTransition){
    html.dataset.nav = d;
    try { const t = document.startViewTransition(paint); t.ready.catch(() => {}); settled = t.finished.catch(() => {}); await t.updateCallbackDone; t.finished.catch(() => {}).finally(() => { if(html.dataset.nav === d) delete html.dataset.nav; }); }
    catch(e){ delete html.dataset.nav; }
    return;
  }
  paint();
  const K = {forward:[{transform:"translate3d(100%,0,0)"}, {transform:"none"}], back:[{transform:"translate3d(-28%,0,0)", opacity:.55}, {transform:"none", opacity:1}], tab:[{transform:"translate3d(0,6px,0)", opacity:0}, {transform:"none", opacity:1}]}[d];
  if(K) settled = main().animate(K, {duration: d === "tab" ? 200 : 360, easing:"cubic-bezier(.32,.72,0,1)"}).finished.catch(() => {});
}
function restoreY(){ const d = lastDir; lastDir = "none"; const y = d === "back" || d === "swipe" ? (ys[cur()] || 0) : 0;
  if(y){ const fix = () => { if(Math.abs(scrollY - y) > 2) scrollTo(0, y); }; requestAnimationFrame(fix); setTimeout(fix, 120); }
  return y; }
function painted(view, label){
  if(!inited) init();
  html.dataset.depth = ROOTS.has(view) ? "0" : "1";
  const prev = stack[stack.length - 2]; const pv = prev ? viewOf(prev) : "";
  if(backEl) backEl.querySelector("span").textContent = ({today:"Today",academy:"Academy",map:"Map",series:"Series",search:"Search",track:"Track",lesson:"Lesson",reading:"Reading",journey:"Journey",arena:"Arena",review:"Review",threads:"Threads",theories:"Theories",glossary:"Glossary",readings:"Readings"})[pv] || "Back";
  if(["reading","lesson","st","series","q","thread"].includes(view)) html.dataset.long = ""; else delete html.dataset.long;
  const first = $("#main > .fade > a.small:first-child");
  if(first && prev && first.getAttribute("href") === prev && /^←/.test(first.textContent.trim())) first.classList.add("nv-dup");
  requestAnimationFrame(() => placeInd(true));
  reveal(true);
  afterAnim(() => { watchTitle(label); reveal(false); });
  endLaunch();
}

/* ---------- sheets: spring in, drag down to dismiss, animate out ---------- */
function wrapSheets(){
  if(typeof window.closeSheet !== "function") return;
  const orig = window.closeSheet;
  window.closeSheet = function(){
    const live = $$(".sheet:not(.nv-out),.scrim:not(.nv-out)");
    if(!live.length || RM.matches) return orig();
    const ghosts = live.map(el => { const g = el.cloneNode(true); g.classList.add("nv-out"); g.removeAttribute("role"); g.setAttribute("aria-hidden", "true"); g.inert = true; if(el.style.transform) g.style.setProperty("--y", el.style.transform.match(/translateY\(([^)]+)\)/)?.[1] || "0px"); g.style.transform = ""; if(el.classList.contains("sheet")) g.scrollTop = el.scrollTop; return g; });
    orig();
    ghosts.forEach(g => { document.body.append(g); setTimeout(() => g.remove(), 300); });
  };
  const origOpen = window.openSheet;
  if(typeof origOpen === "function") window.openSheet = function(...a){ const r = origOpen.apply(this, a); haptic(6); return r; };
}

/* ---------- gestures: edge swipe back, pull to refresh, sheet drag ---------- */
function gestures(){
  let g = null;
  const W = () => innerWidth;
  document.addEventListener("touchstart", e => {
    if(e.touches.length !== 1) return;
    const t = e.touches[0], sheet = e.target.closest(".sheet");
    if(sheet){ if(sheet.scrollTop <= 0) g = {k:"sheet", el:sheet, x:t.clientX, y:t.clientY, t:performance.now(), axis:null}; return; }
    if(e.target.closest(".tabs,.top,input,textarea,select,[data-noswipe]")) return;
    if(t.clientX < 26 && html.dataset.depth === "1") g = {k:"edge", x:t.clientX, y:t.clientY, t:performance.now(), axis:null};
    else if(scrollY <= 0) g = {k:"pull", x:t.clientX, y:t.clientY, t:performance.now(), axis:null, armed:false};
  }, {passive:true});
  document.addEventListener("touchmove", e => {
    if(!g) return;
    const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
    if(!g.axis){ if(Math.abs(dx) < 6 && Math.abs(dy) < 6) return; g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; }
    if(g.k === "edge"){
      if(g.axis !== "x"){ g = null; return; }
      g.dx = Math.max(0, dx); const m = main(); m.style.transition = "none"; m.style.transform = `translateX(${g.dx}px)`;
      m.style.boxShadow = "-16px 0 40px rgba(0,0,0,.15)";
    } else if(g.k === "pull"){
      if(g.axis !== "y" || dy <= 0 || scrollY > 0){ g = null; resetPull(); return; }
      const p = 130 * (1 - Math.exp(-dy / 260)); g.p = p;
      const m = main(); m.style.transition = "none"; m.style.transform = `translateY(${p}px)`;
      ptr.style.transition = "none"; ptr.style.opacity = Math.min(1, p / 60); ptr.style.transform = `translateY(${p * .55 - 30}px) scale(${.6 + Math.min(.4, p / 175)}) rotate(${p * 3}deg)`;
      if(p > 72 && !g.armed){ g.armed = true; haptic(10); } else if(p < 72 && g.armed) g.armed = false;
    } else if(g.k === "sheet"){
      if(g.axis !== "y" || dy <= 0 || g.el.scrollTop > 0){ if(g.dy){ g.el.style.transform = ""; } g = null; return; }
      g.dy = dy; g.el.style.animation = "none"; g.el.style.transition = "none"; g.el.style.transform = `translateY(${dy}px)`;
    }
  }, {passive:true});
  document.addEventListener("touchend", () => {
    if(!g) return; const k = g, dt = Math.max(1, performance.now() - k.t); g = null;
    const spring = "transform .38s cubic-bezier(.32,.72,0,1), box-shadow .3s";
    if(k.k === "edge" && k.dx !== undefined){
      const m = main(), v = k.dx / dt;
      if(k.dx > W() * .33 || v > .5){ m.style.transition = "transform .22s cubic-bezier(.32,.72,0,1)"; m.style.transform = `translateX(${W()}px)`; haptic(8);
        setTimeout(() => { m.style.transition = ""; m.style.boxShadow = ""; dir = "swipe"; goBack(); }, 200); }
      else { m.style.transition = spring; m.style.transform = ""; m.style.boxShadow = ""; setTimeout(() => m.style.transition = "", 400); }
    } else if(k.k === "pull"){
      if(k.armed){ refresh(); } else resetPull();
    } else if(k.k === "sheet" && k.dy !== undefined){
      const v = k.dy / dt;
      if(k.dy > 120 || v > .6){ haptic(6); window.closeSheet(); }
      else { k.el.style.transition = "transform .36s " + getComputedStyle(html).getPropertyValue("--spring-snappy"); k.el.style.transform = ""; }
    }
  }, {passive:true});
  document.addEventListener("touchcancel", () => { if(g && g.k === "pull") resetPull(); if(g && g.k === "edge"){ const m = main(); m.style.transform = ""; m.style.boxShadow = ""; } g = null; }, {passive:true});
}
function resetPull(){
  const m = main(); if(!m) return;
  m.style.transition = "transform .42s cubic-bezier(.32,.72,0,1)"; m.style.transform = "";
  ptr.classList.remove("spin"); ptr.style.transition = "opacity .2s, transform .36s cubic-bezier(.32,.72,0,1)"; ptr.style.opacity = "0"; ptr.style.transform = "translateY(-30px) scale(.6)";
  setTimeout(() => { m.style.transition = ""; }, 440);
}
function refresh(){
  const m = main(); m.style.transition = "transform .32s cubic-bezier(.32,.72,0,1)"; m.style.transform = "translateY(64px)";
  ptr.style.transition = "transform .32s cubic-bezier(.32,.72,0,1)"; ptr.style.opacity = "1"; ptr.style.transform = "translateY(6px) scale(1)"; ptr.classList.add("spin");
  const t0 = performance.now();
  Promise.resolve(typeof window.route === "function" ? window.route() : null).catch(() => {}).finally(() => setTimeout(() => { haptic(12); resetPull(); if(typeof toast === "function") toast("Up to date"); }, Math.max(0, 450 - (performance.now() - t0))));
}

window.NATIVE = {transition, restoreY, painted, haptic, calm: () => RM.matches, goBack, afterAnim};
}
