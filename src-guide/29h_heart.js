// ---------- Heart to heart: the Fathers on the spiritual life (Mass page card) ----------
// Content lives in the lazy pack "heart" (80i_*.js), registered with addHeart({iso:{...}}).
const HEART={};function addHeart(o){Object.assign(HEART,o);}
const HEART_IDX={"2026-12-21":["He comes leaping over the mountains","Augustine, Bernard and Ambrose on being sought by God"],
 "2026-12-22":["The tears that God did not despise","Monica, Augustine and Bede on prayer, grief and giving back"],
 "2026-12-25":["No one is kept from this joy", "For the glad, the tired and the grieving on Christmas Day"],
 "2026-12-26":["Lay not this sin to their charge", "On the wound someone gave you, and how forgiveness begins"],
 "2026-12-27":["For the family you have", "On marriage, on waiting, and on the home you long for"],
 "2026-12-28":["Rachel would not be comforted", "On the death of a child, and on tears God does not explain away"],
 "2026-12-29":["Now let your servant go in peace", "On a long wait, a restless heart, and not being afraid to die"],
 "2026-12-30":["The ring and the face", "On loving God’s gifts more than God, and on the long years of a widow"],
 "2026-12-31":["Gather me together", "On a year that has gone, and the pieces of a life"],
 "2027-01-01":["She kept all these words in her heart", "On having a mother, on longing to be one, and on what we cannot yet understand"],
 "2027-01-02":["One soul in two bodies", "On friendship: finding it, wounding it, and losing a friend"],
 "2027-01-03":["They saw but a star, and they went", "On setting out for God when you have very little to go on"],
 "2027-01-04":["Why not now?", "For anyone who has been saying “tomorrow” for a long time"],
 "2027-01-05":["You give them to eat", "On being hungry, and on a love that starts before ours does"],
 "2027-01-06":["It is I, fear ye not", "On fear, and on the one who comes in the middle of the night"],
 "2027-01-07":["Deliverance to the captives", "On the habit you cannot break, and the love that makes us beautiful"],
 "2027-01-08":["He touched him", "On shame, and the hand that is not afraid of you"],
 "2027-01-09":["He must increase", "On growing smaller, being overtaken, and letting go without bitterness"],
 "2027-01-10":["You are my beloved", "On your baptism, and the voice that spoke before you had done anything"],
 // from here on: Sundays and feasts
 "2027-01-17":["Someone is calling your name", "On hearing God when you do not yet know his voice"],
 "2027-01-24":["The second time", "For anyone who once ran away from God"],
 "2027-01-31":["Pulled in pieces", "On the anxious, divided heart, and the voice that makes it quiet"],
 "2027-02-02":["Arms that can let go", "On holding the people we love, and handing them to God"],
 "2027-02-07":["The long nights", "For those who are ill, sleepless, or tired of living like this"],
 "2027-02-10":["Remember that you are dust", "Ash Wednesday: on coming back with nothing in your hands"]};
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
