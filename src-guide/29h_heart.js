// ---------- Heart to heart: the Fathers on the spiritual life (Mass page card) ----------
// Content lives in the lazy pack "heart" (80i_*.js), registered with addHeart({iso:{...}}).
const HEART={};function addHeart(o){Object.assign(HEART,o);}
const HEART_IDX={"2026-12-21":["He comes leaping over the mountains","Augustine, Bernard and Ambrose on being sought by God"],
 "2026-12-22":["The tears that God did not despise","Monica, Augustine and Bede on prayer, grief and giving back"]};
function heartHas(iso){return !!HEART_IDX[iso];}
function heartHTML(d){
  const P=a=>(a||[]).map(x=>`<p>${x}</p>`).join("");
  return `<div class="hh">
   <header class="hh-hd"><div class="hh-orn" aria-hidden="true">♥</div><h3>${esc(d.t)}</h3><p class="hh-sub">${esc(d.sub)}</p></header>
   <div class="hh-open">${P(d.open)}</div>
   ${d.v.map((v,i)=>`<article class="hh-v">
     <div class="hh-who">${v.img?`<img src="${v.img}" alt="${esc(v.who)}" loading="lazy">`:`<span class="hh-mono" aria-hidden="true">${esc(v.who.replace(/^St\s+/,"")[0])}</span>`}
       <div><b>${esc(v.who)}</b><span>${esc(v.dates||"")}</span></div></div>
     ${(v.q||[]).map(q=>`<blockquote class="hh-q">${esc(q)}</blockquote>`).join("")}
     ${v.q&&v.q.length?`<p class="hh-src">${esc(v.src)}${v.ok?` · <span class="hh-ok" title="Checked word for word against this translation">word for word</span>`:""}</p>`:`<p class="hh-src">${esc(v.src)} · <span class="hh-sum">what he says, in summary</span></p>`}
     ${v.cap?`<p class="hh-cap">${esc(v.cap)}</p>`:""}
     <div class="hh-say">${P(v.say)}</div>
   </article>${i<d.v.length-1?`<div class="hh-sep" aria-hidden="true">✦</div>`:""}`).join("")}
   <section class="hh-pray"><span>Pray</span><p>${esc(d.pray)}</p></section>
   <section class="hh-sit"><span>Sit with this</span><ul>${d.sit.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
   <p class="hh-carry">${esc(d.carry)}</p>
  </div>`;}
function heartFill(host,iso){
  if(host._done)return;const go=()=>{if(!HEART[iso]){host.innerHTML=`<p class="muted">Couldn't open this today. Check your connection.</p>`;return;}host.innerHTML=heartHTML(HEART[iso]);host._done=1;};
  if(HEART[iso])return go();
  (typeof packLoad==="function"?packLoad(["heart"]):Promise.resolve()).then(go).catch(go);}
