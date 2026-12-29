/* Anima — core engine. Content arrives in lazy-loaded packs (packs/*.js) that call A.pack(). */
"use strict";
const PACK_FILES = /*PACKS*/{"readings":"packs/readings.f6f509c72c.js","academy":"packs/academy.4788dea866.js","series":"packs/series.e08c995293.js","terms":"packs/terms.ef152100d7.js","questions":"packs/questions.a5d125abf2.js","heart":"packs/heart.fd3aa673c5.js","three":"packs/three.90c7f50468.js","brain":"packs/brain.9c76a80965.json"}/*END*/;
const A = window.A = {readings:[],tracks:[],lessons:{},series:[],terms:[],questions:[],_ok:{},_p:{},_res:{}};
A.packURL = n => PACK_FILES[n];
A.pack = (name, fn) => { try { fn(A); } finally { A._ok[name] = true; (A._res[name] || (() => {}))(); } };

/* in-app confirm: browsers block confirm() inside the artifact frame */
function askConfirm(title, msg, yes){ return new Promise(res => {
  const prev = document.activeElement, d = document.createElement("div"); d.className = "alert-back";
  d.innerHTML = `<div class="alert" role="alertdialog" aria-modal="true" aria-labelledby="alT" aria-describedby="alM"><h2 id="alT">${esc(title)}</h2><p id="alM">${esc(msg)}</p><div class="alert-btns"><button type="button" data-a="0">Cancel</button><button type="button" data-a="1" class="danger">${esc(yes)}</button></div></div>`;
  document.body.append(d); const bs = $$("button", d); bs[0].focus();
  const done = v => { d.classList.add("out"); setTimeout(() => d.remove(), 220); if(prev) prev.focus(); res(v); };
  bs.forEach(b => b.onclick = () => done(b.dataset.a === "1")); d.onkeydown = e => { if(e.key === "Escape") done(false); if(e.key === "Tab"){ e.preventDefault(); (document.activeElement === bs[0] ? bs[1] : bs[0]).focus(); } };
}); }

/* ---------- state ---------- */
const KEY = "anima-v1";
const S = Object.assign({level:"plain", theme:null, read:{}, lessons:{}, sdays:{}, streak:{last:null,count:0,best:0}, seenIntro:false}, load());
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }

/* ---------- helpers ---------- */
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LV = {plain:0, student:1, clinical:2};
const lvAtLeast = l => true;
const pick = o => o == null ? "" : (typeof o === "string" ? o : [o.s ?? o.p, o.c].filter(Boolean).join("\n\n"));
function toast(m){ let t = $("#toast"); if(!t){ const box = document.createElement("aside"); box.setAttribute("aria-label", "Notifications"); t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role","status"); box.append(t); document.body.append(box);} t.textContent = m; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => t.hidden = true, 2200); }
function dkey(d = new Date()){ return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
const DAY = 864e5;
function ymd(y,m,d){ return new Date(y, m, d); }
function addDays(d, n){ const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function daysBetween(a, b){ return Math.round((ymd(b.getFullYear(),b.getMonth(),b.getDate()) - ymd(a.getFullYear(),a.getMonth(),a.getDate())) / DAY); }

/* inline markup: paragraphs, **bold**, *italic*, [[term]] or [[id|text]], [text](url) */
const ST_RX = /(?<![A-Za-z])(?:ST\s+(I-II|II-II|III|I)\s+)?(qq?)\.\s?(\d+)(?:[–-](\d+))?(?:\s+aa?\.\s?(\d+)(?:[–-]\d+)?(?:,\s*\d+)?)?(?:\s+ad\s+\d+)?/g;
function stLinks(h, ctx){
  let part = ctx || null;
  return h.replace(ST_RX, (m, p, qq, q, q2, a) => { if(p) part = p; if(!part) return m; return `<a class="stl" href="#st/${part}/${q}${a ? "/" + a : ""}">${m}</a>`; });
}
function inline(s, ctx){
  let h = stLinks(esc(s), ctx);
  h = h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => {
    const t = termFind(a); const label = b || a;
    return t ? `<button type="button" class="term" data-term="${t.id}">${label}</button>` : label;
  });
  h = h.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g, (m, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
  h = h.replace(/\*\*((?:[^*]|\*[^*]+\*)+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>");
  return h;
}
A.inline = s => inline(s);
function md(s, ctx){
  if(!s) return "";
  const out = []; let para = [], list = null, kind = null, tab = null;
  const flushT = () => { if(!tab) return; const hd = tab[1] && tab[1].every(c => /^:?-+:?$/.test(c)) ? tab.splice(0, 2)[0] : null; out.push(`<div class="tb"><table>${hd ? `<thead><tr>${hd.map(c => c ? `<th scope="col">${inline(c, ctx)}</th>` : "<td></td>").join("")}</tr></thead>` : ""}<tbody>${tab.map(w => `<tr>${w.map((c, i) => i ? `<td>${inline(c, ctx)}</td>` : `<th scope="row">${inline(c, ctx)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`); tab = null; };
  const flushP = () => { if(para.length){ out.push("<p>" + inline(para.join(" "), ctx) + "</p>"); para = []; } };
  const flushL = () => { if(list){ out.push(`<${kind}>` + list.map(l => "<li>" + inline(l, ctx) + "</li>").join("") + `</${kind}>`); list = null; kind = null; } };
  String(s).split(/\n/).forEach(raw => {
    const l = raw.trim(); let m;
    if(l[0] === "|" && l.endsWith("|")){ flushP(); flushL(); (tab = tab || []).push(l.slice(1, -1).split("|").map(c => c.trim())); return; }
    flushT();
    if(!l){ flushP(); flushL(); return; }
    if((m = l.match(/^- (.*)$/))){ flushP(); if(kind !== "ul"){ flushL(); list = []; kind = "ul"; } list.push(m[1]); return; }
    if((m = l.match(/^\d+\. (.*)$/))){ flushP(); if(kind !== "ol"){ flushL(); list = []; kind = "ol"; } list.push(m[1]); return; }
    if(/^### /.test(l)){ flushP(); flushL(); out.push("<h3>" + inline(l.slice(4), ctx) + "</h3>"); return; }
    flushL(); para.push(l);
  });
  flushP(); flushL();
  flushT(); return out.join("");
}
function termFind(k){ k = k.toLowerCase(); return A.terms.find(t => t.id === k || t.t.toLowerCase() === k || (t.alias || []).some(a => a.toLowerCase() === k)); }

/* ---------- liturgical calendar (General Roman Calendar, South African usage: Epiphany on Sunday) ---------- */
function easter(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1; return ymd(y, mo-1, da); }
function advent1(y){ const xm = ymd(y,11,25), w = xm.getDay(); return addDays(xm, -(w === 0 ? 28 : w + 21)); }
function epiphany(y){ for(let d = 2; d <= 8; d++){ const x = ymd(y,0,d); if(x.getDay() === 0) return x; } }
function baptism(y){ const e = epiphany(y); return e.getDate() >= 7 ? addDays(e, 1) : addDays(e, 7); }
const SEASONS = {
  advent:{name:"Advent", color:"#3F2A6B", soft:"#D9CDF0", theme:"Hope and the anxious heart", blurb:"Readings on fear, worry, waiting and hope."},
  christmas:{name:"Christmas", color:"#6E5310", soft:"#F2E3B8", theme:"Made for love", blurb:"Readings on belonging, attachment, gratitude and joy."},
  ordinary:{name:"Ordinary Time", color:"#2F5D3A", soft:"#CFE6D6", theme:"The soul and its powers", blurb:"Readings on how the mind works: knowing, feeling, learning and choosing."},
  lent:{name:"Lent", color:"#3F2A6B", soft:"#D9CDF0", theme:"Habits and self-control", blurb:"Readings on habit, temperance, anger and sorrow."},
  triduum:{name:"Sacred Triduum", color:"#7A1F1F", soft:"#F2C9C9", theme:"Suffering and meaning", blurb:"Readings on suffering and meaning."},
  easter:{name:"Easter", color:"#6E5310", soft:"#F2E3B8", theme:"New life", blurb:"Readings on recovery, treatment and the gifts of the Spirit."}
};
function liturgical(d = new Date()){
  const day = ymd(d.getFullYear(), d.getMonth(), d.getDate()), y = day.getFullYear();
  const E = easter(y), ash = addDays(E, -46), holyThu = addDays(E, -3), pent = addDays(E, 49), adv = advent1(y);
  const bap = baptism(y), xmas = ymd(y,11,25);
  let key, start;
  if(day >= adv && day < xmas){ key = "advent"; start = adv; }
  else if(day >= xmas){ key = "christmas"; start = xmas; }
  else if(day <= bap){ key = "christmas"; start = ymd(y-1,11,25); }
  else if(day < ash){ key = "ordinary"; start = addDays(bap, 1); }
  else if(day < holyThu){ key = "lent"; start = ash; }
  else if(day < E){ key = "triduum"; start = holyThu; }
  else if(day <= pent){ key = "easter"; start = E; }
  else { key = "ordinary"; start = addDays(pent, 1); }
  const n = daysBetween(start, day), wk = Math.floor(n / 7) + 1;
  let label = SEASONS[key].name;
  if(key === "advent" || key === "lent" || key === "easter") label += " · week " + wk;
  if(daysBetween(E, day) === -2) label = "Good Friday";
  if(daysBetween(E, day) === 0) label = "Easter Sunday";
  if(daysBetween(ash, day) === 0) label = "Ash Wednesday";
  if(daysBetween(pent, day) === 0) label = "Pentecost";
  if(day.getMonth() === 11 && day.getDate() === 8) label += " · Immaculate Conception";
  return {key, label, dayIndex:n, season:SEASONS[key], goodFriday:daysBetween(E, day) === -2, pentecost:daysBetween(pent, day) === 0};
}
function todaysReading(){
  const L = liturgical(); const k = L.key === "triduum" ? "lent" : L.key;
  const set = A.readings.filter(r => r.season === k).sort((a,b) => a.n - b.n);
  if(L.goodFriday){ const gf = A.readings.find(r => r.gf); if(gf) return gf; }
  if(L.pentecost){ const p = A.readings.find(r => r.pent); if(p) return p; }
  return set.length ? set[L.dayIndex % set.length] : A.readings[0];
}
function applySeason(){ const L = liturgical(); const r = document.documentElement.style; r.setProperty("--season", L.season.color); r.setProperty("--season-soft", L.season.soft); }

/* ---------- packs ---------- */
const NEEDS = {field:["readings","terms"], today:["readings","academy","series","questions","terms"], reading:["readings","terms"], readings:["readings"], academy:["academy"], module:["academy"], exam:["academy","terms"], transcript:["academy"], track:["academy"], lesson:["academy","terms"], series:["series","terms"], glossary:["terms"], term:["terms"], questions:["questions","terms"], q:["questions","terms"], search:Object.keys(PACK_FILES).filter(n => n !== "brain" && n !== "three"), progress:["readings","academy","series"], review:["readings","terms","academy"], threads:["readings"], thread:["readings"], theories:["readings"]};
function packLoad(names){
  return Promise.all(names.filter(n => PACK_FILES[n] && !A._ok[n]).map(n => A._p[n] || (A._p[n] = new Promise((res, rej) => {
    A._res[n] = res; const s = document.createElement("script"); s.src = PACK_FILES[n]; s.async = true;
    s.onerror = () => { delete A._p[n]; s.remove(); rej(new Error(n)); }; document.head.append(s);
  }))));
}

/* ---------- icons ---------- */
const I = {
  map:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  journey:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 6v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  arena:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/></svg>',
  today:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  academy:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  series:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5M16 4v5"/></svg>',
  glossary:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 9h8M8 13h6"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  questions:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/></svg>',
  plan:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7.5 13.5h3M7.5 17h6"/></svg>',
  review:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="15" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/></svg>',
  progress:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  moon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>',
  phone:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  chev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  done:'<svg class="dot" viewBox="0 0 22 22" role="img" aria-label="Done"><circle cx="11" cy="11" r="10" fill="var(--cl)"/><path d="M6.5 11.5l3 3 6-6" fill="none" stroke="var(--card)" stroke-width="2"/></svg>',
  todo:'<svg class="dot" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="var(--line)" stroke-width="2"/></svg>',
  half:'<svg class="dot" viewBox="0 0 22 22" role="img" aria-label="In progress"><circle cx="11" cy="11" r="9" fill="none" stroke="var(--brand)" stroke-width="2"/><path d="M11 2a9 9 0 0 1 0 18z" fill="var(--brand)"/></svg>'
};
const MARK = (s=28,c="currentColor") => `<svg width="${s}" height="${s}" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.5" fill="none" stroke="${c}" stroke-width="1.5"/><circle cx="14" cy="15.5" r="8" fill="none" stroke="${c}" stroke-width="1.5"/><circle cx="14" cy="17" r="3.6" fill="${c}"/></svg>`;
const BADGE = {
  meta:['b-meta','Meta-analysis','<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="3" rx="1" fill="currentColor"/><rect x="1" y="5.5" width="12" height="3" rx="1" fill="currentColor"/><rect x="1" y="10" width="12" height="3" rx="1" fill="currentColor"/></svg>'],
  rct:['b-rct','Randomised trial','<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="5.5" width="12" height="3" rx="1" fill="currentColor"/><rect x="1" y="10" width="12" height="3" rx="1" fill="currentColor"/></svg>'],
  obs:['b-obs','Observational','<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="10" width="12" height="3" rx="1" fill="currentColor"/></svg>'],
  exp:['b-exp','Experiment','<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="11.5" r="1.8" fill="currentColor"/><rect x="1" y="10" width="3" height="3" rx="1" fill="currentColor"/><rect x="10" y="10" width="3" height="3" rx="1" fill="currentColor"/></svg>'],
  theory:['b-theory','Theory','<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1.5" y="10.5" width="11" height="2" rx="1" fill="none" stroke="currentColor"/></svg>']
};
const badge = (type, contested) => { const b = BADGE[type] || BADGE.theory; return `<span class="badge ${b[0]}">${b[2]}${b[1]}</span>` + (contested ? ' <span class="badge b-contest">Contested</span>' : ""); };

/* ---------- shell ---------- */
const NAV = [["today","Today"],["plan","Plan"],["academy","Degree"],["review","Review"],["search","Search"]];
const SIDENAV = [["today","Today"],["plan","Your plan","series"],["academy","Degree"],["review","Review","glossary"],["journey","Your journey","journey"],["map","World map","map"],["arena","Boss arena","arena"],["series","Weekly series"],["readings","All readings","series"],["field","Field of psychology","academy"],["theories","Theories"],["threads","Threads"],["review","Review"],["questions","Life's questions"],["glossary","Glossary"],["search","Search"],["progress","Progress"]];
function shell(){
  document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="top-in">
<a class="logo" href="#today" aria-label="Anima home">${MARK(28,"var(--brand)")}<b>Anima</b></a>
<div class="top-actions">
<a class="hud" id="hud" href="#journey"></a>
<button class="help-btn" id="helpBtn" type="button" aria-haspopup="dialog">${I.phone}Need help now?</button>
<button class="icon-btn" id="themeBtn" type="button" aria-label="Night mode"></button>
</div></div></header>
<div class="wrap"><nav class="sidenav" aria-label="Sections" style="flex:0 0 200px">${SIDENAV.map(([h,t,ic]) => `<a href="#${h}" data-nav="${h}">${I[ic||h]||I.today}${t}</a>`).join("")}</nav>
<main class="main" id="main" tabindex="-1"></main></div>
<nav class="tabs" aria-label="Main">${NAV.map(([h,t]) => `<a href="#${h}" data-nav="${h}">${I[h]}<span>${t}</span></a>`).join("")}</nav>`;
  $("#helpBtn").onclick = openHelp;
  document.documentElement.toggleAttribute("data-calm", !!S.calm);
  $("#themeBtn").onclick = () => { const dark = document.documentElement.dataset.theme === "dark"; S.theme = dark ? "light" : "dark"; save(); applyTheme(); };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-term]"); if(t){ e.preventDefault(); openTerm(t.dataset.term, t); }
  });
  applyTheme();
}
function applyTheme(){
  const sys = matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = S.theme ? S.theme === "dark" : sys;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const b = $("#themeBtn"); if(b){ b.innerHTML = dark ? I.sun : I.moon; b.setAttribute("aria-label", dark ? "Day mode" : "Night mode"); }
  const m = $('meta[name=theme-color]'); if(m) m.content = dark ? "#15171B" : "#F6F4EF";
}

/* ---------- sheets: help + term ---------- */
let lastFocus = null;
function openSheet(html, label){
  closeSheet(); lastFocus = document.activeElement;
  const sc = document.createElement("div"); sc.className = "scrim"; sc.onclick = closeSheet;
  const sh = document.createElement("section"); sh.className = "sheet fade"; sh.setAttribute("role","dialog"); sh.setAttribute("aria-modal","true"); sh.setAttribute("aria-label", label);
  sh.innerHTML = `<div class="grip" aria-hidden="true"></div>${html}<button class="btn ghost" type="button" data-close>Close</button>`;
  sh.addEventListener("click", e => { if(e.target.closest("[data-close]")) closeSheet(); });
  sh.addEventListener("keydown", e => { if(e.key === "Escape") closeSheet(); if(e.key === "Tab"){ const f = $$("a[href],button", sh); if(!f.length) return; if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); } } });
  document.body.append(sc, sh); (sh.querySelector("h2") || sh).setAttribute("tabindex","-1"); (sh.querySelector("h2") || sh).focus();
}
function closeSheet(){ $$(".scrim,.sheet").forEach(x => x.remove()); if(lastFocus && document.contains(lastFocus)) lastFocus.focus(); lastFocus = null; }
const HELP_CHECKED = "8 December 2026";
function helpHTML(){
  return `<h2>You don't have to carry this alone</h2>
<p class="muted" style="margin:0">If you are thinking about suicide, or you are not safe, please reach out now. These South African lines are free or low-cost and confidential.</p>
<a class="line-btn danger" href="tel:112"><span><b>In danger right now</b><span class="tiny">Emergency from any cell phone</span></span><span class="num">112</span></a>
<a class="line-btn" href="tel:0800567567"><span><b>SADAG Suicide Crisis Helpline</b><span class="tiny muted">24 hours · toll-free</span></span><span class="num">0800 567 567</span></a>
<a class="line-btn" href="tel:0861322322"><span><b>LifeLine national counselling line</b><span class="tiny muted">24 hours</span></span><span class="num">0861 322 322</span></a>
<a class="line-btn" href="tel:0800747747"><span><b>UP Student Careline</b><span class="tiny muted">University of Pretoria students · 24 hours · toll-free</span></span><span class="num">0800 747 747</span></a>
<a class="line-btn" href="tel:0800456789"><span><b>Cipla/SADAG Mental Health Helpline</b><span class="tiny muted">24 hours · toll-free · SMS 31393</span></span><span class="num">0800 456 789</span></a>
<p class="tiny muted" style="margin:0">Ambulance 10177 · Police 10111. Students at other universities: your campus counselling centre or Higher Health (0800 36 36 36). Numbers checked ${HELP_CHECKED} against SADAG, LifeLine and government listings. <a href="#help">More on getting help</a>.</p>
<p class="tiny muted" style="margin:0">Anima is education, not therapy or diagnosis.</p>`;
}
function openHelp(){ openSheet(helpHTML(), "Need help now"); }
function openTerm(id){
  const t = A.terms.find(x => x.id === id); if(!t) return;
  openSheet(`<p class="kicker" style="margin:0">Glossary</p><h2>${esc(t.t)}</h2><div>${md(t.d)}</div>${t.ref ? `<p class="small"><span class="ref">${stLinks(esc(t.ref))}</span></p>` : ""}<a class="btn ghost small" href="#term/${t.id}" data-close>Open in glossary</a>`, t.t);
}

/* ---------- router ---------- */
async function route(){
  const raw = decodeURIComponent((location.hash || "#today").slice(1));
  const [name, ...rest] = raw.split("/"); const arg = rest.join("/");
  const view = VIEWS[name] ? name : "today";
  const main = $("#main");
  $$("[data-nav]").forEach(a => a.dataset.nav === navOf(view) ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  closeSheet();
  const need = NEEDS[view] || [];
  if(need.some(n => !A._ok[n])){
    const t = setTimeout(() => main.innerHTML = '<div class="skel" role="status" aria-label="Loading"><i class="sk sk-t"></i><i class="sk sk-h"></i><i class="sk sk-c"></i><i class="sk sk-c short"></i><i class="sk sk-c"></i></div>', 150);
    try { await packLoad(need); } catch(e){ clearTimeout(t); main.innerHTML = `<div class="card warn"><h2>Couldn't load this page</h2><p>Check your connection and try again. Pages you have opened before work offline.</p><button class="btn small" onclick="route()">Try again</button></div>`; return; }
    clearTimeout(t);
  }
  const out = VIEWS[view](arg) || {};
  const paint = () => {
    main.innerHTML = `<div class="fade" style="display:flex;flex-direction:column;gap:14px">${out.html || ""}</div>`;
    document.title = (out.title ? out.title + " · " : "") + "Anima";
    if(out.after) out.after(main);
    if(window._routed){ window.scrollTo(0, window.NATIVE ? NATIVE.restoreY() : 0); const h = main.querySelector("h1"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); } }
  };
  if(window.NATIVE && window._routed) await NATIVE.transition(paint, view); else paint();
  if(window.NATIVE) NATIVE.painted(view, out.title || "Anima");
  window._routed = true;
  updateHUD(); if(A._ok && A._ok.readings) checkAch();
}
function navOf(v){ return ({boss:"arena",theories:"theories",thread:"threads",field:"field",st:"today",reading:"today",readings:"readings",office:"today",heart:"today",track:"academy",lesson:"academy",module:"academy",exam:"academy",transcript:"academy",term:"glossary",q:"questions",help:"today",about:"today"})[v] || v; }

/* ---------- level switch ---------- */
const LEVELS = [["plain","Plain"],["student","Student"],["clinical","Clinical"]];
function levelSeg(){ return ""; return `<div class="seg" role="group" aria-label="Reading level">${LEVELS.map(([k,t]) => `<button type="button" data-level="${k}" aria-pressed="${S.level === k}">${t}</button>`).join("")}</div>`; }
function bindLevel(root){ $$("[data-level]", root).forEach(b => b.onclick = () => { S.level = b.dataset.level; save(); route(); }); }

/* ---------- streak & progress ---------- */
function bumpStreak(){
  const today = dkey(), y = dkey(addDays(new Date(), -1)), st = S.streak;
  if(st.last === today) return;
  st.count = st.last === y ? st.count + 1 : 1; st.last = today; st.best = Math.max(st.best || 0, st.count);
}
function streakNow(){ const st = S.streak; if(!st.last) return 0; return (st.last === dkey() || st.last === dkey(addDays(new Date(), -1))) ? st.count : 0; }
function trackPct(tr){ const ls = tr.lessons || []; if(!ls.length) return 0; return Math.round(100 * ls.filter(id => S.lessons[id] && S.lessons[id].done).length / ls.length); }
function nextLesson(){ for(const tr of A.tracks){ if(tr.status !== "open") continue; for(const id of tr.lessons){ if(!(S.lessons[id] && S.lessons[id].done)) return {tr, l:A.lessons[id]}; } } return null; }
/* ---------- the degree programme ---------- */
const PG = () => A.programme;
function lDone(id){ return !!(S.lessons[id] && S.lessons[id].done); }
function lPct(id){ const p = S.lessons[id], l = A.lessons[id]; return p && p.score != null && l ? Math.round(100 * p.score / l.quiz.length) : null; }
function exOf(m){ return (S.exams || {})[m.id]; }
function modLessonsDone(m){ return m.lessons.filter(lDone).length; }
/* Quizzes and exams are off by default (S.quiz): reading a module completes it. Settings can turn them on. */
const QZ = () => !!S.quiz;
function modDone(m){ const e = exOf(m); return modLessonsDone(m) === m.lessons.length && (!QZ() || !!(e && e.pass)); }
function prereqOK(m){ return m.prereq.every(c => modDone(PG().byCode[c])); }
function modMark(m){ const e = exOf(m); if(!e || !e.pass) return null; const ps = m.lessons.map(lPct).filter(x => x != null); const avg = ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : e.best; return Math.round(avg * .4 + e.best * .6); }
function modState(m){ if(modDone(m)) return "done"; if(!prereqOK(m)) return "locked"; return modLessonsDone(m) || exOf(m) ? "active" : "open"; }
function modPct(m){ return QZ() ? Math.round(100 * (modLessonsDone(m) + (exOf(m) && exOf(m).pass ? 1 : 0)) / (m.lessons.length + 1)) : Math.round(100 * modLessonsDone(m) / m.lessons.length); }
function examReady(m){ return prereqOK(m) && modLessonsDone(m) === m.lessons.length; }
function nextStep(){ if(!PG()) return null; for(const m of PG().modules){ if(modDone(m) || !prereqOK(m)) continue; const id = m.lessons.find(x => !lDone(x)); return id ? {m, id} : {m, exam:true}; } return null; }
function degreeStats(){ const P = PG(), done = P.modules.filter(modDone), cr = done.reduce((t, m) => t + m.credits, 0), tot = P.modules.reduce((t, m) => t + m.credits, 0);
  const mk = done.map(m => [modMark(m), m.credits]).filter(x => x[0] != null), w = mk.reduce((t, [, c]) => t + c, 0);
  return {cr, tot, avg: w ? Math.round(mk.reduce((t, [k, c]) => t + k * c, 0) / w) : null, done: done.length, n: P.modules.length, pct: Math.round(100 * cr / tot)}; }
function resultOf(mark){ const P = PG(); return mark == null ? "" : mark >= P.distinction ? "Pass with distinction" : mark >= P.passMark ? "Pass" : "Not yet"; }
function seeded(str){ let h = 2166136261; for(const c of String(str)){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h = h || 1; return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; }
function shuf(arr, seed){ const r = seeded(seed), a = arr.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function optsHTML(q, qi, seed){ return shuf(q.o.map((o, oi) => [o, oi]), seed).map(([o, oi]) => `<label class="opt"><input type="radio" name="q${qi}" value="${oi}"><span>${inline(o)}</span></label>`).join(""); }
function gradeQuiz(root, qs){ let score = 0, answered = 0;
  qs.forEach((q, qi) => { const c = $(`input[name=q${qi}]:checked`, root), why = $("#why" + qi, root);
    $$(`input[name=q${qi}]`, root).forEach(inp => inp.closest(".opt").classList.remove("right", "wrong"));
    if(!c){ why.hidden = false; why.textContent = "Choose an answer."; return; }
    answered++; const ok = +c.value === q.a; if(ok) score++;
    c.closest(".opt").classList.add(ok ? "right" : "wrong");
    if(!ok){ const r = $(`input[name=q${qi}][value="${q.a}"]`, root); if(r) r.closest(".opt").classList.add("right"); }
    why.hidden = false; why.innerHTML = (ok ? "<b>Correct.</b> " : "<b>Not quite.</b> ") + inline(q.why); });
  return {score, answered}; }


/* ---------- lesson depth merge ---------- */
A.mergeLessonDeep = X => { Object.entries(X).forEach(([id, x]) => { const l = A.lessons[id]; if(!l || l._deep) return; l._deep = true;
  const add = x.add.map(s => Object.assign({kind:"deep"}, s));
  let k = l.sections.findIndex(s => s.kind === "th" || /Thomistic/.test(s.h)); if(k < 0) k = l.sections.length;
  l.sections.splice(k, 0, ...add); if(x.quiz) l.quiz = l.quiz.concat(x.quiz); if(x.mins) l.mins = x.mins;
  if(x.sources) l.sources = (l.sources ? l.sources + " " : "") + x.sources; if(x.mem) l.mem = x.mem; }); };
/* ---------- memory: spaced retrieval ---------- */
const BOX_DAYS = [1, 3, 7, 16, 35, 90];
function srsAll(){ const out = []; (A.readings || []).forEach(r => (r.mem ? r.mem.cards : []).forEach((c, i) => out.push({id:`${r.id}:${i}`, r, q:c[0], a:c[1], href:"#reading/" + r.id, title:r.title}))); Object.values(A.lessons || {}).forEach(l => (l.mem ? l.mem.cards : []).forEach((c, i) => out.push({id:`L:${l.id}:${i}`, r:{id:l.id, title:l.title, mem:{threads:[]}}, q:c[0], a:c[1], href:"#lesson/" + l.id, title:l.title}))); return out; }
function srsGet(id){ return (S.srs || {})[id]; }
function srsEnqueue(r){ S.srs = S.srs || {}; (r.mem ? r.mem.cards : []).forEach((c, i) => { const id = `${r.id}:${i}`; if(!S.srs[id]) S.srs[id] = {b:0, d:dkey(addDays(new Date(), 1))}; }); }
function srsRate(id, ok){ S.srs = S.srs || {}; const c = S.srs[id] || {b:0}; c.b = ok ? Math.min((S.srs[id] ? c.b + 1 : 1), BOX_DAYS.length - 1) : 0; c.d = dkey(addDays(new Date(), BOX_DAYS[c.b])); c.n = (c.n || 0) + 1; S.srs[id] = c; save(); }
function srsDue(){ const t = dkey(); return srsAll().filter(c => { const s = srsGet(c.id); return s && s.d <= t; }); }
function relDay(d){ const n = Math.round((new Date(d + "T12:00") - new Date(dkey() + "T12:00")) / 864e5); return n <= 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`; }
function shuffleArr(a){ a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function recallHTML(id, q, a, src){ return `<div class="rc" data-rc="${id}">${src ? `<div class="tiny muted rc-src">${src}</div>` : ""}<p class="rc-q">${esc(q)}</p><button class="btn ghost small" type="button" data-show>Show answer</button><div class="rc-a" hidden><p>${esc(a)}</p><p class="tiny muted" style="margin:0 0 6px">Did you recall it?</p><div class="chips"><button class="btn small ghost" type="button" data-rate="0">Not yet</button><button class="btn small" type="button" data-rate="1">Got it</button></div></div></div>`; }
function bindRecall(root, onRate){ $$("[data-rc]", root).forEach(el => {
  const sh = $("[data-show]", el); if(sh) sh.onclick = () => { sh.hidden = true; const a = $(".rc-a", el); a.hidden = false; $("[data-rate='1']", a).focus(); };
  $$("[data-rate]", el).forEach(b => b.onclick = () => { const ok = b.dataset.rate === "1"; srsRate(el.dataset.rc, ok); G(); if(ok) S.gs.correct++; quest("recall"); sfx(ok ? "good" : "bad"); award(ok ? 10 : 5, "recall", b); const s = srsGet(el.dataset.rc); const ask = $(".rc-a .tiny", el); if(ask) ask.remove(); $(".chips", el).outerHTML = `<p class="small muted" style="margin:6px 0 0">${ok ? "Well recalled." : "That's normal: effortful recall is what makes memories stick."} Next review ${relDay(s.d)}.</p>`; if(onRate) onRate(el, ok); });
}); }
function threadName(id){ const t = (A.threads || []).find(x => x.id === id); return t ? t.name : id; }
function buildsHTML(r){
  const b = r.mem && r.mem.builds.filter(([id]) => A.readings.some(x => x.id === id)); if(!b || !b.length) return "";
  const first = A.readings.find(x => x.id === b[0][0]), fc = first.mem && first.mem.cards[0];
  return `<section class="card bo"><div class="kicker">Builds on</div><ul class="clean bo-list">${b.map(([id, t]) => { const x = A.readings.find(y => y.id === id); return `<li><a href="#reading/${id}">${esc(x.title)}</a><span class="small muted">${esc(t)}</span></li>`; }).join("")}</ul>
${fc ? `<div class="warm"><div class="tiny kicker" style="color:var(--ev)">Warm-up · recall before you read</div>${recallHTML(`${first.id}:0`, fc[0], fc[1])}</div>` : ""}</section>`;
}
function rememberHTML(r){
  if(!r.mem) return "";
  const leads = A.readings.filter(x => x.mem && x.mem.builds.some(([id]) => id === r.id));
  return `<section class="card mem"><div class="kicker">Remember this</div>
<dl class="keys">${r.mem.keys.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
<h2 class="mem-h">Recall</h2><p class="small muted" style="margin:0 0 6px">Try to answer before you look. Your answers schedule each card for spaced review.</p>
${r.mem.cards.map((c, i) => recallHTML(`${r.id}:${i}`, c[0], c[1])).join("")}
<div class="chips" style="margin-top:12px">${r.mem.threads.map(t => `<a class="chip" href="#thread/${t}" style="text-decoration:none">Thread · ${esc(threadName(t))}</a>`).join("")}</div>
${leads.length ? `<p class="small" style="margin:10px 0 0"><b>Leads to:</b> ${leads.map(x => `<a href="#reading/${x.id}">${esc(x.title)}</a>`).join(" · ")}</p>` : ""}</section>`;
}

/* ---------- views ---------- */
const VIEWS = {};
VIEWS.today = () => {
  const L = liturgical(), r = todaysReading(), now = new Date();
  const ds = now.toLocaleDateString("en-GB", {weekday:"long", day:"numeric", month:"long"});
  const nl = nextLesson(), sr = A.series[0], st = streakNow();
  const readCount = Object.keys(S.read).length;
  const thTrack = A.tracks.find(t => t.id === "thomist");
  const sdIdx = sr ? Math.min(sr.days.length - 1, Object.keys(S.sdays).filter(k => k.startsWith(sr.id + "/")).length) : 0;
  return {title:"Today", html:`
<div><div class="small muted">${esc(ds)} · ${esc(L.label)}</div><h1>${greeting()}</h1></div>
<section class="season-band"><div class="kicker">${esc(L.season.name)} theme</div><div class="ser" style="font-size:22px;margin-top:2px;line-height:1.25">${esc(L.season.theme)}</div><div class="small" style="opacity:.9;margin-top:2px">${esc(L.season.blurb)}</div></section>

${r ? `<a class="tile" href="#reading/${r.id}"><div class="row small"><span class="kicker" style="color:var(--brand)">Today's reading</span><span class="muted">${r.mins} min${S.read[r.id] ? " · read ✓" : ""}</span></div>
<div class="ser" style="font-size:23px;font-weight:600;line-height:1.2;margin-top:6px">${esc(r.title)}</div><p class="small muted" style="margin:6px 0 0">${esc(r.hook)}</p>
<div class="chips" style="margin-top:10px">${badge(r.ev.type, r.ev.contested)}<span class="ref" style="background:var(--th-bg)">${esc(r.th.refs[0])}</span></div>
<span class="btn" style="margin-top:14px;width:100%">${S.read[r.id] ? "Read again" : "Begin reading"}</span></a>` : ""}
${reviewTile()}
${questsHTML()}
<div class="grid2"><a class="tile gtile" href="#map"><div class="kicker" style="color:var(--brand)">World map</div><div class="ser" style="font-size:18px;font-weight:600">Your journey through the year</div></a><a class="tile gtile" href="#arena"><div class="kicker" style="color:var(--alarm-ink)">Boss arena</div><div class="ser" style="font-size:18px;font-weight:600">${Object.keys(G().gs.bosses).length}/8 bosses defeated</div></a></div>
<div class="grid3">
<div class="stat card" style="padding:12px"><b>${st}</b><span>day streak${S.streak.best ? ` · best ${S.streak.best}` : ""}</span></div>
<div class="stat card" style="padding:12px"><b>${readCount}/${A.readings.length}</b><span>readings</span></div>
<div class="stat card" style="padding:12px"><b>${thTrack ? trackPct(thTrack) : 0}%</b><span>Thomistic track</span></div>
</div>
${(() => { const nx = nextStep(); if(!nx) return ""; const m = nx.m; return nx.exam ? `<a class="tile" href="#exam/${m.id}"><div class="kicker">Continue your degree</div><div class="ser" style="font-size:19px;margin-top:2px">${esc(m.code)} module exam</div><div class="small muted">${esc(m.title)} · ${PG().examSize} questions</div><div class="bar" style="margin-top:10px"><i style="width:${modPct(m)}%"></i></div></a>` : `<a class="tile" href="#lesson/${nx.id}"><div class="kicker">Continue your degree</div><div class="ser" style="font-size:19px;margin-top:2px">${esc(A.lessons[nx.id].title)}</div><div class="small muted">${esc(m.code)} ${esc(m.title)} · Lesson ${m.lessons.indexOf(nx.id) + 1} of ${m.lessons.length}</div><div class="bar" style="margin-top:10px"><i style="width:${modPct(m)}%"></i></div></a>`; })()}
${sr ? `<a class="tile" href="#series/${sr.id}/${sdIdx+1}" style="padding:0;overflow:hidden">${seriesArt(sr, sdIdx, 640, 220)}<div style="padding:14px 16px 16px"><div class="kicker" style="color:var(--pr)">Weekly series · Day ${sdIdx+1} of 7</div><div class="ser" style="font-size:19px">${esc(sr.title)}: ${esc(sr.days[sdIdx].t)}</div></div></a>` : ""}
<section class="card"><div class="kicker">Life's questions</div><ul class="clean list">${A.questions.slice(0,3).map(q => `<li><a href="#q/${q.id}"><span class="grow t ser" style="font-size:17px;font-weight:400">${esc(q.q)}</span>${I.chev}</a></li>`).join("")}</ul><a class="small" href="#questions">All questions</a></section>
<nav class="card more" aria-label="More"><div class="kicker">More</div><div class="chips" style="margin-top:6px"><a class="chip" href="#journey">Your journey</a><a class="chip" href="#arena">Boss arena</a><a class="chip" href="#heart">By heart</a><a class="chip" href="#review">Review</a><a class="chip" href="#threads">Threads</a><a class="chip" href="#theories">Theories</a><a class="chip" href="#readings">All readings</a><a class="chip" href="#glossary">Glossary</a><a class="chip" href="#field">Field of psychology</a><a class="chip" href="#questions">Life's questions</a><a class="chip" href="#progress">Progress</a></div></nav>
<p class="tiny muted" style="text-align:center">Anima is education, not therapy or diagnosis. <a href="#about">About Anima</a></p>`,
  after: root => { bindLevelIntro(root); bindQuests(root); }};
};
function bindLevelIntro(root){ $$("[data-level]", root).forEach(b => b.onclick = () => { S.level = b.dataset.level; S.seenIntro = true; save(); route(); toast("Reading level: " + b.textContent); }); }
function greeting(){ const h = new Date().getHours(); return h < 4 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }

VIEWS.reading = arg => {
  const [id, anchor] = (arg || "").split("/");
  const r = A.readings.find(x => x.id === id); if(!r) return VIEWS.readings();
  const L = SEASONS[r.season], plain = false;
  const ev = r.ev, stats = !plain && ev.stats && ev.stats.length;
  const idx = A.readings.indexOf(r);
  const done = !!S.read[r.id];
  return {title:r.title, html:`
<div class="chips"><span class="chip season" style="background:${L.color};color:#fff">${esc(L.name)}</span>${r.field ? `<a class="chip" href="#field/${r.field}" style="text-decoration:none">${esc(fieldName(r.field))}</a>` : ""}<span class="chip">${r.mins} min${r.deep ? ` · <span class="dd-dot dd-key" aria-hidden="true"></span> +${r.deep.mins} min` : ""}</span></div>
<h1>${esc(r.title)}</h1>
<p class="muted" style="margin:0">${esc(r.hook)}</p>${r.theory ? `<p class="small" style="margin:0">Theory: <a href="#reading/${r.id}/theory" data-jump="theory">${esc(r.theory.name)}</a></p>` : ""}
${levelSeg()}${r.deep && !(S.deepSeen > 2) ? `<p class="small muted dd-hint"><span class="dd-dot dd-key" aria-hidden="true"></span> Tap a dot at the end of a passage for more depth.</p>` : ""}
${buildsHTML(r)}
<section class="card"><div class="kicker">The idea</div><div class="lead">${withDots(md(pick(r.idea)), r, "idea")}</div></section>
${theoryHTML(r)}
<section class="card ev"><div class="row" style="align-items:flex-start;flex-wrap:wrap"><div class="kicker">The evidence</div><div>${badge(ev.type, ev.contested)}</div></div>
<div>${withDots(md(pick(ev)), r, plain || !r.clinic ? ["ev","clinic"] : "ev")}</div>
${stats ? `<div class="grid3" style="margin-top:10px">${ev.stats.map(([k,v]) => `<div class="stat"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
${!plain && ev.lim ? `<p class="small lim"><b>Limitations:</b> ${inline(ev.lim)}</p>` : ""}
<div class="small cite">${(ev.cites||[]).map(c => `<p style="margin:6px 0 0">${inline(c.a)}${c.doi ? ` <a href="https://doi.org/${c.doi}" target="_blank" rel="noopener">doi:${esc(c.doi)}</a>` : c.url ? ` <a href="${c.url}" target="_blank" rel="noopener">link</a>` : ""}</p>`).join("")}</div></section>
<section class="card th"><div class="kicker">The Thomistic lens</div><div class="lead" style="font-size:17.5px">${withDots(md(r.th.text), r, "th")}</div>
${r.th.quote ? quoteHTML(r.th.quote) : ""}
<div style="margin-top:8px">${r.th.refs.map(x => `<span class="ref">${stLinks(esc(x))}</span>`).join("")}</div>
<div class="grid2 stack" style="margin-top:12px"><div class="mini meet"><b>Where they meet</b>${inline(r.th.meet)}</div><div class="mini differ"><b>Where they differ</b>${inline(r.th.differ)}</div></div></section>
${!plain && r.clinic ? `<section class="card cl"><div class="kicker">In the clinic</div>${withDots(md(pick(r.clinic)), r, "clinic")}</section>` : ""}
${r.safety ? `<section class="card warn" role="note"><b>If this is close to home.</b> ${inline(r.safety)} <button class="btn small" type="button" style="margin-top:8px;background:var(--alarm);color:#fff" onclick="openHelp()">Need help now?</button></section>` : ""}
<section class="card pr"><div class="kicker">Practice today</div>${md("**" + r.practice.title + ".** " + r.practice.text)}<button class="btn pr small" type="button" id="remind" style="margin-top:8px">Add a reminder for 7 pm</button></section>
${rememberHTML(r)}
<section class="card"><div class="kicker">Go deeper</div><ul style="margin:6px 0 0;padding-left:18px">${(r.deeper||[]).map(([t,h]) => `<li style="margin:4px 0"><a href="${h}">${esc(t)}</a></li>`).join("")}</ul>${r.deep && r.deep.reading ? `<h3 style="margin:14px 0 4px;font-size:16px">Further reading (Harvard)</h3><ul class="small refs">${r.deep.reading.map(x => `<li>${inline(x)}</li>`).join("")}</ul>` : ""}</section>
<div class="grid2"><button class="btn" type="button" id="markRead" aria-pressed="${done}">${done ? "Read ✓" : "Mark as read"}</button><button class="btn ghost" type="button" id="share">Share card</button></div>
<div class="row small">${idx > 0 ? `<a href="#reading/${A.readings[idx-1].id}">← Previous</a>` : "<span></span>"}<a href="#readings">All readings</a>${idx < A.readings.length - 1 ? `<a href="#reading/${A.readings[idx+1].id}">Next →</a>` : "<span></span>"}</div>
<p class="tiny muted" style="text-align:center">Anima is education, not therapy or diagnosis.</p>`,
  after: root => { bindDots(root, r); bindRecall(root); if(anchor){ const el = document.getElementById(anchor); if(el) setTimeout(() => el.scrollIntoView({block:"start"}), 50); }
    bindLevel(root);
    $("#markRead", root).onclick = () => { if(!S.read[r.id]){ S.read[r.id] = dkey(); srsEnqueue(r); bumpStreak(); save(); if(window.officeHook) officeHook("read", r.id); if(todaysReading() && todaysReading().id === r.id) quest("read"); award(50, "read", $("#markRead", root)); sfx("good"); toast("+50 XP · recall cards added to your review"); setTimeout(route, 700); } };
    $("#share", root).onclick = () => shareCard({kicker:"Anima · " + L.name, line:r.share, ref:r.shareRef, color:L.color});
    $("#remind", root).onclick = () => icsReminder(r.practice.title, r.practice.text);
  }};
};
VIEWS.readings = () => {
  const order = ["advent","christmas","ordinary","lent","easter"];
  return {title:"All readings", html:`<h1>Daily readings</h1><p class="muted" style="margin:0">Readings that follow the Church's year and work through the whole field of psychology. Today's reading changes with the season. <a href="#field">See the field map</a>.</p>
${order.map(k => { const set = A.readings.filter(r => r.season === k).sort((a,b) => a.n - b.n); return `<section class="card"><div class="row"><h2 style="font-size:21px">${SEASONS[k].name}</h2><span class="chip">${esc(SEASONS[k].theme)}</span></div><ul class="clean list" style="margin-top:6px">${set.map(r => `<li><a href="#reading/${r.id}">${S.read[r.id] ? I.done : I.todo}<span class="grow"><span class="t">${esc(r.title)}</span><span class="s">${r.field ? esc(fieldName(r.field)) + " · " : ""}${BADGE[r.ev.type][1]}${r.ev.contested ? " · contested" : ""}${r.deep ? " · in depth" : ""}</span></span>${I.chev}</a></li>`).join("")}</ul></section>`; }).join("")}`};
};
const MOD_IC = {done:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>', active:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/></svg>', open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'};
function modStatusText(m){ const st = modState(m), mk = modMark(m);
  return st === "done" ? (QZ() && mk != null ? `Passed · ${mk}%${mk >= PG().distinction ? " · distinction" : ""}` : "Complete") : st === "locked" ? `Requires ${m.prereq.filter(c => !modDone(PG().byCode[c])).join(" and ")}` : st === "active" ? (examReady(m) ? "Lessons complete · exam open" : `${modLessonsDone(m)} of ${m.lessons.length} lessons`) : `Ready to start · ${m.lessons.length} lessons`; }
VIEWS.academy = () => {
  const P = PG(), d = degreeStats(), nx = nextStep();
  return {title:"Academy", html:`<h1>Academy</h1><p class="muted" style="margin:0">${esc(P.title)}: a course in four levels, from foundations to an honours-level integration seminar. Each module builds on the ones before it.</p>
<section class="card deg"><div class="ring big deg-ring" style="--p:${d.pct}" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="52"/><circle class="pg" cx="60" cy="60" r="52" pathLength="100"/></svg><b>${d.pct}%</b></div>
<div class="deg-t"><div class="kicker">Your degree</div><p style="margin:2px 0"><b>${d.cr}</b> of ${d.tot} credits · <b>${d.done}</b> of ${d.n} modules</p><p class="small muted" style="margin:0">${QZ() ? (d.avg != null ? `Average mark ${d.avg}%` : "Pass a module exam to earn credits") : "Finish a module's lessons to earn its credits"}</p><a class="small" href="#transcript">View your transcript</a></div></section>
${nx ? `<a class="tile" href="${nx.exam ? "#exam/" + nx.m.id : "#lesson/" + nx.id}"><div class="kicker">${nx.exam ? "Up next · module exam" : `Up next · ${esc(nx.m.code)}, lesson ${nx.m.lessons.indexOf(nx.id) + 1} of ${nx.m.lessons.length}`}</div><div class="ser" style="font-size:20px;margin-top:2px">${esc(nx.exam ? nx.m.code + " " + nx.m.title : A.lessons[nx.id].title)}</div><div class="small muted">${nx.exam ? `${P.examSize} questions · pass mark ${P.examPass}%` : `${A.lessons[nx.id].mins} min · ${esc(nx.m.title)}`}</div></a>` : `<section class="card"><div class="kicker">Complete</div><h2>Every module complete</h2><p>You have completed ${esc(P.title)}. <a href="#transcript">See your transcript</a>.</p></section>`}
${P.years.map(y => `<section class="yr" aria-labelledby="yr${y.n}"><div class="yr-h"><span class="yr-n">${esc(y.title)}</span><h2 id="yr${y.n}">${esc(y.sub)}</h2><span class="small muted">${y.modules.reduce((t, m) => t + m.credits, 0)} credits</span></div>
<ol class="clean path">${y.modules.map(m => { const st = modState(m); return `<li class="pm st-${st}" style="--mc:${m.color}"><a class="pmod" href="#module/${m.id}"><span class="pm-dot">${MOD_IC[st]}</span><span class="grow"><span class="pm-code">${esc(m.code)} · ${m.credits} credits</span><span class="t">${esc(m.title)}</span><span class="s">${esc(modStatusText(m))}</span><span class="bar" aria-hidden="true"><i style="width:${modPct(m)}%"></i></span></span>${I.chev}</a></li>`; }).join("")}</ol></section>`).join("")}
<p class="tiny muted" style="text-align:center">Anima is a self-study course for learning and does not award an accredited qualification.</p>`};
};
VIEWS.module = id => {
  const P = PG(), m = P.byId[id]; if(!m) return VIEWS.academy();
  const y = P.years.find(t => t.n === m.year), st = modState(m), e = exOf(m), mk = modMark(m), ready = examReady(m);
  return {title:m.code + " " + m.title, html:`<a class="small" href="#academy">← Academy</a><div class="kicker" style="color:${m.color}">${esc(y.title)} · ${esc(m.code)} · ${m.credits} credits</div><h1>${esc(m.title)}</h1><p class="muted" style="margin:0">${esc(m.desc)}</p><div class="bar"><i style="width:${modPct(m)}%"></i></div>
${m.prereq.length ? `<p class="small" style="margin:0">Prerequisite${m.prereq.length > 1 ? "s" : ""}: ${m.prereq.map(c => { const pm = P.byCode[c], ok = modDone(pm); return `<a href="#module/${pm.id}">${esc(c)}</a> ${ok ? "✓" : "(not yet complete)"}`; }).join(", ")}</p>` : ""}
${st === "locked" ? `<section class="card note"><p style="margin:0">This module builds on ${m.prereq.map(esc).join(" and ")}. You can read its lessons now, but they will make more sense in order.</p></section>` : ""}
<section class="card"><div class="kicker">Learning outcomes</div><p class="small muted" style="margin:2px 0 6px">By the end of this module you should be able to:</p><ul>${m.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul></section>
<section class="card"><h2 style="font-size:20px">Lessons</h2><ol class="clean list">${m.lessons.map((lid, i) => { const l = A.lessons[lid], pc = lPct(lid); return `<li><a href="#lesson/${lid}">${lDone(lid) ? I.done : I.todo}<span class="grow"><span class="t">${esc(l.title)}</span><span class="s">${l.mins} min${QZ() && pc != null ? ` · quiz ${pc}%` : ""}</span></span>${I.chev}</a></li>`; }).join("")}</ol></section>
${QZ() ? `<section class="card exam-card"><div class="kicker">Module exam</div><h2 style="font-size:20px">${P.examSize} questions from across the module</h2><p class="small muted" style="margin:2px 0 10px">Pass mark ${P.examPass}%. Each attempt draws a new set of questions. Your module mark is 40% lesson quizzes and 60% your best exam.</p>
${e ? `<p style="margin:0 0 10px">Best exam result: <b>${e.best}%</b>${e.pass ? " · passed" : ""}${mk != null ? ` · module mark <b>${mk}%</b> (${resultOf(mk).toLowerCase()})` : ""}</p>` : ""}
${ready ? `<a class="btn" href="#exam/${m.id}">${e ? "Retake the exam" : "Start the exam"}</a>` : `<button class="btn" type="button" disabled>${st === "locked" ? "Pass the prerequisites first" : `Finish the lessons first (${modLessonsDone(m)} of ${m.lessons.length})`}</button>`}</section>` : ""}`};
};
VIEWS.exam = id => {
  const P = PG(), m = P.byId[id]; if(!m) return VIEWS.academy();
  if(!examReady(m)) return {title:"Exam", html:`<a class="small" href="#module/${m.id}">← ${esc(m.code)}</a><h1>${esc(m.code)} exam</h1><section class="card"><p>The exam opens once you have passed every lesson in this module${m.prereq.length ? " and its prerequisites" : ""}.</p><a class="btn" href="#module/${m.id}">Back to the module</a></section>`};
  const e = exOf(m) || {}, attempt = (e.n || 0) + 1;
  const pool = m.lessons.flatMap(lid => A.lessons[lid].quiz.map((q, qi) => ({q, src:lid, k:lid + ":" + qi})));
  const qs = shuf(pool, m.id + ":" + attempt).slice(0, P.examSize).map(x => x.q);
  return {title:m.code + " exam", html:`<a class="small" href="#module/${m.id}">← ${esc(m.code)} ${esc(m.title)}</a><div class="kicker" style="color:${m.color}">Module exam · attempt ${attempt}</div><h1>${esc(m.code)} exam</h1><p class="muted" style="margin:0">${qs.length} questions drawn from all ${m.lessons.length} lessons. Pass mark ${P.examPass}%. Take your time; you can retake it.</p>
<section class="card quiz" aria-labelledby="qh"><h2 id="qh" class="vh">Exam questions</h2><form id="quiz">${qs.map((q, qi) => `<fieldset><legend>${qi + 1}. ${inline(q.q)}</legend>${optsHTML(q, qi, m.id + ":" + attempt + ":" + qi)}<p class="why" id="why${qi}" hidden></p></fieldset>`).join("")}
<button class="btn" type="submit">Submit the exam</button></form><p id="qres" role="status" style="font-weight:700"></p><div id="qnext"></div></section>`,
  after: root => { $("#quiz", root).onsubmit = ev => { ev.preventDefault();
    const {score, answered} = gradeQuiz(root, qs);
    if(answered < qs.length){ $("#qres", root).textContent = `Answer every question to submit (${answered} of ${qs.length} answered).`; return; }
    const pct = Math.round(100 * score / qs.length), pass = pct >= P.examPass, prev = exOf(m) || {}, first = pass && !prev.pass;
    S.exams = S.exams || {}; S.exams[m.id] = {best: Math.max(prev.best || 0, pct), pass: !!(prev.pass || pass), n: (prev.n || 0) + 1, at: dkey()}; save(); if(window.officeHook) officeHook("exam", m.id);
    $("#qres", root).textContent = `You scored ${score} of ${qs.length} (${pct}%). ` + (pass ? (first ? `${m.code} passed: ${m.credits} credits earned.` : "Passed again.") : `The pass mark is ${P.examPass}%. Review the lessons and try again; you'll get a new set of questions.`);
    const nx = nextStep();
    $("#qnext", root).innerHTML = `<div class="chips" style="margin-top:10px"><a class="btn" href="#module/${m.id}">Back to ${esc(m.code)}</a>${pass && nx ? `<a class="btn ghost" href="${nx.exam ? "#exam/" + nx.m.id : "#lesson/" + nx.id}">Next: ${esc(nx.m.code)}</a>` : ""}<a class="btn ghost" href="#transcript">Transcript</a></div>`;
    $("button[type=submit]", root).disabled = true;
    if(first){ award(200, "exam", $("#qres", root)); sfx("win"); confetti(); const mk = modMark(m);
      setTimeout(() => celebrate("Module passed", `${m.code} ${m.title}`, `Module mark ${mk}% · ${resultOf(mk).toLowerCase()} · ${m.credits} credits`, achSVG(true, 64)), 900);
      if(degreeStats().done === P.modules.length) setTimeout(() => celebrate("Course complete", P.title, "You have passed every module. Your transcript is ready.", achSVG(true, 64)), 2400); }
    else if(!pass) sfx("bad");
  }; }};
};
VIEWS.transcript = () => {
  const P = PG(), d = degreeStats();
  const rows = P.years.map(y => `<section class="card"><h2 style="font-size:19px">${esc(y.title)} · ${esc(y.sub)}</h2><ul class="clean tr-rows">${y.modules.map(m => { const mk = modMark(m), st = modState(m); return `<li><a href="#module/${m.id}"><span class="tr-code">${esc(m.code)}</span><span class="grow"><span class="t">${esc(m.title)}</span><span class="s">${m.credits} credits · ${st === "done" ? (mk != null && QZ() ? esc(resultOf(mk)) : "Complete") : st === "locked" ? "Not yet available" : modLessonsDone(m) ? "In progress" : "Not started"}</span></span><span class="tr-mark">${QZ() && mk != null ? mk + "%" : st === "done" ? "✓" : "–"}</span></a></li>`; }).join("")}</ul></section>`).join("");
  const text = [P.title + " · Anima transcript", ...P.modules.map(m => `${m.code}  ${m.title}  ${m.credits} cr  ${modMark(m) != null ? modMark(m) + "%" : "-"}`), `Credits ${d.cr}/${d.tot}` + (d.avg != null ? `, weighted average ${d.avg}%` : "")].join("\n");
  return {title:"Transcript", html:`<a class="small" href="#academy">← Academy</a><h1>Transcript</h1><p class="muted" style="margin:0">${esc(P.title)}. ${QZ() ? `Module marks are 40% lesson quizzes and 60% the best exam; ${P.distinction}% or more is a distinction.` : "Credits are earned by completing every reading in a module."}</p>
<section class="card grid3"><div class="stat"><b>${d.cr}</b><span>of ${d.tot} credits</span></div><div class="stat"><b>${d.done}/${d.n}</b><span>modules complete</span></div><div class="stat"><b>${QZ() ? (d.avg != null ? d.avg + "%" : "–") : (S.ofLog || []).length}</b><span>${QZ() ? "weighted average" : "days of readings"}</span></div></section>
${rows}<div class="chips" style="justify-content:center"><button class="btn ghost" type="button" id="cpTr">Copy transcript</button></div>
<p class="tiny muted" style="text-align:center">A record of self-study in Anima, not an accredited qualification.</p>`,
  after: root => { $("#cpTr", root).onclick = () => { try { navigator.clipboard.writeText(text).then(() => toast("Transcript copied"), () => toast("Couldn't copy here")); } catch(e){ toast("Couldn't copy here"); } }; }};
};
VIEWS.track = id => {
  const tr = A.tracks.find(t => t.id === id); if(!tr) return VIEWS.academy();
  const groups = tr.groups || [{title:null, lessons:tr.lessons}];
  return {title:tr.title, html:`<a class="small" href="#academy">← Academy</a><div class="kicker" style="color:${tr.color}">${esc(tr.kicker)}</div><h1>${esc(tr.title)}</h1><p class="muted" style="margin:0">${esc(tr.desc)}</p><div class="bar"><i style="width:${trackPct(tr)}%"></i></div>
${groups.map(g => `<section class="card">${g.title ? `<h2 style="font-size:20px">${esc(g.title)}</h2>` : ""}<ol class="clean list">${g.lessons.map(lid => { const l = A.lessons[lid], p = S.lessons[lid]; return `<li><a href="#lesson/${lid}">${p && p.done ? I.done : I.todo}<span class="grow"><span class="t">${esc(l.title)}</span><span class="s">${esc(l.refs)} · ${l.mins} min${p && p.score != null ? ` · quiz ${p.score}/${l.quiz.length}` : ""}</span></span>${I.chev}</a></li>`; }).join("")}</ol></section>`).join("")}`};
};
function completeLesson(id){ const l = A.lessons[id]; S.lessons[id] = Object.assign(S.lessons[id] || {}, {done:true, at:dkey()});
  if(l.mem){ S.srs = S.srs || {}; l.mem.cards.forEach((c, ci) => { const cid = `L:${id}:${ci}`; if(!S.srs[cid]) S.srs[cid] = {b:0, d:dkey(addDays(new Date(), 1))}; }); } }
VIEWS.lesson = id => {
  bind3();
  const l = A.lessons[id]; if(!l) return VIEWS.academy();
  const mod = PG() && PG().modOf[id];
  const tr = mod ? {id:mod.id, title:mod.code + " " + mod.title, color:mod.color, lessons:mod.lessons, href:"#module/" + mod.id} : Object.assign({href:"#track/" + l.track}, A.tracks.find(t => t.id === l.track)), i = tr.lessons.indexOf(id);
  const secs = l.sections.filter(s => !s.lv || lvAtLeast(s.lv));
  const hidden = l.sections.length - secs.length;
  const ctxPart = ((l.refs || "").match(/ST (I-II|II-II|III|I)\b/) || [])[1];
  return {title:l.title, html:`<a class="small" href="${tr.href}">← ${esc(tr.title)}</a>
<div class="kicker" style="color:${tr.color}">${mod ? esc(mod.code) + " · " : ""}Lesson ${i+1} of ${tr.lessons.length} · ${l.mins} min</div><h1>${esc(l.title)}</h1><p style="margin:0"><span class="ref" style="background:var(--th-bg)">${stLinks(esc(l.refs))}</span></p>
${levelSeg()}
${hidden ? `<p class="tiny muted" style="margin:0">${hidden} more section${hidden > 1 ? "s" : ""} at the ${S.level === "plain" ? "Student and Clinical levels" : "Clinical level"}.</p>` : ""}
${outcomesHTML(l)}${secs.map(s => secHTML(s, ctxPart)).join("")}
${heartHTML(heartOf(id), "new", "By heart")}${heartHTML(heartOf(id), "work")}${theoHTML(l, ctxPart)}${termsHTML(l)}${l.mem ? `<section class="card mem"><div class="kicker">Remember this</div><dl class="keys">${l.mem.keys.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><h2 class="mem-h">Recall</h2><p class="small muted" style="margin:0 0 6px">Answer before you look. Your answers schedule each card for spaced review.</p>${l.mem.cards.map((c, i) => recallHTML(`L:${l.id}:${i}`, c[0], c[1])).join("")}</section>` : ""}
${l.sources ? `<section class="card"><div class="kicker">Sources</div><div class="small">${md(l.sources)}</div></section>` : ""}
${QZ() && l.quiz.length ? `<section class="card quiz" aria-labelledby="qh"><h2 id="qh" style="font-size:21px">Check your understanding</h2><p class="small muted" style="margin-top:2px">${l.quiz.length} questions. Pass mark: ${Math.ceil(l.quiz.length*0.6)}.</p>
<form id="quiz">${l.quiz.map((q, qi) => `<fieldset><legend>${qi+1}. ${inline(q.q)}</legend>${optsHTML(q, qi, l.id + ":" + qi)}<p class="why" id="why${qi}" hidden></p></fieldset>`).join("")}
<button class="btn" type="submit">Check answers</button></form><p id="qres" role="status" style="font-weight:700"></p></section>` : `<button class="btn ${lDone(id) ? "ghost" : ""}" type="button" id="lRead" style="width:100%">${lDone(id) ? "Read ✓" : "Mark this lesson as read"}</button>`}
<div class="row small">${i > 0 ? `<a href="#lesson/${tr.lessons[i-1]}">← Previous lesson</a>` : "<span></span>"}${i < tr.lessons.length - 1 ? `<a href="#lesson/${tr.lessons[i+1]}">Next lesson →</a>` : mod ? `<a href="#module/${mod.id}">Back to ${esc(mod.code)} →</a>` : `<a href="${tr.href}">Back to the track</a>`}</div>`,
  after: root => { bindLevel(root); bindRecall(root); bindRich(root);
    const lr = $("#lRead", root); if(lr) lr.onclick = () => { if(lDone(id)) return; completeLesson(id); award(100, "lesson", lr); sfx("good"); bumpStreak(); save(); lr.textContent = "Read ✓"; lr.classList.add("ghost"); };
    if(!$("#quiz", root)) return; $("#quiz", root).onsubmit = e => {
    e.preventDefault(); const {score, answered} = gradeQuiz(root, l.quiz);
    if(answered < l.quiz.length){ $("#qres", root).textContent = "Answer every question to finish the lesson."; return; }
    const pass = score >= Math.ceil(l.quiz.length * 0.6);
    const prev = S.lessons[id] || {}; S.lessons[id] = {done: prev.done || pass, score: Math.max(prev.score || 0, score), at: dkey()}; if(pass && !prev.done){ award(100, "lesson"); sfx("win"); confetti(); if(l.mem){ S.srs = S.srs || {}; l.mem.cards.forEach((c, ci) => { const cid = `L:${l.id}:${ci}`; if(!S.srs[cid]) S.srs[cid] = {b:0, d:dkey(addDays(new Date(), 1))}; }); } }
    if(pass) bumpStreak(); save();
    $("#qres", root).textContent = `You scored ${score} of ${l.quiz.length}. ` + (pass ? "Lesson complete." : "Have another look at the lesson and try again.");
    if(pass && !prev.done && mod && examReady(mod)) setTimeout(() => toast(`All ${mod.code} lessons done: the module exam is open`), 1200);
  }; }};
};
VIEWS.series = arg => {
  const [sid, dayS] = (arg || "").split("/");
  const sr = A.series.find(s => s.id === sid);
  if(!sr) return {title:"Weekly series", html:`<h1>Weekly series</h1><p class="muted" style="margin:0">Seven-day deep dives, one short piece a day.</p>
${A.series.map(s => { const n = Object.keys(S.sdays).filter(k => k.startsWith(s.id + "/")).length; return `<a class="tile" href="#series/${s.id}/1" style="padding:0;overflow:hidden">${seriesArt(s, 0, 640, 220)}<div style="padding:14px 16px 16px"><div class="kicker" style="color:var(--pr)">7 days · ${n}/7 read</div><div class="ser" style="font-size:21px">${esc(s.title)}</div><p class="small muted" style="margin:4px 0 0">${esc(s.sub)}</p></div></a>`; }).join("")}`};
  const di = Math.max(1, Math.min(7, +dayS || 1)) - 1, d = sr.days[di], k = sr.id + "/" + (di+1);
  return {title:sr.title + " · Day " + (di+1), html:`<a class="small" href="#series">← Weekly series</a>
<figure style="margin:0">${seriesArt(sr, di, 900, 420)}</figure>
<div class="kicker" style="color:var(--pr)">${esc(sr.title)} · Day ${di+1} of 7</div><h1>${esc(d.t)}</h1>
${d.ref ? `<p style="margin:0"><span class="ref" style="background:var(--th-bg)">${stLinks(esc(d.ref))}</span></p>` : ""}
<section class="card prose">${md(d.body)}</section>
${d.safety ? `<section class="card warn" role="note">${inline(d.safety)} <button class="btn small" type="button" style="margin-top:8px;background:var(--alarm);color:#fff" onclick="openHelp()">Need help now?</button></section>` : ""}
${d.practice ? `<section class="card pr"><div class="kicker">Practice</div>${md(d.practice)}</section>` : ""}
${d.cites ? `<section class="card"><div class="kicker">Sources</div><div class="small">${md(d.cites)}</div></section>` : ""}
<nav class="chips" aria-label="Days">${sr.days.map((x, j) => `<a class="btn small ${j === di ? "" : "ghost"}" style="min-width:48px" href="#series/${sr.id}/${j+1}" aria-label="Day ${j+1}${S.sdays[sr.id + "/" + (j+1)] ? ", read" : ""}"${j === di ? ' aria-current="page"' : ""}>${j+1}${S.sdays[sr.id + "/" + (j+1)] ? " ✓" : ""}</a>`).join("")}</nav>
<div class="grid2"><button class="btn" id="sdone" type="button" aria-pressed="${!!S.sdays[k]}">${S.sdays[k] ? "Read ✓" : "Mark day as read"}</button><button class="btn ghost" id="share" type="button">Share card</button></div>`,
  after: root => {
    $("#sdone", root).onclick = () => { if(!S.sdays[k]){ S.sdays[k] = dkey(); bumpStreak(); save(); award(30, "series"); } location.hash = di < 6 ? `#series/${sr.id}/${di+2}` : "#series"; if(di === 6) toast("Series complete"); };
    $("#share", root).onclick = () => shareCard({kicker:"Anima · " + sr.title, line:d.share || d.t, ref:d.shareRef || d.ref || "", color:sr.color});
  }};
};
VIEWS.glossary = () => {
  const ts = [...A.terms].sort((a,b) => a.t.localeCompare(b.t));
  const letters = [...new Set(ts.map(t => t.t[0].toUpperCase()))];
  return {title:"Glossary", html:`<h1>Glossary</h1><p class="muted" style="margin:0">${ts.length} terms. Underlined words anywhere in Anima open their definition when you tap them.</p>
<div class="search"><label for="gq" class="skip">Filter terms</label><input id="gq" type="search" placeholder="Filter terms" autocomplete="off"></div>
<div id="glist">${letters.map(L => `<section class="card" data-letter><h2 style="font-size:20px">${L}</h2><ul class="clean list">${ts.filter(t => t.t[0].toUpperCase() === L).map(t => `<li data-t="${esc((t.t + " " + (t.alias||[]).join(" ")).toLowerCase())}"><a href="#term/${t.id}"><span class="grow"><span class="t">${esc(t.t)}</span><span class="s">${esc(t.d.replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (m,a,b,c) => c || a).replace(/[*]/g,"").slice(0,110))}…</span></span>${I.chev}</a></li>`).join("")}</ul></section>`).join("")}</div>`,
  after: root => { const q = $("#gq", root); q.oninput = () => { const v = q.value.toLowerCase().trim(); $$("[data-t]", root).forEach(li => li.hidden = v && !li.dataset.t.includes(v)); $$("[data-letter]", root).forEach(s => s.hidden = !$$("[data-t]", s).some(li => !li.hidden)); }; }};
};
VIEWS.term = id => {
  const t = A.terms.find(x => x.id === id); if(!t) return VIEWS.glossary();
  return {title:t.t, html:`<a class="small" href="#glossary">← Glossary</a><h1>${esc(t.t)}</h1>${t.alias ? `<p class="muted" style="margin:0">Also: ${esc(t.alias.join(", "))}</p>` : ""}<section class="card prose lead" style="font-size:18px">${md(t.d)}</section>${t.ref ? `<p><span class="ref" style="background:var(--th-bg)">${stLinks(esc(t.ref))}</span></p>` : ""}${t.see ? `<p class="small">See also: ${t.see.map(s => { const x = A.terms.find(y => y.id === s); return x ? `<a href="#term/${s}">${esc(x.t)}</a>` : ""; }).join(" · ")}</p>` : ""}`};
};
VIEWS.questions = () => ({title:"Life's questions", html:`<h1>Life's questions</h1><p class="muted" style="margin:0">Honest answers to questions Catholics ask about the mind, faith and mental health.</p><section class="card"><ul class="clean list">${A.questions.map(q => `<li><a href="#q/${q.id}"><span class="grow"><span class="t ser" style="font-size:18px;font-weight:400">${esc(q.q)}</span><span class="s">${esc(q.short)}</span></span>${I.chev}</a></li>`).join("")}</ul></section>`});
VIEWS.q = id => {
  const q = A.questions.find(x => x.id === id); if(!q) return VIEWS.questions();
  return {title:q.q, html:`<a class="small" href="#questions">← Life's questions</a><h1>${esc(q.q)}</h1><section class="card th"><div class="kicker">The short answer</div><p class="lead" style="margin:0">${inline(q.short)}</p></section><section class="card prose">${md(q.a).replace(/<(\/?)h3>/g, "<$1h2>")}</section>${q.safety ? `<section class="card warn" role="note">${inline(q.safety)} <button class="btn small" type="button" style="margin-top:8px;background:var(--alarm);color:#fff" onclick="openHelp()">Need help now?</button></section>` : ""}${q.sources ? `<section class="card"><div class="kicker">Sources</div><div class="small">${md(q.sources)}</div></section>` : ""}<p class="tiny muted">Anima is education, not therapy, diagnosis or spiritual direction. Speak to your doctor about medication and to a priest about matters of conscience.</p>`};
};
VIEWS.search = q => {
  q = (q || "").trim();
  const res = q ? doSearch(q) : [];
  return {title:"Search", html:`<h1>Search</h1><form class="search" id="sf" role="search"><label for="sq" class="skip">Search Anima</label><input id="sq" type="search" value="${esc(q)}" placeholder="Search readings, lessons, terms…" autocomplete="off"><button class="btn" type="submit">Search</button></form>
${q ? `<p class="small muted" role="status">${res.length} result${res.length === 1 ? "" : "s"} for “${esc(q)}”</p><section class="card"><ul class="clean list">${res.slice(0,60).map(r => `<li><a href="${r.href}"><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.kind)}${r.snip ? " · " + hl(r.snip, q) : ""}</span></span>${I.chev}</a></li>`).join("") || '<li class="muted" style="padding:12px 0">Nothing found. Try a shorter word.</li>'}</ul></section>` : `<p class="small muted">Try “anger”, “cogitative”, “ADHD”, “q.40” or “Frankl”.</p>`}`,
  after: root => { $("#sf", root).onsubmit = e => { e.preventDefault(); location.hash = "#search/" + encodeURIComponent($("#sq", root).value.trim()); }; if(!q) $("#sq", root).focus(); }};
};
function flat(o){ return typeof o === "string" ? o : o == null ? "" : Array.isArray(o) ? o.map(flat).join(" ") : typeof o === "object" ? Object.values(o).map(flat).join(" ") : String(o); }
function doSearch(q){
  const ql = q.toLowerCase(), out = [];
  const add = (t, kind, href, body) => { const tl = t.toLowerCase(), bl = body.toLowerCase(); let s = 0; if(tl.includes(ql)) s += 10; const i = bl.indexOf(ql); if(i >= 0) s += 3; if(s) out.push({t, kind, href, s, snip: i >= 0 ? body.slice(Math.max(0, i - 40), i + 70).replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (m,a,b,c) => c || a).replace(/[*]/g, "") : ""}); };
  A.readings.forEach(r => add(r.title, "Daily reading", "#reading/" + r.id, flat([r.hook, r.idea, r.ev, r.th, r.clinic, r.practice])));
  A.readings.forEach(r => { if(r.theory){ const t = r.theory; add(t.name, "Theory · " + r.title, "#reading/" + r.id + "/theory", flat([t.who, t.core, t.parts, t.how, t.example, t.tested, t.critique])); } if(r.deep) add(r.title + " (in depth)", "Deep dive", "#reading/" + r.id, flat(r.deep.sections)); });
  Object.values(A.lessons).forEach(l => add(l.title, "Lesson", "#lesson/" + l.id, flat([l.refs, l.sections, l.sources])));
  A.series.forEach(s => s.days.forEach((d, i) => add(s.title + ": " + d.t, "Weekly series, day " + (i+1), `#series/${s.id}/${i+1}`, flat([d.ref, d.body, d.practice]))));
  A.terms.forEach(t => add(t.t, "Glossary", "#term/" + t.id, flat([t.d, t.alias, t.ref])));
  A.questions.forEach(x => add(x.q, "Life's question", "#q/" + x.id, flat([x.short, x.a])));
  return out.sort((a,b) => b.s - a.s);
}
function hl(s, q){ const e = esc("…" + s + "…"); const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"); return e.replace(re, "<mark>$1</mark>"); }

function reviewTile(){
  const due = srsDue().length, q = Object.keys(S.srs || {}).length;
  const nxt = q ? Object.values(S.srs).map(x => x.d).sort()[0] : null;
  return `<a class="tile" href="#review"><div class="row small"><span class="kicker" style="color:var(--ev)">Review</span><span class="muted">${q} card${q === 1 ? "" : "s"} in your deck</span></div>
<div class="ser" style="font-size:21px;font-weight:600;margin-top:4px">${due ? `${due} card${due > 1 ? "s" : ""} ready to recall` : q ? "All caught up" : "Build your review deck"}</div>
<p class="small muted" style="margin:4px 0 0">${due ? "A few minutes of recall now is worth more than rereading later." : q ? `Next cards come back ${relDay(nxt)}.` : "When you mark a reading as read, its recall cards join your deck and come back at growing intervals."}</p></a>`;
}
VIEWS.review = arg => {
  const th = arg && (A.threads || []).find(t => t.id === arg);
  const deck = th ? shuffleArr(srsAll().filter(c => c.r.mem.threads.includes(th.id))).slice(0, 12) : shuffleArr(srsDue()).slice(0, 20);
  const total = Object.keys(S.srs || {}).length;
  if(!deck.length) return {title:"Review", html:`<a class="small" href="${th ? "#thread/" + th.id : "#today"}">← ${th ? esc(th.name) : "Today"}</a><h1>Review</h1>
<section class="card empty">${EMPTY.cards}<h2>${total ? "All caught up" : "Your deck is empty"}</h2><p class="muted">${total ? "Nothing is due today. Cards come back just before you would forget them." : "Read today's reading and mark it as read. Its recall cards join your deck and come back at growing intervals."}</p><a class="btn" href="${total ? "#threads" : "#today"}">${total ? "Practise a thread" : "Go to today's reading"}</a></section>`};
  return {title:"Review", html:`<a class="small" href="${th ? "#thread/" + th.id : "#today"}">← ${th ? esc(th.name) : "Today"}</a><h1>${th ? "Practise this thread" : "Review"}</h1>
<p class="muted" style="margin:0">${th ? "Cards from every reading in this thread, mixed together." : "Recall first, then flip. Swipe right if you got it, left if not. Cards you recall come back later each time (1, 3, 7, 16, 35 and 90 days); cards you miss come back tomorrow."}</p>
<section class="fc" id="rv" aria-live="polite"></section>`,
  after: root => {
    const box = $("#rv", root); let i = 0, good = 0, combo = 0, best = 0, flipped = false, busy = false;
    const rate = (ok, from) => {
      if(busy || !flipped) return; busy = true;
      const c = deck[i], card = $(".fc-card.cur", box);
      srsRate(c.id, ok); G(); if(ok){ S.gs.correct++; good++; combo++; best = Math.max(best, combo); S.gs.bestCombo = Math.max(S.gs.bestCombo, combo); } else combo = 0;
      save(); quest("recall"); sfx(ok ? "good" : "bad"); award(ok ? 10 : 5, "recall", from || card); if(window.NATIVE && NATIVE.haptic) NATIVE.haptic(ok ? 12 : [8, 40, 8]);
      card.style.transition = "transform .32s cubic-bezier(.32,.72,0,1), opacity .32s";
      const dx = (ok ? 1 : -1) * (innerWidth + 200);
      card.style.transform = `translateX(${dx}px) rotate(${ok ? 22 : -22}deg)`; card.style.opacity = "0";
      card.classList.add(ok ? "is-good" : "is-bad");
      setTimeout(() => { i++; busy = false; show(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220);
    };
    const show = () => {
      flipped = false;
      if(i >= deck.length){
        const pct = Math.round(100 * good / deck.length);
        box.innerHTML = `<div class="card fc-done"><div class="ring big" style="--p:${pct}" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="52"/><circle class="pg" cx="60" cy="60" r="52" pathLength="100"/></svg><b>${pct}%</b></div>
<h2 tabindex="-1">Session complete</h2><p>You recalled <b>${good}</b> of ${deck.length}${best >= 3 ? `, with a best combo of ×${best}` : ""}.</p>
<p class="small muted">${good < deck.length ? "The ones you missed come back tomorrow. Struggling to recall is what makes memory stick." : "Every card now waits longer before it returns."}</p>
<div class="chips" style="justify-content:center"><a class="btn" href="#today">Back to Today</a><a class="btn ghost" href="#threads">Practise a thread</a></div></div>`;
        requestAnimationFrame(() => box.querySelector(".ring").classList.add("on")); $("h2", box).focus(); if(good === deck.length && deck.length >= 4) confetti(); return;
      }
      const c = deck[i], rest = deck.length - i;
      box.innerHTML = `<div class="fc-top"><div class="fc-prog" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${deck.length}" aria-valuenow="${i}"><i style="width:${100 * i / deck.length}%"></i></div><span class="fc-count">${i + 1} / ${deck.length}</span>${combo >= 2 ? `<span class="fc-combo">×${combo}</span>` : ""}</div>
<div class="fc-stage">${rest > 2 ? '<div class="fc-card ghost2" aria-hidden="true"></div>' : ""}${rest > 1 ? '<div class="fc-card ghost1" aria-hidden="true"></div>' : ""}
<div class="fc-card cur" tabindex="0" role="group" aria-roledescription="flashcard" aria-label="Card ${i + 1} of ${deck.length}">
<div class="fc-in"><div class="fc-face fc-front"><span class="kicker">Recall</span><p class="fc-q">${esc(c.q)}</p><span class="fc-hint">Think of the answer, then tap to flip</span></div>
<div class="fc-face fc-back" inert><p class="fc-qs">${esc(c.q)}</p><p class="fc-a">${esc(c.a)}</p><a class="tiny fc-src" href="${c.href}">From ${esc(c.title)}</a></div></div>
<span class="fc-stamp good" aria-hidden="true">Got it</span><span class="fc-stamp bad" aria-hidden="true">Not yet</span></div></div>
<div class="fc-actions"><button class="btn ghost fc-no" type="button" data-rate="0" disabled>Not yet</button><button class="btn fc-flip" type="button" data-flip>Show answer</button><button class="btn fc-yes" type="button" data-rate="1" disabled>Got it</button></div>`;
      const card = $(".fc-card.cur", box), flipBtn = $("[data-flip]", box);
      const flip = () => { if(flipped) return; flipped = true; card.classList.add("flipped"); $(".fc-back", card).inert = false; $(".fc-front", card).inert = true; flipBtn.hidden = true; $$("[data-rate]", box).forEach(b => b.disabled = false); $(".fc-yes", box).focus({preventScroll:true}); if(window.NATIVE && NATIVE.haptic) NATIVE.haptic(6); };
      flipBtn.onclick = flip;
      $$("[data-rate]", box).forEach(b => b.onclick = () => rate(b.dataset.rate === "1", b));
      card.onkeydown = e => { if(e.key === " " || e.key === "Enter"){ e.preventDefault(); flip(); } };
      box.onkeydown = e => { if(e.key === "ArrowRight") rate(true); else if(e.key === "ArrowLeft") rate(false); };
      let sx = 0, sy = 0, dx = 0, drag = false, moved = false;
      card.onpointerdown = e => { if(e.target.closest("a") || busy) return; drag = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; card.setPointerCapture(e.pointerId); card.style.transition = "none"; };
      card.onpointermove = e => { if(!drag) return; dx = e.clientX - sx; const dy = e.clientY - sy; if(Math.abs(dx) > 6) moved = true; if(!flipped){ dx = dx * .25; } card.style.transform = `translateX(${dx}px) translateY(${dy * .15}px) rotate(${dx / 18}deg)`; card.style.setProperty("--g", flipped ? Math.max(0, Math.min(1, dx / 110)) : 0); card.style.setProperty("--b", flipped ? Math.max(0, Math.min(1, -dx / 110)) : 0); };
      const end = () => { if(!drag) return; drag = false; card.style.transition = ""; if(flipped && Math.abs(dx) > 100){ rate(dx > 0); return; } card.style.transform = ""; card.style.setProperty("--g", 0); card.style.setProperty("--b", 0); if(!moved) flip(); else if(!flipped) card.animate([{transform:"translateX(0)"}, {transform:"translateX(-8px)"}, {transform:"translateX(6px)"}, {transform:"translateX(0)"}], {duration:320}); };
      card.onpointerup = end; card.onpointercancel = end;
    };
    show();
  }};
};
const EMPTY = {
  cards:'<svg class="empty-art" viewBox="0 0 160 110" aria-hidden="true"><rect x="38" y="22" width="78" height="62" rx="10" transform="rotate(-8 77 53)" fill="var(--soft)"/><rect x="44" y="18" width="78" height="62" rx="10" transform="rotate(5 83 49)" fill="var(--ev-bg)" stroke="var(--ev-line)"/><rect x="40" y="20" width="80" height="64" rx="10" fill="var(--card)" stroke="var(--line)"/><path d="M62 52l10 10 22-22" fill="none" stroke="var(--ev)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search:'<svg class="empty-art" viewBox="0 0 160 110" aria-hidden="true"><circle cx="70" cy="50" r="30" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="6"/><path d="M92 72l22 22" stroke="var(--brand)" stroke-width="10" stroke-linecap="round"/><circle cx="62" cy="42" r="7" fill="var(--card)" opacity=".8"/></svg>'
};
VIEWS.threads = () => ({title:"Threads", html:`<h1>Threads</h1><p class="muted" style="margin:0">Big ideas that run through the year's readings. Following a thread links each reading to the ones before and after it, so what you learn is organised, not scattered.</p>
<section class="card"><ul class="clean list">${(A.threads || []).map(t => { const rs = A.readings.filter(r => r.mem && r.mem.threads.includes(t.id)), n = rs.filter(r => S.read[r.id]).length; return `<li><a href="#thread/${t.id}"><span class="grow"><span class="t">${esc(t.name)}</span><span class="s">${rs.length} readings · ${n} read</span></span>${I.chev}</a></li>`; }).join("")}</ul></section>`});
VIEWS.thread = id => {
  const t = (A.threads || []).find(x => x.id === id); if(!t) return VIEWS.threads();
  const rs = A.readings.filter(r => r.mem && r.mem.threads.includes(t.id));
  return {title:t.name, html:`<a class="small" href="#threads">← Threads</a><h1>${esc(t.name)}</h1><p class="muted" style="margin:0">${esc(t.d)}</p>
<section class="card th"><div class="kicker">The big idea</div><p class="lead" style="margin:4px 0 0">${esc(t.big)}</p></section>
<section class="card"><div class="kicker">The thread, in order</div><ol class="clean thread">${rs.map(r => `<li><a href="#reading/${r.id}">${S.read[r.id] ? I.done : I.todo}<span class="grow"><span class="t">${esc(r.title)}</span><span class="s">${esc(r.mem.keys[0][0])}: ${esc(r.mem.keys[0][1])}</span></span></a></li>`).join("")}</ol></section>
<a class="btn" href="#boss/${t.id}" style="background:${BOSSES[t.id] ? BOSSES[t.id].c : "var(--brand)"};color:#fff">Fight the boss: ${esc(BOSSES[t.id] ? BOSSES[t.id].n : "")}</a>
<a class="btn ghost" href="#review/${t.id}">Practise this thread (${Math.min(12, rs.reduce((n, r) => n + r.mem.cards.length, 0))} cards)</a>`};
};
function theoryHTML(r){
  const t = r.theory; if(!t) return "";
  return `<section class="card tc" id="theory"><div class="kicker">The theory, explained</div><h2 class="tc-h">${esc(t.name)}</h2><p class="small muted" style="margin:2px 0 10px">${esc(t.who)}</p>
<div class="lead">${md(t.core)}</div>
<h3>Key concepts</h3><dl class="keys">${t.parts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${inline(v)}</dd>`).join("")}</dl>
<h3>How it works</h3>${md(t.how)}
<h3>Worked example</h3><div class="ex">${md(t.example)}</div>
<h3>How it has been tested</h3>${md(t.tested)}
<h3>Critiques and rivals</h3>${md(t.critique)}
<h3>Key sources</h3><ul class="small refs">${t.refs.map(x => `<li>${inline(x)}</li>`).join("")}</ul></section>`;
}
VIEWS.theories = () => {
  const rs = A.readings.filter(r => r.theory).sort((a, b) => a.theory.name.localeCompare(b.theory.name));
  return {title:"Theories", html:`<h1>Theories</h1><p class="muted" style="margin:0">Every psychological theory explained in Anima's readings, A to Z. Each one covers the core claim, key concepts, how it works, a worked example, how it has been tested and its main critiques.</p>
<section class="card"><ul class="clean list">${rs.map(r => `<li><a href="#reading/${r.id}/theory"><span class="grow"><span class="t">${esc(r.theory.name)}</span><span class="s">${esc(r.theory.who)} · in “${esc(r.title)}”</span></span>${I.chev}</a></li>`).join("")}</ul></section>`};
};
VIEWS.progress = () => {
  const lessonsDone = Object.values(S.lessons).filter(x => x.done).length, totalL = PG() ? PG().modules.reduce((n, m) => n + m.lessons.length, 0) : A.tracks.filter(t => t.status === "open").reduce((n, t) => n + t.lessons.length, 0);
  return {title:"Progress", html:`<h1>Your progress</h1><p class="muted" style="margin:0">Saved on this device only. Nothing is sent anywhere.</p>
<div class="grid2"><div class="stat card"><b>${streakNow()} days</b><span>current streak</span></div><div class="stat card"><b>${S.streak.best || 0} days</b><span>best streak</span></div><div class="stat card"><b>${Object.keys(S.read).length} of ${A.readings.length}</b><span>daily readings</span></div><div class="stat card"><b>${lessonsDone} of ${totalL}</b><span>lessons passed</span></div></div>
${(() => { const v = Object.values(S.srs || {}); return `<section class="card"><h2 style="font-size:20px">Memory</h2><div class="grid3"><div class="stat"><b>${v.length}</b><span>cards in deck</span></div><div class="stat"><b>${srsDue().length}</b><span>due today</span></div><div class="stat"><b>${v.filter(x => x.b >= 4).length}</b><span>long-term (35+ days)</span></div></div><a class="small" href="#review">Review now</a> · <a class="small" href="#threads">Threads</a></section>`; })()}
${A.tracks.filter(t => t.status === "open").map(t => `<section class="card"><div class="row"><b>${esc(t.title)}</b><span class="small">${trackPct(t)}%</span></div><div class="bar" style="margin-top:8px"><i style="width:${trackPct(t)}%"></i></div></section>`).join("")}
<section class="card set"><h2 style="font-size:20px">Settings</h2>
<div class="set-row"><span><b>Appearance</b></span><div class="segc" role="radiogroup" aria-label="Appearance">${[["", "System"], ["light", "Light"], ["dark", "Dark"]].map(([k, t]) => `<button type="button" role="radio" data-theme-set="${k}" aria-checked="${(S.theme || "") === k}">${t}</button>`).join("")}<i class="seg-thumb" aria-hidden="true"></i></div></div>
${[["sound", "Sound effects", "Short tones for correct answers and rewards", !!S.sound], ["haptics", "Haptics", "Small vibrations on supported Android phones", S.haptics !== false], ["calm", "Calm motion", "Fewer and gentler animations", !!S.calm], ["quiz", "Quizzes and exams", "Add optional multiple-choice quizzes and module exams", !!S.quiz]].map(([k, t, d, on]) => `<div class="set-row"><span><b>${t}</b><span class="tiny muted">${d}</span></span><button class="sw" type="button" role="switch" data-sw="${k}" aria-checked="${on}" aria-label="${t}"><i></i></button></div>`).join("")}
<div class="chips" style="margin-top:14px"><button class="btn ghost small" type="button" id="exp">Download my progress</button><button class="btn ghost small" type="button" id="copyp">Copy my progress</button><button class="btn ghost small danger" type="button" id="reset">Reset progress</button></div></section>`,
  after: root => { bindLevel(root);
    $("#exp", root).onclick = () => dl(new Blob([JSON.stringify(S, null, 1)], {type:"application/json"}), "anima-progress.json");
    $("#copyp", root).onclick = () => { try { navigator.clipboard.writeText(JSON.stringify(S)).then(() => toast("Progress copied"), () => toast("Couldn't copy here")); } catch(e){ toast("Couldn't copy here"); } };
    $$("[data-theme-set]", root).forEach(b => b.onclick = () => { S.theme = b.dataset.themeSet || null; save(); $$("[data-theme-set]", root).forEach(x => x.setAttribute("aria-checked", x === b)); applyTheme(); });
    $$("[data-sw]", root).forEach(b => b.onclick = () => { const k = b.dataset.sw, on = b.getAttribute("aria-checked") !== "true"; S[k] = on; save(); b.setAttribute("aria-checked", on); if(k === "sound" && on) sfx("good"); if(k === "calm") document.documentElement.toggleAttribute("data-calm", on); if(window.NATIVE && NATIVE.haptic) NATIVE.haptic(8); });
    $("#reset", root).onclick = () => { askConfirm("Reset all progress?", "Your readings, lessons, review cards, XP and streak on this device will be cleared. This can't be undone.", "Reset").then(ok => { if(ok){ const keep = {level:S.level, theme:S.theme, seenIntro:true}; Object.keys(S).forEach(k => delete S[k]); Object.assign(S, {read:{}, lessons:{}, sdays:{}, streak:{last:null,count:0,best:0}}, keep); save(); route(); } }); };
  }};
};
VIEWS.help = () => ({title:"Need help now", html:`<h1>Need help now</h1><section class="card">${helpHTML()}</section>
<section class="card prose"><h2 style="font-size:21px">Getting help that isn't urgent</h2>
<p>If things have been hard for a while, a good first step is your GP or a clinic nurse, who can check for physical causes and refer you on. University students can use their campus counselling service; at the University of Pretoria that is Student Counselling (SCU) and the 24-hour Student Careline above.</p>
<p>In South Africa, psychologists, registered counsellors and psychiatrists must be registered with the Health Professions Council of South Africa (HPCSA). You can check a practitioner's registration on the HPCSA's online register before you book.</p>
<p>SADAG (www.sadag.org) lists support groups and free helplines, including WhatsApp and SMS options.</p>
<p>Catholics can also ask their parish priest for pastoral care. A priest is not a substitute for medical or psychological care, and good care often uses both.</p></section>`});
VIEWS.about = () => ({title:"About", html:`<h1>About Anima</h1><section class="card prose"><p><i>Anima</i> is Latin for soul. Anima puts the science of the mind beside the Catholic philosophy of the soul, chiefly St Thomas Aquinas, so you can see where they agree and where they don't.</p></section><section class="card prose"><h2 style="font-size:20px">How you study: three readings a day</h2><p>Like the Church's Liturgy of the Hours, Anima is prayed, or rather studied, in three short sittings: <b>Morning</b> (recall yesterday, then learn today's idea), <b>Midday</b> (the rest of the lesson, put to work) and <b>Night</b> (the Thomistic lens, the key ideas and spaced review before sleep). Each day covers one lesson of the degree; after each module comes a review day, and each Sunday is a Lord's Day of rest and review.</p><p>The design follows the evidence on learning. Recalling an idea before you look it up, as the morning warm-up asks, produces better long-term retention than rereading (Roediger &amp; Karpicke, 2006, <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x" target="_blank" rel="noopener">doi</a>). Spreading study over time beats massing it (Cepeda et al., 2006, a meta-analysis of 317 experiments, <a href="https://doi.org/10.1037/0033-2909.132.3.354" target="_blank" rel="noopener">doi</a>). And sleeping between two learning sessions halved the practice needed to relearn and improved retention at six months (Mazza et al., 2016, <a href="https://doi.org/10.1177/0956797616659930" target="_blank" rel="noopener">doi</a>), which is why each morning begins by recalling the night before. Practice testing and distributed practice are the two techniques rated highest in Dunlosky et al.'s (2013) review (<a href="https://doi.org/10.1177/1529100612453266" target="_blank" rel="noopener">doi</a>).</p>
<p><b>Anima is education, not therapy or diagnosis.</b> Nothing here replaces a doctor, psychologist or priest. If you are struggling, use the <a href="#help">Need help now</a> page.</p>
<h2 class="ab-h">How the evidence is chosen</h2><p>Anima prefers meta-analyses, randomised trials and clinical guidelines (APA, NICE, WHO), and uses DSM-5-TR and ICD-11 terms. Every study is cited with author and year and, where one exists, a DOI. Numbers are taken from the published abstract. Diagnostic criteria and test items are summarised in Anima's own words and never copied. Anything uncertain or disputed is marked <b>Contested</b>.</p>
<h2 class="ab-h">How Aquinas is cited</h2><p>References to the <i>Summa Theologiae</i> give part, question and article (for example ST I-II q.40 a.1 is the First Part of the Second Part, question 40, article 1). Tap any reference to read the full article. Quotations in quotation marks are copied automatically from the public-domain English Dominican translation (Benziger Bros., 1947), so their wording is exact; everything else about Aquinas is a paraphrase in Anima's own words.</p>
<h2 class="ab-h">How Anima helps you remember</h2><p>Each reading ends with <b>key ideas</b> and <b>recall questions</b>. Answer before you look: the effort of retrieval strengthens memory more than rereading (the testing effect). Cards you mark as recalled return at growing intervals, from 1 day up to 90 days (spaced practice); missed cards return the next day. In a large review of study techniques, practice testing and distributed practice were the two rated most useful (Dunlosky et al., 2013). Readings name what they <b>build on</b> and begin with a warm-up question from the earlier reading, and <b>threads</b> show how the readings connect.</p><p>Aquinas gives four rules for a good memory (ST II-II q.49 a.1 ad 2): attach what you learn to a striking image; set it in order so you can pass from one memory to the next; care about it earnestly; and reflect on it often. Anima's share cards, threads, practice and spaced review follow them.</p>
<h2 class="ab-h">Why it feels like a game</h2><p>XP, ranks, daily quests, achievements and boss battles are there to make practice enjoyable. They reward the behaviours that build lasting learning (reading, recalling, spacing and connecting) and never take anything away: no XP is lost, and a missed day only resets the streak counter. Boss battles are multiple-choice retrieval practice with feedback.</p>
<h2 class="ab-h">Privacy</h2><p>Anima has no accounts, ads or tracking. Your progress is saved only in this browser.</p>
<p class="small muted">A sister to <a href="https://joshua-new-and-improved.github.io/golden-chain/" target="_blank" rel="noopener">Golden Chain</a>. Fonts: Newsreader and Atkinson Hyperlegible (SIL Open Font License). AI-assisted study aid; not an official Church resource.</p></section><section class="card prose"><h2 style="font-size:20px">By heart</h2><p>Some things a clinical psychologist can't stop to look up: what to ask when someone's in danger, how long a mood must last, what lithium poisoning looks like. Each day brings one of them: explained in the morning, at work in a story at midday, once more at night. Then it comes back by itself after 1, 3, 7, 16, 35, 75 and 150 days. You needn't press or answer anything; say it to yourself, and read on. The people in the stories are invented.</p><p>The choice of topics follows what registration exams and professional standards ask for (the HPCSA board examination, the American EPPP and the British HCPC standards of proficiency). It's a study aid. It doesn't replace supervision, a current formulary or the text of the law.</p><h2 style="font-size:20px">The brain in three dimensions</h2><p>The model is made from real scans, averaged over many people. The surface is <i>fsaverage</i> with the Desikan–Killiany regions, from the ENIGMA Toolbox (Larivière et al., 2021, <a href="https://doi.org/10.1038/s41592-021-01186-4" target="_blank" rel="noopener">doi</a>; BSD-3 licence). The deep structures come from <i>ggseg3d</i> (Mowinckel &amp; Vidal-Piñeiro, 2020, <a href="https://doi.org/10.1177/2515245920928009" target="_blank" rel="noopener">doi</a>; MIT licence). The smallest nuclei are drawn as spheres at about the right place, and the pathways are simplified. No brain region does only one thing.</p></section>`});

/* ---------- deep dives and the field map ---------- */
function fieldName(id){ const f = (A.fields || []).find(x => x.id === id); return f ? f.name : id; }
function ddAt(sec){ if(sec.at) return sec.at; const h = sec.h; return /Thomist|Aquinas/i.test(h) ? "th" : /clinic|clinical|treat|what helps|South Africa|in practice|assessment/i.test(h) ? "clinic" : /evidence|meta|experiment|stab|interven|sobered|study|studies|data|trial|replicat|measur/i.test(h) ? "ev" : "idea"; }
function withDots(html, r, at){
  if(!r.deep) return html;
  const ss = r.deep.sections.map((x, i) => [x, i]).filter(([x]) => [].concat(at).includes(ddAt(x)));
  if(!ss.length) return html;
  const dots = ss.map(([x, i]) => `<button class="dd-dot" type="button" data-dd="${i}" aria-expanded="false" aria-label="More depth: ${esc(x.h)}" title="${esc(x.h)}"></button>`).join("");
  const k = html.lastIndexOf("</p>");
  const out = k >= 0 && k === html.length - 4 ? html.slice(0, k) + dots + "</p>" : html + `<p class="dd-row">${dots}</p>`;
  return out + `<div class="dd-host" aria-live="polite"></div>`;
}
function bindDots(root, r){
  $$(".dd-dot", root).forEach(b => b.onclick = () => {
    const card = b.closest(".card"), host = card.querySelector(".dd-host"), i = +b.dataset.dd, open = b.getAttribute("aria-expanded") === "true";
    $$(".dd-dot", card).forEach(x => x.setAttribute("aria-expanded", "false"));
    if(open){ host.innerHTML = ""; return; }
    const sec = r.deep.sections[i];
    host.innerHTML = `<div class="dd-panel"><h2>${esc(sec.h)}</h2>${md(sec.body)}</div>`;
    G(); const dk = r.id + ":" + i; if(!S.seenDots[dk]){ S.seenDots[dk] = 1; S.gs.dots++; quest("dots"); award(5, "dot", b); }
    b.setAttribute("aria-expanded", "true");
    S.deepSeen = (S.deepSeen || 0) + 1; save();
  });
}
VIEWS.field = id => {
  const fs = A.fields || [];
  if(id){ const f = fs.find(x => x.id === id); if(f){ const rs = A.readings.filter(r => r.field === id);
    return {title:f.name, html:`<a class="small" href="#field">← The field of psychology</a><h1>${esc(f.name)}</h1><p class="muted" style="margin:0">${esc(f.d)}</p><section class="card">${rs.length ? `<ul class="clean list">${rs.map(r => `<li><a href="#reading/${r.id}">${S.read[r.id] ? I.done : I.todo}<span class="grow"><span class="t">${esc(r.title)}</span><span class="s">${SEASONS[r.season].name}${r.deep ? " · deep dive" : ""}</span></span>${I.chev}</a></li>`).join("")}</ul>` : `<p class="muted" style="margin:0">Readings for this subfield are being written and will appear in the calendar soon.</p>`}</section>`}; } }
  const covered = fs.filter(f => A.readings.some(r => r.field === f.id)).length;
  return {title:"The field of psychology", html:`<h1>The field of psychology</h1><p class="muted" style="margin:0">Anima's daily readings are working through every major area of psychology across the Church's year. ${covered} of ${fs.length} subfields have readings so far; ${A.readings.filter(r => r.deep).length} readings have full deep dives.</p>
<section class="card"><ul class="clean list">${fs.map(f => { const n = A.readings.filter(r => r.field === f.id).length, dd = A.readings.filter(r => r.field === f.id && r.deep).length; return `<li><a href="#field/${f.id}"><span class="grow"><span class="t">${esc(f.name)}</span><span class="s">${n ? `${n} reading${n > 1 ? "s" : ""}${dd ? ` · ${dd} deep dive${dd > 1 ? "s" : ""}` : ""}` : "Coming soon"}</span></span>${I.chev}</a></li>`; }).join("")}</ul></section>`};
};
document.addEventListener("click", e => { const j = e.target.closest("[data-jump]"); if(j){ e.preventDefault(); const t = document.getElementById(j.dataset.jump); if(t) t.scrollIntoView({behavior:"smooth", block:"start"}); } });

/* ---------- Summa reader (public-domain English Dominican translation, Benziger 1947) ---------- */
const PARTS = {"I":["FP","First Part",1],"I-II":["FS","First Part of the Second Part",2],"II-II":["SS","Second Part of the Second Part",3],"III":["TP","Third Part",4]};
function quoteHTML(qt){
  const t = qt.text.trim(), lead = /^[a-z"“]/.test(t) && !/^"Like/.test(t) ? "… " : "", trail = /[.!?"”]$/.test(t) ? "" : " …";
  return `<blockquote class="sq"><p>“${lead}${esc(t)}${trail}”</p><cite>${stLinks(esc(qt.ref))} · Aquinas, English Dominican translation</cite></blockquote>`;
}
A.st = {};
async function stLoad(part, q){
  const k = part + "-" + q; if(A.st[k]) return A.st[k];
  const r = await fetch("packs/st/" + PARTS[part][0] + "-" + q + ".json"); if(!r.ok) throw new Error("missing");
  return (A.st[k] = await r.json());
}
VIEWS.st = arg => {
  const [part, qS, aS] = (arg || "").split("/"); const q = +qS, a = aS ? +aS : 0;
  if(!PARTS[part] || !q) return {title:"Summa", html:`<h1>Summa Theologiae</h1><p>That reference could not be found.</p>`};
  const na = `https://www.newadvent.org/summa/${PARTS[part][2]}${String(q).padStart(3,"0")}.htm${a ? "#article" + a : ""}`;
  return {title:`ST ${part} q.${q}${a ? " a." + a : ""}`, html:`<p class="small" style="margin:0"><a href="#" onclick="history.back();return false">← Back</a></p><div id="stv"><p class="loading">Loading the Summa…</p></div>`,
  after: async root => {
    const box = $("#stv", root);
    try {
      const d = await stLoad(part, q), keys = Object.keys(d.a).map(Number).sort((x,y) => x - y);
      const nav = `<nav class="chips" aria-label="Articles">${keys.map(k => `<a class="btn small ${k === a ? "" : "ghost"}" style="min-width:48px" href="#st/${part}/${q}/${k}"${k === a ? ' aria-current="page"' : ""} title="${esc(d.a[k].t)}">a.${k}</a>`).join("")}</nav>`;
      const head = `<div class="kicker" style="color:var(--th)">Summa Theologiae · ${PARTS[part][1]} · Question ${q}</div>`;
      const bold = (t, rx) => esc(t).replace(rx, "<b>$&</b>");
      if(!a){
        box.innerHTML = `${head}<h1>${esc(d.t)}</h1>${d.i ? `<p class="lead">${esc(d.i)}</p>` : ""}<section class="card"><ul class="clean list">${keys.map(k => `<li><a href="#st/${part}/${q}/${k}"><span class="grow"><span class="t">Article ${k}</span><span class="s">${esc(d.a[k].t)}</span></span>${I.chev}</a></li>`).join("")}</ul></section>`;
      } else {
        const x = d.a[a]; if(!x){ box.innerHTML = head + "<p>No such article.</p>" + nav; return; }
        box.innerHTML = `${head}<h1 style="font-size:clamp(24px,5vw,32px)">Article ${a}. ${esc(x.t)}</h1>
<p class="small muted" style="margin:0">ST ${esc(part)} q.${q} a.${a} · ${esc(d.t)}</p>
<section class="card"><div class="kicker">How to read an article</div><p class="small" style="margin:4px 0 0">Aquinas first states the <b>objections</b> (views he will answer), then an authority <b>on the contrary</b>, then his own answer (<b>I answer that</b>), and finally <b>replies</b> to each objection. His own teaching is in the answer and the replies.</p></section>
${x.o.length ? `<details class="card"><summary><b>Objections (${x.o.length})</b></summary>${x.o.map(o => `<p>${bold(o, /^Objection \d+:/)}</p>`).join("")}</details>` : ""}
${x.c ? `<section class="card"><div class="kicker">On the contrary</div><p class="ser" style="margin:4px 0 0">${esc(x.c.replace(/^On the contrary,\s*/, ""))}</p></section>` : ""}
<section class="card th"><div class="kicker">I answer that</div><div class="lead" style="font-size:17.5px">${x.b.map(p => `<p>${esc(p.replace(/^I answer that,\s*/, ""))}</p>`).join("")}</div></section>
${x.r.length ? `<details class="card" open><summary><b>Replies to the objections (${x.r.length})</b></summary>${x.r.map(r => `<p>${bold(r, /^Reply to Objection \d+:/)}</p>`).join("")}</details>` : ""}
${nav}`;
      }
      box.insertAdjacentHTML("beforeend", `<p class="tiny muted">Translation by the Fathers of the English Dominican Province (Benziger Bros., 1947), in the public domain. Text from summa.json. <a href="${na}" target="_blank" rel="noopener">Open on New Advent</a></p>`);
      const h = box.querySelector("h1"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); }
      document.title = `ST ${part} q.${q}${a ? " a." + a : ""} · Anima`;
    } catch(e){ box.innerHTML = `<div class="card warn"><h2>Couldn't load this question</h2><p>Check your connection. Questions you have opened before work offline.</p></div>`; }
  }};
};

/* ---------- series art (generated SVG, works offline) ---------- */
function seriesArt(sr, day, w, h){
  let seed = 0; for(const c of sr.id + day) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [bg, a, b] = sr.palette; const motif = sr.motif;
  let shapes = "";
  if(motif === "flame"){
    for(let i = 0; i < 7; i++){ const x = w * (0.1 + 0.8 * rnd()), hh = h * (0.3 + 0.5 * rnd()), ww = 30 + 60 * rnd(); shapes += `<path d="M${x} ${h} C${x - ww} ${h - hh * .5} ${x - ww * .2} ${h - hh * .8} ${x} ${h - hh} C${x + ww * .3} ${h - hh * .7} ${x + ww} ${h - hh * .4} ${x} ${h}Z" fill="${i % 2 ? a : b}" opacity="${0.35 + 0.4 * rnd()}"/>`; }
    shapes += `<circle cx="${w * (0.15 + day * 0.11)}" cy="${h * 0.25}" r="${h * 0.09}" fill="${b}" opacity=".9"/>`;
  } else {
    let p = `M0 ${h * .6}`; const n = 14; for(let i = 1; i <= n; i++){ const x = w * i / n, spike = (i === 4 + day) ? -h * .45 : (rnd() - .5) * h * .18; p += ` L${x} ${h * .6 + spike}`; }
    shapes += `<path d="${p}" fill="none" stroke="${a}" stroke-width="5" stroke-linejoin="round"/>`;
    for(let i = 0; i < 3; i++) shapes += `<circle cx="${w * .82}" cy="${h * .3}" r="${h * (0.08 + i * 0.09)}" fill="none" stroke="${b}" stroke-width="2" opacity="${0.8 - i * 0.25}"/>`;
  }
  return `<svg class="series-img" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(sr.title)}, day ${day + 1}: abstract illustration" preserveAspectRatio="xMidYMid slice"><rect width="${w}" height="${h}" fill="${bg}"/>${shapes}<text x="24" y="${h - 22}" fill="#fff" font-family="Newsreader, Georgia, serif" font-size="${Math.round(h * .11)}" opacity=".9">Day ${day + 1}</text></svg>`;
}

/* ---------- share card (1080×1920, drawn locally) ---------- */
async function shareCard({kicker, line, ref, color}){
  try { await Promise.all(["600 72px Newsreader","700 32px 'Atkinson Hyperlegible'"].map(f => document.fonts.load(f))); } catch(e){}
  const W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  const grd = g.createLinearGradient(0, 0, W * .4, H); grd.addColorStop(0, color); grd.addColorStop(1, "#15171B"); g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 5; g.beginPath(); g.arc(W/2, 330, 110, 0, 7); g.stroke(); g.beginPath(); g.arc(W/2, 350, 70, 0, 7); g.stroke(); g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(W/2, 368, 32, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,.8)"; g.font = "700 30px 'Atkinson Hyperlegible', sans-serif"; g.textAlign = "center"; g.fillText(kicker.toUpperCase(), W/2, 560);
  g.fillStyle = "#fff"; let size = 76; g.font = `600 ${size}px Newsreader, Georgia, serif`;
  let lines = wrap(g, line, W - 200); while(lines.length > 8 && size > 48){ size -= 6; g.font = `600 ${size}px Newsreader, Georgia, serif`; lines = wrap(g, line, W - 200); }
  const lh = size * 1.28, top = H/2 - (lines.length * lh)/2 + 140; lines.forEach((l, i) => g.fillText(l, W/2, top + i * lh));
  g.fillStyle = "rgba(255,255,255,.8)"; g.font = "400 34px 'Atkinson Hyperlegible', sans-serif"; if(ref) g.fillText(ref, W/2, top + lines.length * lh + 70);
  g.font = "600 44px Newsreader, Georgia, serif"; g.fillStyle = "#fff"; g.fillText("Anima", W/2, H - 170);
  g.font = "400 28px 'Atkinson Hyperlegible', sans-serif"; g.fillStyle = "rgba(255,255,255,.75)"; g.fillText("Psychology with St Thomas", W/2, H - 120);
  const blob = await new Promise(r => c.toBlob(r, "image/png")); const file = new File([blob], "anima-card.png", {type:"image/png"});
  if(navigator.canShare && navigator.canShare({files:[file]})){ try { await navigator.share({files:[file], title:"Anima", text:line}); return; } catch(e){ if(e.name === "AbortError") return; } }
  dl(blob, "anima-card.png"); toast("Card saved. Post it to Instagram Stories or WhatsApp Status.");
}
function wrap(g, text, max){ const words = String(text).split(/\s+/), out = []; let cur = ""; for(const w of words){ const t = cur ? cur + " " + w : w; if(g.measureText(t).width > max && cur){ out.push(cur); cur = w; } else cur = t; } if(cur) out.push(cur); return out; }
function dl(blob, name){ const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
function icsReminder(title, text){
  const d = new Date(); if(d.getHours() >= 19) d.setDate(d.getDate() + 1); d.setHours(19, 0, 0, 0);
  const f = x => x.getFullYear() + String(x.getMonth()+1).padStart(2,"0") + String(x.getDate()).padStart(2,"0") + "T" + String(x.getHours()).padStart(2,"0") + String(x.getMinutes()).padStart(2,"0") + "00";
  const e = new Date(d.getTime() + 15 * 60000), clean = s => String(s).replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (m,a,b,c) => c || a).replace(/[*]/g,"").replace(/[,;\\]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Anima//EN","BEGIN:VEVENT","UID:" + Date.now() + "@anima","DTSTAMP:" + f(new Date()),"DTSTART:" + f(d),"DTEND:" + f(e),"SUMMARY:Anima practice: " + clean(title),"DESCRIPTION:" + clean(text),"BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:" + clean(title),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  dl(new Blob([ics], {type:"text/calendar"}), "anima-practice.ics"); toast("Open the file to add it to your calendar");
}

/* ---------- boot ---------- */
/* ================= GAME LAYER =================
   XP, ranks, daily quests, achievements, combos, boss battles and the world map.
   Design rule: reward learning, never punish. No XP is ever taken away. */
const RANKS = [
 [1,"Novice","Novitius"],[3,"Scholar","Scholaris"],[5,"Bachelor","Baccalaureus"],[8,"Licentiate","Licentiatus"],
 [11,"Master","Magister"],[15,"Doctor","Doctor"],[20,"Angelic Doctor","Doctor Angelicus"]];
function lvlXP(n){ return 50 * (n - 1) * n; }               // XP needed to reach level n (L2 = 100, L3 = 300, L4 = 600 …)
function levelOf(xp){ let n = 1; while(xp >= lvlXP(n + 1)) n++; return n; }
function rankOf(lv){ let r = RANKS[0]; RANKS.forEach(x => { if(lv >= x[0]) r = x; }); return r; }
function G(){ S.xp = S.xp || 0; S.ach = S.ach || {}; S.gs = S.gs || {correct:0, dots:0, bosses:{}, quests:0, bestCombo:0, theories:0}; S.seenDots = S.seenDots || {}; return S; }

function award(n, why, at){
  G(); const before = levelOf(S.xp); S.xp += n; save();
  floatXP(n, at); updateHUD();
  const after = levelOf(S.xp);
  if(after > before) setTimeout(() => levelUp(after), 450);
  checkAch();
}
function floatXP(n, at){
  const el = document.createElement("div"); el.className = "xpf"; el.textContent = "+" + n + " XP"; el.setAttribute("aria-hidden", "true");
  let x = innerWidth / 2, y = innerHeight / 2;
  if(at && at.getBoundingClientRect){ const r = at.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
  el.style.left = x + "px"; el.style.top = y + "px"; document.body.append(el);
  setTimeout(() => el.remove(), 1100);
}

/* ---------- sound (off by default) ---------- */
let AC = null;
function sfx(kind){
  if(!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = {good:[660, 880], bad:[300, 220], level:[523, 659, 784, 1047], ach:[784, 988, 1175], hit:[440, 330], win:[523, 659, 784, 659, 1047]}[kind] || [600];
    notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = kind === "bad" ? "triangle" : "sine"; o.frequency.value = f; const t = AC.currentTime + i * 0.09; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.2); });
  } catch(e){}
}

/* ---------- confetti (respects reduced motion) ---------- */
function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.className = "confetti"; c.setAttribute("aria-hidden", "true"); c.width = innerWidth; c.height = innerHeight; document.body.append(c);
  const x = c.getContext("2d"), cols = ["#5A2A55", "#1F5F6B", "#C9A227", "#34664A", "#9C4A26", "#E8C547"];
  const P = Array.from({length:120}, () => ({x:innerWidth / 2, y:innerHeight / 3, vx:(Math.random() - .5) * 12, vy:Math.random() * -12 - 4, r:Math.random() * 6 + 3, c:cols[Math.floor(Math.random() * cols.length)], a:Math.random() * 6}));
  let f = 0; (function tick(){ x.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); if(++f < 110) requestAnimationFrame(tick); else c.remove(); })();
}

/* ---------- celebrations ---------- */
const CQ = [];
function celebrate(kicker, title, body, icon){
  CQ.push([kicker, title, body, icon]); if(CQ.length === 1) celeShow();
}
function celeShow(){
  if(!CQ.length) return; const [kicker, title, body, icon] = CQ[0];
  sfx(kicker === "Level up" ? "level" : "ach"); confetti();
  const d = document.createElement("div"); d.className = "cele-back";
  d.innerHTML = `<div class="cele" role="dialog" aria-modal="true" aria-labelledby="celeT"><div class="cele-ic" aria-hidden="true">${icon || ""}</div><div class="kicker">${esc(kicker)}</div><h2 id="celeT">${esc(title)}</h2><p>${esc(body)}</p><button class="btn" type="button">Onwards</button></div>`;
  document.body.append(d); const b = $("button", d); b.focus();
  const close = () => { d.remove(); CQ.shift(); if(CQ.length) setTimeout(celeShow, 250); }; b.onclick = close; d.onclick = e => { if(e.target === d) close(); }; d.onkeydown = e => { if(e.key === "Escape") close(); };
}
function levelUp(lv){ const r = rankOf(lv); celebrate("Level up", `Level ${lv} · ${r[1]}`, `You are now a ${r[1]} (${r[2]}). Keep going: knowledge is a habit built by many acts.`, badgeSVG(lv, 64)); }

/* ---------- badge art ---------- */
function badgeSVG(lv, s = 34){
  const r = rankOf(lv), tiers = RANKS.indexOf(r);
  const cols = ["#7A6F8F", "#1F5F6B", "#34664A", "#9C4A26", "#5A2A55", "#B08A1E", "#C9A227"];
  const c = cols[tiers] || cols[0];
  return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 35 9v11c0 9-6.5 15.5-15 18C11.5 35.5 5 29 5 20V9z" fill="${c}"/><path d="M20 6 31 11.2V20c0 6.8-4.7 11.6-11 13.8C13.7 31.6 9 26.8 9 20v-8.8z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/><text x="20" y="25" text-anchor="middle" font-family="Newsreader,serif" font-weight="700" font-size="${lv > 9 ? 13 : 15}" fill="#fff">${lv}</text></svg>`;
}

/* ---------- HUD in the header ---------- */
function updateHUD(){
  G(); const h = $("#hud"); if(!h) return;
  const lv = levelOf(S.xp), a = lvlXP(lv), b = lvlXP(lv + 1), pct = Math.round(100 * (S.xp - a) / (b - a)), r = rankOf(lv);
  h.innerHTML = `${badgeSVG(lv, 30)}<span class="hud-t"><b>${esc(r[1])}</b><span class="hud-bar" role="progressbar" aria-label="Experience to next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></span></span>`;
  h.setAttribute("aria-label", `Level ${lv}, ${r[1]}, ${S.xp} XP. Open your journey`);
}

/* ---------- daily quests ---------- */
const QUESTS = [
 {k:"read", t:"Read today's reading", n:1, href:"#today"},
 {k:"recall", t:"Recall 4 cards", n:4, href:"#review"},
 {k:"dots", t:"Open 2 depth dots", n:2, href:"#today"}];
function dq(){ G(); const d = dkey(); if(!S.dq || S.dq.d !== d) S.dq = {d, read:0, recall:0, dots:0, claimed:false}; return S.dq; }
function quest(k, n = 1){ const q = dq(); const before = QUESTS.every(x => q[x.k] >= x.n); q[k] = (q[k] || 0) + n; save(); if(!before && QUESTS.every(x => q[x.k] >= x.n)) toast("All quests done! Claim your chest on Today."); }
function questsHTML(){
  const q = dq(), all = QUESTS.every(x => q[x.k] >= x.n);
  return `<section class="card quests"><div class="row"><div class="kicker" style="color:var(--pr)">Daily quests</div><span class="small muted">Resets at midnight</span></div>
<ul class="clean ql">${QUESTS.map(x => { const v = Math.min(q[x.k] || 0, x.n), done = v >= x.n; return `<li class="${done ? "done" : ""}"><a href="${x.href}"><span class="qi" aria-hidden="true">${done ? "✓" : ""}</span><span class="grow"><span class="t">${esc(x.t)}</span><span class="qbar"><i style="width:${100 * v / x.n}%"></i></span></span><span class="small muted">${v}/${x.n}</span></a></li>`; }).join("")}</ul>
<button class="btn chest${all && !q.claimed ? " ready" : ""}" type="button" id="chest" ${all && !q.claimed ? "" : "disabled"}>${chestSVG(q.claimed)} ${q.claimed ? "Chest claimed · see you tomorrow" : all ? "Open the chest (+75 XP)" : "Complete all three to open the chest"}</button></section>`;
}
function chestSVG(open){ return `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18v10H3z" fill="#9C4A26"/><path d="${open ? "M3 10 5 3h14l2 7z" : "M3 10V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3z"}" fill="#C9A227"/><rect x="10.5" y="9" width="3" height="4" rx=".6" fill="#3a2410"/></svg>`; }
function bindQuests(root){ const c = $("#chest", root); if(c) c.onclick = () => { const q = dq(); if(q.claimed) return; q.claimed = true; S.gs.quests++; save(); award(75, "chest", c); confetti(); sfx("win"); route(); }; }

/* ---------- achievements ---------- */
const ACH = [
 ["first-light","First light","Read your first daily reading.", s => Object.keys(s.read).length >= 1],
 ["pilgrim","Pilgrim","Read 7 daily readings.", s => Object.keys(s.read).length >= 7],
 ["advent","Advent watcher","Read every Advent reading.", s => A.readings.filter(r => r.season === "advent").every(r => s.read[r.id])],
 ["year","A year of the soul","Read all the daily readings.", s => A.readings.every(r => s.read[r.id])],
 ["streak3","Three days","Keep a 3-day streak.", s => (s.streak.best || 0) >= 3],
 ["streak7","Faithful week","Keep a 7-day streak.", s => (s.streak.best || 0) >= 7],
 ["spark","Memory spark","Recall 10 cards correctly.", s => s.gs.correct >= 10],
 ["palace","Memory palace","Recall 100 cards correctly.", s => s.gs.correct >= 100],
 ["combo","Unbroken","Reach a combo of 8 in review or battle.", s => s.gs.bestCombo >= 8],
 ["diver","Deep diver","Open 10 depth dots.", s => s.gs.dots >= 10],
 ["abyss","Into the depths","Open 50 depth dots.", s => s.gs.dots >= 50],
 ["victory","First victory","Defeat a boss.", s => Object.keys(s.gs.bosses).length >= 1],
 ["champion","Champion of the soul","Defeat all eight bosses.", s => (A.threads || []).every(t => s.gs.bosses[t.id])],
 ["quester","Quest complete","Open your first daily chest.", s => s.gs.quests >= 1],
 ["knight","Questing knight","Open 7 daily chests.", s => s.gs.quests >= 7],
 ["apprentice","Apprentice","Finish an Academy lesson.", s => Object.values(s.lessons).some(x => x.done)],
 ["scholar","Scholar's path","Finish 10 Academy lessons.", s => Object.values(s.lessons).filter(x => x.done).length >= 10],
 ["bachelor","Baccalaureus","Reach level 5.", s => levelOf(s.xp) >= 5],
 ["magister","Magister","Reach level 11.", s => levelOf(s.xp) >= 11]];
function checkAch(){
  G(); if(!A.readings) return; const fresh = [];
  ACH.forEach(([id, t, d, test]) => { try { if(!S.ach[id] && test(S)){ S.ach[id] = dkey(); fresh.push([t, d]); } } catch(e){} });
  if(fresh.length){ save(); setTimeout(() => celebrate("Achievement unlocked", fresh[0][0], fresh[0][1] + (fresh.length > 1 ? ` (+${fresh.length - 1} more)` : ""), achSVG(true, 64)), 900); }
}
function achSVG(on, s = 40){ return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${on ? "#C9A227" : "var(--soft)"}"/><circle cx="20" cy="20" r="13" fill="none" stroke="${on ? "#fff" : "var(--line)"}" stroke-width="1.5"/><path d="M20 10l3 6.3 6.8.8-5 4.7 1.3 6.7L20 25.2l-6.1 3.3 1.3-6.7-5-4.7 6.8-.8z" fill="${on ? "#fff" : "var(--line)"}"/></svg>`; }

/* ---------- bosses: one per thread ---------- */
const BOSSES = {
 passions:{n:"Tempestas", t:"Storm of the Unruled Passions", c:"#9C2F2F"},
 appraisal:{n:"The Distorting Mirror", t:"Twister of meanings", c:"#1F5F6B"},
 habit:{n:"Old Rut", t:"Keeper of Bad Habits", c:"#6B5A2E"},
 hope:{n:"The Grey Fog", t:"Herald of Despair", c:"#4A4F55"},
 love:{n:"The Lonely Tower", t:"Warden of Isolation", c:"#6B2E63"},
 person:{n:"The Ghost in the Machine", t:"Splitter of body and soul", c:"#34664A"},
 evidence:{n:"The Hydra of False Findings", t:"Every bad study grows two heads", c:"#9C4A26"},
 faith:{n:"The False Dichotomy", t:"Who says you must choose", c:"#5A2A55"}};
function bossSVG(id, s = 120, hit){
  const b = BOSSES[id] || {c:"#5A2A55"};
  return `<svg class="boss-art${hit ? " hit" : ""}" width="${s}" height="${s}" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="g${id}" cx="50%" cy="40%"><stop offset="0" stop-color="${b.c}" stop-opacity=".95"/><stop offset="1" stop-color="${b.c}" stop-opacity=".55"/></radialGradient></defs>
<path d="M60 8c26 0 44 20 44 46 0 18-8 30-18 38l4 18-14-9-8 11-8-11-8 11-8-11-14 9 4-18C24 84 16 72 16 54 16 28 34 8 60 8z" fill="url(#g${id})"/>
<ellipse cx="45" cy="52" rx="9" ry="11" fill="#fff"/><ellipse cx="75" cy="52" rx="9" ry="11" fill="#fff"/><circle cx="47" cy="55" r="4.5" fill="#1D2125"/><circle cx="73" cy="55" r="4.5" fill="#1D2125"/>
<path d="M42 78q18 ${hit ? "-8" : "10"} 36 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
}
function bossDeck(tid){
  const mine = srsAll().filter(c => c.r.mem.threads.includes(tid)), all = srsAll();
  return shuffleArr(mine).slice(0, 8).map(c => {
    const pool = shuffleArr(all.filter(o => o.id !== c.id && o.a !== c.a)), same = pool.filter(o => o.r.mem.threads.includes(tid));
    const dis = (same.length >= 3 ? same : pool).slice(0, 3).map(o => o.a);
    return {c, opts:shuffleArr([c.a, ...dis])};
  });
}
VIEWS.arena = () => ({title:"Boss arena", html:`<a class="small" href="#map">← World map</a><h1>Boss arena</h1><p class="muted" style="margin:0">Each thread is guarded by a boss. Answer its questions to defeat it: every correct answer is a hit, every wrong answer costs a heart, and you always see the right answer. Losing just means more practice.</p>
<div class="arena">${(A.threads || []).map(t => { const b = BOSSES[t.id], won = G().gs.bosses[t.id]; return `<a class="tile boss-tile${won ? " won" : ""}" href="#boss/${t.id}">${bossSVG(t.id, 72)}<div><div class="kicker">${won ? "Defeated ✓" : "Boss"}</div><div class="ser" style="font-size:19px;font-weight:600">${esc(b.n)}</div><div class="small muted">${esc(b.t)} · ${esc(t.name)}</div></div></a>`; }).join("")}</div>`});
VIEWS.boss = id => {
  const t = (A.threads || []).find(x => x.id === id); if(!t) return VIEWS.arena();
  const b = BOSSES[id], deck = bossDeck(id), HP = Math.min(6, deck.length);
  return {title:b.n, html:`<a class="small" href="#arena">← Boss arena</a>
<section class="card battle" style="--bc:${b.c}"><div class="bhead"><div id="bart">${bossSVG(id, 110)}</div><div class="grow"><div class="kicker">${esc(t.name)}</div><h1 style="font-size:26px;margin:2px 0">${esc(b.n)}</h1><div class="small muted">${esc(b.t)}</div>
<div class="hp" role="progressbar" aria-label="Boss health" aria-valuemin="0" aria-valuemax="${HP}" aria-valuenow="${HP}" id="bhp"><i style="width:100%"></i></div>
<div class="row small" style="margin-top:6px"><span id="hearts" aria-label="3 hearts left">♥ ♥ ♥</span><span id="combo" class="combo" aria-live="polite"></span></div></div></div>
<div id="bq" aria-live="polite"></div></section>`,
  after: root => {
    let hp = HP, hearts = 3, i = 0, combo = 0; const box = $("#bq", root);
    const setHP = () => { const e = $("#bhp", root); e.firstElementChild.style.width = (100 * hp / HP) + "%"; e.setAttribute("aria-valuenow", hp); };
    const setHearts = () => { const e = $("#hearts", root); e.textContent = "♥ ".repeat(hearts) + "♡ ".repeat(3 - hearts); e.setAttribute("aria-label", hearts + " hearts left"); };
    const end = win => {
      if(win){ S.gs.bosses[id] = dkey(); save(); award(150, "boss"); sfx("win"); confetti();
        box.innerHTML = `<h2>Victory!</h2><p>${esc(b.n)} is defeated. +150 XP.</p><p class="small muted">Every card you answered also counts toward your memory practice.</p><div class="chips"><a class="btn" href="#arena">Back to the arena</a><a class="btn ghost" href="#thread/${id}">Review the thread</a></div>`;
      } else { award(20, "attempt");
        box.innerHTML = `<h2>Retreat and regroup</h2><p>${esc(b.n)} survives, for now. You still earned 20 XP for the attempt, and you saw the right answer each time.</p><div class="chips"><a class="btn" href="#thread/${id}">Study the thread</a><button class="btn ghost" type="button" onclick="route()">Fight again</button></div>`; }
      $("h2", box).setAttribute("tabindex", "-1"); $("h2", box).focus();
    };
    const ask = () => {
      if(hp <= 0) return end(true); if(hearts <= 0 || i >= deck.length) return end(hp <= 0);
      const q = deck[i];
      box.innerHTML = `<div class="small muted" style="margin:12px 0 4px">Question ${i + 1} · from <a href="#reading/${q.c.r.id}">${esc(q.c.r.title)}</a></div><p class="rc-q" style="font-size:18px">${esc(q.c.q)}</p><div class="opts">${q.opts.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
      $$(".opt", box).forEach(btn => btn.onclick = () => {
        const ok = q.opts[+btn.dataset.k] === q.c.a;
        $$(".opt", box).forEach(x => { x.disabled = true; if(q.opts[+x.dataset.k] === q.c.a) x.classList.add("right"); });
        srsRate(q.c.id, ok);
        if(ok){ hp--; combo++; S.gs.correct++; S.gs.bestCombo = Math.max(S.gs.bestCombo, combo); save(); setHP(); sfx("hit"); award(10 + Math.min(combo, 5) * 2, "hit", btn); quest("recall");
          $("#bart", root).innerHTML = bossSVG(id, 110, true); setTimeout(() => { const a = $("#bart", root); if(a) a.innerHTML = bossSVG(id, 110); }, 500);
        } else { btn.classList.add("wrong"); hearts--; combo = 0; setHearts(); sfx("bad"); }
        $("#combo", root).textContent = combo >= 2 ? `Combo ×${combo}` : "";
        const nb = document.createElement("button"); nb.className = "btn"; nb.type = "button"; nb.style.marginTop = "12px";
        nb.textContent = hp <= 0 ? "Final blow" : hearts <= 0 ? "See result" : "Next question"; nb.onclick = () => { i++; ask(); }; box.append(nb); nb.focus();
      });
    };
    setHearts(); if(!deck.length){ box.innerHTML = "<p>This boss has no questions yet.</p>"; return; } ask();
  }};
};

/* ---------- world map ---------- */
function mapLabel(n, status){
  const words = n.r.title.split(" "), lines = [""]; words.forEach(w => { if((lines[lines.length - 1] + " " + w).trim().length > 20 && lines.length < 3) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim(); });
  const right = n.x > 180, x = n.x + (right ? -32 : 32), y0 = n.y + 5 - (lines.length - 1) * 7.5;
  return `<text x="${x}" y="${y0}" text-anchor="${right ? "end" : "start"}" font-size="12.5" fill="var(--ink)">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? 15 : 0}">${esc(l)}${i < lines.length - 1 ? " " : ""}</tspan>`).join("")}${status ? `<tspan fill-opacity="0" font-size="1">${esc(status)}</tspan>` : ""}</text>`;
}
VIEWS.map = () => {
  const segs = [["advent","Advent"],["christmas","Christmas"],["ordinary","Ordinary Time"],["lent","Lent"],["easter","Easter"]];
  const today = todaysReading(); let y = 40, nodes = [], labels = [], k = 0;
  segs.forEach(([s, name]) => {
    const rs = A.readings.filter(r => r.season === s).sort((a, b) => a.n - b.n);
    labels.push({y, name, color:SEASONS[s].color}); y += 46;
    rs.forEach(r => { const x = 180 + Math.sin(k * 0.9) * 110; nodes.push({x, y, r, s}); y += 78; k++; });
    y += 14;
  });
  const H = y + 20, path = nodes.map((n, i) => (i ? "L" : "M") + n.x.toFixed(1) + " " + n.y).join(" ");
  const readN = nodes.filter(n => S.read[n.r.id]).length;
  return {title:"World map", html:`<div class="row"><h1>World map</h1><a class="btn small" href="#arena">Boss arena</a></div><p class="muted" style="margin:0">Your journey through the year: ${readN} of ${nodes.length} readings complete. Tap any stop to visit it. Today's stop is glowing.</p>
<section class="card map-card"><svg class="worldmap" viewBox="0 0 360 ${H}" role="group" aria-label="Map of the year's readings">
<path d="${path}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${path}" fill="none" stroke="var(--brand)" stroke-opacity=".25" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
${labels.map(l => `<g><rect x="96" y="${l.y - 18}" width="168" height="30" rx="15" fill="${l.color}"/><text x="180" y="${l.y + 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${esc(l.name)}</text></g>`).join("")}
${nodes.map(n => { const done = S.read[n.r.id], cur = today && today.id === n.r.id, col = SEASONS[n.s].color; return `<a href="#reading/${n.r.id}"><g class="mnode${cur ? " cur" : ""}">
${cur ? `<circle cx="${n.x}" cy="${n.y}" r="30" fill="${col}" opacity=".25" class="pulse"/>` : ""}
<circle cx="${n.x}" cy="${n.y}" r="22" fill="${done ? col : "var(--card)"}" stroke="${col}" stroke-width="4"/>
<text aria-hidden="true" x="${n.x}" y="${n.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="${done ? "#fff" : col}">${done ? "✓" : n.r.n}</text>
${mapLabel(n, (done ? " (read)" : "") + (cur ? " (today)" : ""))}</g></a>`; }).join("")}
</svg></section>`};
};

/* ---------- your journey (profile) ---------- */
VIEWS.journey = () => {
  G(); const lv = levelOf(S.xp), r = rankOf(lv), a = lvlXP(lv), b = lvlXP(lv + 1);
  const got = ACH.filter(x => S.ach[x[0]]).length;
  return {title:"Your journey", html:`<section class="card journey"><div class="row" style="justify-content:flex-start;gap:14px">${badgeSVG(lv, 72)}<div><div class="kicker">Level ${lv}</div><h1 style="margin:0">${esc(r[1])}</h1><div class="small muted"><i>${esc(r[2])}</i> · ${S.xp} XP</div></div></div>
<div class="hud-bar big" role="progressbar" aria-label="Experience to next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(100 * (S.xp - a) / (b - a))}"><i style="width:${100 * (S.xp - a) / (b - a)}%"></i></div>
<p class="small muted" style="margin:6px 0 0">${b - S.xp} XP to level ${lv + 1}${rankOf(lv + 1) !== r ? ` and the rank of ${rankOf(lv + 1)[1]}` : ""}.</p></section>
<div class="grid3"><div class="stat card"><b>${S.gs.correct}</b><span>cards recalled</span></div><div class="stat card"><b>${Object.keys(S.gs.bosses).length}/8</b><span>bosses defeated</span></div><div class="stat card"><b>${S.gs.bestCombo}</b><span>best combo</span></div></div>
<section class="card"><div class="row"><h2 style="font-size:20px;margin:0">Achievements</h2><span class="small muted">${got} of ${ACH.length}</span></div>
<ul class="clean achs">${ACH.map(([id, t, d]) => { const on = S.ach[id]; return `<li class="${on ? "on" : ""}">${achSVG(!!on)}<div><b>${esc(t)}</b><span class="small muted">${esc(d)}${on ? ` · ${esc(on)}` : ""}</span></div></li>`; }).join("")}</ul></section>
<section class="card"><h2 style="font-size:20px;margin:0 0 8px">Ranks</h2><ol class="clean ranks">${RANKS.map(x => `<li class="${lv >= x[0] ? "on" : ""}">${badgeSVG(x[0], 26)}<span><b>${esc(x[1])}</b> <i class="small muted">${esc(x[2])}</i></span><span class="small muted">level ${x[0]}</span></li>`).join("")}</ol>
<p class="small muted" style="margin:8px 0 0">The ranks follow the medieval university where St Thomas taught: from novice to master and doctor of sacred theology.</p></section>
<section class="card"><h2 style="font-size:20px;margin:0 0 8px">How to earn XP</h2><ul class="small" style="margin:0;padding-left:18px"><li>Each of the three daily readings: 40, and 30 more for finishing the day</li><li>Seasonal reading: 50</li><li>Recalling a card: 10 (5 for an honest "not yet")</li><li>Opening a depth dot for the first time: 5</li><li>Boss hit: 10 plus a combo bonus; victory: 150</li><li>Academy lesson passed: 100 · Series day: 30 · Daily chest: 75</li></ul>
<p class="small muted" style="margin:8px 0 0">You never lose XP. Missing a day costs nothing but the streak counter.</p></section>
<section class="card"><h2 style="font-size:20px;margin:0 0 8px">Sound effects</h2><button class="btn ghost small" type="button" id="snd" aria-pressed="${!!S.sound}">${S.sound ? "Sound on" : "Sound off"}</button></section>`,
  after: root => { $("#snd", root).onclick = () => { S.sound = !S.sound; save(); sfx("good"); route(); }; }};
};
/* ================= THE DAILY OFFICE =================
   Anima is studied through three readings a day, like the Liturgy of the Hours:
   Morning (learn), Midday (apply and test), Night (reflect and remember).
   The degree programme is the curriculum: one lesson per day, an exam day after each module,
   and a Lord's Day of review each Sunday. Progress is never lost: an unfinished day simply waits.
   Design grounded in the testing effect (Roediger & Karpicke, 2006), distributed practice
   (Cepeda et al., 2006) and sleep between learning sessions (Mazza et al., 2016). */
const SLOTS = [
 {k:"m", name:"Morning", hour:"Lauds", verb:"Learn", desc:"Recall yesterday, then learn today's idea"},
 {k:"d", name:"Midday", hour:"Sext", verb:"Go further", desc:"The rest of the lesson, then put it to work"},
 {k:"n", name:"Night", hour:"Compline", verb:"Reflect and remember", desc:"The Thomistic lens, key ideas and review"}];
const SLOT_IC = {
 m:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 6V3M5.6 9.6 4 8M18.4 9.6 20 8M2 14h2M20 14h2"/></svg>',
 d:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
 n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 4.5v3M15.5 6h3"/></svg>'};
const OK_IC = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const EXAMEN = [
 "Where did today's idea show up in your own day, in yourself or in someone else?",
 "What would change in how you treat one person if you took today's idea seriously?",
 "Which part of today's reading did you resist or doubt? Why might that be?",
 "Where did you see grace building on nature today?",
 "If you had to teach today's idea to a first-year student tomorrow, what example would you use?",
 "What is one habit, small and concrete, that today's reading suggests you begin?",
 "Give thanks for one good thing today, and name one thing to entrust to God tonight."];
function times(){ S.times = Object.assign({m:"06:30", d:"12:30", n:"20:30"}, S.times || {}); return S.times; }
function tmin(t){ const [h, m] = t.split(":").map(Number); return h * 60 + m; }
function slotNow(){ const t = times(), now = new Date(), n = now.getHours() * 60 + now.getMinutes();
  const a = (tmin(t.m) + tmin(t.d)) / 2, b = (tmin(t.d) + tmin(t.n)) / 2; return n < a ? "m" : n < b ? "d" : "n"; }
function planItems(){ const P = PG(); if(!P) return []; return P.modules.flatMap(m => [...m.lessons.map(id => ({kind:"L", ref:id, m})), {kind:"X", ref:m.id, m}]); }
function itemDone(it){ return it.kind === "L" ? lDone(it.ref) : QZ() ? modDone(it.m) : !!((S.revs || {})[it.m.id] || (exOf(it.m) || {}).pass); }
function nextItem(){ return planItems().find(it => !itemDone(it)) || null; }
function sabbathReading(){ const L = liturgical(), k = L.key === "triduum" ? "lent" : L.key;
  const set = A.readings.filter(r => r.season === k).sort((a, b) => a.n - b.n);
  return set.find(r => !S.read[r.id]) || A.readings.find(r => !S.read[r.id]) || todaysReading(); }
function ofDone(o){ return !!(o && o.slots.m && o.slots.d && o.slots.n); }
/* the current day of the office: carried over until all three readings are done */
function office(){
  const today = dkey(); S.ofLog = S.ofLog || [];
  let o = S.of;
  if(o && !ofDone(o)) return o;
  if(o && ofDone(o) && o.date === today) return o;
  const lastSab = S.ofLog.filter(x => x.kind === "S").map(x => x.date).pop();
  if(new Date().getDay() === 0 && lastSab !== today && A._ok.readings){ const r = sabbathReading(); o = {date:today, kind:"S", ref:r ? r.id : null, slots:{m:false, d:false, n:false}}; }
  else { const it = nextItem(); if(!it) return null; o = {date:today, kind:it.kind, ref:it.ref, slots:{m:false, d:false, n:false}}; }
  S.of = o; save(); return o;
}
function ofDay(){ const n = (S.ofLog || []).length; return S.of && ofDone(S.of) ? n : n + 1; }
function ofTitle(o){ if(!o) return ""; if(o.kind === "L") return A.lessons[o.ref].title; if(o.kind === "X"){ const m = PG().byId[o.ref]; return `${m.code} ${QZ() ? "exam" : "review"} day`; } const r = A.readings.find(x => x.id === o.ref); return r ? r.title : "The Lord's Day"; }
function ofMod(o){ return o.kind === "L" ? PG().modOf[o.ref] : o.kind === "X" ? PG().byId[o.ref] : null; }
const words = s => String(s || "").split(/\s+/).filter(Boolean).length;
const mins = w => Math.max(2, Math.round(w / 190));
/* morning takes the first part of the teaching, midday the rest plus the applied sections, night the Thomistic lens */
function lessonParts(l){
  const th = l.sections.filter(s => s.kind === "th"), ap = l.sections.filter(s => s.kind === "pr" || s.kind === "cl"), all = l.sections.filter(s => !th.includes(s) && !ap.includes(s));
  const w = s => words(s.body), tot = all.concat(ap).reduce((t, s) => t + w(s), 0); let cum = 0, cut = 0;
  while(cut < all.length && (cut === 0 || cum + w(all[cut]) / 2 < tot * .55)){ cum += w(all[cut]); cut++; }
  return {learn: all.slice(0, cut), more: all.slice(cut), ap, th};
}
function slotMins(o, k){
  if(o.kind === "L"){ const l = A.lessons[o.ref], p = lessonParts(l);
    const h = heartOf(l.id), B = bhPlan(o), hw = ids => ids.reduce((t, id) => t + heartWords(heartId(id)), 0);
    if(k === "m") return mins(p.learn.reduce((t, s) => t + words(s.body) + s3W(s), 0) + (l.terms ? l.terms.length * 18 : 0) + heartWords(h) + hw(B.m)) + 1;
    if(k === "d") return mins(p.more.concat(p.ap).reduce((t, s) => t + words(s.body) + s3W(s), 0) + (h ? words(h.x) : 0)) + 1 + (QZ() ? Math.ceil(l.quiz.length * 0.4) : 0);
    return mins(p.th.reduce((t, s) => t + words(s.body), 0) + (l.theo ? words(l.theo.body) + 60 : 0) + heartWords(h) + hw(B.n) + (B.back ? heartWords(heartId(B.back)) + words(heartId(B.back).x) : 0)) + 3; }
  if(o.kind !== "L" && k === "d") return mins(heartSet(o).reduce((t, h) => t + heartWords(h), 0) + (o.kind === "X" ? modScenes(PG().byId[o.ref]).reduce((t, id) => t + (A.scenes3 && A.scenes3[id] ? A.scenes3[id].steps.reduce((n, q) => n + words(q.t), 0) : 0), 0) : 0)) + 3;
  if(o.kind === "X") return k === "m" ? 8 : QZ() ? 12 : 5 + mins(bhPlan(o).n.reduce((t, id) => t + heartWords(heartId(id)), 0) || 1) - 1;
  if(k === "m"){ const r = A.readings.find(x => x.id === o.ref); return r ? r.mins : 8; } return k === "d" ? 5 : 5;
}
function slotState(o, k){ if(o.slots[k]) return "done"; const i = SLOTS.findIndex(s => s.k === k); if(i > 0 && !o.slots[SLOTS[i - 1].k]) return "wait"; return "open"; }
function outcomesHTML(l){ return l.outcomes ? `<section class="card lo"><div class="kicker">By the end of today you should be able to</div><ul>${l.outcomes.map(x => `<li>${inline(x)}</li>`).join("")}</ul></section>` : ""; }
function termsHTML(l){ return l.terms ? `<section class="card"><div class="kicker">Key terms</div><dl class="keys terms">${l.terms.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${inline(b)}</dd>`).join("")}</dl></section>` : ""; }
function theoHTML(l, ctx){ const t = l.theo; if(!t) return ""; return `<section class="card th prose theo"><div class="kicker">The theology explained</div><h2 style="font-size:21px;margin-bottom:6px">${esc(t.h)}</h2>${md(t.body, ctx)}${t.terms ? `<h3 class="theo-h">Terms</h3><dl class="keys terms">${t.terms.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${inline(b)}</dd>`).join("")}</dl>` : ""}${t.read ? `<p class="small" style="margin:10px 0 0"><b>Read it yourself:</b> ${stLinks(esc(t.read), ctx)}</p>` : ""}</section>`; }
function secHTML(s, ctx){ return `<section class="card ${s.kind || ""} prose">${s.kind ? `<div class="kicker">${esc(({ev:"The evidence",th:"The Thomistic lens",cl:"In the clinic",pr:"Practice",deep:"Going deeper"})[s.kind])}</div>` : ""}<h2 style="font-size:21px;margin-bottom:6px">${esc(s.h)}</h2>${s.fig ? figHTML(s.fig) : ""}${md(s.body, ctx)}</section>${s.s3 && A.s3HTML ? A.s3HTML(s.s3) : ""}`; }
/* 3D scenes: which section each one follows */
const S3AT = {"bio-neurons":{"The neural impulse":"neuron","Drugs at the synapse":"synapse"}, "bio-brain":{"The cerebral cortex":"lobes"}, "core-mindbrain":{"What neuroscience shows":"damage"}, "core-sensation":{"Vision":"vision"}, "core-consciousness":{"The architecture of sleep":"sleep"}, "core-memory":{"Kinds of long-term memory":"memory"}, "core-language":{"What language is":"language"}, "core-emotion":{"The components of emotion":"fear"}, "anx-what":{"How fear is learned: a century of argument":"fear"}, "core-health":{"The body under stress":"stress"}, "th-inner":{"The four inner senses":"inner"}, "dev-adolescence":{"The adolescent brain":"maturing"}, "path-ocd":{"Why intrusive thoughts stick":"ocd"}, "ptsd-what":{"How trauma stays present":"ptsd"}, "dep-what":{"Causes":"mood"}, "path-schizophrenia":{"Causes: from genes to dopamine":"dopamine"}, "path-substance":{"The circle in the brain":"reward"}, "path-neurocog":{"Kinds of dementia":"dementia"}, "adhd-what":{"What goes on: three theories":"adhd"}, "dep-treat":{"Medication in practice":"synapse"}};
let s3ok = false;
function bind3(){ if(s3ok || !A._ok.academy || !A.scenes3) return; s3ok = true; A.s3Miss = []; for(const id in S3AT) for(const h in S3AT[id]){ const l = A.lessons[id], x = l && l.sections.find(q => q.h === h); if(x) x.s3 = S3AT[id][h]; else A.s3Miss.push(id + ":" + h); } }
function modScenes(m){ bind3(); return [...new Set(m.lessons.flatMap(id => A.lessons[id].sections.map(x => x.s3)).filter(Boolean))].slice(0, 4); }
function s3W(x){ bind3(); const c = x.s3 && A.scenes3 && A.scenes3[x.s3]; return c ? c.steps.reduce((t, q) => t + words(q.t), 0) : 0; }

/* ---------- by heart: one thing a day to know without a book, returning at growing intervals ---------- */
const BH_STEP = [1, 3, 7, 16, 35, 75, 150];
const BH_AREA = {safety:["Safety","--alarm-ink"], assessment:["Assessment","--ev"], numbers:["Numbers","--ev"], brain:["Brain and body","--pr"], medicine:["Medicine","--pr"], treatment:["Treatment","--cl"], law:["Law and ethics","--th"], people:["People and ideas","--brand"], soul:["Soul and virtue","--th"]};
const heartOf = id => (A.heart || []).find(h => h.l === id);
const heartId = id => (A.heart || []).find(h => h.id === id);
const bhAll = () => S.bh = S.bh || {};
function bhNew(id){ const b = bhAll(); if(heartId(id) && !b[id]) b[id] = {n:0, d:dkey(addDays(new Date(), 1)), f:dkey()}; }
function bhSeen(id){ const x = bhAll()[id]; if(!x || x.d > dkey()) return; x.n++; x.d = dkey(addDays(new Date(), BH_STEP[Math.min(x.n, BH_STEP.length - 1)])); }
/* today's returns: the newest first thing in the morning, the others at night; and one from a lesson finished before this began */
function bhPlan(o){ if(o.bh || !A.heart) return o.bh || {m:[], n:[], back:null};
  const b = bhAll(), t = dkey(), due = A.heart.filter(h => b[h.id] && b[h.id].d <= t && h.l !== o.ref).sort((x, y) => b[x.id].n - b[y.id].n || (b[x.id].d < b[y.id].d ? -1 : 1)).map(h => h.id);
  const ord = PG() ? PG().modules.flatMap(m => m.lessons) : [], bk = o.kind === "L" ? ord.find(id => id !== o.ref && lDone(id) && heartOf(id) && !b[heartOf(id).id]) : null;
  const mine = o.kind === "X" ? PG().byId[o.ref].lessons : [];
  o.bh = o.kind === "S" ? {m:[], n:[], back:null} : o.kind === "X" ? {m:[], n:due.filter(id => !mine.includes(id)).slice(0, 3), back:null} : {m:due.slice(0, 2), n:due.slice(2, 5), back:bk ? heartOf(bk).id : null}; save(); return o.bh; }
const heartWords = h => h ? words(h.pts) + words(h.hook) : 0;
function areaTag(h){ const a = BH_AREA[h.area] || BH_AREA.people; return `<span class="bh-a" style="--ac:var(${a[1]})">${a[0]}</span>`; }
function heartHTML(h, mode, label){ if(!h) return ""; const ago = (bhAll()[h.id] || {}).f;
  if(mode === "work") return `<section class="card bh-x prose" style="--ac:var(${(BH_AREA[h.area] || BH_AREA.people)[1]})"><div class="kicker">${esc(label || "By heart, at work")}</div><h2>${inline(h.xh)}</h2>${md(h.x)}<p class="tiny muted bh-src">${inline("**To know by heart:** " + h.t + ". " + (h.src ? "*" + h.src + "*" : ""))}</p></section>`;
  const again = mode === "again";
  return `<section class="card bh" style="--ac:var(${(BH_AREA[h.area] || BH_AREA.people)[1]})"><div class="bh-top"><div class="kicker">${esc(label || "By heart today")}</div>${areaTag(h)}</div><h2>${inline(h.t)}</h2>${again ? `<p class="bh-say">Say it to yourself first. Then read on.</p>` : ""}<div class="bh-pts prose"${again ? " data-veil" : ""}>${md(h.pts)}</div><p class="bh-hook"${again ? " data-veil" : ""}>${inline(h.hook)}</p>${again && ago && ago !== dkey() ? `<p class="tiny muted bh-src">First learned ${new Date(ago + "T12:00").toLocaleDateString("en-GB", {day:"numeric", month:"long"})}, from <i>${esc((A.lessons[h.l] || {}).title || "")}</i>.</p>` : ""}</section>`; }
/* the answer comes up as you scroll to it: a moment to remember, with nothing to press */
function bindVeil(root){ const el = $$("[data-veil]", root), fg = $$(".fig svg", root); if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  el.forEach(x => { x.classList.add("veil"); $$("li,p,tr", x).forEach((k, i) => k.style.setProperty("--i", Math.min(i, 12))); });
  if(el.length){ const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting || e.boundingClientRect.top < 0){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -34% 0px"}); el.forEach(x => io.observe(x)); }
  fg.forEach(v => { v.classList.add("fx"); [...v.children].filter(k => !/^(defs|title|style)$/.test(k.tagName)).forEach((k, i, a) => k.style.setProperty("--i", (i / a.length).toFixed(3))); });
  if(fg.length){ const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting || e.boundingClientRect.top < 0){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -18% 0px"}); fg.forEach(x => io.observe(x)); } }
function bindRich(root){ bindVeil(root); if(A.s3Mount) A.s3Mount(root); }
function figHTML(id){ const f = (A.figs || {})[id]; return f ? `<figure class="fig"><div class="fig-b" role="img" aria-label="${esc(f.alt)}">${f.svg}</div><figcaption>${inline(f.cap)}</figcaption></figure>` : ""; }
function cardsHTML(list, label, note){ if(!list.length) return ""; return `<section class="card mem"><div class="kicker">${esc(label)}</div>${note ? `<p class="small muted" style="margin:2px 0 6px">${note}</p>` : ""}${list.map(c => recallHTML(c.id, c.q, c.a, c.src)).join("")}</section>`; }
function lessonCards(id, n){ const l = A.lessons[id]; return l && l.mem ? l.mem.cards.slice(0, n || 9).map((c, i) => ({id:`L:${id}:${i}`, q:c[0], a:c[1], src:esc(l.title)})) : []; }
function prevLesson(){ const log = (S.ofLog || []).filter(x => x.kind === "L"); return log.length ? log[log.length - 1].ref : null; }
function ofFinish(k, btn, stay){
  const o = S.of; if(!o || o.slots[k]) return; const first = !o.slots.m && !o.slots.d && !o.slots.n;
  o.slots[k] = true; if(first) bumpStreak();
  { const B = bhPlan(o), h = o.kind === "L" ? heartOf(o.ref) : null; if(h) bhNew(h.id); (B[k] || []).forEach(bhSeen); if(k === "n" && B.back) bhNew(B.back); if(k === "d" && o.kind !== "L") heartSet(o).forEach(x => { bhNew(x.id); bhSeen(x.id); }); }
  if(k === "n" && o.kind === "L") completeLesson(o.ref);
  if(k === "n" && o.kind === "X"){ S.revs = S.revs || {}; S.revs[o.ref] = dkey(); }
  const all = ofDone(o); if(all){ S.ofLog = S.ofLog || []; S.ofLog.push({date:dkey(), kind:o.kind, ref:o.ref}); }
  save(); award(40, "office", btn); sfx("good");
  const s = SLOTS.find(x => x.k === k);
  if(all){ setTimeout(() => { award(30, "day"); confetti(); celebrate("Day complete", `Day ${S.ofLog.length} of your degree`, o.kind === "L" ? `“${A.lessons[o.ref].title}” is done. Sleep now does part of the work: tomorrow's morning reading begins by recalling it.` : o.kind === "X" ? "Module complete. The next one begins tomorrow." : "A Lord's Day of rest and review. Tomorrow the course continues.", achSVG(true, 64)); const mod = ofMod(o); if(o.kind === "L" && mod && examReady(mod)) setTimeout(() => toast(`All ${mod.code} lessons done: tomorrow is ${QZ() ? "exam" : "review"} day`), 600); }, 500); }
  else toast(`${s.name} reading done · ${SLOTS[SLOTS.indexOf(s) + 1].name.toLowerCase()} reading is next`);
  if(!stay) setTimeout(() => { location.hash = "#today"; }, all ? 300 : 650);
}
/* what belongs to a review day or a Sunday */
function heartSet(o){ const ids = o.kind === "X" ? PG().byId[o.ref].lessons : (S.ofLog || []).filter(x => x.kind === "L").slice(-6).map(x => x.ref); return ids.map(heartOf).filter(Boolean); }
window.officeHook = (kind, id) => { const o = S.of; if(!o || ofDone(o)) return;
  if(kind === "read" && o.kind === "S" && o.ref === id && !o.slots.m){ o.slots.m = true; bumpStreak(); save(); toast("Morning reading done"); }
  if(kind === "exam" && o.kind === "X" && o.ref === id && o.slots.d && !o.slots.n) setTimeout(() => ofFinish("n", $("#qres"), true), 1200); };

VIEWS.today = () => {
  const L = liturgical(), now = new Date(), ds = now.toLocaleDateString("en-GB", {weekday:"long", day:"numeric", month:"long"});
  const o = office(), cur = slotNow(), st = streakNow(), d = degreeStats(), due = srsDue().length;
  if(!o) return {title:"Today", html:`<div><div class="small muted">${esc(ds)} · ${esc(L.label)}</div><h1>${greeting()}</h1></div><section class="card"><div class="kicker">Complete</div><h2>You have finished the whole course</h2><p>Every lesson read and every module complete. Keep your memory fresh with <a href="#review">review</a>, or return to the <a href="#readings">seasonal readings</a>.</p><a class="btn" href="#transcript">See your transcript</a></section>`};
  const mod = ofMod(o), all = ofDone(o), carried = o.date !== dkey();
  const nx = all ? nextItem() : null, items = planItems(), pos = items.filter(itemDone).length;
  const kick = o.kind === "S" ? "The Lord's Day · rest and review" : o.kind === "X" ? `${esc(mod.code)} · ${!QZ() ? "review day" : exOf(mod) && exOf(mod).n && exOf(mod).at !== o.date ? "resit day" : "exam day"}` : `${esc(mod.code)} · lesson ${mod.lessons.indexOf(o.ref) + 1} of ${mod.lessons.length}`;
  return {title:"Today", html:`
<div><div class="small muted">${esc(ds)} · ${esc(L.label)}</div><h1>${greeting()}</h1></div>
<section class="card office" style="--mc:${mod ? mod.color : "var(--season)"}">
<div class="of-head"><div class="kicker">Day ${ofDay()}${carried ? " · carried over" : ""} · ${kick}</div>
<div class="ser of-title">${esc(ofTitle(o))}</div>
${o.kind === "L" ? `<p class="small muted" style="margin:4px 0 0"><span class="ref">${stLinks(esc(A.lessons[o.ref].refs))}</span></p>` : ""}</div>
<ol class="clean slots">${SLOTS.map(s => { const state = slotState(o, s.k), now = !all && state === "open"; return `<li class="slot s-${state}${now ? " s-now" : ""}">${state === "wait" ? `<div class="slot-a" aria-disabled="true">` : `<a class="slot-a" href="#office/${s.k}">`}
<span class="slot-ic">${state === "done" ? OK_IC : SLOT_IC[s.k]}</span>
<span class="grow"><span class="slot-n">${s.name} <span class="muted">· ${s.hour} · ${times()[s.k]}</span>${now ? `<span class="slot-badge">${s.k === cur ? "Now" : "Next"}</span>` : ""}</span><span class="slot-t">${esc(s.verb)}</span><span class="slot-s">${state === "done" ? "Done" : state === "wait" ? `After the ${SLOTS[SLOTS.indexOf(s) - 1].name.toLowerCase()} reading` : esc(s.desc)} · ${slotMins(o, s.k)} min</span></span>
${state === "wait" ? "" : I.chev}${state === "wait" ? "</div>" : "</a>"}</li>`; }).join("")}</ol>
${all ? `<div class="of-done"><b>Today's readings are complete.</b> ${nx ? `Tomorrow: ${esc(nx.kind === "L" ? A.lessons[nx.ref].title : nx.m.code + (QZ() ? " exam day" : " review day"))}${new Date(addDays(now, 1)).getDay() === 0 ? " (after the Lord's Day)" : ""}.` : ""} Rest well: sleeping between study sessions strengthens what you learned.</div>` : ""}
</section>
<div class="grid3">
<div class="stat card" style="padding:12px"><b>${st}</b><span>day streak${S.streak.best ? ` · best ${S.streak.best}` : ""}</span></div>
<a class="stat card" style="padding:12px;text-decoration:none;color:inherit" href="#plan"><b>${pos}/${items.length}</b><span>course steps</span></a>
<a class="stat card" style="padding:12px;text-decoration:none;color:inherit" href="#academy"><b>${d.cr}</b><span>of ${d.tot} credits</span></a>
</div>
<section class="season-band"><div class="kicker">${esc(L.season.name)}</div><div class="ser" style="font-size:20px;margin-top:2px;line-height:1.25">${esc(L.season.theme)}</div><div class="small" style="opacity:.9;margin-top:2px">${esc(L.season.blurb)}</div></section>
<a class="tile" href="#plan"><div class="row small"><span class="kicker">Your plan</span><span class="muted">${esc(finishText())}</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.round(100 * pos / items.length)}%"></i></div><p class="small muted" style="margin:8px 0 0">One lesson a day in three readings, a review day after each module, and a Lord's Day of rest each Sunday.</p></a>
${due > 8 ? `<p class="small muted" style="margin:0;text-align:center">${due} memory cards are waiting. Tonight's reading reviews the most urgent; <a href="#review">review more</a> if you like.</p>` : ""}
<nav class="card more" aria-label="More"><div class="kicker">Beyond the readings</div><div class="chips" style="margin-top:6px"><a class="chip" href="#academy">Degree</a><a class="chip" href="#review">Review</a><a class="chip" href="#readings">Seasonal readings</a><a class="chip" href="#series">Weekly series</a><a class="chip" href="#journey">Your journey</a><a class="chip" href="#map">World map</a><a class="chip" href="#arena">Boss arena</a><a class="chip" href="#glossary">Glossary</a><a class="chip" href="#questions">Life's questions</a></div></nav>
<p class="tiny muted" style="text-align:center">Anima is education, not therapy or diagnosis. <a href="#about">About Anima</a></p>`};
};
function finishText(){ const left = planItems().filter(it => !itemDone(it)).length; if(!left) return "Course complete";
  let d = new Date(), n = left; if(S.of && ofDone(S.of) && S.of.date === dkey()) d = addDays(d, 1); while(n > 0){ if(d.getDay() !== 0) n--; if(n > 0) d = addDays(d, 1); }
  return `${left} days to go · finish about ${d.toLocaleDateString("en-GB", {day:"numeric", month:"short", year:"numeric"})}`; }

VIEWS.office = k => {
  const o = office(), s = SLOTS.find(x => x.k === k); if(!o || !s) return VIEWS.today();
  const state = slotState(o, k); if(state === "wait") return VIEWS.today();
  bind3(); const mod = ofMod(o), done = state === "done", seen = new Set(), BP = bhPlan(o), back = BP.back && heartId(BP.back);
  const head = `<a class="small" href="#today">← Today</a><div class="kicker of-k">${SLOT_IC[k]}${s.name} reading · ${s.hour} · Day ${ofDay()}${mod ? " · " + esc(mod.code) : ""} · ${slotMins(o, k)} min</div><h1>${esc(ofTitle(o))}</h1>`;
  const foot = done ? `<div class="chips"><span class="btn" aria-disabled="true">${s.name} reading done ✓</span><a class="btn ghost" href="#today">Back to Today</a></div>` : `<button class="btn of-fin" type="button" id="ofFin">Finish the ${s.name.toLowerCase()} reading</button>`;
  let body = "", after = null;
  if(o.kind === "L"){
    const l = A.lessons[o.ref], p = lessonParts(l), ctx = ((l.refs || "").match(/ST (I-II|II-II|III|I)\b/) || [])[1];
    if(k === "m"){ const pv = prevLesson(), warm = pv ? lessonCards(pv, 2) : []; warm.forEach(c => seen.add(c.id));
      body = `${warm.length ? cardsHTML(warm, "Warm-up · recall yesterday", "Before reading anything new, try to recall yesterday's lesson. Retrieval after a night's sleep is one of the strongest ways to make learning last.") : ""}
${BP.m.map(id => heartHTML(heartId(id), "again", "By heart · back again")).join("")}
${outcomesHTML(l)}<p class="small muted" style="margin:0">Read slowly. The lesson continues at midday; tonight you'll see it through St Thomas's eyes.</p>${p.learn.map(x => secHTML(x, ctx)).join("")}${heartHTML(heartOf(l.id), "new")}${termsHTML(l)}`; }
    else if(k === "d"){
      body = `${p.more.concat(p.ap).map(x => secHTML(x, ctx)).join("")}
${heartHTML(heartOf(l.id), "work")}
<section class="card"><div class="kicker">In your own words</div><p class="small muted" style="margin:2px 0 8px">If you like, write the main idea in two or three sentences, as you would explain it to a friend. It stays on this device.</p><label class="vh" for="selfx">Your explanation</label><textarea id="selfx" class="ta" rows="3" placeholder="The main idea is…">${esc((S.notes || {})[l.id] || "")}</textarea></section>
${QZ() && l.quiz.length ? `<section class="card quiz" aria-labelledby="qh"><h2 id="qh" style="font-size:21px">Test yourself</h2><p class="small muted" style="margin-top:2px">${l.quiz.length} optional questions on today's lesson.</p>
<form id="quiz">${l.quiz.map((q, qi) => `<fieldset><legend>${qi + 1}. ${inline(q.q)}</legend>${optsHTML(q, qi, l.id + ":" + qi)}<p class="why" id="why${qi}" hidden></p></fieldset>`).join("")}
<button class="btn" type="submit">Check answers</button></form><p id="qres" role="status" style="font-weight:700"></p></section>` : ""}`;
      after = root => { const ta = $("#selfx", root); ta.oninput = () => { S.notes = S.notes || {}; S.notes[l.id] = ta.value; save(); };
        if($("#quiz", root)) $("#quiz", root).onsubmit = e => { e.preventDefault(); const {score, answered} = gradeQuiz(root, l.quiz);
          if(answered < l.quiz.length){ $("#qres", root).textContent = "Answer every question first."; return; }
          const prev = S.lessons[l.id] || {}; S.lessons[l.id] = Object.assign(prev, {score: Math.max(prev.score || 0, score), at:dkey()}); save(); G(); S.gs.correct += score;
          const pass = score >= Math.ceil(l.quiz.length * 0.6);
          $("#qres", root).textContent = `You scored ${score} of ${l.quiz.length}. ` + (pass ? "Well done." : "Read the explanations above; tonight's reading will help it settle."); sfx(pass ? "good" : "bad"); }; }; }
    else { const due = srsDue().filter(c => !c.id.startsWith(`L:${l.id}:`)).slice(0, 6).map(c => ({id:c.id, q:c.q, a:c.a, src:esc(c.title)}));
      const ex = EXAMEN[(ofDay() - 1) % EXAMEN.length];
      body = `${p.th.length ? p.th.map(x => secHTML(x, ctx)).join("") : `<section class="card th prose"><div class="kicker">The Thomistic lens</div><p>Look back at today's reading and ask: what does this show about the human person as St Thomas understood him, a unity of body and soul, with intellect, will and passions ordered to the good?</p></section>`}
${theoHTML(l, ctx)}
${l.mem ? `<section class="card mem"><div class="kicker">Remember this</div><dl class="keys">${l.mem.keys.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl><p class="small muted" style="margin:8px 0 0">Today's recall cards join your deck tonight and return tomorrow morning, then at growing intervals.</p></section>` : ""}
${heartHTML(heartOf(l.id), "again", "By heart · today's, once more")}
${BP.n.map(id => heartHTML(heartId(id), "again", "By heart · back again")).join("")}
${back ? heartHTML(back, "new", "By heart · from an earlier lesson") + heartHTML(back, "work") : ""}
${cardsHTML(due, "Review · before you sleep", "Cards from earlier lessons that are due. A minute of honest recall now protects weeks of learning.")}
<section class="card pr"><div class="kicker">Examen</div><p class="ser" style="font-size:19px;margin:4px 0 0">${esc(ex)}</p></section>
${l.sources ? `<details class="card"><summary class="kicker" style="cursor:pointer">Sources</summary><div class="small">${md(l.sources)}</div></details>` : ""}`; }
  } else if(o.kind === "X"){
    const m = PG().byId[o.ref], e = exOf(m);
    if(k === "m") body = `<p class="muted" style="margin:0">Today you consolidate ${esc(m.code)} ${esc(m.title)}. Read the key ideas of every lesson, then try to say each one aloud without looking.</p>${m.lessons.map(id => { const l = A.lessons[id]; return `<section class="card mem"><div class="kicker">${esc(l.title)}</div>${l.mem ? `<dl class="keys">${l.mem.keys.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>` : ""}</section>`; }).join("")}`;
    else if(k === "d"){ const pool = shuf(m.lessons.flatMap(id => lessonCards(id)), m.id + ":" + dkey()).slice(0, 8); const sc = modScenes(m); body = `<p class="muted" style="margin:0">Everything from ${esc(m.code)} that belongs in your head and not in a book. Say each one first, then read on.</p>${heartSet(o).map(h => heartHTML(h, "again", "By heart · " + m.code)).join("")}${sc.length ? `<p class="muted" style="margin:0">And the module's pictures, once more.</p>${sc.map(id => A.s3HTML(id)).join("")}` : ""}${cardsHTML(pool, "Mixed recall")}`; }
    else if(!QZ()) body = `<p class="muted" style="margin:0">Tonight, choose one of these and read it in the original. Tap a reference to open the article.</p><section class="card th"><div class="kicker">Read it yourself</div><ul class="clean rv">${m.lessons.map(id => { const l = A.lessons[id], t = l.theo && l.theo.read ? l.theo.read : l.refs; return `<li><b>${esc(l.title)}</b><span class="small">${stLinks(esc(t || ""))}</span></li>`; }).join("")}</ul></section><section class="card pr"><div class="kicker">Examen</div><p class="ser" style="font-size:19px;margin:4px 0 0">Which idea in this module most changed how you see the human person? Give thanks for it, and ask for the grace to live it.</p></section>${BP.n.map(id => heartHTML(heartId(id), "again", "By heart · back again")).join("")}`;
    else { const ready = examReady(m); body = `<section class="card exam-card"><div class="kicker">Module exam</div><h2 style="font-size:20px">${PG().examSize} questions from across ${esc(m.code)}</h2><p class="small muted">Pass mark ${PG().examPass}%. ${e && e.n ? `Best so far ${e.best}%.` : ""} Finishing the exam completes tonight's reading. If you don't pass, tomorrow becomes a resit day.</p>${ready ? `<a class="btn" href="#exam/${m.id}">Start the exam</a>` : `<p>The exam opens once ${m.prereq.length ? "the prerequisites are passed and " : ""}every lesson is complete.</p>`}</section>`;
      after = root => { const f = $("#ofFin", root); if(f){ f.textContent = e && e.at === dkey() ? "Finish the night reading" : "Take the exam to finish"; f.disabled = !(e && e.at === dkey()); } }; }
  } else {
    const r = A.readings.find(x => x.id === o.ref);
    if(k === "m") body = r ? `<p class="muted" style="margin:0">On Sundays the course rests. The morning reading is from the Church's season: ${esc(SEASONS[r.season].name)}.</p><a class="tile" href="#reading/${r.id}"><div class="kicker" style="color:var(--brand)">Seasonal reading · ${r.mins} min</div><div class="ser" style="font-size:22px;font-weight:600;margin-top:4px">${esc(r.title)}</div><p class="small muted" style="margin:6px 0 0">${esc(r.hook)}</p><span class="btn" style="margin-top:12px;width:100%">${S.read[r.id] ? "Read again" : "Open the reading"}</span></a><p class="small muted" style="margin:0">Mark it as read at the end and this reading is complete.</p>` : "";
    else if(k === "d"){ const week = (S.ofLog || []).filter(x => x.kind === "L").slice(-6).map(x => x.ref), pool = shuf(week.flatMap(id => lessonCards(id)), "wk" + dkey()).slice(0, 8);
      body = `${heartSet(o).length ? `<p class="muted" style="margin:0">What you learned by heart this week. Say each one first, then read on.</p>${heartSet(o).map(h => heartHTML(h, "again", "By heart · this week")).join("")}` : ""}<p class="muted" style="margin:0">Recall from this week's lessons, mixed together. Mixing topics is harder, and that is why it works.</p>${pool.length ? cardsHTML(pool, "This week") : `<section class="card"><p style="margin:0">Your first week's cards will appear here next Sunday.</p></section>`}`; }
    else { const week = (S.ofLog || []).filter(x => x.kind === "L").slice(-6).map(x => A.lessons[x.ref]);
      body = `${week.length ? `<section class="card"><div class="kicker">This week you learned</div><ul>${week.map(l => `<li><a href="#lesson/${l.id}">${esc(l.title)}</a></li>`).join("")}</ul></section>` : ""}
<section class="card pr"><div class="kicker">Sunday examen</div><p class="ser" style="font-size:19px;margin:4px 0 0">Looking back over the week: which idea changed how you see yourself or others? Offer the week to God, and ask for the grace to keep learning well.</p></section>`; }
    if(k === "m") after = root => { const f = $("#ofFin", root); if(f && !S.read[o.ref]){ f.textContent = "Mark the reading as read to finish"; f.disabled = true; } };
  }
  return {title:`${s.name} reading`, html:`${head}${body}${foot}`, after: root => { bindRecall(root); bindRich(root); if(after) after(root); const f = $("#ofFin", root); if(f) f.onclick = () => { if(!f.disabled) ofFinish(k, f); }; }};
};

VIEWS.plan = () => {
  const items = planItems(), t = times(), log = S.ofLog || [];
  let d = new Date(); if(S.of && ofDone(S.of) && S.of.date === dkey()) d = addDays(d, 1);
  const est = new Map(); items.filter(it => !itemDone(it)).forEach(it => { if(d.getDay() === 0) d = addDays(d, 1); est.set(it, d); d = addDays(d, 1); });
  const fmt = x => x.toLocaleDateString("en-GB", {weekday:"short", day:"numeric", month:"short"});
  const cur = S.of && !ofDone(S.of) ? S.of : null;
  return {title:"Plan", html:`<h1>Your plan</h1><p class="muted" style="margin:0">Every lesson in the degree, one per day, each in three readings. A day only moves on when its three readings are done, so a missed day costs nothing but the streak. Sundays are for rest and review.</p>
<section class="card set"><h2 style="font-size:20px">Reading times</h2><p class="small muted" style="margin:2px 0 8px">Today highlights the reading that fits the time of day.</p>
${SLOTS.map(s => `<div class="set-row"><span><b>${s.name}</b><span class="tiny muted">${s.hour} · ${esc(s.verb)}</span></span><input class="tm" type="time" data-time="${s.k}" value="${t[s.k]}" aria-label="${s.name} reading time"></div>`).join("")}
<button class="btn ghost small" type="button" id="ics3" style="margin-top:12px">Add daily reminders to my calendar</button></section>
<section class="card"><h2 style="font-size:20px">Progress</h2><p class="small muted" style="margin:2px 0 0">${esc(finishText())}</p><div class="bar" style="margin-top:8px"><i style="width:${Math.round(100 * items.filter(itemDone).length / items.length)}%"></i></div><p class="small" style="margin:8px 0 0">${log.length} day${log.length === 1 ? "" : "s"} of readings completed${log.filter(x => x.kind === "S").length ? `, including ${log.filter(x => x.kind === "S").length} Lord's Day${log.filter(x => x.kind === "S").length > 1 ? "s" : ""}` : ""}.</p></section>
${PG().years.map(y => `<section class="card"><h2 style="font-size:19px">${esc(y.title)} · ${esc(y.sub)}</h2>${y.modules.map(m => `<h3 class="pl-m" style="--mc:${m.color}">${esc(m.code)} ${esc(m.title)}</h3><ol class="clean pl">${items.filter(it => it.m === m).map(it => { const dn = itemDone(it), isCur = cur && cur.ref === it.ref && cur.kind === it.kind, e = est.get(it); return `<li class="${dn ? "dn" : ""}${isCur ? " cur" : ""}"><a href="${it.kind === "L" ? "#lesson/" + it.ref : "#module/" + m.id}">${dn ? I.done : isCur ? I.half : I.todo}<span class="grow"><span class="t">${esc(it.kind === "L" ? A.lessons[it.ref].title : QZ() ? "Exam day" : "Review day")}</span><span class="s">${dn ? "Done" : isCur ? "Today" : e ? fmt(e) : ""}</span></span></a></li>`; }).join("")}</ol>`).join("")}</section>`).join("")}`,
  after: root => {
    $$("[data-time]", root).forEach(i => i.onchange = () => { if(!i.value) return; times()[i.dataset.time] = i.value; save(); toast("Reading time saved"); });
    $("#ics3", root).onclick = () => icsDaily(); }};
};
function icsDaily(){
  const t = times(), f = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0") + "T" + String(x.getHours()).padStart(2, "0") + String(x.getMinutes()).padStart(2, "0") + "00";
  const ev = SLOTS.map((s, i) => { const [h, m] = t[s.k].split(":").map(Number), d = new Date(); d.setHours(h, m, 0, 0); const e = new Date(d.getTime() + 15 * 60000);
    return ["BEGIN:VEVENT", `UID:anima-${s.k}-${Date.now()}-${i}@anima`, "DTSTAMP:" + f(new Date()), "DTSTART:" + f(d), "DTEND:" + f(e), "RRULE:FREQ=DAILY", `SUMMARY:Anima · ${s.name} reading`, `DESCRIPTION:${s.hour}: ${s.desc}.`, "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", `DESCRIPTION:Anima · ${s.name} reading`, "END:VALARM", "END:VEVENT"].join("\r\n"); });
  dl(new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Anima//EN", ...ev, "END:VCALENDAR"].join("\r\n")], {type:"text/calendar"}), "anima-daily-readings.ics"); toast("Open the file to add three daily reminders");
}
NEEDS.today = ["readings","academy","terms","heart","three"]; NEEDS.office = ["readings","academy","terms","heart","three"]; NEEDS.heart = ["academy","heart"]; NEEDS.lesson = [...new Set([...(NEEDS.lesson || []), "heart", "three"])];
VIEWS.heart = () => { const b = bhAll(), H = A.heart || [], by = {}; H.forEach(h => (by[h.area] = by[h.area] || []).push(h));
  return {title:"By heart", html:`<a class="small" href="#today">← Today</a><h1>By heart</h1><p class="muted" style="margin:0">${H.length} things that a clinical psychologist should be able to say without opening a book. One comes with each day's reading, and then comes back by itself after 1, 3, 7, 16, 35, 75 and 150 days. You've met ${H.filter(h => b[h.id]).length} so far.</p>${Object.keys(BH_AREA).filter(a => by[a]).map(a => `<section class="card"><h2 style="font-size:20px">${BH_AREA[a][0]}</h2><ul class="clean bh-l">${by[a].map(h => `<li${b[h.id] ? ' class="dn"' : ""}><a href="#lesson/${h.l}"><b>${esc(h.t)}</b><span class="small muted">${inline(h.hook)}</span></a></li>`).join("")}</ul></section>`).join("")}`}; }; NEEDS.plan = ["readings","academy"];

NEEDS.map = ["readings"]; NEEDS.arena = ["readings"]; NEEDS.boss = ["readings"]; NEEDS.journey = ["readings","academy"];

shell(); applySeason();
addEventListener("hashchange", route);
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if(!S.theme) applyTheme(); });
route();
try{ if("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", () => { const had = !!navigator.serviceWorker.controller; let done = false; navigator.serviceWorker.addEventListener("controllerchange", () => { if(had && !done){ done = true; location.reload(); } }); navigator.serviceWorker.register("sw.js", {updateViaCache:"none"}).then(r => r.update()).catch(() => {}); document.addEventListener("visibilitychange", () => { if(document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then(r => r && r.update()); }); }); }catch(e){}
