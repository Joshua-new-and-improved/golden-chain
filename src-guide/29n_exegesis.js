// ---------- Deep daily exegesis ("the study folio") ----------
// Content lives in the lazy "exg" pack (80*_exg_*.js, each calling addExg). EXG_IDX (29n0) lists the dates so the
// Mass page can title the card before the pack loads.
// Schema per date: {th,d,thread[],rd:[{k,ref,sum,resp?,set[],out[[range,label]],cm[[verses,head,text]],w[[word,orig,translit,sense]],
//   fa[[who,source,text,q?]],hq[[question,answer]]}],s4:{f,l,a,m,n},ccc[[num,text]],lectio[],act}
const EXG={};function addExg(o){Object.assign(EXG,o);}
function exgHas(iso){return typeof EXG_IDX!=="undefined"&&!!EXG_IDX[iso];}
// inline markup allowed in content: <i>, <b>, <em>; everything else escaped
function exR(s){return esc(String(s||"")).replace(/&lt;(\/?)(i|b|em)&gt;/g,"<$1$2>");}
const EX_KIND=k=>/gospel/i.test(k)?"gospel":/psalm|canticle|respons/i.test(k)?"psalm":/second/i.test(k)?"second":"first";
const EX_ORN={first:"M4 6c3-2 6-2 8 0 2-2 5-2 8 0v12c-3-2-6-2-8 0-2-2-5-2-8 0z",psalm:"M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
 second:"M4 6h16v12H4zM4 6l8 7 8-7",gospel:"M12 3v18M6 8h12"};
function exgHTML(X,e,iso){
  const rd=X.rd||[];
  const words=[X.thread,...rd.map(r=>[r.set,r.cm&&r.cm.map(c=>c[2]),r.hq&&r.hq.map(h=>h[1]),r.fa&&r.fa.map(f=>f[2])])].flat(3).join(" ").split(/\s+/).length;
  const mins=Math.max(5,Math.round(words/200));
  const toc=[["exf-thread","The thread"],...rd.map((r,i)=>["exr-"+i,r.k]),X.s4?["exf-s4","Four senses"]:null,X.ccc?["exf-ccc","Catechism"]:null,["exf-pray","Pray"]].filter(Boolean);
  const P=arr=>(arr||[]).map(p=>`<p>${exR(p)}</p>`).join("");
  const reading=(r,i)=>{const kd=EX_KIND(r.k);return `<section class="exf-rd exf-${kd}" id="exr-${i}">
   <div class="exf-rh"><svg class="exf-orn" viewBox="0 0 24 24" aria-hidden="true"><path d="${EX_ORN[kd]}"/></svg><div><div class="exf-rk">${esc(r.k)}</div><h3>${esc(r.ref)}</h3>${r.sum?`<p class="exf-sum">${exR(r.sum)}</p>`:""}</div></div>
   ${r.resp?`<div class="exf-resp"><span>Refrain · Douay-Rheims</span>${exR(r.resp)}</div>`:""}
   ${r.set?`<div class="exf-blk"><h4>Setting</h4>${P(r.set)}</div>`:""}
   ${r.out?`<div class="exf-blk"><h4>Shape of the passage</h4><ol class="exf-out">${r.out.map(([a,b])=>`<li><b>${esc(a)}</b><span>${exR(b)}</span></li>`).join("")}</ol></div>`:""}
   ${r.cm?`<div class="exf-blk"><h4>Verse by verse</h4><div class="exf-vv">${r.cm.map(([v,h,t])=>`<div class="exf-v"><div class="exf-vn">${esc(v)}</div><div class="exf-vt">${h?`<h5>${exR(h)}</h5>`:""}${String(t).split(/\n\n/).map(p=>`<p>${exR(p)}</p>`).join("")}</div></div>`).join("")}</div></div>`:""}
   ${r.w?`<div class="exf-blk"><h4>Words in the original</h4><div class="exf-words">${r.w.map(([en,o,tr,s])=>`<div class="exf-w"><div class="exf-wo" lang="${/[֐-׿]/.test(o)?"he":/[Ͱ-Ͽἀ-῿]/.test(o)?"grc":"la"}">${esc(o)}</div><div class="exf-wt"><i>${esc(tr)}</i> · <b>${esc(en)}</b></div><p>${exR(s)}</p></div>`).join("")}</div></div>`:""}
   ${r.fa?`<div class="exf-blk"><h4>With the Fathers and the Doctors</h4>${r.fa.map(([who,src,t,q])=>`<figure class="exf-fa${q?" q":""}"><div class="exf-fak">${q?"In his words":"What he says"}</div><blockquote>${q?"“"+exR(t)+"”":exR(t)}</blockquote><figcaption><b>${esc(who)}</b> · ${esc(src)}</figcaption></figure>`).join("")}</div>`:""}
   ${r.hq?r.hq.map(([q,a])=>`<details class="exf-hq"><summary><span class="exf-hqk">Often misunderstood</span>${exR(q)}</summary>${String(a).split(/\n\n/).map(p=>`<p>${exR(p)}</p>`).join("")}</details>`).join(""):""}
  </section>`;};
  const S=X.s4;
  return `<article class="exf">
  <header class="exf-h">
   <div class="exf-k">Exegesis · ${esc(e&&e.n||"")}${e&&e.y&&/SUNDAY|SOLEMNITY/.test(e.t)?" · Year "+esc(e.y):""}</div>
   <h2 class="exf-t">${exR(X.th)}</h2>
   ${X.d?`<p class="exf-d">${exR(X.d)}</p>`:""}
   <div class="exf-meta">${mins} minute study · ${rd.length} readings · Douay-Rheims text</div>
   <nav class="exf-toc" aria-label="In this study">${toc.map(([id,l])=>`<a href="#${id}" data-exgo="${id}">${esc(l)}</a>`).join("")}</nav>
  </header>
  <section class="exf-thread" id="exf-thread"><h3>The thread</h3>${P(X.thread)}</section>
  ${rd.map(reading).join("")}
  ${S?`<section class="exf-s4" id="exf-s4"><h3>The four senses</h3>${S.f?`<p class="exf-focus">Focus: <b>${exR(S.f)}</b></p>`:""}<div class="exf-s4g">${[["l","Literal","what happened"],["a","Allegorical","what to believe"],["m","Moral","what to do"],["n","Anagogical","where we are going"]].map(([k,n,h])=>S[k]?`<div class="exf-sn exf-sn-${k}"><div class="exf-snh"><b>${n}</b><span>${h}</span></div><p>${exR(S[k])}</p></div>`:"").join("")}</div></section>`:""}
  ${X.ccc?`<section class="exf-ccc" id="exf-ccc"><h3>In the Catechism</h3><ul>${X.ccc.map(([n,t])=>`<li><span class="exf-cn">CCC ${esc(n)}</span><span>${exR(t)}</span></li>`).join("")}</ul></section>`:""}
  <section class="exf-pray" id="exf-pray"><h3>Pray with it</h3>${X.lectio?`<ol class="exf-lectio">${X.lectio.map(q=>`<li>${exR(q)}</li>`).join("")}</ol>`:""}${X.act?`<div class="exf-act"><span>Today</span>${exR(X.act)}</div>`:""}</section>
  </article>`;
}
function exgBind(host){
  host.querySelectorAll("[data-exgo]").forEach(a=>a.onclick=ev=>{ev.preventDefault();const t=host.querySelector("#"+a.dataset.exgo);t&&t.scrollIntoView({behavior:"smooth",block:"start"});});
}
async function exgFill(host,iso,e){
  if(host.dataset.done)return;
  try{await packLoad([iso>="2027-01-11"?"exg2":"exg"]);}catch(err){host.innerHTML=`<p class="muted">The study could not load. Check your connection and open this card again.</p>`;return;}
  const X=EXG[iso];if(!X){host.innerHTML=`<p class="muted">No study for this day yet.</p>`;return;}
  host.innerHTML=exgHTML(X,e,iso);host.dataset.done="1";exgBind(host);
}
