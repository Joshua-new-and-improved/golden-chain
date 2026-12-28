// ---------- Report a mistake: from any page, a verse, or a commentary note. Opens the reader's own email app; nothing is stored. ----------
const REP_TO=["vandenheeverjandre","gmail.com"];
const REP_KINDS=["Wrong fact or quotation","Wrong reference","Spelling or wording","Something doesn't work","Something else"];
function repWhere(){const v=VIEWS.map(x=>$("#v-"+x)).find(x=>x&&!x.hidden);const h=(location.hash||"#home");
  if(h==="#home"||h==="")return "Home page";
  if(v&&v.id==="v-reader"&&typeof nameOf==="function")return "Bible: "+nameOf(S.book)+" "+S.ch;
  const t=v&&v.querySelector("h1,h2");const s=t?t.textContent.trim().replace(/\s+/g," "):"";
  return (s||h.slice(1)).slice(0,110);}
function openReport(o){o=o||{};const where=o.where||repWhere();
  let sel=o.quote||"";if(!sel){try{sel=String(getSelection()||"").trim();}catch(e){}}
  sel=sel.replace(/\s+/g," ").slice(0,400);
  const day=typeof todayISO==="function"?todayISO():"";let hs=o.hash||location.hash||"#home";if(day&&(hs==="#mass"||hs==="#hours"))hs+="-"+day;
  const link=(typeof PUBLIC_BASE!=="undefined"?PUBLIC_BASE:location.href.split("#")[0])+hs;let kind=REP_KINDS[0];
  openSheet(`<h2 class="sheet-t">Report a mistake</h2><p class="rep-w"><span class="label">Page</span>${esc(where)}</p>
   <div class="chips-row rep-k" role="group" aria-label="What is wrong?">${REP_KINDS.map((k,i)=>`<button type="button" class="chip" data-rk="${i}" aria-pressed="${!i}">${esc(k)}</button>`).join("")}</div>
   <label class="label" for="rep-q">The words that look wrong</label><textarea id="rep-q" rows="2" maxlength="600" placeholder="Copy or type them here">${esc(sel)}</textarea>
   <label class="label" for="rep-t">What is wrong, and how do you know?</label><textarea id="rep-t" rows="3" maxlength="1200" placeholder="For example: this verse is Isaiah 40:3, not 40:30"></textarea>
   <div class="sheet-acts"><button class="primary" data-rsend>Send by email</button><button data-rcopy>Copy the report</button><button data-sheetx>Cancel</button></div>
   <p class="muted ui rep-n">This opens your own email app, addressed to Joshua, who runs Golden Chain. Nothing is sent until you press send there.</p>`,root=>{
    root.querySelectorAll("[data-rk]").forEach(b=>b.onclick=()=>{kind=REP_KINDS[+b.dataset.rk];root.querySelectorAll("[data-rk]").forEach(x=>x.setAttribute("aria-pressed",x===b));});
    const text=()=>{const q=root.querySelector("#rep-q").value.trim(),t=root.querySelector("#rep-t").value.trim();
      return `Page: ${where}\nLink: ${link}\nDate: ${day}\nType: ${kind}\n${q?`\nThe words:\n“${q}”\n`:""}\nWhat is wrong:\n${t||"(not filled in)"}\n`;};
    const ok=()=>{const q=root.querySelector("#rep-q").value.trim(),t=root.querySelector("#rep-t");if(!q&&!t.value.trim()){toast("Please say what is wrong first.");t.focus();return false;}return true;};
    root.querySelector("[data-rsend]").onclick=()=>{if(!ok())return;
      location.href="mailto:"+REP_TO.join("@")+"?subject="+encodeURIComponent("Golden Chain mistake: "+where)+"&body="+encodeURIComponent(text());
      setTimeout(()=>{closeSheet();toast("Thank you. If no email opened, use “Copy the report” and email it to "+REP_TO.join("@")+".",9000);},500);};
    root.querySelector("[data-rcopy]").onclick=()=>{if(!ok())return;const t="To: "+REP_TO.join("@")+"\n"+text();
      const done=()=>toast("Report copied. Please email it to "+REP_TO.join("@")+".",9000),no=()=>toast("Copy is not available here. The address is "+REP_TO.join("@")+".",9000);
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,no);else no();};
  },"Report a mistake");}
document.addEventListener("click",e=>{const b=e.target.closest("[data-report]");if(!b)return;e.preventDefault();openReport();});
// a quiet link at the foot of every page (not inside a group chat)
(()=>{const m=document.querySelector("main.wrap");if(!m||document.getElementById("rep-foot"))return;
  m.insertAdjacentHTML("beforeend",`<p id="rep-foot" class="ui"><button type="button" data-report>Spot a mistake on this page? <b>Report it</b></button></p>`);})();
// inside the verse and commentary sheets
openVerseSheet=(orig=>function(p){const r=orig.apply(this,arguments);try{const a=$("#sheet .sheet-acts");const k=p.dataset.ref;
  if(a&&!a.querySelector("[data-vrep]")){a.insertAdjacentHTML("beforeend",`<button data-vrep>Report a mistake</button>`);
   a.querySelector("[data-vrep]").onclick=()=>openReport({where:"Bible: "+refLabel(k),quote:verseText(p),hash:"#read-"+k.replace(/\|/g,"-")});}}catch(e){}return r;})(openVerseSheet);
openCommSheet=(orig=>function(slug,ch,d,v){const r=orig.apply(this,arguments);try{const a=$("#sheet .sheet-acts");
  if(a&&!a.querySelector("[data-vrep]")){a.insertAdjacentHTML("beforeend",`<button data-vrep>Report a mistake</button>`);
   a.querySelector("[data-vrep]").onclick=()=>openReport({where:`Commentary on ${nameOf(slug)} ${ch}:${v}`,hash:`#read-${slug}-${ch}-${v}`});}}catch(e){}return r;})(openCommSheet);
MORE_LINKS.splice(MORE_LINKS.length-1,0,["#report","Report a mistake","Help keep it accurate"]);
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#report"]');if(!a)return;e.preventDefault();e.stopPropagation();openReport();},true);
