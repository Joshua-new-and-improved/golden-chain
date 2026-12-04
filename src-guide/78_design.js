// ---------- Design 2026 · "Vellum, Rubric & Lapis": season thread, Compline (night) mode, line icons for emoji ----------
// Season: one thin band in the liturgical colour of the day. Compline: a reading-friendly dark mode the reader chooses.
(function(){
 const pad=n=>String(n).padStart(2,"0");
 function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da);}
 const DAY=864e5,addD=(d,n)=>new Date(d.getTime()+n*DAY),same=(a,b)=>a.toDateString()===b.toDateString();
 function season(now){
  const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()),y=d.getFullYear();
  const xmas=new Date(y,11,25),adv1=addD(xmas,-((xmas.getDay()||7)+21));     // 4th Sunday before Christmas
  const ep=new Date(y,0,6),bapt=addD(ep,7-ep.getDay());                     // Sunday after 6 January
  const E=easter(y),ash=addD(E,-46),pent=addD(E,49);
  if(d>=xmas||d<=bapt) return ["Christmas","#b8923a"];
  if(d>=adv1) return same(d,addD(adv1,14))?["Gaudete Sunday","#b9587a"]:["Advent","#5b3a7a"];
  if(same(d,addD(E,-2))) return ["Good Friday","#9a2d1f"];
  if(same(d,addD(E,-7))) return ["Palm Sunday","#9a2d1f"];
  if(d>=ash&&d<E) return same(d,addD(E,-21))?["Laetare Sunday","#b9587a"]:["Lent","#5b3a7a"];
  if(same(d,pent)) return ["Pentecost","#9a2d1f"];
  if(d>=E&&d<pent) return ["Easter","#b8923a"];
  return ["Ordinary Time","#2f6a3c"];
 }
 window.gcSeason=season;
 const [sName,sCol]=season(new Date());
 document.documentElement.style.setProperty("--season",sCol);
 document.documentElement.dataset.season=sName;

 // ----- Compline mode: Auto (follows the device) → Day → Compline -----
 const KEY="gc-theme";
 const get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'"auto"')}catch(e){return "auto"}};
 function apply(t){const r=document.documentElement;if(t==="day")r.dataset.theme="light";else if(t==="compline")r.dataset.theme="dark";else delete r.dataset.theme;
  const dark=t==="compline"||(t!=="day"&&matchMedia("(prefers-color-scheme: dark)").matches);
  const b=document.getElementById("gc-theme");if(b){b.setAttribute("aria-pressed",String(dark));b.title=dark?"Compline mode is on: switch to Day":"Switch to Compline (night) mode";b.setAttribute("aria-label",b.title);b.innerHTML=dark?ICO.sun:ICO.moon;}
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.setAttribute("content",dark?"#14110d":"#f7f2e8"));}
 window.gcSetTheme=t=>{try{localStorage.setItem(KEY,JSON.stringify(t))}catch(e){}apply(t);};

 // ----- Line icons that replace pictographic emoji in icon slots -----
 const P={
  book:"M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z",
  cross:"M12 3v18M7 8h10",
  pray:"M12 20V9.5L9.6 3.5 8.3 10 5.5 13.2V20M12 20V9.5l2.4-6 1.3 6.5 2.8 3.2V20M4 20h16",
  dove:"M3 13c4 .5 6.5-1.5 8-6 1.2 3 3.2 4.8 6.5 4.8L21 10l-1 4c-1.8 3.2-5.6 5.2-9.6 4.4L6.5 21l.8-3.8C5.3 16.3 3.8 15 3 13z",
  people:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.7-3.6 3.3-5.5 6.5-5.5s5.8 1.9 6.5 5.5M16 4.5a3 3 0 0 1 0 6M18 14.5c2 .6 3.2 2.4 3.5 5.5",
  cap:"M3 9l9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5",
  compass:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z",
  flame:"M12 21c-3.6 0-6-2.5-6-5.8 0-3.7 2.7-5.6 3.7-9.2 2.8 1.8 4.8 4.6 4.8 7.4.9-.8 1.4-1.8 1.4-2.8 1.4 1.4 2.1 3 2.1 4.6 0 3.3-2.4 5.8-6 5.8z",
  bread:"M5 11a4 4 0 0 1 2-7h10a4 4 0 0 1 2 7v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z",
  ring:"M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM9 6l3-3 3 3-3 3z",
  map:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
  search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  candle:"M9 10h6v11H9zM12 10V7.5M12 3c1.1 1.4 1.5 2.5 0 4.3-1.5-1.8-1.1-2.9 0-4.3z",
  scroll:"M8 4h10a2 2 0 0 1 2 2v1h-4M8 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7M8 4a2 2 0 0 1 2 2v12M11 10h4M11 14h4",
  trophy:"M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 21h6M10 17h4",
  speech:"M4 5h16v11H9l-5 4z",
  thought:"M5 15a5 5 0 0 1 1-9.7A6 6 0 0 1 17 6a4.5 4.5 0 0 1 1 8.9H8zM7 19a1.3 1.3 0 1 0 0 .1",
  ladder:"M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8",
  shield:"M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z",
  star:"M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5l-5.4 3 1.2-6-4.5-4.2 6.1-.7z",
  heart:"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  church:"M12 2v4M10 4h4M6 21V11l6-5 6 5v10M10 21v-5h4v5",
  sun:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon:"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  rose:"M12 21v-8M12 13c-3 0-5-2-5-5 2 0 3.5.5 5 2 1.5-1.5 3-2 5-2 0 3-2 5-5 5zM12 17c-2-1-4-1-5 0 1 1.5 3 1.5 5 0",
  bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  pen:"M4 20l4-1 11-11-3-3L5 16z",
  lock:"M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  clip:"M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4L15 7",
  snow:"M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7",
  tree:"M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4",
  teacher:"M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 21v-5a5 5 0 0 1 9-3M13 4h8v9h-5",
  hand:"M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-2.7 0-4.5-1.6-5.8-3.8L3 13.5a1.5 1.5 0 0 1 2.6-1.5L8 15",
  print:"M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z",
  home:"M3 10.5 12 3l9 7.5V21H3z",
  tool:"M14 7a4 4 0 0 0 5.3 5.3L21 14l-7 7-1.7-1.7A4 4 0 0 0 7 14L3 10l4-4z",
  handshake:"M3 12l4-4 4 2 4-3 6 5-6 5-3-2-2 2z",
  wine:"M8 3h8c0 5-1.5 8-4 8s-4-3-4-8zM12 11v8M8 21h8",
  sword:"M14.5 3H21v6.5L9 21l-3-3zM5 16l3 3M3 21l2-2",
  sunrise:"M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M5 9l1.5 1.5M19 9l-1.5 1.5",
  refresh:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",
  mega:"M3 10v4h4l8 5V5L7 10zM18 9a4 4 0 0 1 0 6",
  party:"M4 20l5-14 9 9zM14 3v2M19 4l-1.5 1.5M21 9h-2"};
 const MAP={"📖":"book","✝":"cross","🙏":"pray","📿":"pray","🕊":"dove","👥":"people","🎓":"cap","🧭":"compass","🔥":"flame","❤‍🔥":"flame","🍞":"bread","💍":"ring","🗺":"map","🔍":"search","🕰":"clock","⏰":"clock","📅":"cal","🕯":"candle","📜":"scroll","🏆":"trophy","💬":"speech","💭":"thought","🪜":"ladder","🛡":"shield","✨":"star","🌟":"star","⭐":"star","💛":"heart","💙":"heart","🤍":"heart","❤":"heart","⛪":"church","☀":"sun","🌙":"moon","🌹":"rose","💡":"bulb","✍":"pen","✏":"pen","🔒":"lock","📎":"clip","❄":"snow","🎄":"tree","🧑‍🏫":"teacher","✋":"hand","🖨":"print","🏡":"home","🛠":"tool","🤝":"handshake","🍷":"wine","🗡":"sword","🌅":"sunrise","🔄":"refresh","📣":"mega","🎉":"party"};
 const svg=k=>`<svg class="gc-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${P[k]}"/></svg>`;
 const ICO={sun:svg("sun"),moon:svg("moon")};
 window.gcIcon=e=>{const k=MAP[String(e||"").replace(/️/g,"")];return k?svg(k):esc?esc(e):e;};
 const EMO=/^(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|️?‍\p{Extended_Pictographic})*)️?\s*/u;
 const SKIP="#v-group,#v-groups,.g-chat,.gchat,.gc-pick,.gstick,.greact,[contenteditable],textarea,input,script,style,svg,code";
 function fix(root){
  if(!root||root.nodeType!==1||root.closest&&root.closest(SKIP))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const v=n.nodeValue;if(!v||v.length>400)return 2;const t=v.trimStart();if(!t)return 2;const c=t.codePointAt(0);return c>=0x2600?1:2;}});
  const todo=[];let n;while((n=w.nextNode()))todo.push(n);
  for(const t of todo){const p=t.parentElement;if(!p||p.closest(SKIP))continue;
   const lead=t.nodeValue.match(/^\s*/)[0],m=t.nodeValue.slice(lead.length).match(EMO);if(!m)continue;
   const k=MAP[m[1].replace(/️/g,"")];if(!k)continue;
   const s=document.createElement("span");s.className="gc-ico-w";s.innerHTML=svg(k);
   const rest=t.nodeValue.slice(lead.length+m[0].length);
   p.insertBefore(s,t);t.nodeValue=rest?(" "+rest).replace(/^\s+/," "):"";
   if(!rest)p.classList.add("gc-ico-slot");}
 }
 let q=new Set(),raf=0;
 const mo=new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(x=>{if(x.nodeType===1)q.add(x);else if(x.nodeType===3&&x.parentElement)q.add(x.parentElement);});
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;const a=[...q];q.clear();a.forEach(fix);});});
 function boot(){
  fix(document.body);
  mo.observe(document.body,{childList:true,subtree:true});
  const hw=document.querySelector("header.top .wrap");
  if(hw&&!document.getElementById("gc-theme")){const b=document.createElement("button");b.id="gc-theme";b.type="button";b.className="gc-theme";
   b.onclick=()=>{const dark=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);gcSetTheme(dark?"day":"compline");toast&&toast(dark?"Day mode":"Compline mode: easier on the eyes at night");};
   hw.appendChild(b);}
  apply(get());
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>apply(get()));
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
