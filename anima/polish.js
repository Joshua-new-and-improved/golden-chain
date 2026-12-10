/* Anima polish layer: loaded after app.js, so it can refine app functions in place.
   Island notices, XP orbs that fly to the level badge, quest rings, rolling digits, live search,
   long-press previews, a circular theme reveal, a shrinking tab bar and better confetti. */
"use strict";
{
const html = document.documentElement;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches || html.hasAttribute("data-calm");
const hap = ms => { if(window.NATIVE && NATIVE.haptic) NATIVE.haptic(ms); };
const SITE = "https://joshua-new-and-improved.github.io/golden-chain/anima/";
const ICON = {
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  book:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
  cards:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="15" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/></svg>',
  dots:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="18" cy="12" r="2.2"/></svg>',
  open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  link:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  copy:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  x:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
  cap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  aa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19 8 5l5 14M5 14h6M15 19v-6a3 3 0 0 1 6 0v6M15 16h6"/></svg>',
  cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
  q:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/></svg>'
};

/* ---------- island notices (replaces the bottom toast) ---------- */
let isl = null, islT = 0;
window.toast = function(m, icon){
  if(!isl){ const box = document.createElement("aside"); box.setAttribute("aria-label", "Notifications"); isl = document.createElement("div"); isl.className = "island"; isl.setAttribute("role", "status"); box.append(isl); document.body.append(box); }
  clearTimeout(islT);
  isl.innerHTML = `<span class="dot">${icon || ICON.check}</span><span></span>`; isl.lastChild.textContent = m;
  isl.hidden = false; isl.classList.remove("in", "out"); void isl.offsetWidth; isl.classList.add("in");
  islT = setTimeout(() => { isl.classList.remove("in"); isl.classList.add("out"); islT = setTimeout(() => { isl.hidden = true; }, 320); }, 2600);
};

/* ---------- XP: a gold orb arcs into the level badge ---------- */
window.floatXP = function(n, at){
  let x = innerWidth / 2, y = innerHeight / 2;
  if(at && at.getBoundingClientRect){ const r = at.getBoundingClientRect(); if(r.width){ x = r.left + r.width / 2; y = r.top + 4; } }
  const lbl = document.createElement("div"); lbl.className = "xp-lbl"; lbl.setAttribute("aria-hidden", "true"); lbl.textContent = "+" + n + " XP";
  lbl.style.left = x + "px"; lbl.style.top = y + "px"; document.body.append(lbl);
  if(calm()){ setTimeout(() => lbl.remove(), 900); return; }
  lbl.animate([{opacity:0, transform:"translate(-50%,-80%) scale(.7)"}, {opacity:1, transform:"translate(-50%,-140%) scale(1.1)", offset:.25}, {opacity:0, transform:"translate(-50%,-260%) scale(1)"}], {duration:750, easing:"cubic-bezier(.2,.8,.2,1)"}).onfinish = () => lbl.remove();
  const hud = document.getElementById("hud"), hr = hud && hud.getBoundingClientRect();
  const visible = hr && hr.width > 0 && getComputedStyle(hud).display !== "none";
  const tx = visible ? hr.left + 15 : innerWidth - 40, ty = visible ? hr.top + hr.height / 2 : 30;
  const k = Math.min(4, 1 + Math.floor(n / 25));
  for(let j = 0; j < k; j++){
    const o = document.createElement("div"); o.className = "xp-orb"; o.setAttribute("aria-hidden", "true"); document.body.append(o);
    const cx = (x + tx) / 2 + (j - k / 2) * 30, cy = Math.min(y, ty) - 120 - j * 20, F = [];
    for(let i = 0; i <= 14; i++){ const t = i / 14, u = 1 - t; F.push({transform:`translate(${u*u*x + 2*u*t*cx + t*t*tx}px,${u*u*y + 2*u*t*cy + t*t*ty}px) scale(${1 - t * .45})`, opacity: t < .9 ? 1 : 0}); }
    const a = o.animate(F, {duration:540 + j * 70, delay:60 + j * 50, easing:"cubic-bezier(.45,0,.2,1)", fill:"both"});
    a.onfinish = () => { o.remove(); if(j === 0 && hud){ hud.classList.remove("bump"); void hud.offsetWidth; hud.classList.add("bump"); hap(6); setTimeout(() => hud.classList.remove("bump"), 700); } };
  }
};

/* ---------- confetti: paper that flutters, from both lower corners ---------- */
window.confetti = function(){
  if(calm()) return;
  const c = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1);
  c.className = "confetti"; c.setAttribute("aria-hidden", "true"); c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:97;pointer-events:none"; document.body.append(c);
  const x = c.getContext("2d"); x.scale(dpr, dpr);
  const cols = ["#5A2A55", "#9a5a92", "#1F5F6B", "#8FCBD3", "#C9A227", "#E8C547", "#34664A", "#F0B08F"];
  const P = [];
  [[0, 1], [innerWidth, -1]].forEach(([sx, dir]) => { for(let i = 0; i < 80; i++){ const ang = (-62 - Math.random() * 22) * Math.PI / 180, sp = 13 + Math.random() * 11;
    P.push({x:sx, y:innerHeight + 10, vx:Math.cos(ang) * sp * dir, vy:Math.sin(ang) * sp, w:7 + Math.random() * 6, h:4 + Math.random() * 4, c:cols[i % cols.length], r:Math.random() * 6, vr:(Math.random() - .5) * .35, f:Math.random() * 6, vf:.15 + Math.random() * .2}); } });
  const t0 = performance.now();
  (function tick(now){
    const t = now - t0; x.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach(p => { p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += p.vf;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(p.f)); x.globalAlpha = Math.max(0, Math.min(1, (2600 - t) / 500)); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    if(t < 2600) requestAnimationFrame(tick); else c.remove();
  })(t0);
};

/* ---------- daily quests as three rings ---------- */
window.questsHTML = function(){
  const q = dq(), all = QUESTS.every(x => q[x.k] >= x.n), ic = {read:ICON.book, recall:ICON.cards, dots:ICON.dots};
  return `<section class="card quests"><div class="row"><div class="kicker" style="color:var(--pr)">Daily quests</div><span class="small muted">Resets at midnight</span></div>
<div class="orbs">${QUESTS.map(x => { const v = Math.min(q[x.k] || 0, x.n), done = v >= x.n; return `<a class="orb${done ? " done" : ""}" href="${x.href}" aria-label="${esc(x.t)}: ${v} of ${x.n}${done ? ", done" : ""}"><span class="ring" style="--p:${Math.round(100 * v / x.n)}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="tr" cx="32" cy="32" r="27"/><circle class="pg" cx="32" cy="32" r="27" pathLength="100"/></svg>${done ? ICON.check.replace("<svg", '<svg class="ic"') : ic[x.k]}</span><span class="t" aria-hidden="true">${esc(x.t)}</span><span class="qcount" aria-hidden="true">${v}/${x.n}</span></a>`; }).join("")}</div>
<button class="btn chest${all && !q.claimed ? " ready" : ""}" type="button" id="chest" ${all && !q.claimed ? "" : "disabled"}>${chestSVG(q.claimed)} ${q.claimed ? "Chest claimed · see you tomorrow" : all ? "Open the chest (+75 XP)" : "Complete all three to open the chest"}</button></section>`;
};

/* ---------- rolling digits (iOS numericText) ---------- */
function roll(el){
  if(el.dataset.rolled) return; const text = el.textContent; if(!/\d/.test(text)) return; el.dataset.rolled = "1";
  let di = 0;
  const parts = [...text].map(ch => /\d/.test(ch) ? `<span class="rd" style="--rd:${(di++) * .04}s"><span data-d="${ch}">${"0123456789".split("").map(d => `<span>${d}</span>`).join("")}</span></span>` : `<span>${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
  el.innerHTML = `<span class="vh">${esc(text)}</span><span aria-hidden="true">${parts}</span>`;
  const settle = () => { const f = $(".flame", el); el.textContent = text; if(f) el.prepend(f); };
  if(calm()){ settle(); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => $$("[data-d]", el).forEach(s => s.style.transform = `translateY(-${s.dataset.d * 10}%)`)));
  setTimeout(settle, 900 + di * 40);
}

/* ---------- per-screen finishing ---------- */
function sky(){
  const h = new Date().getHours();
  if(h >= 6 && h < 18) return `<svg class="sky" viewBox="0 0 80 80" aria-hidden="true"><g class="ray" stroke="#E8C547" stroke-width="3" stroke-linecap="round">${Array.from({length:10}, (_, i) => { const a = i * 36 * Math.PI / 180; return `<line x1="${40 + Math.cos(a) * 24}" y1="${40 + Math.sin(a) * 24}" x2="${40 + Math.cos(a) * 32}" y2="${40 + Math.sin(a) * 32}"/>`; }).join("")}</g><circle cx="40" cy="40" r="16" fill="#E8C547"/><circle cx="40" cy="40" r="16" fill="url(#sg)"/><defs><radialGradient id="sg" cx=".35" cy=".35"><stop offset="0" stop-color="#FFF3B8"/><stop offset="1" stop-color="#C9A227" stop-opacity="0"/></radialGradient></defs><g class="bob"><ellipse cx="54" cy="58" rx="16" ry="7" fill="var(--card)" opacity=".95"/><ellipse cx="46" cy="55" rx="9" ry="7" fill="var(--card)" opacity=".95"/></g></svg>`;
  return `<svg class="sky" viewBox="0 0 80 80" aria-hidden="true"><path class="bob" d="M48 18a22 22 0 1 0 14 38A18 18 0 0 1 48 18z" fill="#E8D9A8"/><g fill="#E8C547"><circle class="tw" cx="16" cy="18" r="1.8"/><circle class="tw" cx="26" cy="8" r="1.2"/><circle class="tw" cx="68" cy="14" r="1.6"/><circle class="tw" cx="10" cy="44" r="1.2"/><circle class="tw" cx="72" cy="66" r="1.4"/></g></svg>`;
}
const FLAME = '<svg class="flame" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5z" fill="#E8792B"/><path d="M12 11c.6 2 2.5 3 2.5 5a2.5 2.5 0 0 1-5 0c0-1.2.6-2 1.2-2.6 0 1 .5 1.6 1 1.6-.4-1.6.1-2.8.3-4z" fill="#F7C64A"/></svg>';
function decorate(view){
  const main = document.getElementById("main"); if(!main) return;
  if(view === "today"){
    const h1 = $("h1", main); if(h1 && !h1.parentElement.classList.contains("hero")){ h1.parentElement.classList.add("hero"); h1.parentElement.insertAdjacentHTML("beforeend", sky()); }
    const cta = $(".tile .btn", main); if(cta && !calm()) cta.classList.add("shine");
  }
  const st = view === "today" && $(".grid3 .stat b", main), streak = st ? parseInt(st.textContent, 10) : 0;
  $$(".stat b", main).forEach(roll);
  if(st && streak > 0 && !$(".flame", st)) st.insertAdjacentHTML("afterbegin", FLAME);
  setTimeout(() => $$(".ring:not(.on)", main).forEach(r => r.classList.add("on")), 60);
}

/* ---------- live search ---------- */
const KIND = k => /^Lesson/.test(k) ? ["k-lesson", ICON.cap] : /^Glossary/.test(k) ? ["k-term", ICON.aa] : /^Weekly/.test(k) ? ["k-series", ICON.cal] : /^Life/.test(k) ? ["k-q", ICON.q] : /^Theory/.test(k) ? ["", ICON.spark] : ["", ICON.book.replace(' class="ic"', "")];
const SUGG = ["anger", "cogitative power", "ADHD", "hope", "attachment", "q.40", "exposure", "Frankl", "sleep", "virtue"];
VIEWS.search = q0 => {
  q0 = (q0 || "").trim();
  return {title:"Search", html:`<h1>Search</h1><form class="sbar" id="sf" role="search"><div class="sfield">${ICON.search}<label for="sq" class="vh">Search Anima</label><input id="sq" type="search" enterkeyhint="search" value="${esc(q0)}" placeholder="Readings, lessons, terms, Summa…" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="sclear" type="button" aria-label="Clear search"${q0 ? "" : " hidden"}>${ICON.x}</button></div></form><div id="sr"></div>`,
  after: root => {
    const inp = $("#sq", root), out = $("#sr", root), clr = $(".sclear", root); let tmr = 0;
    const recent = () => (S.recent || []).slice(0, 6);
    const remember = q => { if(!q) return; S.recent = [q, ...(S.recent || []).filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 8); save(); };
    const chips = (arr, cls) => arr.map(x => `<button type="button" class="chip ${cls}" data-q="${esc(x)}">${esc(x)}</button>`).join("");
    const render = q => {
      clr.hidden = !q;
      try { history.replaceState(null, "", q ? "#search/" + encodeURIComponent(q) : "#search"); } catch(e){}
      if(!q){ out.innerHTML = `${recent().length ? `<section class="card"><div class="row"><div class="kicker">Recent</div><button type="button" class="chip" id="clrRecent">Clear</button></div><div class="chips" style="margin-top:8px">${chips(recent(), "")}</div></section>` : ""}<section class="card"><div class="kicker">Try</div><div class="chips" style="margin-top:8px">${chips(SUGG, "")}</div></section>`; bind(); return; }
      const res = doSearch(q);
      if(!res.length){ out.innerHTML = `<section class="card empty">${EMPTY.search}<h2>No matches for “${esc(q)}”</h2><p class="muted">Try a shorter word, a Summa reference like “q.40”, or one of these.</p><div class="chips" style="justify-content:center">${chips(SUGG.slice(0, 5), "")}</div></section>`; bind(); return; }
      out.innerHTML = `<p class="small muted" role="status" style="margin:4px 0 8px">${res.length} result${res.length === 1 ? "" : "s"}</p><section class="card"><ul class="clean list sres">${res.slice(0, 60).map((r, i) => { const [kc, ki] = KIND(r.kind); return `<li style="--i:${Math.min(i, 14)}"><a href="${r.href}" data-pick><span class="skind ${kc}" aria-hidden="true">${ki}</span><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.kind)}${r.snip ? " · " + hl(r.snip, q) : ""}</span></span>${I.chev}</a></li>`; }).join("")}</ul></section>`; bind();
    };
    const bind = () => {
      $$("[data-q]", out).forEach(b => b.onclick = () => { inp.value = b.dataset.q; remember(b.dataset.q); render(b.dataset.q); hap(6); });
      $$("[data-pick]", out).forEach(a => a.addEventListener("click", () => remember(inp.value.trim())));
      const cr = $("#clrRecent", out); if(cr) cr.onclick = () => { S.recent = []; save(); render(""); };
    };
    inp.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => render(inp.value.trim()), 110); };
    clr.onclick = () => { inp.value = ""; render(""); inp.focus(); };
    $("#sf", root).onsubmit = e => { e.preventDefault(); const q = inp.value.trim(); remember(q); render(q); inp.blur(); };
    render(q0); if(!q0 && matchMedia("(hover:hover)").matches) inp.focus();
  }};
};

/* ---------- long press: lifted preview with actions ---------- */
let pressT = 0, pressEl = null, sx = 0, sy = 0, suppress = false;
const PEEKABLE = "a.tile, a.card, .list a, a.orb";
document.addEventListener("pointerdown", e => {
  if(e.pointerType === "mouse") return; const el = e.target.closest(PEEKABLE); if(!el || !el.getAttribute("href") || !el.getAttribute("href").startsWith("#")) return;
  pressEl = el; sx = e.clientX; sy = e.clientY;
  pressT = setTimeout(() => { if(!calm()) el.classList.add("pressing"); pressT = setTimeout(() => { el.classList.remove("pressing"); suppress = true; peek(el); }, 280); }, 160);
}, {passive:true});
const cancelPress = () => { clearTimeout(pressT); if(pressEl) pressEl.classList.remove("pressing"); pressEl = null; };
document.addEventListener("pointermove", e => { if(pressEl && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancelPress(); }, {passive:true});
document.addEventListener("pointerup", cancelPress, {passive:true}); document.addEventListener("pointercancel", cancelPress, {passive:true});
addEventListener("scroll", cancelPress, {passive:true});
document.addEventListener("click", e => { if(suppress){ suppress = false; e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener("contextmenu", e => { const el = e.target.closest(PEEKABLE); if(el && el.getAttribute("href") && el.getAttribute("href").startsWith("#")){ e.preventDefault(); cancelPress(); peek(el); } });
function peek(el){
  hap(12);
  const href = el.getAttribute("href"), title = ($(".ser, .t, h2, h3", el) || el).textContent.trim(), r = el.getBoundingClientRect(), prev = document.activeElement;
  const back = document.createElement("div"); back.className = "peek-back";
  const wrap = document.createElement("div"); wrap.className = "peek"; wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.setAttribute("aria-label", "Options for " + title);
  const card = el.cloneNode(true); card.removeAttribute("id"); card.removeAttribute("href"); card.setAttribute("aria-hidden", "true"); card.inert = true; card.classList.add("peek-card"); card.classList.remove("pressing", "nv-rv");
  if(el.closest(".list")){ const box = document.createElement("div"); box.className = "card peek-card"; card.classList.remove("peek-card"); box.append(card); wrap.append(box); } else wrap.append(card);
  const menu = document.createElement("div"); menu.className = "peek-menu"; menu.setAttribute("role", "menu");
  menu.innerHTML = `<button type="button" role="menuitem" data-a="open">Open${ICON.open}</button><button type="button" role="menuitem" data-a="link">Copy link${ICON.link}</button><button type="button" role="menuitem" data-a="title">Copy title${ICON.copy}</button>`;
  wrap.append(menu); document.body.append(back, wrap);
  const H = wrap.offsetHeight, top = Math.max(70, Math.min(r.top, innerHeight - H - 24));
  wrap.style.top = top + "px";
  if(!calm()) wrap.firstElementChild.animate([{transform:`translateY(${r.top - top}px) scale(.96)`}, {transform:"translateY(0) scale(1.02)", offset:.6}, {transform:"none"}], {duration:360, easing:"cubic-bezier(.32,.72,0,1)"});
  const close = () => { back.classList.add("out"); wrap.style.transition = "opacity .2s, transform .25s"; wrap.style.opacity = "0"; wrap.style.transform = "scale(.97)"; setTimeout(() => { back.remove(); wrap.remove(); }, 180); if(prev && document.contains(prev)) prev.focus({preventScroll:true}); };
  const copy = t => { try { navigator.clipboard.writeText(t).then(() => toast("Copied"), () => toast("Couldn't copy here")); } catch(e){ toast("Couldn't copy here"); } };
  menu.onclick = e => { const b = e.target.closest("[data-a]"); if(!b) return; const a = b.dataset.a; close(); if(a === "open") location.hash = href; else if(a === "link") copy(SITE + href); else copy(title); };
  back.onclick = close; wrap.onclick = e => { if(e.target === wrap) close(); };
  wrap.onkeydown = e => { const bs = $$("button", menu), i = bs.indexOf(document.activeElement); if(e.key === "Escape") close(); else if(e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)){ e.preventDefault(); bs[(i + 1) % bs.length].focus(); } else if(e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)){ e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); } };
  $("button", menu).focus({preventScroll:true});
}

/* ---------- tab bar shrinks while reading; header tap scrolls to top ---------- */
let lastY = scrollY, tk = false;
addEventListener("scroll", () => { if(tk) return; tk = true; requestAnimationFrame(() => { tk = false; const y = scrollY, d = y - lastY;
  const min = html.hasAttribute("data-tabmin");
  if(!min && y > 160 && d > 6) html.setAttribute("data-tabmin", ""); else if(min && (d < -6 || y < 80)) html.removeAttribute("data-tabmin");
  lastY = y; }); }, {passive:true});
document.addEventListener("click", e => { if(e.target.closest(".tabs") && html.hasAttribute("data-tabmin")) html.removeAttribute("data-tabmin"); const t = e.target.closest(".top"); if(t && !e.target.closest("a,button")) scrollTo({top:0, behavior: calm() ? "auto" : "smooth"}); });

/* ---------- theme: circular reveal from the button ---------- */
function bindTheme(){
  const b = document.getElementById("themeBtn"); if(!b || b.dataset.reveal) return; b.dataset.reveal = "1";
  b.onclick = () => {
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const go = () => { const dark = html.dataset.theme === "dark"; S.theme = dark ? "light" : "dark"; save(); applyTheme(); };
    hap(8);
    if(!document.startViewTransition || calm()) return go();
    html.setAttribute("data-vt-theme", "");
    const t = document.startViewTransition(go);
    t.ready.then(() => { const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); html.animate({clipPath:[`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]}, {duration:480, easing:"cubic-bezier(.32,.72,0,1)", pseudoElement:"::view-transition-new(root)"}); }).catch(() => {});
    t.finished.catch(() => {}).finally(() => html.removeAttribute("data-vt-theme"));
  };
}

/* ---------- continue where you left off: an accessory above the tab bar ---------- */
let acc = null, pendY = 0, saveT = 0;
const LONG = new Set(["reading", "lesson", "series", "st", "q"]);
function trackPlace(view){
  if(!LONG.has(view)) return;
  const href = location.hash, h1 = $("#main h1"), title = h1 ? h1.textContent.trim() : document.title;
  const onS = () => { clearTimeout(saveT); saveT = setTimeout(() => { if(location.hash !== href) return; const max = document.documentElement.scrollHeight - innerHeight, pct = max > 0 ? Math.min(1, scrollY / max) : 0; S.cont = {href, title, y: Math.round(scrollY), pct: Math.round(pct * 100), at: Date.now()}; save(); }, 350); };
  addEventListener("scroll", onS, {passive:true});
  const off = () => { removeEventListener("scroll", onS); removeEventListener("hashchange", off); }; addEventListener("hashchange", off);
}
function accessory(view){
  const c = S.cont, root = ["today", "academy", "map", "series", "search"].includes(view);
  const show = root && c && c.pct > 3 && c.pct < 95 && Date.now() - c.at < 14 * 864e5;
  if(!show){ if(acc){ acc.classList.add("gone"); } return; }
  if(!acc){ acc = document.createElement("div"); acc.className = "nv-acc"; document.body.append(acc); }
  acc.innerHTML = `<a href="${esc(c.href)}" class="acc-go"><span class="acc-ring" style="--p:${c.pct}" aria-hidden="true"></span><span class="acc-t"><span class="tiny muted">Continue · ${c.pct}% through</span><b>${esc(c.title)}</b></span></a><button type="button" class="acc-x" aria-label="Dismiss continue reading">${ICON.x}</button>`;
  acc.classList.remove("gone");
  $(".acc-go", acc).onclick = () => { pendY = c.y; hap(6); };
  $(".acc-x", acc).onclick = () => { S.cont = null; save(); acc.classList.add("gone"); hap(6); };
}
document.addEventListener("keydown", e => { if(e.key === "/" && !e.target.closest("input,textarea,select,[contenteditable]")){ e.preventDefault(); if(location.hash.startsWith("#search")){ const i = $("#sq"); if(i) i.focus(); } else location.hash = "#search"; } });

/* ---------- warm every section in the background so first visits start at once ---------- */
const idle = fn => ("requestIdleCallback" in window) ? requestIdleCallback(fn, {timeout:3000}) : setTimeout(fn, 900);
const queue = ["readings", "academy", "series", "terms", "questions"];
const warm = () => { const n = queue.shift(); if(!n) return; try { packLoad([n]).catch(() => {}).finally(() => idle(warm)); } catch(e){ idle(warm); } };
setTimeout(() => idle(warm), 1500);

/* ---------- wire into every paint ---------- */
if(window.NATIVE){ const orig = NATIVE.painted; NATIVE.painted = (view, label) => { orig(view, label); bindTheme(); trackPlace(view); NATIVE.afterAnim(() => { decorate(view); accessory(view); }); if(pendY){ const y = pendY; pendY = 0; requestAnimationFrame(() => scrollTo(0, y)); setTimeout(() => scrollTo(0, y), 150); } }; }
bindTheme();
const cur = (location.hash || "#today").slice(1).split("/")[0] || "today"; if(document.getElementById("main") && document.getElementById("main").children.length) decorate(cur);
}
