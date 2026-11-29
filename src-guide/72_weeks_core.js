// ---------- Bible Weeks (core): view registration, saved progress, home card and menu entry ----------
// The study content and the pages themselves live in the "weeks" pack (72a–72f + gen_weeks_verses.js).
VIEWS.push("weeks");
S.wk=S.wk||{};["start","done","notes","quiz","cards","nights","seen"].forEach(k=>{S.wk[k]=S.wk[k]||{};});
if(S.wk.famous===undefined)S.wk.famous=false;
const wkToday=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000);};
const wkISO=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function wkDueCount(){const t=wkToday();return Object.values(S.wk.cards).filter(c=>c.due<=t).length;}
function wkStreak(){const d=new Date();if(!S.wk.nights[wkISO(d)])d.setDate(d.getDate()-1);let n=0;while(S.wk.nights[wkISO(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function wkHomeCard(){
  const started=Object.keys(S.wk.start).length,due=wkDueCount(),done=!!S.wk.nights[wkISO(new Date())],st=wkStreak();
  if(!started)return `<a class="wk-home" href="#weeks"><span class="wk-home-img" aria-hidden="true"></span><span class="wk-home-t"><span class="label">New · Bible Weeks</span><strong>Study one Bible story a week</strong><span class="muted">19 weeks from Creation to Revelation: the Fathers explained, museum paintings, trivia quizzes and nightly flashcards.</span></span></a>`;
  return `<a class="wk-home on" href="${due&&!done?"#wk-review":"#weeks"}"><span class="wk-home-moon" aria-hidden="true">☾</span><span class="wk-home-t"><span class="label">Bible Weeks · tonight</span><strong>${done?"Tonight's review is done":due?`${due} verse${due===1?"":"s"} to review tonight`:"Nothing due tonight"}</strong><span class="muted">${st?`${st}-night streak · `:""}${done?"See you tomorrow evening.":due?"About five minutes. Tap to start.":"Open your week to keep going."}</span></span></a>`;
}
if(typeof MORE_LINKS!=="undefined"&&!MORE_LINKS.some(l=>l[0]==="#weeks"))MORE_LINKS.splice(0,0,["#weeks","Bible Weeks","A story a week + nightly review"]);
