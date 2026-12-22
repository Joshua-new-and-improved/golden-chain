// ---------- Daily Mass as a stack of cards: exegesis, readings, going deeper, prayers, indulgences, and today's Bible Week day ----------
// renderMass() builds its sections as before; massCards() then moves each section into an expandable card (open state remembered).
const MC_ICON={
 exeg:'<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h5"/>',
 read:'<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
 deep:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 pray:'<path d="M12 3c1.5 2 2 3.3 2 4.5A2 2 0 0 1 12 9.5 2 2 0 0 1 10 7.5C10 6.3 10.5 5 12 3z"/><path d="M8 21v-6l4-4 4 4v6"/>',
 last:'<path d="M5 22h14M7 22V10a5 5 0 0 1 10 0v12"/><path d="M12 13v5M10 15h4"/>',
 ind:'<path d="M12 2 15 8l7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
 acad:'<path d="m12 3 10 5-10 5L2 8z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
 heart:'<path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/>',
 wk:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'};
function mcCard(key,n,label,title,sub,nodes){
  S.mcOpen=S.mcOpen||{};const open=!!S.mcOpen[key];
  const sec=document.createElement("section");sec.className="mc"+(open?" open":"");sec.dataset.mc=key;
  sec.innerHTML=`<button class="mc-h" aria-expanded="${open}"><span class="mc-n">${String(n).padStart(2,"0")}</span><span class="mc-i"><svg viewBox="0 0 24 24" aria-hidden="true">${MC_ICON[key]||MC_ICON.read}</svg></span><span class="mc-t"><span class="label">${esc(label)}</span><strong>${esc(title)}</strong>${sub?`<span class="muted">${esc(sub)}</span>`:""}</span><span class="mc-chev" aria-hidden="true"></span></button><div class="mc-b"${open?"":" hidden"}><div class="mc-in"></div></div>`;
  const inner=sec.querySelector(".mc-in");nodes.filter(Boolean).forEach(x=>inner.appendChild(x));
  sec.querySelector(".mc-h").onclick=()=>mcToggle(sec);
  return sec;
}
function mcToggle(sec,force){const open=force!=null?force:!sec.classList.contains("open");sec.classList.toggle("open",open);sec.querySelector(".mc-h").setAttribute("aria-expanded",open);sec.querySelector(".mc-b").hidden=!open;
  S.mcOpen=S.mcOpen||{};S.mcOpen[sec.dataset.mc]=open;save();if(open&&sec._onopen)sec._onopen();}
function massCards(v,iso,e,note){
  const m=v.querySelector(".mass");if(!m)return;
  const jump=m.querySelector(".mass-jump");if(jump)jump.remove();
  const ex=m.querySelector("#mj-exeg"),deep=m.querySelector("#mj-deep-host"),tr=m.querySelector(".tr-bar"),rd=m.querySelector("#mass-readings"),
        pr=m.querySelector("#mj-prayers"),lt=m.querySelector("#mj-lastthings"),ind=m.querySelector("#mj-indulg"),foot=m.querySelector(".lost");
  const stack=document.createElement("div");stack.className="mc-stack";
  const rk=(e.r||[]).map(r=>(READ_LABEL[r.k]||r.k).replace(/ reading$/,"").replace("Responsorial psalm","Psalm")).join(" · ");
  const gos=(e.r||[]).find(r=>/Gospel/.test(r.k));
  let n=0;const cards=[];
  if(typeof exgHas==="function"&&exgHas(iso)){
    const I=EXG_IDX[iso],host=document.createElement("div");host.className="exg-host";host.innerHTML=`<p class="muted">Opening the study…</p>`;
    if(ex)ex.remove();const c=mcCard("exeg",++n,"Exegesis · the study",I[0],I[1],[host]);c._onopen=()=>exgFill(host,iso,e);if(c.classList.contains("open"))exgFill(host,iso,e);cards.push(c);
  }else if(ex)cards.push(mcCard("exeg",++n,"Exegesis",note?note.t:"The readings explained",note?note.o.split(/(?<=\.)\s/)[0]:"",[ex]));
  cards.push(mcCard("read",++n,"The Mass readings",gos?`Gospel: ${gos.ref}`:"Today's readings",rk,[tr,rd]));
  if(deep)cards.push(mcCard("deep",++n,"Going deeper","Context, meaning and the four senses","The books behind today's readings, and their spiritual senses",[deep]));
  if(typeof heartHas==="function"&&heartHas(iso)){const H=HEART_IDX[iso],hh=document.createElement("div");hh.className="hh-host";hh.innerHTML=`<p class="muted">Opening…</p>`;
    const c=mcCard("heart",++n,"Heart to heart · the Fathers",H[0],H[1],[hh]);c._onopen=()=>heartFill(hh,iso);if(c.classList.contains("open"))heartFill(hh,iso);cards.push(c);}
  if(pr){const h=pr.querySelector("h2");cards.push(mcCard("pray",++n,"Prayer for today",h?h.textContent:"Prayer for today","A saint's prayer, with an intercession",[pr]));}
  if(lt)cards.push(mcCard("last",++n,"Every day","Prayer before death and judgment","With a short examen for tonight",[lt]));
  if(ind)cards.push(mcCard("ind",++n,"Indulgences","Indulgences you can gain","This week and the next three",[ind]));
  if(typeof yrInPlan==="function"&&yrInPlan(iso)){const yh=document.createElement("div");yh.className="yr-host";yh.innerHTML=`<p class="muted">Opening…</p>`;
    const c=mcCard("acad",++n,"The Academy year · today's study",iso<"2027-01-01"?"Prelude to the year":"Today's reading","15 to 20 minutes with St Thomas, Garrigou-Lagrange and Walshe",[yh]);
    const fillT=()=>{const r=typeof yrRow0==="function"&&typeof YPLAN!=="undefined"?yrRow0(iso):null;if(r){c.querySelector(".mc-t strong").textContent=r[4]||r[2];const sp=c.querySelector(".mc-t .label");if(sp)sp.textContent="The Academy year · "+yrLabel(iso);}};
    packLoad(["yplan"]).then(fillT).catch(()=>{});
    c._onopen=()=>renderYearDay(iso,yh);if(c.classList.contains("open"))renderYearDay(iso,yh);cards.push(c);}
  // today's Bible Week day
  const wk=mcCard("wk",++n,"Bible Weeks · your study for today","Loading your week…","A story a week, with the Fathers and nightly review",[]);
  cards.push(wk);
  cards.forEach(c=>stack.appendChild(c));
  const tools=document.createElement("div");tools.className="mc-tools";tools.innerHTML=`<button class="ghost" data-mcall="1">Open all</button><button class="ghost" data-mcall="0">Close all</button>`;
  tools.querySelectorAll("[data-mcall]").forEach(b=>b.onclick=()=>stack.querySelectorAll(".mc").forEach(s=>mcToggle(s,b.dataset.mcall==="1")));
  if(foot)m.insertBefore(stack,foot);else m.appendChild(stack);
  m.insertBefore(tools,stack);
  mcWeek(wk);
}
function mcWeek(sec){
  const inner=sec.querySelector(".mc-in");
  const fill=()=>{
    if(typeof wkTodayPick!=="function")return;
    const p=wkTodayPick(),w=p.w,i=p.i,d=w.days[i];
    const h=sec.querySelector(".mc-t");h.innerHTML=`<span class="label">Bible Weeks · ${wkDF(w)?"Defend the Faith · ":""}Week ${w.n}, Day ${i+1}</span><strong>${esc(d.t)}</strong><span class="muted">${esc(w.t)} · ${esc(wkN(d.r))}${p.fresh?" · suggested for the season":""}</span>`;
    sec.querySelector(".mc-i").innerHTML=d.img?`<img src="${wkImgSrc(d.img,true)}" alt="">`:sec.querySelector(".mc-i").innerHTML;sec.querySelector(".mc-i").classList.toggle("pic",!!d.img);
    const draw=()=>{const q=wkTodayPick();if(q.w.id!==w.id||q.i!==i){fill();return;}
      wkActivateDay(w,i);inner.innerHTML=wkDayHTML(w,i,true);wkDayBind(inner,w,i,true,draw);};
    sec._onopen=()=>{if(!inner.firstChild)packLoad(["wkstory"]).then(draw).catch(draw);};
    if(sec.classList.contains("open"))sec._onopen();
  };
  if(typeof packLoad==="function")packLoad(["weeks"]).then(fill).catch(()=>{sec.querySelector(".mc-t strong").textContent="Bible Weeks could not load (offline?)";});
}
