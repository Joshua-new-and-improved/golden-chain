// ---------- Anno Domini: your year in the Golden Chain (the app's "Wrapped") ----------
// Appears only in its season: from the Wednesday after US Thanksgiving (the day Spotify Wrapped usually drops)
// until Epiphany, 6 January. Built on this device's own data; shared as 1080×1920 images (Instagram, WhatsApp…).
(function(){
const YT_KEY="yt";
function adOpenDate(Y){const n1=new Date(Y,10,1);const thu=1+((4-n1.getDay()+7)%7)+21;return new Date(Y,10,thu+6);} // Wed after 4th Thu of Nov
function adYear(now){now=now||new Date();
  let pv=null;try{pv=localStorage.getItem("gc-ad-preview");}catch(e){}
  if(pv)return +pv||now.getFullYear();
  const y=now.getFullYear();
  if(now>=adOpenDate(y))return y;
  if(now.getMonth()===0&&now.getDate()<=6)return y-1;
  return null;}
window.adYear=adYear;

// ---- year-round tally (reading time, books, chapters, Mass/Hours days) for next year's recap ----
setInterval(()=>{
  if(document.visibilityState!=="visible")return;
  const h=location.hash||"#home";const y=new Date().getFullYear(),d=isoDay(new Date());
  const kind=/^#(reader|read-)/.test(h)?"bible":/^#mass/.test(h)?"mass":/^#hours/.test(h)?"hours":/^#(weeks|wk-)/.test(h)?"weeks":/^#(lesson|academy|theology|dq-|catechism)/.test(h)?"learn":null;
  if(!kind)return;
  S[YT_KEY]=S[YT_KEY]||{};const T=S[YT_KEY][y]=S[YT_KEY][y]||{secs:0,books:{},ch:{},mass:{},hours:{},kinds:{}};
  T.secs+=15;T.kinds[kind]=(T.kinds[kind]||0)+15;
  if(kind==="bible"&&S.book){T.books[S.book]=(T.books[S.book]||0)+15;T.ch[S.book+"|"+(S.ch||1)]=1;}
  if(kind==="mass")T.mass[d]=1;if(kind==="hours")T.hours[d]=1;
  if(!(T.secs%60))save();
},15000);

// ---- the numbers ----
const bookName=s=>{try{const b=BIBLE_INDEX.find(b=>b.slug===s);if(b)return b.name;}catch(e){}return String(s||"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());};
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
function adStats(Y){
  const inY=t=>{const d=new Date(typeof t==="string"&&/^\d{4}-\d\d-\d\d$/.test(t)?t+"T12:00":t);return d.getFullYear()===Y;};
  const T=((S[YT_KEY]||{})[Y])||{secs:0,books:{},ch:{},mass:{},hours:{},kinds:{}};
  const rl=S.rlog||{};const dset=new Set(Object.keys(rl).filter(d=>d.startsWith(Y+"-")));
  Object.keys(T.mass||{}).concat(Object.keys(T.hours||{})).forEach(d=>dset.add(d));
  const days=[...dset].sort();
  let best=0,run=0,prev=null,bestEnd=null;
  days.forEach(d=>{const t=new Date(d+"T12:00");run=prev&&Math.round((t-prev)/864e5)===1?run+1:1;if(run>best){best=run;bestEnd=d;}prev=t;});
  const months=Array(12).fill(0);days.forEach(d=>months[+d.slice(5,7)-1]++);
  const topM=months.indexOf(Math.max(...months));
  const books={};Object.entries(rl).forEach(([d,v])=>{if(d.startsWith(Y+"-")&&typeof v==="string"&&v.includes("|")){const b=v.split("|")[0];if(b&&b!=="bible")books[b]=(books[b]||0)+60;}});
  Object.entries(T.books||{}).forEach(([b,s])=>books[b]=(books[b]||0)+s);
  const topB=Object.entries(books).sort((a,b)=>b[1]-a[1])[0];
  const massDays=new Set([...Object.keys(rl).filter(d=>d.startsWith(Y+"-")&&rl[d]==="mass"),...Object.keys(T.mass||{})]).size;
  const hoursDays=new Set([...Object.keys(rl).filter(d=>d.startsWith(Y+"-")&&rl[d]==="hours"),...Object.keys(T.hours||{})]).size;
  const W=S.wk||{};const wkDone=Object.entries(W.done||{}).filter(([k,t])=>inY(t));
  const wkIds={};wkDone.forEach(([k])=>{const id=k.replace(/-\d+$/,"");wkIds[id]=(wkIds[id]||0)+1;});
  const favWk=Object.entries(wkIds).sort((a,b)=>b[1]-a[1])[0];
  let favWkName=null;try{if(favWk&&typeof WK!=="undefined"){const w=WK.find(w=>w.id===favWk[0]);if(w)favWkName=w.t;}}catch(e){}
  const nights=Object.keys(W.nights||{}).filter(d=>d.startsWith(Y+"-")).length;
  const lessons=Object.values(S.complete||{}).filter(inY).length;
  const ccc=Object.values(S.ccc||{}).filter(inY).length;
  const adv=Object.values((S.adv||{}).done||{}).filter(v=>String(v).startsWith(String(Y))).length;
  const hl=Object.keys(S.vhl||{}).length+Object.keys(S.hl||{}).length,notes=Object.keys(S.vnote||{}).length;
  const prayers=Object.keys(S.myPrayers||{}).length;
  const cards=Object.keys(S.cards||{}).length+Object.keys(W.cards||{}).length;
  const heat=[];const jan1=new Date(Y,0,1);for(let i=0;i<(Y%4===0?366:365);i++){const t=new Date(Y,0,1+i);heat.push(dset.has(isoDay(t))?1:0);}
  const st={Y,days:days.length,best,bestEnd,months,topM:days.length?topM:-1,topMN:months[topM]||0,topB:topB?topB[0]:null,topBName:topB?bookName(topB[0]):null,
    minutes:Math.round((T.secs||0)/60),chapters:Object.keys(T.ch||{}).length,massDays,hoursDays,wkDays:wkDone.length,wkCount:Object.keys(wkIds).length,favWkName,favWkDays:favWk?favWk[1]:0,
    nights,lessons,ccc,adv,hl,notes,prayers,cards,heat,firstDay:days[0]||null,jan1dow:jan1.getDay()};
  const sc={lectio:st.days*1+st.chapters*.5,pilgrim:st.wkDays*3+nights*2,doctor:lessons*4+ccc*1.5,liturgist:(massDays+hoursDays)*2,watchman:adv*4+prayers*3,contemplative:hl*.5+notes*2};
  const tot=Object.values(sc).reduce((a,b)=>a+b,0);
  st.arch=tot<12?"beginner":Object.entries(sc).sort((a,b)=>b[1]-a[1])[0][0];
  st.total=tot;
  st.verse=AD_VERSES[(st.days*7+st.wkDays*3+lessons+adv+hl+Y)%AD_VERSES.length];
  return st;}
const AD_ARCH={
 lectio:{name:"The Lectio Soul",saint:"St Jerome",img:"img/saints/jerome.webp",pos:"50% 30%",q:"Ignorance of Scripture is ignorance of Christ.",src:"St Jerome, Commentary on Isaiah, Prologue",why:"Your year was built on the Word: day after day you came back to Scripture."},
 pilgrim:{name:"The Pilgrim",saint:"St Augustine",img:"img/saints/augustine.webp",pos:"50% 25%",q:"Our heart is restless until it rests in you.",src:"St Augustine, Confessions I.1",why:"You walked the long road of salvation history, week by week, story by story."},
 doctor:{name:"The Doctor",saint:"St Thomas Aquinas",img:"img/saints/aquinas.webp",pos:"50% 22%",q:"Grace does not destroy nature, but perfects it.",src:"St Thomas Aquinas, Summa Theologiae I q.1 a.8 ad 2",why:"You wanted to understand what you believe, and you did the work."},
 liturgist:{name:"The Liturgist",saint:"St Benedict",img:"img/saints/benedict.webp",pos:"60% 30%",q:"Let nothing be preferred to the Work of God.",src:"Rule of St Benedict, ch. 43",why:"Your year kept time with the Church: her Mass readings and her Hours."},
 watchman:{name:"The Watchman",saint:"St John the Baptist",img:"img/wk/mi-sellaio.webp",pos:"50% 25%",q:"He must increase: but I must decrease.",src:"John 3:30",why:"You kept watch: prayer, the Advent challenge, a heart turned to the coming Lord."},
 contemplative:{name:"The Contemplative",saint:"St Teresa of Ávila",img:"img/saints/teresa.webp",pos:"50% 25%",q:"Let nothing disturb you… God alone suffices.",src:"St Teresa of Ávila, her bookmark",why:"You lingered: marking verses, writing notes, pondering things in your heart."},
 beginner:{name:"The Beginner",saint:"St Peter",img:"img/saints/peter.webp",pos:"50% 25%",q:"Lord, to whom shall we go? Thou hast the words of eternal life.",src:"John 6:69",why:"Every saint started somewhere. Your Golden Chain is just beginning."}};
const AD_VERSES=[["For I know the thoughts that I think towards you, saith the Lord, thoughts of peace, and not of affliction, to give you an end and patience.","Jeremiah 29:11"],["But they that hope in the Lord shall renew their strength, they shall take wings as eagles, they shall run and not be weary, they shall walk and not faint.","Isaiah 40:31"],["I can do all things in him who strengtheneth me.","Philippians 4:13"],["Have confidence in the Lord with all thy heart, and lean not upon thy own prudence.","Proverbs 3:5"],["The Lord is my light and my salvation, whom shall I fear?","Psalm 26:1 (27:1)"],["The mercies of the Lord… are new every morning, great is thy faithfulness.","Lamentations 3:22–23"],["And we know that to them that love God all things work together unto good.","Romans 8:28"],["Seek ye therefore first the kingdom of God, and his justice, and all these things shall be added unto you.","Matthew 6:33"],["Behold I do new things, and now they shall spring forth.","Isaiah 43:19"],["Take courage, and be strong. Fear not… because the Lord thy God is with thee in all things whatsoever thou shalt go to.","Joshua 1:9"],["My grace is sufficient for thee: for power is made perfect in infirmity.","2 Corinthians 12:9"],["Behold, I make all things new.","Revelation 21:5"]];

// ---- slides (one spec drives both the screen and the shared image) ----
const TH={intro:["#120c08","#3a2412","#d6b46a","#efe6d4"],days:["#0b1430","#22397a","#e8c877","#eef1fb"],month:["#2a0a0e","#7a1f24","#f2c9a0","#fbeee6"],weeks:["#0a1f14","#1f5136","#e2c86e","#eaf4ec"],
 learn:["#170f26","#47306e","#d9c2ff","#f3eefc"],pray:["#160d06","#5a3412","#ffcf7a","#fdf1e0"],arch:["#0b0907","#0b0907","#d6b46a","#f6efe2"],verse:["#f7f2e8","#efe4cf","#9a2d1f","#1e1a15"],sum:["#0d0b08","#2b2217","#d6b46a","#f3ecdf"]};
const N=n=>Number(n||0).toLocaleString("en-ZA");
function adSlides(st){
  const Y=st.Y,out=[];
  out.push({k:"intro",kick:"Golden Chain",big:"Anno Domini",title:String(Y),lines:["Your year in the Golden Chain.","Tap to begin."],art:"chain"});
  if(st.days){
    out.push({k:"days",kick:"Days with Scripture",big:N(st.days),title:st.days===1?"day you opened the Word":"days you opened the Word",lines:[st.best>1?`Your longest unbroken run: ${st.best} days.`:"Every day counts. Next year, aim for a streak.",st.minutes>=30?`${N(st.minutes)} minutes in the Bible, the Mass and the Hours.`:""],art:"heat"});
    if(st.topM>=0||st.topBName)out.push({k:"month",kick:st.topM>=0?"Your month":"Your book",big:st.topM>=0?MONTHS[st.topM]:st.topBName,title:st.topM>=0?`${st.topMN} days in the Word`:"",lines:[st.topBName?`You kept coming back to <b>${esc(st.topBName)}</b>.`:"",st.chapters?`${N(st.chapters)} chapters opened.`:""],art:"months"});
  }
  if(st.wkDays||st.nights)out.push({k:"weeks",kick:"Bible Weeks",big:N(st.wkDays),title:st.wkDays===1?"day of the story of salvation":"days of the story of salvation",lines:[st.wkCount?`Across ${st.wkCount} ${st.wkCount===1?"week":"weeks"} of the Bible.`:"",st.favWkName?`Your favourite: <b>${esc(st.favWkName)}</b>.`:"",st.nights?`${st.nights} ${st.nights===1?"night":"nights"} of review.`:""],art:"rings"});
  if(st.lessons||st.ccc)out.push({k:"learn",kick:"The Academy",big:N(st.lessons+st.ccc),title:"lessons and Catechism sections studied",lines:[st.lessons?`${st.lessons} Academy ${st.lessons===1?"lesson":"lessons"} completed.`:"",st.ccc?`${st.ccc} ${st.ccc===1?"section":"sections"} of the Catechism.`:"","Faith seeking understanding: <i>fides quaerens intellectum</i>."],art:"rings"});
  if(st.massDays||st.hoursDays||st.adv||st.prayers)out.push({k:"pray",kick:"Prayer",big:N(st.massDays+st.hoursDays+st.adv),title:"days of praying with the Church",lines:[st.massDays?`${st.massDays} days with the Mass readings.`:"",st.hoursDays?`${st.hoursDays} days with the Liturgy of the Hours.`:"",st.adv?`${st.adv} days of the Advent challenge.`:"",st.prayers?`${st.prayers} prayer ${st.prayers===1?"intention":"intentions"} shared.`:""],art:"candle"});
  if(st.hl||st.notes)out.push({k:"month",kick:"Your Bible",big:N(st.hl+st.notes),title:"verses marked and notes written",lines:[st.hl?`${N(st.hl)} ${st.hl===1?"highlight":"highlights"}.`:"",st.notes?`${N(st.notes)} ${st.notes===1?"note":"notes"} in the margin.`:"","“Mary kept all these words, pondering them in her heart.” (Luke 2:19)"],art:"none"});
  const A=AD_ARCH[st.arch];
  out.push({k:"arch",kick:"Your year’s patron",big:A.name,title:A.saint,lines:[A.why,`“${A.q}”`,A.src],img:A.img,pos:A.pos,art:"img"});
  out.push({k:"verse",kick:`A word for ${Y+1}`,big:"",title:st.verse[0],lines:[st.verse[1]],art:"verse"});
  out.push({k:"sum",kick:`Anno Domini ${Y}`,big:"",title:"My year in the Golden Chain",lines:[],art:"sum",grid:[["Days in the Word",N(st.days)],["Longest run",st.best?st.best+" days":"–"],["Bible Weeks days",N(st.wkDays)],["Lessons studied",N(st.lessons+st.ccc)],["Days of prayer",N(st.massDays+st.hoursDays+st.adv)],["Verses marked",N(st.hl)]],arch:A,verse:st.verse});
  return out;}

// ---- on-screen story player ----
let PL=null;
function slideHTML(s,st,i){
  const [b1,b2,acc,ink]=TH[s.k];
  const L=(s.lines||[]).filter(Boolean).map(l=>`<p>${l}</p>`).join("");
  let art="";
  if(s.art==="heat"){art=`<div class="adw-heat" style="--a:${acc}">${st.heat.map(v=>`<i${v?' class="on"':""}></i>`).join("")}</div>`;}
  if(s.art==="months"){const mx=Math.max(1,...st.months);art=`<div class="adw-months">${st.months.map((v,m)=>`<div><span style="height:${Math.max(4,v/mx*100)}%;${m===st.topM?`background:${acc}`:""}"></span><b>${MONTHS[m][0]}</b></div>`).join("")}</div>`;}
  if(s.art==="chain"){art=`<div class="adw-chain">${Array.from({length:9}).map((_,j)=>`<i style="animation-delay:${j*.12}s"></i>`).join("")}</div>`;}
  if(s.art==="candle"){art=`<div class="adw-flame"><i></i></div>`;}
  if(s.art==="rings"){art=`<div class="adw-rings"><i></i><i></i><i></i></div>`;}
  if(s.k==="arch")return `<div class="adw-s adw-arch" style="--b1:${b1};--b2:${b2};--a:${acc};--ink:${ink}"><img src="${s.img}" alt="${esc(s.title)}" style="object-position:${s.pos}"><div class="adw-shade"></div><div class="adw-in adw-bottom"><div class="adw-k">${esc(s.kick)}</div><div class="adw-big adw-name">${esc(s.big)}</div><div class="adw-t">${esc(s.title)}</div><p>${esc(s.lines[0])}</p><blockquote>${esc(s.lines[1])}<cite>${esc(s.lines[2])}</cite></blockquote></div></div>`;
  if(s.k==="verse")return `<div class="adw-s adw-verse" style="--b1:${b1};--b2:${b2};--a:${acc};--ink:${ink}"><div class="adw-in adw-mid"><div class="adw-k">${esc(s.kick)}</div><div class="adw-orn">✦</div><blockquote>${esc(s.title)}</blockquote><cite>${esc(s.lines[0])}</cite><p class="adw-small">Write it somewhere you will see it every morning.</p></div></div>`;
  if(s.k==="sum")return `<div class="adw-s adw-sum" style="--b1:${b1};--b2:${b2};--a:${acc};--ink:${ink}"><div class="adw-in"><div class="adw-k">${esc(s.kick)}</div><div class="adw-t adw-sumt">${esc(s.title)}</div><div class="adw-sumhero"><img src="${s.arch.img}" alt="" style="object-position:${s.arch.pos}"><div><span>Patron</span><b>${esc(s.arch.name)}</b><em>${esc(s.arch.saint)}</em></div></div><div class="adw-grid">${s.grid.map(([a,b])=>`<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join("")}</div><div class="adw-sumv">“${esc(s.verse[0].length>110?s.verse[0].slice(0,108).replace(/\s\S*$/,"")+"…":s.verse[0])}” <span>${esc(s.verse[1])}</span></div></div></div>`;
  return `<div class="adw-s adw-${s.k}" style="--b1:${b1};--b2:${b2};--a:${acc};--ink:${ink}"><div class="adw-in"><div class="adw-k">${esc(s.kick)}</div><div class="adw-big${s.big.length>7?" adw-bigw":""}">${esc(s.big)}</div>${s.title?`<div class="adw-t">${esc(s.title)}</div>`:""}${L}</div>${art}</div>`;}
function adOpen(){
  const Y=adYear();if(Y==null){toast("Anno Domini returns in December.");return;}
  const go=()=>{
    const st=adStats(Y),sl=adSlides(st);
    let el=document.getElementById("ad");if(el)el.remove();
    el=document.createElement("div");el.id="ad";el.className="adw";el.setAttribute("role","dialog");el.setAttribute("aria-label",`Anno Domini ${Y}: your year in the Golden Chain`);
    el.innerHTML=`<div class="adw-stage"><div class="adw-bars">${sl.map(()=>`<i><b></b></i>`).join("")}</div>
      <div class="adw-top"><span>Golden Chain · Anno Domini ${Y}</span><button class="adw-x" aria-label="Close">✕</button></div>
      <div class="adw-deck"></div>
      <button class="adw-prev" aria-label="Previous"></button><button class="adw-next" aria-label="Next"></button>
      <div class="adw-act"><button class="adw-share">${svgI("M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5")}Share</button><button class="adw-wa">${svgI("M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6z")}WhatsApp</button><button class="adw-save">${svgI("M12 3v12M7 10l5 5 5-5M5 21h14")}Save</button></div></div>`;
    document.body.appendChild(el);document.body.classList.add("adw-lock");
    PL={el,sl,st,i:0,t:null,paused:false};
    const deck=el.querySelector(".adw-deck");
    const show=i=>{PL.i=Math.max(0,Math.min(sl.length-1,i));deck.innerHTML=slideHTML(sl[PL.i],st,PL.i);
      const dur=sl[PL.i].k==="arch"||sl[PL.i].k==="verse"?9000:7000;el.querySelectorAll(".adw-bars i").forEach((b,j)=>{b.className="";void b.offsetWidth;b.className=j<PL.i?"done":j===PL.i?"cur":"";b.firstChild.style.animationDuration=dur+"ms";});
      clearTimeout(PL.t);if(PL.i<sl.length-1)PL.t=setTimeout(()=>{if(!PL.paused)show(PL.i+1);},dur);
      el.classList.toggle("last",PL.i===sl.length-1);el.classList.toggle("light",sl[PL.i].k==="verse");};
    PL.show=show;
    el.querySelector(".adw-next").onclick=()=>show(PL.i+1);el.querySelector(".adw-prev").onclick=()=>show(PL.i-1);
    el.querySelector(".adw-x").onclick=adClose;
    const hold=on=>{PL.paused=on;el.classList.toggle("paused",on);if(!on){clearTimeout(PL.t);PL.t=setTimeout(()=>show(PL.i+1),4000);}};
    deck.onpointerdown=()=>hold(true);deck.onpointerup=deck.onpointerleave=()=>PL.paused&&hold(false);
    el.querySelector(".adw-share").onclick=()=>adShare(sl[PL.i],st,"share");
    el.querySelector(".adw-save").onclick=()=>adShare(sl[PL.i],st,"save");
    el.querySelector(".adw-wa").onclick=()=>adShare(sl[PL.i],st,"wa");
    el.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(PL.i+1);if(e.key==="ArrowLeft")show(PL.i-1);if(e.key==="Escape")adClose();});
    el.tabIndex=-1;el.focus();show(0);
    S.adSeen=S.adSeen||{};S.adSeen[Y]=1;save();
  };
  if(typeof packLoad==="function")packLoad(["weeks"]).then(go).catch(go);else go();}
function adClose(){const el=document.getElementById("ad");if(el)el.remove();document.body.classList.remove("adw-lock");if(PL)clearTimeout(PL.t);PL=null;if(location.hash==="#wrapped"||location.hash==="#anno-domini")history.replaceState(null,"","#home");}
const svgI=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
window.adOpen=adOpen;window.adPL=()=>PL;

// ---- the shareable image: 1080 × 1920, drawn on canvas from the same spec ----
const imgCache={};
const loadImg=src=>imgCache[src]||(imgCache[src]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;}));
function wrap(ctx,text,x,y,maxW,lh,align){const words=String(text).split(/\s+/);let line="",lines=[];words.forEach(w=>{const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});if(line)lines.push(line);
  lines.forEach((l,i)=>{ctx.textAlign=align||"left";ctx.fillText(l,x,y+i*lh);});return y+lines.length*lh;}
const strip=s=>String(s||"").replace(/<[^>]+>/g,"");
async function adCanvas(s,st){
  await Promise.all(['600 120px "Cormorant Garamond"','italic 500 80px "Cormorant Garamond"','600 40px Inter','400 44px Literata','italic 400 44px Literata','500 80px Literata'].map(f=>document.fonts&&document.fonts.load(f).catch(()=>{})));
  const W=1080,H=1920,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const [b1,b2,acc,ink]=TH[s.k];
  const g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,b1);g.addColorStop(1,b2);x.fillStyle=g;x.fillRect(0,0,W,H);
  const rg=x.createRadialGradient(W*.5,H*.18,10,W*.5,H*.18,W*.9);rg.addColorStop(0,acc+"40");rg.addColorStop(1,acc+"00");x.fillStyle=rg;x.fillRect(0,0,W,H);
  // grain
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;x.globalAlpha=.06;for(let i=0;i<9000;i++){x.fillStyle=rnd()>.5?"#fff":"#000";x.fillRect(rnd()*W,rnd()*H,2,2);}x.globalAlpha=1;
  const light=s.k==="verse";
  const muted=light?"#6b6152":"rgba(255,255,255,.72)";
  if(s.k==="arch"){try{const im=await loadImg(s.img);const r=Math.max(W/im.width,H/im.height),iw=im.width*r,ih=im.height*r;const [px,py]=s.pos.split(" ").map(p=>parseFloat(p)/100);x.drawImage(im,(W-iw)*px,(H-ih)*py,iw,ih);}catch(e){}
    const sh=x.createLinearGradient(0,H*.35,0,H);sh.addColorStop(0,"rgba(11,9,7,0)");sh.addColorStop(.55,"rgba(11,9,7,.85)");sh.addColorStop(1,"rgba(11,9,7,.97)");x.fillStyle=sh;x.fillRect(0,0,W,H);const tg=x.createLinearGradient(0,0,0,320);tg.addColorStop(0,"rgba(11,9,7,.7)");tg.addColorStop(1,"rgba(11,9,7,0)");x.fillStyle=tg;x.fillRect(0,0,W,320);}
  // header
  x.fillStyle=acc;x.font='600 30px Inter';try{x.letterSpacing="6px";}catch(e){}x.textAlign="left";x.fillText(`GOLDEN CHAIN  ·  ANNO DOMINI ${st.Y}`,90,150);try{x.letterSpacing="0px";}catch(e){}
  x.fillStyle=light?"#1e1a15":ink;
  if(s.k==="arch"){let y=1010;x.fillStyle=acc;x.font='600 34px Inter';try{x.letterSpacing="5px";}catch(e){}x.fillText(s.kick.toUpperCase(),90,y);try{x.letterSpacing="0px";}catch(e){}
    x.fillStyle=ink;x.font='600 128px "Cormorant Garamond"';y=wrap(x,s.big,90,y+130,900,124);x.font='italic 500 64px "Cormorant Garamond"';x.fillStyle=acc;y=wrap(x,s.title,90,y+10,900,70);
    x.fillStyle=muted;x.font='400 40px Literata';y=wrap(x,s.lines[0],90,y+40,900,58);x.fillStyle=ink;x.font='italic 500 52px "Cormorant Garamond"';y=wrap(x,s.lines[1],90,y+50,900,62);x.fillStyle=muted;x.font='500 30px Inter';wrap(x,s.lines[2],90,y+16,900,40);}
  else if(s.k==="verse"){x.fillStyle=acc;x.font='600 34px Inter';try{x.letterSpacing="5px";}catch(e){}x.textAlign="center";x.fillText(s.kick.toUpperCase(),W/2,560);try{x.letterSpacing="0px";}catch(e){}
    x.font='600 70px "Cormorant Garamond"';x.fillText("✦",W/2,680);x.fillStyle="#1e1a15";x.font='italic 500 82px "Cormorant Garamond"';const y=wrap(x,"“"+s.title+"”",W/2,820,880,98,"center");x.fillStyle=acc;x.font='600 38px Inter';x.textAlign="center";x.fillText(s.lines[0],W/2,y+60);}
  else if(s.k==="sum"){x.fillStyle=ink;x.font='600 92px "Cormorant Garamond"';wrap(x,s.title,90,300,900,96);
    try{const im=await loadImg(s.arch.img);const bx=90,by=470,bw=900,bh=420;x.save();x.beginPath();x.roundRect?x.roundRect(bx,by,bw,bh,36):x.rect(bx,by,bw,bh);x.clip();const r=Math.max(bw/im.width,bh/im.height),iw=im.width*r,ih=im.height*r;const [px,py]=s.arch.pos.split(" ").map(p=>parseFloat(p)/100);x.drawImage(im,bx+(bw-iw)*px,by+(bh-ih)*py,iw,ih);const sg=x.createLinearGradient(0,by,0,by+bh);sg.addColorStop(.3,"rgba(13,11,8,0)");sg.addColorStop(1,"rgba(13,11,8,.9)");x.fillStyle=sg;x.fillRect(bx,by,bw,bh);x.restore();
      x.fillStyle=acc;x.font='600 26px Inter';x.fillText("PATRON OF MY YEAR",bx+40,by+bh-118);x.fillStyle=ink;x.font='600 64px "Cormorant Garamond"';x.fillText(s.arch.name,bx+40,by+bh-56);x.font='italic 500 40px "Cormorant Garamond"';x.fillStyle=acc;x.textAlign="right";x.fillText(s.arch.saint,bx+bw-40,by+bh-56);x.textAlign="left";}catch(e){}
    s.grid.forEach(([a,b],i)=>{const col=i%2,row=Math.floor(i/2),gx=90+col*460,gy=1000+row*200;x.strokeStyle=acc+"55";x.lineWidth=2;x.beginPath();x.moveTo(gx,gy);x.lineTo(gx+420,gy);x.stroke();x.fillStyle=acc;x.font='500 80px Literata';x.fillText(b,gx,gy+100);x.fillStyle=muted;x.font='500 30px Inter';x.fillText(a,gx,gy+150);});
    x.fillStyle=ink;x.font='italic 500 46px "Cormorant Garamond"';const v=s.verse[0].length>110?s.verse[0].slice(0,108).replace(/\s\S*$/,"")+"…":s.verse[0];const y=wrap(x,"“"+v+"”",90,1640,900,54);x.fillStyle=acc;x.font='600 28px Inter';x.fillText(s.verse[1],90,y+10);}
  else if(s.k==="intro"){x.fillStyle=acc;x.font='600 34px Inter';try{x.letterSpacing="6px";}catch(e){}x.fillText("YOUR YEAR IN THE GOLDEN CHAIN",90,560);try{x.letterSpacing="0px";}catch(e){}
    x.fillStyle=ink;x.font='600 210px "Cormorant Garamond"';x.fillText("Anno",80,780);x.fillText("Domini",80,970);
    x.fillStyle=acc;x.font='500 300px Literata';try{x.letterSpacing="-8px";}catch(e){}x.fillText(String(st.Y),70,1280);try{x.letterSpacing="0px";}catch(e){}
    x.strokeStyle=acc;x.lineWidth=11;for(let i=0;i<7;i++){x.beginPath();if(i%2)x.ellipse(170+i*118,1500,62,22,0,0,Math.PI*2);else x.ellipse(170+i*118,1500,70,42,0,0,Math.PI*2);x.stroke();}
    x.fillStyle=muted;x.font='italic 400 42px Literata';x.fillText("Anno Domini: in the year of the Lord.",90,1640);}
  else{let y=560;x.fillStyle=acc;x.font='600 34px Inter';try{x.letterSpacing="5px";}catch(e){}x.fillText(s.kick.toUpperCase(),90,y);try{x.letterSpacing="0px";}catch(e){}
    x.fillStyle=acc;const num=/^[\d,\s]+$/.test(s.big);const bigSize=num?(s.big.length>4?240:300):s.big.length>9?150:s.big.length>6?190:300;x.font=num?`500 ${bigSize}px Literata`:`600 ${bigSize}px "Cormorant Garamond"`;y=wrap(x,s.big,84,y+bigSize*.95,920,bigSize*.95);
    if(s.title){x.fillStyle=ink;x.font=s.k==="intro"?'600 220px "Cormorant Garamond"':'600 70px "Cormorant Garamond"';y=wrap(x,s.title,90,y+(s.k==="intro"?170:30),900,s.k==="intro"?200:76);}
    x.font='400 42px Literata';(s.lines||[]).filter(Boolean).forEach(l=>{x.fillStyle=l.startsWith("“")?ink:muted;y=wrap(x,strip(l),90,y+46,900,60);});
    if(s.art==="heat"){const sz=13.5,gap=3.4,ox=90,oy=1390;st.heat.forEach((v,i)=>{const d=i+st.jan1dow;const cx=ox+Math.floor(d/7)*(sz+gap),cy=oy+(d%7)*(sz+gap);x.fillStyle=v?acc:"rgba(255,255,255,.1)";x.fillRect(cx,cy,sz,sz);});x.fillStyle=muted;x.font='500 26px Inter';x.fillText("Every square is a day of "+st.Y+". Gold: a day with Scripture.",90,oy+7*(sz+gap)+46);}
    if(s.art==="months"){const mx=Math.max(1,...st.months),bw=56,ox=100,base=1680;st.months.forEach((v,m)=>{const h=Math.max(6,v/mx*300);x.fillStyle=m===st.topM?acc:"rgba(255,255,255,.22)";x.fillRect(ox+m*72,base-h,bw,h);x.fillStyle=muted;x.font='500 26px Inter';x.textAlign="center";x.fillText(MONTHS[m][0],ox+m*72+bw/2,base+44);x.textAlign="left";});}
  }
  // footer
  x.strokeStyle=light?"rgba(30,26,21,.18)":"rgba(255,255,255,.18)";x.lineWidth=2;x.beginPath();x.moveTo(90,H-200);x.lineTo(W-90,H-200);x.stroke();
  x.fillStyle=acc;x.font='600 48px "Cormorant Garamond"';x.textAlign="left";x.fillText("Golden Chain",90,H-128);
  x.fillStyle=light?"#6b6152":"rgba(255,255,255,.62)";x.font='500 25px Inter';x.fillText("joshua-new-and-improved.github.io/golden-chain",90,H-82);
  x.textAlign="right";x.font='600 25px Inter';x.fillStyle=acc;x.fillText("Bible · Catechism · Mass",W-90,H-128);x.textAlign="left";
  return c;}
const SITE="https://joshua-new-and-improved.github.io/golden-chain/";
async function adShare(s,st,how){
  const btn=document.querySelector(how==="save"?".adw-save":how==="wa"?".adw-wa":".adw-share");if(btn)btn.classList.add("busy");
  if(PL)PL.paused=true;
  try{
    const c=await adCanvas(s,st);const blob=await new Promise(r=>c.toBlob(r,"image/png"));
    const name=`golden-chain-anno-domini-${st.Y}-${s.k}.png`;const file=new File([blob],name,{type:"image/png"});
    const text=`My Anno Domini ${st.Y} in the Golden Chain: ${st.days} days in the Word. Patron of my year: ${AD_ARCH[st.arch].saint}. ${SITE}`;
    if(how!=="save"&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:`Anno Domini ${st.Y}`,text});}
    else if(how==="wa"){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank"),400);toast("Image saved. Attach it in WhatsApp.");}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast(how==="save"?"Saved. Post it to your Instagram story.":"Image saved: share it from your gallery to Instagram or WhatsApp.");}
  }catch(e){if(e&&e.name!=="AbortError")toast("Couldn't make the image on this device.");}
  finally{if(btn)btn.classList.remove("busy");if(PL)PL.paused=false;}}
window.adCanvas=adCanvas;window.adStats=adStats;window.adSlides=adSlides;

// ---- the home banner, only in season ----
function adBanner(){
  const Y=adYear();const v=document.getElementById("v-home");if(!v||Y==null)return;
  if(v.querySelector(".adw-ban"))return;
  const seen=S.adSeen&&S.adSeen[Y];
  const b=document.createElement("a");b.href="#wrapped";b.className="adw-ban";
  b.innerHTML=`<div class="adw-ban-art" aria-hidden="true">${Array.from({length:5}).map(()=>"<i></i>").join("")}</div><div class="adw-ban-t"><span>${seen?"Watch it again":"New · only until Epiphany"}</span><b>Anno Domini ${Y}</b><em>Your year in the Golden Chain</em></div><div class="adw-ban-go" aria-hidden="true">›</div>`;
  v.insertBefore(b,v.firstChild);}
if(typeof renderHome==="function"){const _rh=renderHome;renderHome=function(){const r=_rh.apply(this,arguments);try{adBanner();}catch(e){}return r;};}
function adHash(){if(location.hash==="#wrapped"||location.hash==="#anno-domini")setTimeout(adOpen,60);}
window.addEventListener("hashchange",adHash);
if(document.readyState==="complete")adHash();else window.addEventListener("load",adHash);
})();
