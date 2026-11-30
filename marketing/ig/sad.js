// Posts 64-66 (30 Nov 2026): "sad and very reflective", Joshua: the reader should be astonished at how God loves us,
// and see our own evil. New layouts on top of gallery.js: tally (each lash named), mirror (gilt oval with the Veil),
// tag (evidence tags with crime-scene number markers), verdict (court record with a red stamp).
const {render,img,MARK,FOOT,NOISE}=require('./gallery.js');
const FS='/tmp/claude-0/ig/node_modules/@fontsource/';
const ff=(fam,file,w,st='normal')=>`@font-face{font-family:'${fam}';src:url('file://${FS}${file}') format('woff2');font-weight:${w};font-style:${st}}`;
const W=1080,H=1350;
const CSS=[ff('Mono','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500),ff('Mono','jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2',700),
 ff('Sans','source-sans-3/files/source-sans-3-latin-700-normal.woff2',700),ff('Gk','eb-garamond/files/eb-garamond-greek-500-normal.woff2',500)].join('')+`
.grain:before{content:"";position:absolute;inset:0;background:${NOISE};opacity:.5;z-index:1;mix-blend-mode:overlay}
.vig{position:absolute;inset:0;z-index:1;background:radial-gradient(80% 70% at 50% 45%,transparent 40%,rgba(0,0,0,.75) 100%)}
/* tally */
.tl-h{position:absolute;left:90px;right:90px;top:96px;z-index:3}
.tl-h .a{font:400 76px/1 Garamond}.tl-h .s{font:400 italic 30px/1.35 Sans;color:#d9c9a8;margin-top:18px}
.tl-g{position:absolute;left:90px;right:90px;top:285px;z-index:3;display:grid;grid-template-columns:1fr 1fr;column-gap:60px;row-gap:34px}
.tl-c svg{display:block}.tl-c .l{font:400 italic 33px/1.22 Garamond;color:#efe4cc;margin-top:8px}
.tl-b{position:absolute;left:90px;right:90px;bottom:120px;z-index:3;font:700 italic 46px/1.2 Sans;color:#fff}
/* mirror */
.mi-t{position:absolute;left:90px;right:90px;z-index:3;text-align:center;text-shadow:0 2px 16px rgba(0,0,0,.7)}
.mi-t.top{top:84px;font:400 58px/1.1 Garamond}.mi-t.bot{bottom:118px;font:700 italic 40px/1.25 Sans}
/* evidence tag */
.mk{position:absolute;z-index:3;width:86px;height:92px;transform:translate(-50%,-100%)}
.tag{position:absolute;z-index:4;width:560px;padding:44px 40px 34px 92px;background:#d8bd84;color:#2a2116;border-radius:10px 26px 26px 10px;
 box-shadow:0 26px 40px rgba(0,0,0,.55),inset 0 0 0 2px rgba(90,60,20,.25);clip-path:polygon(60px 0,100% 0,100% 100%,60px 100%,0 calc(100% - 60px),0 60px)}
.tag:before{content:"";position:absolute;inset:0;background:${NOISE};opacity:.55;mix-blend-mode:multiply}
.tag .hole{position:absolute;left:30px;top:50%;width:30px;height:30px;margin-top:-15px;border-radius:50%;background:#1b140d;box-shadow:0 0 0 7px #bfa268}
.tag .ex{position:relative;font:700 23px/1 Mono;letter-spacing:.18em;color:#8c1d16}
.tag .it{position:relative;font:500 54px/1.05 Garamond;margin-top:16px}
.tag .ln{position:relative;height:2px;background:repeating-linear-gradient(90deg,#3a2c1b 0 10px,transparent 10px 16px);margin:20px 0 16px;opacity:.6}
.tag .nt{position:relative;font:400 italic 29px/1.32 Garamond}
.tag .meta{position:relative;font:500 17px/1 Mono;letter-spacing:.12em;margin-top:22px;opacity:.7;text-transform:uppercase}
/* verdict */
.doc{background:#e8e0cd;color:#231d15}.doc:before{content:"";position:absolute;inset:0;background:${NOISE};opacity:.85}
.doc:after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(110,85,45,.28) 100%)}
.dc{position:absolute;left:92px;right:92px;top:92px;z-index:2}
.dc .k{font:700 20px/1 Mono;letter-spacing:.22em;color:#7a1a14}
.dc h2{font:500 70px/1.04 Garamond;margin:22px 0 14px}
.dc .rule{height:3px;border-top:1px solid #231d15;border-bottom:1px solid #231d15;margin:20px 0 10px}
.dc .r{display:grid;grid-template-columns:250px 1fr;gap:24px;padding:30px 0;border-bottom:1px dashed rgba(35,29,21,.35)}
.dc .r .f{font:500 21px/1.5 Mono;letter-spacing:.1em;text-transform:uppercase;color:#5c4a30;padding-top:6px}
.dc .r .v{font:400 39px/1.28 Garamond}.dc .r .v i{font-size:30px;color:#5c4a30}
.stamp{position:absolute;z-index:3;right:70px;bottom:150px;transform:rotate(-11deg);color:#a3221a;border:7px solid #a3221a;border-radius:14px;padding:18px 34px 16px;text-align:center;
 mix-blend-mode:multiply;filter:url(#rough);opacity:.9}
.stamp .g{font:500 74px/1 Gk;letter-spacing:.06em}.stamp .e{font:700 22px/1 Mono;letter-spacing:.2em;margin-top:12px}
`;
const ROUGH=`<svg width="0" height="0" style="position:absolute"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
 <filter id="ink"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></svg>`;
// one hand-drawn group of five strokes; n = how many strokes (1-5)
const tally=(n,seed)=>{let s='';const r=k=>Math.sin(seed*13.7+k*7.1);for(let i=0;i<Math.min(n,4);i++){const x=26+i*44+r(i)*4;s+=`<path d="M ${x} ${12+r(i+9)*5} Q ${x+r(i+3)*6} 60 ${x+r(i+5)*5} ${104+r(i+7)*5}"/>`;}
 if(n>=5)s+=`<path d="M 8 ${86+r(20)*5} Q 100 ${62+r(21)*6} ${186+r(22)*4} ${26+r(23)*5}"/>`;
 return `<svg width="210" height="118" viewBox="0 0 210 118"><g fill="none" stroke="#a8261d" stroke-width="9" stroke-linecap="round" filter="url(#ink)">${s}</g></svg>`;};
const marker=n=>`<svg viewBox="0 0 86 92" width="86" height="92"><path d="M 14 0 L 72 0 L 86 92 L 0 92 Z" fill="#f2c21b" stroke="#1d1a12" stroke-width="3"/><path d="M 4 62 L 82 62" stroke="#1d1a12" stroke-width="3"/>
 <text x="43" y="48" text-anchor="middle" font-family="Mono" font-weight="700" font-size="40" fill="#1d1a12">${n}</text><text x="43" y="82" text-anchor="middle" font-family="Mono" font-weight="700" font-size="13" fill="#1d1a12">EVIDENCE</text></svg>`;
const L={
 tally:o=>`<div class="s grain" style="background:#140f0b">${ROUGH}<div class="bg" style="background-image:url(${img(o.img)});opacity:.13;filter:blur(2px)"></div><div class="vig"></div>
  <div class="tl-h"><div class="a">${o.a}</div><div class="s">${o.s}</div></div>
  <div class="tl-g">${o.items.map((t,i)=>`<div class="tl-c">${tally(i===o.items.length-1&&o.last?o.last:5,i+1)}<div class="l">${t}</div></div>`).join('')}</div>
  <div class="tl-b">${o.b}</div>${FOOT()}</div>`,
 mirror:o=>{const cx=540,cy=672,rx=318,ry=410;const beads=Array.from({length:64},(_,i)=>{const a=i*Math.PI*2/64;return `<circle cx="${cx+Math.cos(a)*(rx+37)}" cy="${cy+Math.sin(a)*(ry+37)}" r="6.5" fill="url(#gb)" stroke="#5a3e0c" stroke-width="1.2"/>`;}).join('');
  return `<div class="s grain" style="background:radial-gradient(70% 55% at 50% 50%,#2a1f17 0%,#120c08 70%,#070504 100%)">
  <svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:2"><defs>
   <linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e09a"/><stop offset=".3" stop-color="#9c7322"/><stop offset=".5" stop-color="#f1d688"/><stop offset=".75" stop-color="#6f4e12"/><stop offset="1" stop-color="#d9b65e"/></linearGradient>
   <radialGradient id="gb" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff2bf"/><stop offset=".6" stop-color="#c79a3e"/><stop offset="1" stop-color="#6a4a10"/></radialGradient>
   <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <clipPath id="ov"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><filter id="sh"><feDropShadow dx="0" dy="26" stdDeviation="22" flood-color="#000" flood-opacity=".75"/></filter></defs>
   <ellipse cx="${cx}" cy="${cy}" rx="${rx+58}" ry="${ry+58}" fill="url(#gm)" filter="url(#sh)"/>
   <ellipse cx="${cx}" cy="${cy}" rx="${rx+46}" ry="${ry+46}" fill="none" stroke="#5a3e0c" stroke-width="3"/>${beads}
   <ellipse cx="${cx}" cy="${cy}" rx="${rx+20}" ry="${ry+20}" fill="url(#gm)" stroke="#4a330a" stroke-width="3"/>
   <ellipse cx="${cx}" cy="${cy}" rx="${rx+4}" ry="${ry+4}" fill="#0c0806"/>
   <image href="${img(o.img)}" x="${cx-rx}" y="${cy-ry}" width="${2*rx}" height="${2*ry}" preserveAspectRatio="xMidYMid slice" clip-path="url(#ov)" style="filter:brightness(.9) saturate(.85)"/>
   <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sheen)"/>
   <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="18"/>
   <path d="M ${cx-40} ${cy-ry-58} Q ${cx} ${cy-ry-118} ${cx+40} ${cy-ry-58}" fill="url(#gm)" stroke="#4a330a" stroke-width="3"/><circle cx="${cx}" cy="${cy-ry-92}" r="13" fill="url(#gb)"/></svg>
  <div class="mi-t top">${o.a}</div><div class="mi-t bot">${o.b}</div>${FOOT()}</div>`;},
 tag:o=>{const tp=o.tp||'bl';const tpos=tp==='bl'?'left:64px;bottom:140px;transform:rotate(-4deg)':tp==='tl'?'left:64px;top:96px;transform:rotate(3deg)':tp==='tr'?'right:64px;top:96px;transform:rotate(-3deg)':'right:64px;bottom:140px;transform:rotate(4deg)';
  return `<div class="s"><div class="bg" style="background-image:url(${img(o.img)});filter:brightness(.82) saturate(.92)"></div><div class="vig" style="background:radial-gradient(90% 80% at 50% 45%,transparent 45%,rgba(0,0,0,.6) 100%)"></div>
  <div class="mk" style="left:${o.mk[0]*W}px;top:${o.mk[1]*H}px">${marker(o.n)}</div>
  <div class="tag" style="${tpos}"><div class="hole"></div><div class="ex">EXHIBIT ${o.n}</div><div class="it">${o.item}</div><div class="ln"></div><div class="nt">${o.note}</div><div class="meta">Jerusalem · c. AD 30</div></div>${FOOT()}</div>`;},
 verdict:o=>`<div class="s doc">${ROUGH}<div class="dc"><div class="k">${o.k}</div><h2>${o.h}</h2><div class="rule"></div>
  ${o.rows.map(([f,v])=>`<div class="r"><div class="f">${f}</div><div class="v">${v}</div></div>`).join('')}</div>
  <div class="stamp"><div class="g">ΤΕΤΕΛΕΣΤΑΙ</div><div class="e">IT IS FINISHED · JOHN 19:30</div></div><div class="foot" style="color:#2b2822;opacity:.85">Golden Chain · Link in bio</div></div>`};

const posts=[
{id:'64-his-own-clothes',slides:[
 {t:'cover',img:'cor-cover',k:'After the scourging',lines:['When it was over,','he picked up','his own clothes.']},
 {t:'detail',img:'cor-whips',pos:'tl',a:'The Law of Moses allowed forty lashes.',b:'The Romans set no limit.'},
 {t:'detail',img:'cor-face',pos:'tr',a:'Nobody stayed to help him up.',b:'Not one of the people he had healed.'},
 {t:'tally',img:'cor-whips',a:'Count them.',s:'Every stroke is a lash. Every lash has a name.',
  items:['the lie that made me look better','the friend I mocked once she had left','the prayer I was too busy for','the anger I kept warm','the person I used','the things I chose to look at','the parent I would not call','the man I walked past'],last:4,
  b:'Which one was mine?'},
 {t:'detail',img:'cor-angels',pos:'bl',a:'Juan Correa painted the angels weeping.',b:'Heaven could not look away. We usually do.'},
 {t:'detail',img:'cor-clothes',pos:'tl',a:'He gathered his clothes from the floor,',b:'and went on to die for the ones who did this.'},
 {t:'quote',img:'cor-wide',h:'Isaiah 53:5',p:'“He was wounded for our transgressions, he was bruised for our iniquities; upon him was the chastisement that made us whole, and with his stripes we are healed.”',sm:1,b:'Written seven hundred years before.'},
 {t:'end',img:'cor-cover',h:'He thought you were worth <em>every one.</em>',p:'Not because we are good. Because He is. “While we were yet sinners Christ died for us.” Romans 5:8'}]},
{id:'65-the-mirror',slides:[
 {t:'cover',img:'lat-full',k:'A meditation for tonight',lines:['What your','mirror cannot','show you.']},
 {t:'detail',img:'lat-face',pos:'bl',a:'Mary Magdalene, alone, by candlelight.',b:'She has stopped looking at her reflection.'},
 {t:'detail',img:'lat-skull',pos:'bl',a:'Her hand rests on a skull.',b:'She is looking at where sin ends. “The wages of sin is death.”'},
 {t:'quote',h:'Be honest',p:'We spend our lives managing how we look. Very few of us ever look at what we are.',b:'And what we are is worse than we admit.'},
 {t:'mirror',img:'fet-oval',a:'There is another mirror.',b:'Every sin you have ever hidden is in this face.'},
 {t:'detail',img:'fet-face',pos:'bl',a:'He saw all of it.',b:'And he has never once looked away.'},
 {t:'quote',img:'fet-face',h:'Luke 22:61–62',p:'“And the Lord turned and looked at Peter… And he went out and wept bitterly.”',b:'It was not a look of anger. That is why Peter wept.'},
 {t:'end',img:'lat-full',h:'Let Him <em>look</em> at you.',p:'Tonight, before you sleep: one minute in front of a crucifix. Say nothing. Let Him look.'}]},
{id:'66-the-evidence',slides:[
 {t:'cover',img:'mor-face',k:'Good Friday, examined',lines:['We left','the evidence','behind.']},
 {t:'tag',img:'pal-crown',n:1,mk:[.47,.9],tp:'tl',item:'A crown of thorns',note:'Made by soldiers, as a joke. (Matthew 27:29)'},
 {t:'tag',img:'ag-sleep',n:2,mk:[.42,.36],tp:'br',item:'Three sleeping friends',note:'“Could you not watch with me one hour?” (Matthew 26:40)'},
 {t:'tag',img:'bac-whip',n:3,mk:[.9,.24],tp:'bl',item:'A whip',note:'Held by an ordinary man, doing his job.'},
 {t:'tag',img:'ben-cross',n:4,mk:[.62,.62],tp:'tl',item:'A crowd',note:'Most of them did nothing at all.'},
 {t:'quote',img:'mor-feet',h:'Look again',p:'Nothing here is unusual. Cruelty. Mockery. Sleep. Doing nothing.',b:'Every exhibit has my fingerprints on it.'},
 {t:'verdict',k:'Record of proceedings',h:'The case of Jesus of Nazareth',rows:[
  ['Charge','Blasphemy. Making himself a king.'],
  ['The judge found','“I find no crime in him.” <i>John 19:4</i>'],
  ['The guilty','All of us. “All have sinned and fall short of the glory of God.” <i>Romans 3:23</i>'],
  ['Sentence','Death.'],
  ['Carried out on','The innocent one, in our place.']]},
 {t:'detail',img:'mor-feet',pos:'tl',a:'And from the Cross, he asked for us:',b:'“Father, forgive them; for they know not what they do.” Luke 23:34'},
 {t:'end',img:'lip-wide',h:'Guilty. <em>Forgiven.</em>',p:'That is the whole Gospel. This Advent, go to Confession and hear it said to you.'}]},
];
module.exports={posts};
if(require.main===module)render(posts,process.argv[2]||'/tmp/sadout',process.argv.slice(3),{L,css:CSS});
