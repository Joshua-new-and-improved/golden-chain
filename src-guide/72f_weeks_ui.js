// ---------- Bible Weeks (pack): index, week, day, flashcards, quiz, nightly review, trivia ----------
// Routes: #weeks · #wk-<id> · #wk-<id>-d<1..7> · #wk-<id>-cards · #wk-<id>-quiz · #wk-review · #wk-verses · #wk-trivia
// Progress lives in S.wk (see 72_weeks_core.js). Flashcards use a Leitner schedule: boxes 1–6, intervals 1,2,4,8,16,32 days.
const WKI={};WK.forEach(w=>WKI[w.id]=w);
const WK_INT=[0,1,2,4,8,16,32];
const wkKey=(w,i)=>w.id+"-"+i;
const wkShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const wkN=r=>(window.WK_N&&WK_N[r])||r;
const wkV=r=>(window.WK_V&&WK_V[r])||"";
const wkDF=w=>!!w&&w.tt==="DF";
const wkWN=w=>(wkDF(w)?"Defend the Faith · Week ":"Week ")+w.n;
const wkTrack=w=>WK.filter(x=>wkDF(x)===wkDF(w));
function wkImgSrc(k,small){if(!k)return "";if(k[0]==="@"){const i=IMG_BY[k.slice(1)];return i?`img/${i.k}${small?"-s":""}.webp`:"";}return `img/wk/${k}${small?"-s":""}.webp`;}
function wkImgMeta(k){if(!k)return null;if(k[0]==="@"){const i=IMG_BY[k.slice(1)];return i?{t:i.t,a:i.a,d:i.d,m:"National Gallery of Art, Washington",u:"",credit:imgCredit(i)}:null;}const m=(window.WK_IMG||{})[k];return m?{...m,credit:`${m.t}${m.a?", "+m.a:""}${m.d?", "+m.d:""}. ${m.m}, open access (public domain).`}:null;}
function wkFig(k,opt={}){const m=wkImgMeta(k);if(!m)return "";return `<figure class="wk-fig${opt.cls?" "+opt.cls:""}"><button class="wk-zoom" data-wkzoom="${esc(k)}" aria-label="Enlarge: ${esc(m.t)}"><img src="${wkImgSrc(k,opt.small)}" alt="${esc(m.t)}" loading="${opt.eager?"eager":"lazy"}" decoding="async"></button>${opt.nocap?"":`<figcaption>${opt.cap?`<b>${esc(opt.cap)}</b> `:""}${esc(m.credit)}</figcaption>`}</figure>`;}
document.addEventListener("click",e=>{const z=e.target.closest("[data-wkzoom]");if(!z)return;const k=z.dataset.wkzoom,m=wkImgMeta(k);if(!m)return;const lb=$("#lightbox");
  lb.innerHTML=`<button data-lbx aria-label="Close">✕ Close</button><img src="${wkImgSrc(k)}" alt="${esc(m.t)}"><p><b>${esc(m.t)}</b><br>${esc(m.credit)}${m.u?` <a href="${esc(m.u)}" target="_blank" rel="noopener" style="color:#f3d58a">View at the museum ↗</a>`:""}</p>`;lb.hidden=false;lb.querySelector("button").focus();});

// ----- cards -----
const WK_CARDS={};   // id -> {id, ref, hook, w (week id or "famous"), day}
function wkInRange(ref,segs){const m=ref.match(/^(.*?) (\d+):(\d+)/);if(!m)return false;const sl=((window.WK_AB||{})[m[1]]||"");const c=+m[2],v=+m[3];return segs.some(s=>s[0]===sl&&(c>s[1]||(c===s[1]&&v>=s[2]))&&(c<s[3]||(c===s[3]&&v<=s[4])));}
WK.forEach(w=>w.cards.forEach(([ref,hook])=>{
  let day=w.days.findIndex(d=>d.key===ref);
  if(day<0)day=w.days.findIndex((d,i)=>wkInRange(ref,WK_REF[wkKey(w,i)]||[]));
  if(day<0){const full=wkN(ref);day=w.days.findIndex(d=>{const s=JSON.stringify(d);return s.includes(full)||s.includes("("+ref)||s.includes(ref+")")||s.includes(ref+";");});}
  if(day<0)day=6;
  if(!WK_CARDS[ref])WK_CARDS[ref]={id:ref,ref,hook,w:w.id,day};}));
(window.WK_FAMOUS||[]).forEach(([ref,hook])=>{if(!WK_CARDS[ref])WK_CARDS[ref]={id:ref,ref,hook,w:"famous",day:-1};});
const wkDeck=w=>Object.values(WK_CARDS).filter(c=>c.w===w);
function wkAdd(ids){const t=wkToday();let n=0;ids.forEach(id=>{if(!S.wk.cards[id]){S.wk.cards[id]={b:0,due:t};n++;}});if(n)save();return n;}
function wkGrade(id,ok){const t=wkToday();const c=S.wk.cards[id]||(S.wk.cards[id]={b:0,due:t});
  if(ok){c.b=Math.min(6,(c.b||0)+1);c.due=t+WK_INT[c.b];}else{c.b=1;c.due=t;}c.last=Date.now();save();}
function wkBoxLabel(id){const c=S.wk.cards[id];if(!c)return "";const t=wkToday();if(c.due<=t)return "due tonight";const d=c.due-t;return d===1?"next: tomorrow":`next: in ${d} days`;}
function wkActivateDay(w,i){if(!S.wk.start[w.id]){S.wk.start[w.id]=Date.now();}S.wk.seen[wkKey(w,i)]=1;wkAdd(wkDeck(w.id).filter(c=>c.day===i).map(c=>c.id));save();}
function wkDueList(){const t=wkToday();const ids=Object.keys(S.wk.cards).filter(id=>WK_CARDS[id]&&S.wk.cards[id].due<=t&&(S.wk.famous||WK_CARDS[id].w!=="famous"||S.wk.cards[id].b>0));
  return ids.sort((a,b)=>S.wk.cards[a].due-S.wk.cards[b].due||(S.wk.cards[a].b||0)-(S.wk.cards[b].b||0));}

// ----- helpers -----
function wkDoneN(w){return w.days.filter((d,i)=>S.wk.done[wkKey(w,i)]).length;}
function wkNextDay(w){const i=w.days.findIndex((d,j)=>!S.wk.done[wkKey(w,j)]);return i<0?null:i;}
function wkEaster(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
function wkSeason(){const n=new Date(),y=n.getFullYear(),E=wkEaster(y),day=864e5,ash=new Date(E-46*day),pent=new Date(+E+49*day);
  if(n>=ash&&n<E)return {id:"passion",why:"It is Lent: walk with Jesus through Holy Week."};
  if(n>=E&&n<=pent)return {id:"easter",why:"It is Eastertide: fifty days of Resurrection."};
  if(n.getMonth()===11||(n.getMonth()===0&&n.getDate()<=13)||(n.getMonth()===10&&n.getDate()>=27))return {id:"nativity",why:"It is Advent and Christmas: prepare for the Nativity."};
  return null;}
function wkProgDots(w){return `<span class="wk-dots" aria-label="${wkDoneN(w)} of 7 days done">${w.days.map((d,i)=>`<i class="${S.wk.done[wkKey(w,i)]?"on":""}"></i>`).join("")}</span>`;}
const wkMoon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>';

// ----- router -----
let WKQ=null, WKR=null, WKC=null;
function renderWeeks(arg){
  const v=$("#v-weeks");v.classList.add("wk");
  if(!arg)return wkIndex(v);
  if(arg==="review")return wkReview(v);
  if(arg==="verses")return wkCardsPage(v,"famous");
  if(arg==="trivia")return wkQuiz(v,"trivia");
  if(arg==="dfquiz")return wkQuiz(v,"dfquiz");
  const m=arg.match(/^([a-z]+)(?:-(d(\d)|cards|quiz))?$/);
  const w=m&&WKI[m[1]];if(!w){v.innerHTML=`<p>That week was not found. <a href="#weeks">All weeks</a></p>`;return;}
  S.wk.tab=wkDF(w)?"df":"bs";
  if(m[3])return wkDayPage(v,w,+m[3]-1);
  if(m[2]==="cards")return wkCardsPage(v,w.id);
  if(m[2]==="quiz")return wkQuiz(v,w.id);
  return wkWeekPage(v,w);
}

// ----- index -----
function wkIndex(v){
  if(S.wk.tab==="df")return wkDFIndex(v);
  const due=wkDueList().length,st=wkStreak(),tonight=!!S.wk.nights[wkISO(new Date())];
  const started=WK.filter(w=>S.wk.start[w.id]).sort((a,b)=>S.wk.start[b.id]-S.wk.start[a.id]);
  const cur=started.find(w=>wkNextDay(w)!==null);const sea=wkSeason();
  const BS=WK.filter(w=>!wkDF(w)),totDays=BS.reduce((a,w)=>a+w.days.length,0),totQ=BS.reduce((a,w)=>a+w.quiz.length,0),totC=Object.keys(WK_CARDS).filter(id=>!wkDF(WKI[WK_CARDS[id].w])).length;
  const doneDays=Object.keys(S.wk.done).length,learned=Object.values(S.wk.cards).filter(c=>c.b>=3).length;
  const card=w=>{const n=wkDoneN(w),q=S.wk.quiz[w.id];return `<a class="wk-tile${n===7?" done":""}" href="#wk-${w.id}">
    <span class="wk-tile-img"><img src="${wkImgSrc(w.hero,true)}" alt="" loading="lazy" decoding="async"></span>
    <span class="wk-tile-b"><span class="wk-num">Week ${String(w.n).padStart(2,"0")}</span><strong>${esc(w.t)}</strong><span class="wk-sub">${esc(w.sub)}</span>
    <span class="wk-tile-f">${wkProgDots(w)}${q!=null?`<span class="chip${q>=80?" gold":""}">Quiz ${q}%</span>`:""}${n===7?`<span class="chip gold">✓ Complete</span>`:""}</span></span></a>`;};
  const mos=["cr-paolo","no-turner","ab-guardi","ex-veronese","nt-botticelli","rs-resurr"];
  v.innerHTML=`
  ${wkTabs("bs")}
  <section class="wk-hero">
    <div class="wk-mosaic" aria-hidden="true">${mos.map(k=>`<img src="${wkImgSrc(k,true)}" alt="" decoding="async">`).join("")}</div>
    <div class="wk-hero-in"><div class="label">Bible Weeks</div>
      <h1>One story. Seven days. The Fathers beside you.</h1>
      <p>Spend a week inside each great story of the Bible: read the passage, see what the Church Fathers saw in it (explained in plain words), learn the trivia, and fix the verses in your memory with a few minutes of review every night.</p>
      <div class="wk-stats"><span><b>${BS.length}</b> weeks</span><span><b>${totDays}</b> days</span><span><b>${totQ}</b> quiz questions</span><span><b>${totC}</b> verses to memorise</span></div>
    </div>
  </section>
  <div class="wk-top">
    <a class="wk-tonight${tonight?" done":""}" href="#wk-review">
      <span class="wk-moon">${wkMoon}</span>
      <span><span class="label">Tonight's review</span><strong>${tonight?"Done for tonight ✓":due?`${due} verse${due===1?"":"s"} due`:started.length?"Nothing due: study a new day":"Start a week to begin"}</strong>
      <span class="muted">${st?`${st}-night streak · `:""}${learned} verse${learned===1?"":"s"} learned · ${doneDays} day${doneDays===1?"":"s"} studied</span></span>
      <span class="wk-go" aria-hidden="true">›</span></a>
    ${cur?(()=>{const i=wkNextDay(cur);return `<a class="wk-cont" href="#wk-${cur.id}-d${i+1}"><img src="${wkImgSrc(cur.days[i].img||cur.hero,true)}" alt="" loading="lazy"><span><span class="label">Continue · ${wkWN(cur)}, Day ${i+1}</span><strong>${esc(cur.days[i].t)}</strong><span class="muted">${esc(wkN(cur.days[i].r))}</span></span></a>`;})()
      :(()=>{const w=WKI[(sea&&sea.id)||"creation"];return `<a class="wk-cont" href="#wk-${w.id}"><img src="${wkImgSrc(w.hero,true)}" alt="" loading="lazy"><span><span class="label">${sea?"Suggested for the season":"Start here"}</span><strong>Week ${w.n}: ${esc(w.t)}</strong><span class="muted">${esc(sea?sea.why:"Begin at the beginning: Genesis 1–4.")}</span></span></a>`;})()}
  </div>
  <div class="wk-how">
    <div><b>1</b><span><strong>Read a day</strong> (10–15 min): the passage, the story, what the Fathers saw and what it means.</span></div>
    <div><b>2</b><span><strong>Review at night</strong> (5 min): the verses you studied come back as flashcards when you are about to forget them.</span></div>
    <div><b>3</b><span><strong>Test yourself</strong>: twelve trivia questions per week, and a mixed trivia challenge.</span></div>
  </div>
  <h2 class="wk-h2">Old Testament</h2>
  <div class="wk-grid">${WK.filter(w=>w.tt==="OT").map(card).join("")}</div>
  <h2 class="wk-h2">New Testament</h2>
  <div class="wk-grid">${WK.filter(w=>w.tt==="NT").map(card).join("")}</div>
  <h2 class="wk-h2">Extras</h2>
  <div class="wk-extras">
    <a class="wk-x" href="#wk-trivia"><span class="wk-x-i">?</span><span><strong>Trivia challenge</strong><span class="muted">15 random questions from all ${BS.length} story weeks. Best: ${S.wk.quiz.trivia!=null?S.wk.quiz.trivia+"%":"not yet played"}</span></span></a>
    <a class="wk-x" href="#wk-verses"><span class="wk-x-i">❝</span><span><strong>Famous verses</strong><span class="muted">${(window.WK_FAMOUS||[]).length} verses everyone should know by chapter and number, from Psalm 22 to Revelation 3:20.</span></span></a>
  </div>
  <p class="wk-src muted">Scripture: Douay-Rheims (Challoner). Paintings: National Gallery of Art, The Metropolitan Museum of Art, Cleveland Museum of Art and Art Institute of Chicago, all open access. Quotations of the Fathers are marked as direct quotations; other entries give the substance of what they wrote, with the source so you can look it up.</p>`;
  wkTabBind(v);
}

// ----- week page -----
function wkWeekPage(v,w){
  const n=wkDoneN(w),q=S.wk.quiz[w.id],deck=wkDeck(w.id),inDeck=deck.filter(c=>S.wk.cards[c.id]).length,nx=wkNextDay(w);
  const imgs=[...new Set([w.hero,...w.days.flatMap((d,i)=>[d.img,...(d.more||[]),...((window.WK_DEEP||{})[wkKey(w,i)]||[]).flatMap(x=>[x.img,...x.body.filter(b=>b.startsWith("img:")).map(b=>b.slice(4).split("|")[0])])]).filter(Boolean)])];
  const T=wkTrack(w),prev=T.find(x=>x.n===w.n-1),next=T.find(x=>x.n===w.n+1);
  v.innerHTML=`
  <nav class="wk-crumb"><a href="#weeks">‹ All weeks</a><span>${prev?`<a href="#wk-${prev.id}" aria-label="Previous week">‹ Week ${prev.n}</a>`:""}${next?`<a href="#wk-${next.id}" aria-label="Next week">Week ${next.n} ›</a>`:""}</span></nav>
  <section class="wk-whero"><img src="${wkImgSrc(w.hero)}" alt="" decoding="async"><div class="wk-whero-in">
    <div class="wk-num">${wkDF(w)?"Defend the Faith · ":""}Week ${String(w.n).padStart(2,"0")}${wkDF(w)?"":` · ${w.tt==="OT"?"Old Testament":"New Testament"}`}</div><h1>${esc(w.t)}</h1><div class="wk-sub">${esc(w.sub)} · ${esc(w.era)}</div></div>
    <button class="wk-zoom wk-whero-z" data-wkzoom="${esc(w.hero)}" aria-label="About this painting">ⓘ</button></section>
  <div class="wk-strip" role="list">${w.days.map((d,i)=>`<a role="listitem" href="#wk-${w.id}-d${i+1}" class="${S.wk.done[wkKey(w,i)]?"done":""}${i===nx?" next":""}"><b>${S.wk.done[wkKey(w,i)]?"✓":i+1}</b><span>Day ${i+1}</span></a>`).join("")}</div>
  <p class="wk-blurb">${esc(w.blurb)}</p>
  <div class="wk-cta">${nx!==null?`<a class="btn primary" href="#wk-${w.id}-d${nx+1}">${n?"Continue with":"Start with"} Day ${nx+1}</a>`:`<span class="chip gold">✓ All seven days studied</span>`}
    <a class="btn" href="#wk-${w.id}-cards">Flashcards (${deck.length})</a><a class="btn" href="#wk-${w.id}-quiz">Quiz${q!=null?` · best ${q}%`:""}</a></div>
  <div class="wk-tools">
    <a href="#wk-review" class="wk-tool"><span class="wk-moon">${wkMoon}</span><span><strong>Every night this week</strong><span class="muted">Open <em>Tonight's review</em>: the verses from the days you have studied come back as flashcards. ${inDeck?`${inDeck} of ${deck.length} verses from this week are in your review.`:"They join as you study each day."}</span></span></a>
    <a href="#wk-${w.id}-quiz" class="wk-tool"><span class="wk-x-i">?</span><span><strong>End of the week: the quiz</strong><span class="muted">${w.quiz.length} trivia questions with explanations. Score 80% or more for a gold star.</span></span></a>
  </div>
  ${wkDF(w)?`<section><h2 class="wk-h3">Key terms</h2><dl class="wk-cast wk-terms">${w.terms.map(c=>`<div><dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd></div>`).join("")}</dl></section>
  <div class="wk-dfnote"><b>Before you begin.</b> Most of the Christians who quote these verses love Jesus and the Bible sincerely. The Church calls them brothers and sisters in the Lord (CCC 818). Win the person, not the argument: start from what you share, listen first, and answer gently and with reverence (1 Pet 3:15).</div>`:`<div class="wk-two">
    <section><h2 class="wk-h3">Who's who</h2><dl class="wk-cast">${w.cast.map(c=>`<div><dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd></div>`).join("")}</dl></section>
    <section><h2 class="wk-h3">Places</h2><dl class="wk-cast">${w.places.map(c=>`<div><dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd></div>`).join("")}</dl></section>
  </div>`}
  <h2 class="wk-h3">${wkDF(w)?"The seven verses":"The seven days"}</h2>
  <ol class="wk-days">${w.days.map((d,i)=>`<li><a href="#wk-${w.id}-d${i+1}" class="${S.wk.done[wkKey(w,i)]?"done":""}">
    <span class="wk-days-img">${d.img?`<img src="${wkImgSrc(d.img,true)}" alt="" loading="lazy" decoding="async">`:`<span class="wk-days-ph">${i+1}</span>`}</span>
    <span class="wk-days-t"><span class="label">Day ${i+1}${S.wk.done[wkKey(w,i)]?" · ✓ studied":""}</span><strong>${esc(d.t)}</strong><span class="muted">${esc(wkDF(w)?wkN(d.key):wkN(d.r))}</span></span></a></li>`).join("")}</ol>
  ${(()=>{const G=w.days.map((d,i)=>({d,i,Q:(window.WK_DEEP||{})[wkKey(w,i)]||[]})).filter(g=>g.Q.length);const n=G.reduce((a,g)=>a+g.Q.length,0);return n?`<h2 class="wk-h3">Hard questions this week</h2><p class="muted wk-note">${n} questions people most often ask about these chapters, each answered in full on its day.</p><div class="wk-hqg">${G.map(({d,i,Q})=>`<section class="wk-hqd"><a class="wk-hqd-h" href="#wk-${w.id}-d${i+1}"><span class="wk-hqd-img">${d.img?`<img src="${wkImgSrc(d.img,true)}" alt="" loading="lazy" decoding="async">`:""}</span><span><span class="label">Day ${i+1}</span><strong>${esc(d.t)}</strong></span></a><ol>${Q.map((x,j)=>`<li><a href="#wk-${w.id}-d${i+1}" data-hq="${j}"><span>${esc(x.t)}</span><em>${esc(x.tag||"")}</em></a></li>`).join("")}</ol></section>`).join("")}</div>`:"";})()}

  <h2 class="wk-h3">Gallery</h2>
  <div class="wk-gal">${imgs.map(k=>{const m=wkImgMeta(k);return m?`<button class="wk-zoom" data-wkzoom="${esc(k)}" aria-label="${esc(m.t)}"><img src="${wkImgSrc(k,true)}" alt="${esc(m.t)}" loading="lazy" decoding="async"><span>${esc(m.t)}${m.a?` · ${esc(m.a)}`:""}</span></button>`:"";}).join("")}</div>`;
  $$("[data-hq]",v).forEach(x=>x.onclick=()=>{window._wkOpen=+x.dataset.hq;});
}

// ----- day page -----
async function wkPassage(el,w,i){
  const segs=WK_REF[wkKey(w,i)]||[];el.innerHTML=`<p class="muted">Loading the passage…</p>`;
  try{let html="",lastC=null,lastB=null;
    for(const s of segs){const B=await loadBook(s[0]);
      if(lastB!==null&&(lastB!==s[0]||s[1]!==lastC))html+=`<div class="wk-gap">…</div>`;
      for(const ch of B.chapters){if(ch.n<s[1]||ch.n>s[3])continue;
        if(ch.n!==lastC||lastB!==s[0]){html+=`<div class="wk-chap">${esc(nameOf(s[0]))} ${ch.n}</div>`;lastC=ch.n;lastB=s[0];}
        ch.verses.forEach(x=>{if((ch.n===s[1]&&x[0]<s[2])||(ch.n===s[3]&&x[0]>s[4]))return;html+=`<span class="wk-v"><sup>${x[0]}</sup>${esc(x[1])} </span>`;});}}
    const s0=segs[0];el.innerHTML=`<div class="wk-text">${html}</div><div class="wk-text-f"><span class="muted">Douay-Rheims (Challoner)</span>${s0?`<a href="#read-${s0[0]}-${s0[1]}-${s0[2]}">Read it with the full commentary in the Bible ›</a>`:""}</div>`;
  }catch(e){el.innerHTML=`<p class="muted">The passage could not load (are you offline?). <a href="#read-${segs[0]&&segs[0][0]}-${segs[0]&&segs[0][1]}-${segs[0]&&segs[0][2]}">Open it in the Bible</a></p>`;}
}
function wkStoryHTML(w,i){
  const d=w.days[i],S2=(window.WK_STORY||{})[wkKey(w,i)];
  if(!S2)return `<p class="wk-lead wk-drop">${esc(d.what)}</p>`;
  let n=0,first=true;
  return S2.map(x=>{
    if(x.startsWith("img:")){const [k,cap]=x.slice(4).split("|");if(k===d.img)return "";n++;return wkFig(k,{cls:"wk-inline "+(n%2?"r":"l"),cap:(cap||"").replace(/\s*\([^)]*\)\s*$/,"")});}
    const h=`<p class="wk-story-p${first?" wk-drop":""}">${esc(x)}</p>`;first=false;return h;}).join("");
}

// ----- in-depth: hard questions and key words -----
const wkRich=x=>esc(x).replace(/&lt;(\/?)b&gt;/g,"<$1b>");
function wkDeepBody(blocks,pre){let n=0,hn=0;return blocks.map(b=>{
  if(b.startsWith("h:")){hn++;const t=b.slice(2),m=t.match(/^(\d+)\.\s+(.*)$/);return `<h3 id="${pre}-h${hn}">${m?`<span class="wk-hn">${m[1]}</span>${esc(m[2])}`:esc(t)}</h3>`;}
  if(b.startsWith("img:")){const [k,cap]=b.slice(4).split("|");n++;return wkFig(k,{cls:"wk-dfig",cap});}
  if(b.startsWith("q:")){const [q,who]=b.slice(2).split("|");return `<blockquote class="wk-pq"><p>${esc(q)}</p>${who?`<cite>${esc(who)}</cite>`:""}</blockquote>`;}
  if(b.startsWith("list:"))return `<ul class="wk-dl">${b.slice(5).split(";;").map(li=>`<li>${wkRich(li)}</li>`).join("")}</ul>`;
  if(b.startsWith("box:")){const i=b.indexOf("|");return `<aside class="wk-box"><div class="wk-box-h">${esc(b.slice(4,i))}</div><p>${wkRich(b.slice(i+1))}</p></aside>`;}
  if(b.startsWith("tl:"))return `<ol class="wk-tl">${b.slice(3).split(";;").map(e=>{const [w,t]=e.split("|");return `<li><span class="wk-tl-w">${esc(w)}</span><span class="wk-tl-t">${wkRich(t)}</span></li>`;}).join("")}</ol>`;
  return `<p>${wkRich(b)}</p>`;}).join("");}
function wkDeepHTML(w,i){
  const k=wkKey(w,i),D=(window.WK_DEEP||{})[k],W=(window.WK_WORDS||{})[k];let h="";
  if(D&&D.length){h+=`<section class="wk-sec wk-deep" id="wk-hard"><h2>Hard questions, answered</h2><p class="muted wk-note">The parts of this passage people most often misunderstand or ask about, explained in full. Tap a question to read the whole answer.</p>
    ${D.map((x,j)=>{const words=JSON.stringify(x.body).split(/\s+/).length;const mins=Math.max(2,Math.round(words/220));const m=x.img&&wkImgMeta(x.img);
    return `<details class="wk-dq${x.big?" big":""}" data-dq="${j}"><summary>${x.big&&x.img?`<span class="wk-dq-ban"><img src="${wkImgSrc(x.img,true)}" alt="" loading="lazy" decoding="async"></span>`:""}<span class="wk-dq-s"><span class="wk-dq-tag">${esc(x.tag||"Question")}</span><strong class="wk-dq-t">${esc(x.t)}</strong><span class="wk-dq-lead">${esc(x.lead)}</span><span class="wk-dq-more"><span class="o">Read the full answer</span><span class="c">Close</span> · ${mins} min</span></span>${!x.big&&x.img?`<span class="wk-dq-thumb"><img src="${wkImgSrc(x.img,true)}" alt="" loading="lazy" decoding="async"></span>`:""}</summary>
      <div class="wk-dq-body"><div class="wk-dq-bar" aria-hidden="true"><span class="wk-dq-bar-t">${esc(x.t)}</span><button class="wk-dq-x" type="button" tabindex="-1">Close ✕</button><i class="wk-dq-prog"></i></div>${x.big&&m?wkFig(x.img,{cls:"wk-dq-hero"}):""}${(()=>{const H=x.body.filter(b=>b.startsWith("h:"));return H.length>=4?`<nav class="wk-toc" aria-label="In this answer"><span class="label">In this answer</span><ol>${H.map((h,hi)=>`<li><a href="#${k}-q${j}-h${hi+1}" data-toc>${esc(h.slice(2).replace(/^\d+\.\s+/,""))}</a></li>`).join("")}</ol></nav>`:"";})()}${wkDeepBody(x.body,k+"-q"+j)}${(x.src||[]).length?`<details class="wk-srcs"><summary>Sources and further reading (${x.src.length})</summary><ol>${x.src.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>`:""}
      <button class="wk-dq-close" type="button">Close this answer ⌃</button></div></details>`;}).join("")}</section>`;}
  if(W&&W.length)h+=`<section class="wk-sec"><h2>Key words</h2><p class="muted wk-note">The original words behind the English, and why they matter.</p><div class="wk-words">${W.map(x=>`<div class="wk-word wk-rise"><div class="wk-word-o" ${/[֐-׿]/.test(x[0])?'dir="rtl" lang="he"':/[Ͱ-Ͽἀ-῿]/.test(x[0])?'lang="grc"':""}>${esc(x[0])}</div><div class="wk-word-t">${esc(x[1])}</div><p>${esc(x[2])}</p></div>`).join("")}</div></section>`;
  return h;}
function wkDayHTML(w,i,embed){
  if(wkDF(w))return wkDefHTML(w,i,embed);
  const d=w.days[i];const k=wkKey(w,i),done=!!S.wk.done[k],cards=wkDeck(w.id).filter(c=>c.day===i);
  const seg0=(WK_REF[k]||[])[0];const hasStory=!!(window.WK_STORY||{})[k];
  const words=hasStory?WK_STORY[k].filter(x=>!x.startsWith("img:")).join(" ").split(/\s+/).length:0;
  const fathers=d.fa.map(f=>`<article class="wk-father wk-rise"><header><span class="wk-fa-i" aria-hidden="true">${esc(f[0].replace(/^(St|Pope St|Pope|The|Letter to the|Book of|Prophet|First Letter of)\s+/,"").charAt(0))}</span><span><strong>${esc(f[0])}</strong><span class="muted">${esc(f[1])} · ${esc(f[2])}</span></span></header>
    <div class="wk-fa-say${f[5]?" q":""}"><span class="wk-fa-l">${f[5]?"In his words":"What he says"}</span>${f[5]?"“":""}${esc(f[3])}${f[5]?"”":""}</div>
    <div class="wk-fa-plain"><span class="wk-fa-l">In plain words</span>${esc(f[4])}</div></article>`).join("");
  const m=wkImgMeta(d.img);
  return `${embed?"":`<div class="wk-readbar" aria-hidden="true"><span></span></div>
  <nav class="wk-crumb"><a href="#wk-${w.id}">‹ ${wkWN(w)}: ${esc(w.t)}</a><span>${i>0?`<a href="#wk-${w.id}-d${i}" aria-label="Previous day">‹ Day ${i}</a>`:""}${i<6?`<a href="#wk-${w.id}-d${i+2}" aria-label="Next day">Day ${i+2} ›</a>`:""}</span></nav>`}
  <article class="wk-day${embed?" embed":""}">
   <header class="wk-dhero${d.img?"":" noimg"}">${d.img?`<img src="${wkImgSrc(d.img)}" alt="${esc(m?m.t:"")}" decoding="async">`:""}
     <div class="wk-dhero-in"><div class="wk-num">Week ${w.n} · Day ${i+1} of 7${hasStory?` · ${Math.max(3,Math.round(words/200)+6)} min`:""}</div><h1>${esc(d.t)}</h1>
     <div class="wk-refrow"><span class="wk-ref">${esc(wkN(d.r))}</span>${seg0?`<a class="wk-open" href="#read-${seg0[0]}-${seg0[1]}-${seg0[2]}">Open in the Bible ›</a>`:""}</div></div>
     ${d.img?`<button class="wk-zoom wk-whero-z" data-wkzoom="${esc(d.img)}" aria-label="About this painting">ⓘ</button>`:""}</header>
   ${embed?"":`<div class="wk-daybar">${w.days.map((x,j)=>`<a href="#wk-${w.id}-d${j+1}" class="${S.wk.done[wkKey(w,j)]?"done":""}${j===i?" cur":""}" aria-label="Day ${j+1}${j===i?" (this day)":""}">${j+1}</a>`).join("")}</div>`}
   <blockquote class="wk-key wk-rise"><p>${esc(wkV(d.key))}</p><cite>${esc(wkN(d.key))}</cite></blockquote>
   <section class="wk-sec wk-story"><h2>The story</h2>${wkStoryHTML(w,i)}</section>
   <section class="wk-sec"><h2>The passage</h2><details class="wk-pass"><summary><span>Read ${esc(wkN(d.r))} in the Douay-Rheims</span><span class="wk-chev" aria-hidden="true">⌄</span></summary><div class="wk-ptext"></div></details></section>
   ${hasStory?`<section class="wk-sec wk-glance wk-rise"><h2>At a glance</h2><p>${esc(d.what)}</p></section>`:""}
   <section class="wk-sec"><h2>What the Fathers saw</h2><p class="muted wk-note">Each entry names its source. “In his words” marks a direct quotation; otherwise you are reading the substance of what he wrote.</p><div class="wk-fathers">${fathers}</div></section>
   <section class="wk-sec wk-mean wk-rise"><h2>What it means</h2><p>${esc(d.plain)}</p></section>
   ${wkDeepHTML(w,i)}
   ${(d.more||[]).length?`<div class="wk-more">${d.more.map(x=>wkFig(x,{small:true})).join("")}</div>`:""}
   <section class="wk-sec"><h2>Did you know?</h2><p class="muted wk-note">These are the facts Bible trivia loves to ask. They come up again in this week's quiz.</p><ol class="wk-facts">${d.facts.map(f=>`<li class="wk-rise">${esc(f)}</li>`).join("")}</ol></section>
   ${cards.length?`<section class="wk-sec"><h2>Memorise tonight</h2><p class="muted wk-note">These verses are now in <a href="#wk-review">Tonight's review</a>. Say the reference and the words aloud once before bed.</p><div class="wk-mem">${cards.map(c=>`<div class="wk-memc wk-rise"><div class="wk-memr">${esc(wkN(c.ref))}<span class="chip">${esc(wkBoxLabel(c.id))}</span></div><p>${esc(wkV(c.ref))}</p><div class="wk-hook">${esc(c.hook)}</div></div>`).join("")}</div></section>`:""}
   <section class="wk-sec wk-refl"><h2>Reflect</h2><p class="wk-ask">${esc(d.ask)}</p><label class="label" for="wk-note-${k}">Your notes (saved on this device)</label><textarea class="wk-note" id="wk-note-${k}" rows="3" placeholder="Write a sentence or two…">${esc(S.wk.notes[k]||"")}</textarea></section>
   <div class="wk-done">${done?`<span class="chip gold">✓ Studied</span>`:`<button class="primary wk-mark">Mark Day ${i+1} as studied</button>`}
     ${i<6?`<a class="btn" href="#wk-${w.id}-d${i+2}">Next: Day ${i+2} ›</a>`:`<a class="btn" href="#wk-${w.id}-quiz">Take the week's quiz ›</a>`}${embed?`<a class="btn" href="#wk-${w.id}">${wkWN(w)} overview</a>`:""}</div>
  </article>`;
}
function wkReveal(root){
  const els=root.querySelectorAll(".wk-rise,.wk-inline,.wk-story-p");
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){els.forEach(e=>e.classList.add("in"));return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}}),{rootMargin:"0px 0px -8% 0px"});
  els.forEach(e=>io.observe(e));
}
function wkDayBind(root,w,i,embed,redraw){
  const k=wkKey(w,i);wkReveal(root);
  root.querySelectorAll("[data-toc]").forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.getAttribute("href").slice(1));if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});
  root.querySelectorAll(".wk-dq-x").forEach(c=>c.onclick=e=>{e.preventDefault();const d=c.closest("details");d.open=false;d.scrollIntoView({behavior:"smooth",block:"start"});});
  if(!window._wkDqScroll){window._wkDqScroll=1;let raf=0;addEventListener("scroll",()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;document.querySelectorAll(".wk-dq[open] .wk-dq-body").forEach(bd=>{const r=bd.getBoundingClientRect(),p=Math.min(1,Math.max(0,(80-r.top)/Math.max(1,r.height-innerHeight*.6)));const pg=bd.querySelector(".wk-dq-prog");if(pg)pg.style.transform=`scaleX(${p.toFixed(3)})`;bd.classList.toggle("stuck",r.top<70&&r.bottom>160);});});},{passive:true});}
  root.querySelectorAll(".wk-dq-close").forEach(c=>c.onclick=()=>{const d=c.closest("details");d.open=false;d.scrollIntoView({behavior:"smooth",block:"start"});});
  if(window._wkOpen!=null){const d=root.querySelector(`.wk-dq[data-dq="${window._wkOpen}"]`);window._wkOpen=null;if(d){d.open=true;setTimeout(()=>d.scrollIntoView({behavior:"smooth",block:"start"}),250);}}
  root.querySelectorAll('[data-wkcopy]').forEach(b=>b.onclick=()=>{const t=b.closest('.wk-short').querySelector('p').textContent+' ('+b.dataset.wkcopy+')';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy',1600);}).catch(()=>toast('Copy not available here'));});
  const det=root.querySelector(".wk-pass");let loaded=false;det.addEventListener("toggle",()=>{if(det.open&&!loaded){loaded=true;wkPassage(root.querySelector(".wk-ptext"),w,i);}});
  let t;root.querySelector(".wk-note").oninput=e=>{clearTimeout(t);t=setTimeout(()=>{const x=e.target.value.trim();if(x)S.wk.notes[k]=x;else delete S.wk.notes[k];save();},400);};
  const mk=root.querySelector(".wk-mark");if(mk)mk.onclick=()=>{S.wk.done[k]=Date.now();save();toast(wkDoneN(w)===7?"Week complete! Take the quiz to finish.":`Day ${i+1} studied`);
    if(embed)redraw&&redraw();else location.hash=i<6?`#wk-${w.id}-d${i+2}`:`#wk-${w.id}`;};
  if(!embed){const bar=document.querySelector(".wk-readbar span");if(bar){const art=root.querySelector(".wk-day");const f=()=>{if(!bar.isConnected){window.removeEventListener("scroll",f);return;}const r=art.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));bar.style.width=(p*100).toFixed(1)+"%";};window.addEventListener("scroll",f,{passive:true});f();}}
}
function wkDayPage(v,w,i){
  const d=w.days[i];if(!d)return wkWeekPage(v,w);
  wkActivateDay(w,i);v.innerHTML=wkDayHTML(w,i,false);wkDayBind(v,w,i,false);
}
// the day to study alongside today's Mass: the next unstudied day of the most recent week, or the season's suggested week
function wkTodayPick(){
  const started=WK.filter(w=>S.wk.start[w.id]).sort((a,b)=>S.wk.start[b.id]-S.wk.start[a.id]);
  const tk=wkISO(new Date());
  // if a day was studied today, keep showing it today
  for(const w of started)for(let i=0;i<7;i++){const t=S.wk.done[wkKey(w,i)];if(t&&wkISO(new Date(t))===tk)return {w,i,today:true};}
  const cur=started.find(w=>wkNextDay(w)!==null);if(cur)return {w:cur,i:wkNextDay(cur)};
  const sea=wkSeason();const w=WKI[(sea&&sea.id)||"creation"];return {w,i:wkNextDay(w)??0,fresh:true};
}

// ----- flashcards (shared by week decks, famous verses and the nightly review) -----
function wkCardFace(c,mode,back){
  const wk=WKI[c.w],src=wk?`${wkWN(wk)} · ${wk.t}`:"Famous verses";
  if(mode==="ref"){
    return back?`<div class="wk-cref">${esc(wkN(c.ref))}</div><p class="wk-ctext">${esc(wkV(c.ref))}</p><div class="wk-hook">${esc(c.hook)}</div>`
               :`<div class="label">${esc(src)}</div><div class="wk-cbig">${esc(wkN(c.ref))}</div><div class="muted">What does it say?</div>`;}
  return back?`<div class="wk-cbig">${esc(wkN(c.ref))}</div><p class="wk-ctext sm">${esc(wkV(c.ref))}</p>`
             :`<div class="label">${esc(src)}</div><p class="wk-ctext">${esc(wkV(c.ref))}</p><div class="muted">Where is this? Book, chapter and verse.</div>`;
}
function wkFlash(host,list,opt){
  // list: array of card ids; opt: {mode, srs (update schedule), onDone(stats)}
  const st={i:0,ok:0,again:0,q:list.slice(),seen:new Set()};
  const draw=()=>{
    if(st.i>=st.q.length){opt.onDone&&opt.onDone(st);return;}
    const c=WK_CARDS[st.q[st.i]];
    host.innerHTML=`<div class="wk-prog"><span style="width:${Math.round(100*st.i/Math.max(1,st.q.length))}%"></span></div>
    <div class="wk-count muted">${st.i+1} of ${st.q.length}${st.again?` · ${st.again} to repeat`:""}</div>
    <button class="wk-flip" id="wk-flip" aria-label="Flip card"><span class="wk-flip-in"><span class="wk-face f">${wkCardFace(c,opt.mode,false)}</span><span class="wk-face b">${wkCardFace(c,opt.mode,true)}</span></span></button>
    <div class="wk-grade"><button id="wk-show" class="primary">Show answer</button>
      <span id="wk-gb" hidden><button id="wk-again" class="wk-again">Again</button><button id="wk-ok" class="primary">Got it</button></span></div>
    <p class="muted wk-keys">Keyboard: Space to flip, 1 = Again, 2 = Got it</p>`;
    const flip=()=>{$("#wk-flip").classList.add("on");$("#wk-show").hidden=true;$("#wk-gb").hidden=false;$("#wk-ok").focus();};
    $("#wk-flip").onclick=()=>{$("#wk-flip").classList.contains("on")?$("#wk-flip").classList.remove("on"):flip();};
    $("#wk-show").onclick=flip;
    const grade=ok=>{const id=st.q[st.i];if(opt.srs)wkGrade(id,ok);else if(!ok&&S.wk.cards[id])wkGrade(id,false);
      if(ok)st.ok++;else{st.again++;st.q.push(id);}st.i++;draw();};
    $("#wk-again").onclick=()=>grade(false);$("#wk-ok").onclick=()=>grade(true);
  };
  host._key=e=>{if(!host.isConnected||document.body.dataset.view!=="weeks"){document.removeEventListener("keydown",host._key);return;}
    if(e.target.matches("input,textarea"))return;const gb=$("#wk-gb");if(!gb)return;
    if(e.key===" "||e.key==="Enter"){if(gb.hidden){e.preventDefault();$("#wk-show").click();}}
    else if(e.key==="1"&&!gb.hidden)$("#wk-again").click();else if(e.key==="2"&&!gb.hidden)$("#wk-ok").click();};
  document.removeEventListener("keydown",WKC);WKC=host._key;document.addEventListener("keydown",WKC);
  draw();
}
function wkCardsPage(v,wid){
  const w=WKI[wid],deck=wkDeck(wid),fam=wid==="famous";
  const mode=S.wk.cmode||"ref",view=S.wk.cview||"cards";
  v.innerHTML=`<nav class="wk-crumb"><a href="${fam?"#weeks":"#wk-"+wid}">‹ ${fam?"All weeks":wkWN(w)+": "+esc(w.t)}</a></nav>
  <header class="wk-ph"><div class="label">${fam?"Famous verses":"Flashcards · "+wkWN(w)}</div><h1>${fam?"Verses everyone should know":"Memorise the verses of "+esc(w.t)}</h1>
  <p class="muted">${deck.length} verses. Learn each by its reference: trivia asks both ways (“What does James 2:13 say?” and “Where does it say mercy triumphs over judgment?”).</p></header>
  <div class="wk-seg" role="group" aria-label="View"><button data-cv="cards" aria-pressed="${view==="cards"}">Flashcards</button><button data-cv="list" aria-pressed="${view==="list"}">Study list</button></div>
  ${view==="cards"?`<div class="wk-seg sm" role="group" aria-label="Card direction"><button data-cm="ref" aria-pressed="${mode==="ref"}">Reference → words</button><button data-cm="txt" aria-pressed="${mode==="txt"}">Words → reference</button></div><div id="wk-fc"></div>`
   :`<div class="wk-list">${deck.map(c=>`<div class="wk-memc"><div class="wk-memr">${esc(wkN(c.ref))}${S.wk.cards[c.id]?`<span class="chip">${esc(wkBoxLabel(c.id))}</span>`:""}</div><p>${esc(wkV(c.ref))}</p><div class="wk-hook">${esc(c.hook)}</div></div>`).join("")}</div>`}
  <div class="wk-cta">${(()=>{const missing=deck.filter(c=>!S.wk.cards[c.id]).length;return missing?`<button id="wk-addall">Add ${missing===deck.length?"all":"the other "+missing} to Tonight's review</button>`:`<span class="chip gold">✓ All in Tonight's review</span>`;})()}<a class="btn" href="#wk-review">Tonight's review ›</a></div>`;
  $$("#v-weeks [data-cv]").forEach(b=>b.onclick=()=>{S.wk.cview=b.dataset.cv;save();wkCardsPage(v,wid);});
  $$("#v-weeks [data-cm]").forEach(b=>b.onclick=()=>{S.wk.cmode=b.dataset.cm;save();wkCardsPage(v,wid);});
  const aa=$("#wk-addall");if(aa)aa.onclick=()=>{if(fam){S.wk.famous=true;}else if(!S.wk.start[wid])S.wk.start[wid]=Date.now();const n=wkAdd(deck.map(c=>c.id));save();toast(`${n} verse${n===1?"":"s"} added`);wkCardsPage(v,wid);};
  if(view==="cards"){const host=$("#wk-fc");wkFlash(host,wkShuf(deck.map(c=>c.id)),{mode,srs:false,onDone:st=>{host.innerHTML=`<div class="wk-end"><div class="wk-ring" style="--p:${Math.round(100*st.ok/Math.max(1,st.ok+st.again))}"><b>${st.ok}</b><span>first time</span></div><h2>Deck finished</h2><p class="muted">${st.again?`You repeated ${st.again} card${st.again===1?"":"s"}. Practice makes it stick.`:"Every card right first time."}</p><button class="primary" id="wk-again2">Go again</button></div>`;$("#wk-again2").onclick=()=>wkCardsPage(v,wid);}});}
}

// ----- quiz -----
function wkQuiz(v,wid){
  const dfq=wid==="dfquiz",triv=wid==="trivia"||dfq,w=WKI[wid];
  let pool=triv?wkShuf(WK.filter(x=>wkDF(x)===dfq).flatMap(x=>x.quiz.map(q=>({q,w:x})))).slice(0,15):wkShuf(w.quiz.map(q=>({q,w})));
  pool=pool.map(({q,w})=>{const ord=wkShuf(q[1].map((_,j)=>j));return {w,t:q[0],o:ord.map(j=>q[1][j]),a:ord.indexOf(q[2]),e:q[3]};});
  WKQ={wid,pool,i:0,score:0,wrong:[]};
  const best=S.wk.quiz[wid];
  const head=`<nav class="wk-crumb"><a href="${triv?"#weeks":"#wk-"+wid}">‹ ${triv?"All weeks":wkWN(w)+": "+esc(w.t)}</a></nav>
  <header class="wk-ph"><div class="label">${dfq?"Defend the Faith":triv?"Trivia challenge":"Quiz · "+wkWN(w)}</div><h1>${dfq?"The Defend the Faith challenge":triv?"Mixed Bible trivia":esc(w.t)}</h1>${best!=null?`<p class="muted">Your best: ${best}%</p>`:""}</header><div id="wk-q"></div>`;
  v.innerHTML=head;const host=$("#wk-q");
  const draw=()=>{const Q=WKQ;if(Q.i>=Q.pool.length){
      const pct=Math.round(100*Q.score/Q.pool.length);const prev=S.wk.quiz[wid];if(prev==null||pct>prev){S.wk.quiz[wid]=pct;save();}
      host.innerHTML=`<div class="wk-end"><div class="wk-ring${pct>=80?" gold":""}" style="--p:${pct}"><b>${pct}%</b><span>${Q.score} / ${Q.pool.length}</span></div>
      <h2>${pct===100?"Perfect score!":pct>=80?"Gold star":pct>=50?"Good work":"Keep studying"}</h2>${prev!=null&&pct>prev?`<p class="muted">New best (was ${prev}%).</p>`:""}
      ${Q.wrong.length?`<h3 class="wk-h3">Review what you missed</h3><ol class="wk-miss">${Q.wrong.map(x=>`<li><strong>${esc(x.t)}</strong><br>Answer: ${esc(x.o[x.a])}. <span class="muted">${esc(x.e)}</span>${triv?` <a href="#wk-${x.w.id}">${wkWN(x.w)} ›</a>`:""}</li>`).join("")}</ol>`:""}
      <div class="wk-cta"><button class="primary" id="wk-retry">Try again</button>${triv?"":`<a class="btn" href="#wk-${wid}-cards">Flashcards</a>`}<a class="btn" href="#weeks">All weeks</a></div></div>`;
      $("#wk-retry").onclick=()=>wkQuiz(v,wid);return;}
    const q=Q.pool[Q.i];
    host.innerHTML=`<div class="wk-prog"><span style="width:${Math.round(100*Q.i/Q.pool.length)}%"></span></div>
    <div class="wk-count muted">Question ${Q.i+1} of ${Q.pool.length} · Score ${Q.score}${triv?` · ${wkWN(q.w)}`:""}</div>
    <div class="wk-qcard"><h2>${esc(q.t)}</h2><div class="wk-opts">${q.o.map((o,j)=>`<button data-o="${j}"><span>${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div><div id="wk-fb" class="wk-fb" hidden></div></div>`;
    $$("#wk-q [data-o]").forEach(b=>b.onclick=()=>{const j=+b.dataset.o,ok=j===q.a;$$("#wk-q [data-o]").forEach(x=>{x.disabled=true;const k=+x.dataset.o;if(k===q.a)x.classList.add("ok");else if(k===j)x.classList.add("bad");});
      if(ok)Q.score++;else Q.wrong.push(q);
      const fb=$("#wk-fb");fb.hidden=false;fb.className="wk-fb "+(ok?"ok":"bad");fb.innerHTML=`<strong>${ok?"Correct.":"Not quite."}</strong> ${esc(q.e)}<div><button class="primary" id="wk-next">${Q.i+1<Q.pool.length?"Next question":"See your score"}</button></div>`;
      $("#wk-next").onclick=()=>{Q.i++;draw();window.scrollTo({top:0,behavior:"smooth"});};$("#wk-next").focus();});
  };draw();
}

// ----- tonight's review -----
function wkReview(v){
  const tonight=!!S.wk.nights[wkISO(new Date())],due=wkDueList(),started=WK.filter(w=>S.wk.start[w.id]);
  const total=Object.keys(S.wk.cards).filter(id=>WK_CARDS[id]).length;
  const limit=S.wk.limit||25,list=due.slice(0,limit);
  const head=`<nav class="wk-crumb"><a href="#weeks">‹ All weeks</a></nav>
  <header class="wk-night"><span class="wk-moon big">${wkMoon}</span><div><div class="label">Tonight's review · ${esc(new Date().toLocaleDateString("en-ZA",{weekday:"long",day:"numeric",month:"long"}))}</div>
  <h1>${tonight?"Done for tonight":list.length?`${list.length} verse${list.length===1?"":"s"} to review`:"Nothing due tonight"}</h1>
  <p class="muted">${wkStreak()?`${wkStreak()}-night streak · `:""}${total} verse${total===1?"":"s"} in your review · each one returns just before you would forget it.</p></div></header>`;
  if(!total){v.innerHTML=head+`<div class="wk-empty"><p>Your nightly review fills up as you study. Each day page adds its verses here, and they come back at growing intervals: tomorrow, then in 2, 4, 8, 16 and 32 days.</p><div class="wk-cta"><a class="btn primary" href="#weeks">Choose a week</a><a class="btn" href="#wk-verses">Or start with famous verses</a></div></div>`;return;}
  const settings=`<details class="wk-set"><summary>Review settings</summary><label><input type="checkbox" id="wk-fam" ${S.wk.famous?"checked":""}> Include the famous-verses deck</label><label>Most cards per night <select id="wk-lim">${[10,15,25,40,60].map(n=>`<option ${n===limit?"selected":""}>${n}</option>`).join("")}</select></label></details>`;
  if(!list.length){
    const t=wkToday(),nxt=Object.entries(S.wk.cards).filter(([id])=>WK_CARDS[id]).map(([,c])=>c.due).filter(d=>d>t).sort((a,b)=>a-b)[0];
    v.innerHTML=head+`<div class="wk-empty"><p>${tonight?"You have finished tonight's review.":"No verses are due tonight."} ${nxt?`Next review: ${nxt-t===1?"tomorrow":"in "+(nxt-t)+" days"}.`:""}</p>
    <div class="wk-cta">${started.length?`<button class="primary" id="wk-qq">Quick 5-question quiz from your weeks</button>`:""}<a class="btn" href="#weeks">Study a new day</a></div></div>${settings}`;
    wkSetBind(v);const qq=$("#wk-qq");if(qq)qq.onclick=()=>wkNightQuiz(v,started,true);return;}
  v.innerHTML=head+`<div id="wk-rv"></div>${settings}`;wkSetBind(v);
  wkFlash($("#wk-rv"),list,{mode:Math.random()<.5?"ref":"txt",srs:true,onDone:st=>{
    if(started.length)wkNightQuiz(v,started,false,st);else wkNightEnd(v,st,null);}});
}
function wkSetBind(v){const f=$("#wk-fam");if(f)f.onchange=()=>{S.wk.famous=f.checked;if(f.checked)wkAdd(wkDeck("famous").map(c=>c.id).slice(0,10));save();wkReview(v);};
  const l=$("#wk-lim");if(l)l.onchange=()=>{S.wk.limit=+l.value;save();wkReview(v);};}
function wkNightQuiz(v,started,extra,cst){
  const qs=wkShuf(started.flatMap(w=>w.quiz.map(q=>({q,w})))).slice(0,extra?5:3).map(({q,w})=>{const ord=wkShuf(q[1].map((_,j)=>j));return {w,t:q[0],o:ord.map(j=>q[1][j]),a:ord.indexOf(q[2]),e:q[3]};});
  const host=$("#wk-rv")||v;let i=0,sc=0;
  const draw=()=>{if(i>=qs.length)return extra?wkReview(v):wkNightEnd(v,cst,{sc,n:qs.length});const q=qs[i];
    host.innerHTML=`<div class="label" style="text-align:center">Three questions before bed · ${i+1} of ${qs.length}</div><div class="wk-qcard"><h2>${esc(q.t)}</h2><div class="wk-opts">${q.o.map((o,j)=>`<button data-o="${j}"><span>${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div><div id="wk-fb" class="wk-fb" hidden></div></div>`;
    $$("#v-weeks [data-o]").forEach(b=>b.onclick=()=>{const j=+b.dataset.o,ok=j===q.a;if(ok)sc++;$$("#v-weeks [data-o]").forEach(x=>{x.disabled=true;const k=+x.dataset.o;if(k===q.a)x.classList.add("ok");else if(k===j)x.classList.add("bad");});
      const fb=$("#wk-fb");fb.hidden=false;fb.className="wk-fb "+(ok?"ok":"bad");fb.innerHTML=`<strong>${ok?"Correct.":"Not quite."}</strong> ${esc(q.e)} <span class="muted">(${wkWN(q.w)})</span><div><button class="primary" id="wk-next">Next</button></div>`;$("#wk-next").onclick=()=>{i++;draw();};$("#wk-next").focus();});};
  draw();
}
function wkNightEnd(v,cst,qz){
  S.wk.nights[wkISO(new Date())]=1;save();const st=wkStreak();
  const host=$("#wk-rv")||v;
  host.innerHTML=`<div class="wk-end night"><span class="wk-moon big">${wkMoon}</span><h2>Good night</h2>
  <p>${cst?`${cst.ok} verse${cst.ok===1?"":"s"} remembered${cst.again?`, ${cst.again} repeated`:""}`:""}${qz?` · quiz ${qz.sc}/${qz.n}`:""}</p>
  <p class="muted">${st}-night streak. “In peace in the selfsame I will sleep, and I will rest” (Psalm 4:9).</p>
  <div class="wk-cta"><a class="btn" href="#weeks">Bible Weeks</a><a class="btn" href="#hours-compline">Night Prayer</a></div></div>`;
}

// ----- Defend the Faith track -----
function wkTabs(cur){return `<div class="wk-tabs" role="tablist" aria-label="Section"><button role="tab" data-wktab="bs" aria-selected="${cur==="bs"}"><span class="wk-tab-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg></span><span><b>Bible stories</b><small>${WK.filter(w=>!wkDF(w)).length} weeks through Scripture</small></span></button><button role="tab" data-wktab="df" aria-selected="${cur==="df"}"><span class="wk-tab-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 4 5.5v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10v-6z"/><path d="M12 7v9M8.5 10.5h7"/></svg></span><span><b>Defend the Faith</b><small>Answers for evangelical friends</small></span></button></div>`;}
function wkTabBind(v){$$("[data-wktab]",v).forEach(b=>b.onclick=()=>{if(S.wk.tab===b.dataset.wktab)return;S.wk.tab=b.dataset.wktab;save();renderWeeks(null);window.scrollTo({top:0});});}
function wkDFIndex(v){
  const D=WK.filter(wkDF).sort((a,b)=>a.n-b.n);
  const nV=D.reduce((a,w)=>a+w.days.length,0),nQ=D.reduce((a,w)=>a+w.quiz.length,0),nC=Object.values(WK_CARDS).filter(c=>wkDF(WKI[c.w])).length;
  const started=D.filter(w=>S.wk.start[w.id]).sort((a,b)=>S.wk.start[b.id]-S.wk.start[a.id]);const cur=started.find(w=>wkNextDay(w)!==null);
  const tile=w=>{const n=wkDoneN(w),q=S.wk.quiz[w.id];return `<a class="wk-tile df${n===7?" done":""}" href="#wk-${w.id}">
    <span class="wk-tile-img"><img src="${wkImgSrc(w.hero,true)}" alt="" loading="lazy" decoding="async"><span class="wk-tile-ix">${w.n}</span></span>
    <span class="wk-tile-b"><span class="wk-num">${esc(w.era)}</span><strong>${esc(w.t)}</strong><span class="wk-sub">${esc(w.days.map(d=>wkN(d.key)).join(" · "))}</span>
    <span class="wk-tile-f">${wkProgDots(w)}${q!=null?`<span class="chip${q>=80?" gold":""}">Quiz ${q}%</span>`:""}${n===7?`<span class="chip gold">✓ Complete</span>`:""}</span></span></a>`;};
  const mos=["@four-doctors","@st-peters","ps-ugolino","@pentecost","nt-eyck","@jerome"];
  const all=D.flatMap(w=>w.days.map((d,i)=>({w,d,i})));
  v.innerHTML=`${wkTabs("df")}
  <section class="wk-hero df">
    <div class="wk-mosaic" aria-hidden="true">${mos.map(k=>`<img src="${wkImgSrc(k,true)}" alt="" decoding="async">`).join("")}</div>
    <div class="wk-hero-in"><div class="label">Defend the Faith</div>
      <h1>Always ready to give an answer, with gentleness and reverence.</h1>
      <p>The verses evangelical, non-denominational and Pentecostal Christians most often quote against Catholic teaching, one a day. For each: how it is used, where we agree, the verse in context, the Catholic answer from Scripture, the Fathers and the Catechism, and a 30-second reply you can actually say.</p>
      <div class="wk-stats"><span><b>${D.length}</b> weeks</span><span><b>${nV}</b> verses answered</span><span><b>${nQ}</b> quiz questions</span><span><b>${nC}</b> verses to memorise</span></div>
    </div>
  </section>
  <div class="wk-top">
    <a class="wk-tonight" href="#wk-review"><span class="wk-moon">${wkMoon}</span><span><span class="label">Tonight's review</span><strong>${wkDueList().length?`${wkDueList().length} verses due`:"Nothing due yet"}</strong><span class="muted">Your apologetics verses join the same nightly review.</span></span><span class="wk-go" aria-hidden="true">›</span></a>
    ${(()=>{const w=cur||D[0],i=cur?wkNextDay(cur):0,d=w.days[i];return `<a class="wk-cont" href="#wk-${w.id}${cur?`-d${i+1}`:""}"><img src="${wkImgSrc(d.img||w.hero,true)}" alt="" loading="lazy"><span><span class="label">${cur?`Continue · Week ${w.n}, Day ${i+1}`:"Start here"}</span><strong>${cur?esc(d.t):`Week 1: ${esc(w.t)}`}</strong><span class="muted">${cur?esc(wkN(d.key)):"Begin with the heart of the Gospel: grace, faith and works."}</span></span></a>`;})()}
  </div>
  <div class="wk-dfnote"><b>The spirit of this section.</b> These are fellow Christians, many of whom love Scripture and pray more than we do. The Church honours what is true and holy in them (CCC 818–819). The aim is not to win arguments but to understand our own faith, to show that it is biblical, and to draw friends gently toward the fullness of Christ’s Church. “Sanctify the Lord Christ in your hearts, being ready always to satisfy every one that asketh you a reason of that hope which is in you. But with modesty and fear” (1 Pet 3:15–16).</div>
  <div class="wk-how">
    <div><b>1</b><span><strong>Understand the verse</strong>: how it is used, where we agree, and what the context says.</span></div>
    <div><b>2</b><span><strong>Learn the answer</strong>: Scripture, the Fathers and the Catechism, then the 30-second version.</span></div>
    <div><b>3</b><span><strong>Practise</strong>: the follow-up replies, the nightly verse review and each week's quiz.</span></div>
  </div>
  <h2 class="wk-h2">The seven weeks</h2>
  <div class="wk-grid df">${D.map(tile).join("")}</div>
  <h2 class="wk-h2">Find a verse</h2>
  <p class="muted wk-note">Someone just quoted a verse at you? Type the reference or a word.</p>
  <div class="wk-find"><input type="search" id="wk-dff" placeholder="e.g. Romans 3:28, tongues, Peter, purgatory" aria-label="Find a verse"><span class="wk-find-n muted" id="wk-dfn">${all.length} verses</span></div>
  <ol class="wk-dflist" id="wk-dfl">${all.map(({w,d,i})=>`<li data-s="${esc((wkN(d.key)+" "+d.key+" "+d.t+" "+d.claim+" "+w.t+" "+w.era).toLowerCase())}"><a href="#wk-${w.id}-d${i+1}" class="${S.wk.done[wkKey(w,i)]?"done":""}"><span class="wk-dfref">${esc(wkN(d.key))}</span><span class="wk-dft"><strong>${esc(d.t)}</strong><span class="muted">${esc(d.claim)}</span></span><span class="wk-dfw">Week ${w.n}</span></a></li>`).join("")}</ol>
  <div class="wk-extras" style="margin-top:22px">
    <a class="wk-x" href="#wk-dfquiz"><span class="wk-x-i">?</span><span><strong>Defend the Faith challenge</strong><span class="muted">15 random questions from all seven weeks. Best: ${S.wk.quiz.dfquiz!=null?S.wk.quiz.dfquiz+"%":"not yet played"}</span></span></a>
  </div>
  <p class="wk-src muted">Scripture: Douay-Rheims (Challoner); where its verse numbers differ from most modern Bibles, the text says so. Fathers are cited with their works so you can check them; “In his words” marks a direct quotation, otherwise the entry gives the substance. Catechism references are to the Catechism of the Catholic Church (2nd ed.).</p>`;
  wkTabBind(v);
  const f=$("#wk-dff"),items=$$("#wk-dfl li");f.oninput=()=>{const q=f.value.trim().toLowerCase().replace(/\s+/g," ");let n=0;items.forEach(li=>{const ok=!q||q.split(" ").every(t=>li.dataset.s.includes(t));li.hidden=!ok;if(ok)n++;});$("#wk-dfn").textContent=`${n} verse${n===1?"":"s"}`;};
}
function wkDefHTML(w,i,embed){
  const d=w.days[i];const k=wkKey(w,i),done=!!S.wk.done[k],cards=wkDeck(w.id).filter(c=>c.day===i);
  const seg0=(WK_REF[k]||[])[0];const m=wkImgMeta(d.img);
  const fathers=d.fa.map(f=>`<article class="wk-father wk-rise"><header><span class="wk-fa-i" aria-hidden="true">${esc(f[0].replace(/^(St|Pope St|Pope|The|Bl\.)\s+/,"").charAt(0))}</span><span><strong>${esc(f[0])}</strong><span class="muted">${esc(f[1])} · ${esc(f[2])}</span></span></header>
    <div class="wk-fa-say${f[5]?" q":""}"><span class="wk-fa-l">${f[5]?"In his words":"What he says"}</span>${f[5]?"“":""}${esc(f[3])}${f[5]?"”":""}</div>
    <div class="wk-fa-plain"><span class="wk-fa-l">Why it matters</span>${esc(f[4])}</div></article>`).join("");
  // a second painting inside the answer: the week's hero, or the next day's image
  const alt=[w.hero,...w.days.map(x=>x.img)].find(x=>x&&x!==d.img&&x!==(w.days[i-1]||{}).img)||null;
  const ans=d.answer.map((p,j)=>(j===1&&alt?wkFig(alt,{cls:"wk-inline r"}):"")+`<p class="wk-story-p${j===0?" wk-drop":""}">${esc(p)}</p>`).join("");
  return `${embed?"":`<div class="wk-readbar" aria-hidden="true"><span></span></div>
  <nav class="wk-crumb"><a href="#wk-${w.id}">‹ ${wkWN(w)}: ${esc(w.t)}</a><span>${i>0?`<a href="#wk-${w.id}-d${i}" aria-label="Previous day">‹ Day ${i}</a>`:""}${i<6?`<a href="#wk-${w.id}-d${i+2}" aria-label="Next day">Day ${i+2} ›</a>`:""}</span></nav>`}
  <article class="wk-day df${embed?" embed":""}">
   <header class="wk-dhero${d.img?"":" noimg"}">${d.img?`<img src="${wkImgSrc(d.img)}" alt="${esc(m?m.t:"")}" decoding="async">`:""}
     <div class="wk-dhero-in"><div class="wk-num">Defend the Faith · Week ${w.n} · Day ${i+1} of 7</div><h1>${esc(d.t)}</h1>
     <div class="wk-refrow"><span class="wk-ref">${esc(wkN(d.key))}</span>${seg0?`<a class="wk-open" href="#read-${seg0[0]}-${seg0[1]}-${seg0[2]}">Open in the Bible ›</a>`:""}</div></div>
     ${d.img?`<button class="wk-zoom wk-whero-z" data-wkzoom="${esc(d.img)}" aria-label="About this painting">ⓘ</button>`:""}</header>
   ${embed?"":`<div class="wk-daybar">${w.days.map((x,j)=>`<a href="#wk-${w.id}-d${j+1}" class="${S.wk.done[wkKey(w,j)]?"done":""}${j===i?" cur":""}" aria-label="Day ${j+1}${j===i?" (this day)":""}">${j+1}</a>`).join("")}</div>`}
   <blockquote class="wk-key wk-rise"><p>${esc(wkV(d.key))}</p><cite>${esc(wkN(d.key))}</cite></blockquote>
   <div class="wk-dfpair">
     <section class="wk-dfc claim wk-rise"><div class="wk-dfc-h"><span class="wk-dfc-i" aria-hidden="true">❝</span>As it’s often used</div><p>${esc(d.claim)}</p></section>
     <section class="wk-dfc agree wk-rise"><div class="wk-dfc-h"><span class="wk-dfc-i" aria-hidden="true">✓</span>Where we agree</div><p>${esc(d.agree)}</p></section>
   </div>
   <section class="wk-sec wk-ctx wk-rise"><h2>Read it in context</h2><p>${esc(d.context)}</p>
     <details class="wk-pass"><summary><span>Read ${esc(wkN(d.r))} in the Douay-Rheims</span><span class="wk-chev" aria-hidden="true">⌄</span></summary><div class="wk-ptext"></div></details></section>
   <section class="wk-sec wk-story"><h2>The Catholic answer</h2>${ans}</section>
   <section class="wk-sec"><h2>What the Fathers said</h2><p class="muted wk-note">The first Christians already faced these questions. Each entry names its source.</p><div class="wk-fathers">${fathers}</div></section>
   <section class="wk-sec wk-rise"><div class="wk-ccc"><span class="wk-ccc-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/></svg></span><span><span class="label">The Church teaches</span><strong>Catechism of the Catholic Church, ${esc(d.ccc.replace(/^CCC\s*/,"§§ "))}</strong></span><a class="btn" href="#catechism">Catechism notes ›</a></div></section>
   <section class="wk-sec wk-short wk-rise"><div class="wk-short-h"><span class="label">Say it in 30 seconds</span><button class="wk-copy" data-wkcopy="${esc(wkN(d.key))}">Copy</button></div><p>${esc(d.short)}</p></section>
   <section class="wk-sec"><h2>If they reply…</h2><div class="wk-replies">${d.reply.map(r=>`<details class="wk-reply wk-rise"><summary><span>${esc(r[0])}</span><span class="wk-chev" aria-hidden="true">⌄</span></summary><p>${esc(r[1])}</p></details>`).join("")}</div></section>
   <section class="wk-sec"><h2>Good to know</h2><ol class="wk-facts">${d.facts.map(f=>`<li class="wk-rise">${esc(f)}</li>`).join("")}</ol></section>
   ${cards.length?`<section class="wk-sec"><h2>Memorise tonight</h2><p class="muted wk-note">Knowing the reference by heart is half the conversation. These verses are now in <a href="#wk-review">Tonight's review</a>.</p><div class="wk-mem">${cards.map(c=>`<div class="wk-memc wk-rise"><div class="wk-memr">${esc(wkN(c.ref))}<span class="chip">${esc(wkBoxLabel(c.id))}</span></div><p>${esc(wkV(c.ref))}</p><div class="wk-hook">${esc(c.hook)}</div></div>`).join("")}</div></section>`:""}
   <section class="wk-sec wk-refl"><h2>Practise</h2><p class="wk-ask">Put the answer in your own words, as you would say it to a friend over coffee.</p><label class="label" for="wk-note-${k}">Your answer (saved on this device)</label><textarea class="wk-note" id="wk-note-${k}" rows="4" placeholder="In my own words…">${esc(S.wk.notes[k]||"")}</textarea></section>
   <div class="wk-done">${done?`<span class="chip gold">✓ Studied</span>`:`<button class="primary wk-mark">Mark Day ${i+1} as studied</button>`}
     ${i<6?`<a class="btn" href="#wk-${w.id}-d${i+2}">Next: Day ${i+2} ›</a>`:`<a class="btn" href="#wk-${w.id}-quiz">Take the week's quiz ›</a>`}${embed?`<a class="btn" href="#wk-${w.id}">${wkWN(w)} overview</a>`:""}</div>
  </article>`;
}
