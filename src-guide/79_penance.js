// ---------- Friday and Wednesday penance notes on the Mass page ----------
// Friday: a day of penance set by Church law (cann. 1250–1253), with the South African bishops' substitution.
// Wednesday: no law binds; the ancient voluntary fast (Didache 8.1). Ash Wednesday and Good Friday are obligatory.
function penanceHTML(iso,e){
  const d=new Date(iso+"T12:00:00"),wd=d.getDay();
  if(wd!==3&&wd!==5)return "";
  const y=d.getFullYear();
  const E=(()=>{const a=y%19,b=Math.floor(y/100),c=y%100,dd=Math.floor(b/4),ee=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-dd-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*ee+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da,12);})();
  const off=n=>{const x=new Date(E);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10);};
  const ash=off(-46),gf=off(-2);
  const sol=e&&e.t==="SOLEMNITY";
  const lent=iso>=ash&&iso<off(-3);                               // Ash Wednesday to the Wednesday of Holy Week
  const fastDef=`A <b>fast</b> is commonly kept as one full meal, and two smaller meals that together do not equal it, with nothing between meals. It binds from 18 until the start of your 60th year (can. 1252).`;
  const excused=`The sick, pregnant or nursing mothers, and anyone whose health would suffer are excused. If fasting from food is harmful for you, choose a different penance.`;
  let tag,title,body,why;
  if(iso===ash||iso===gf){
    tag="Obligatory today";title=iso===ash?"Ash Wednesday: fast and abstain":"Good Friday: fast and abstain";
    body=`The whole Church fasts and abstains from meat today (can. 1251). This one is not optional and has no substitute. ${fastDef} Abstinence from meat binds everyone from age 14.`;
    why=`${excused} Where possible, the Church asks that the paschal fast be kept through Holy Saturday as well (Sacrosanctum Concilium 110).`;
  }else if(wd===5&&sol){
    tag="No abstinence today";title="Friday, but a solemnity";
    body=`Today is a solemnity, so the Friday penance gives way to the feast (can. 1251: "unless a solemnity should fall on a Friday"). Eat meat with a clear conscience and celebrate.`;
    why=`Penance is ordered to joy; on the Church's greatest feasts she sets it aside.`;
  }else if(wd===5){
    tag=lent?"Required: abstain from meat":"Required: a penance";
    title=lent?"A Friday of Lent: abstain from meat":"Friday: abstain from meat";
    body=lent
      ?`Every Friday honours the day the Lord died (can. 1250). In Lent, keep it by abstaining from meat, from age 14 (cann. 1251–1252). The bishops' substitution for ordinary Fridays does not reach the Fridays of Lent; check your diocese's Lenten regulations.`
      :`Every Friday of the year is a day of penance, because Christ died on a Friday (can. 1250). The Church's law is abstinence from meat, from age 14 (cann. 1251–1252). <b>In South Africa</b> the bishops allow another penance in its place, such as giving up alcohol or luxury foods, or a work of charity or prayer. Some penance is still required; keeping the meat fast is the traditional and surest way.`;
    why=`Abstinence is not a fast: you may eat as much as usual, only not meat (the flesh of mammals and birds). Fish, eggs and dairy are allowed.`;
  }else{ // Wednesday
    if(sol){tag="No fast today";title="Wednesday, but a solemnity";
      body=`Today is a solemnity, a day to feast. Leave the voluntary Wednesday fast for another week.`;why="";}
    else{
    tag="Optional: a voluntary fast";title="Wednesday: an ancient, voluntary fast";
    body=`No Church law asks you to fast today. This is a devotion, not an obligation. The first Christians fasted on Wednesdays and Fridays: "do ye fast on the fourth day and the Preparation" (Didache 8.1, late 1st century). Wednesday recalls the day Christ was betrayed. Choose your own measure: a lighter day of eating, skipping one meal, or giving up a comfort.`;
    why=`<b>How it differs from Friday:</b> Friday penance is required by the Church's law; the Wednesday fast is your free offering. If you choose a real fast, a common measure is one full meal and two small ones. ${excused}`;}
  }
  return `<aside class="pen${tag.startsWith("Optional")||tag.startsWith("No")?" pen-free":""}" aria-label="Penance today">
   <div class="pen-tag">${tag}</div>
   <div class="pen-t">${title}</div>
   <p>${body}</p>
   ${why?`<details><summary>More</summary><p>${why}</p></details>`:""}
  </aside>`;
}
