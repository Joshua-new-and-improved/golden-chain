# Static, search-engine-friendly pages: one per Bible chapter, book hubs, and one per Mass day with notes; then sitemap.xml.
# Run from /src-guide or the working folder:  node dump_pages_data.js /tmp/pages_data.json && python3 gen_pages.py <repo folder> /tmp/pages_data.json
import json,os,re,sys,html,shutil,datetime,collections
R=os.path.abspath(sys.argv[1]);D=json.load(open(sys.argv[2],encoding='utf-8'))
BASE='https://joshua-new-and-improved.github.io/golden-chain/'
TODAY=datetime.date.today().isoformat()
MAIL='vandenheeverjandre@gmail.com'
J=lambda p:json.load(open(os.path.join(R,p),encoding='utf-8'))
e=lambda t:html.escape(str(t),quote=True)
IDX=J('bible/index.json');BK={b['slug']:b for b in IDX};ORDER=[b['slug'] for b in IDX]
CI=J('comm/index.json');AU=CI['authors'];GI=J('guide/index.json');VA=J('vapol/index.json');LECT=J('lect.json')
NT=set("matthew mark luke john acts romans 1-corinthians 2-corinthians galatians ephesians philippians colossians 1-thessalonians 2-thessalonians 1-timothy 2-timothy titus philemon hebrews james 1-peter 2-peter 1-john 2-john 3-john jude revelation".split())
def heb(n):
    if n<=8 or n>=148:return str(n)
    if n==9:return '9–10'
    if n<=112:return str(n+1)
    if n==113:return '114–115'
    if n in(114,115):return '116'
    if n<=145:return str(n+1)
    return '147'
def cname(s,n):          # how people search for it
    if s!='psalms':return f"{BK[s]['name']} {n}"
    h=heb(n);return f"Psalm {h}"+('' if h==str(n) else f" ({n})")
def vref(s,n,v):return f"Psalm {n}:{v}" if s=='psalms' else f"{BK[s]['name']} {n}:{v}"
# John 1-6 has its own study units in the app; short guides for the web pages
JOHN={"1":["The Word was made flesh","Before anything was made, the Word was with God and was God. The Word became man and lived among us. John the Baptist points to Jesus as the Lamb of God, and the first disciples follow him: Andrew, Peter, Philip and Nathanael.","God does not only send messages. In Jesus he comes in person, and to all who receive him he gives power to become children of God."],
"2":["Water into wine","At a wedding in Cana the wine runs out. Mary tells the servants to do whatever Jesus says, and he turns water into wine. In Jerusalem he drives the traders out of the Temple and speaks of the temple of his body.","His first sign shows his glory, and his disciples believe in him. His risen body is the true Temple, where God and man meet."],
"3":["You must be born again","Nicodemus comes to Jesus by night. Jesus tells him that a man must be born again of water and the Holy Ghost. God so loved the world that he gave his only begotten Son. John the Baptist says: he must increase, but I must decrease.","The Church reads here the need for baptism, and the reason behind it all: the Son was sent not to judge the world but to save it."],
"4":["The woman at the well","Jesus, tired from the road, asks a Samaritan woman for a drink and offers her living water. He knows her whole story and still speaks with her, and she brings her town to him. He also heals a ruler's son from a distance.","Nobody is outside his reach. The thirst he came to satisfy goes deeper than the one we notice first."],
"5":["The man at the pool","On a Sabbath Jesus heals a man who has been ill for thirty-eight years. Challenged about it, he says that he does what he sees the Father doing, and that the dead shall hear the voice of the Son of God.","Jesus claims to be equal to the Father: he gives life, and he will judge. The Scriptures themselves bear witness to him."],
"6":["The bread of life","Jesus feeds five thousand people with five loaves and two fishes, and walks on the sea. Then he teaches: my flesh is meat indeed, and my blood is drink indeed. Many leave him. Peter stays: Lord, to whom shall we go?","This is the great teaching on the Eucharist. Jesus lets people walk away rather than take back his words."]}
# --- choice of commentary: only saints and Doctors in old public-domain English translations, the Golden Chain, and Haydock
CHRY={'acts':'Acts','john':'John','matthew':'Matthew','romans':'Romans','1-corinthians':'1 Corinthians','2-corinthians':'2 Corinthians','galatians':'Galatians','ephesians':'Ephesians','philippians':'Philippians','colossians':'Colossians','1-thessalonians':'1 Thessalonians','2-thessalonians':'2 Thessalonians','1-timothy':'1 Timothy','2-timothy':'2 Timothy','titus':'Titus','philemon':'Philemon','hebrews':'Hebrews'}
def series(s,n,a,src):
    """only commentaries written on this very book, so that every note is about the passage it stands beside"""
    if a=='John Chrysostom' and s in CHRY and re.match(r'Homily .*'+CHRY[s]+r'\b',src):return 'St John Chrysostom'
    if a=='Augustine':
        if s=='psalms' and re.match(r'(Exposition on Psalm|On the Psalms)',src):return 'St Augustine'
        if s=='john' and src.startswith('Tractates on'):return 'St Augustine'
        if s=='1-john' and src.startswith('Ten Homilies'):return 'St Augustine'
        if s=='matthew' and src.startswith("Our Lord's Sermon"):return 'St Augustine'
    if a=='Cyril of Alexandria' and s in('john','luke') and re.match(r'Commentary on the Gospel of '+BK[s]['name'],src):return 'St Cyril of Alexandria'
    if a=='Gregory the Great' and s=='job' and src.startswith('Morals on'):return 'St Gregory the Great'
    if a=='Basil of Caesarea' and s=='genesis' and n==1 and 'Hexaemeron' in src:return 'St Basil'
CAT={'augustine':'St Augustine','bede':'St Bede','chrysostom':'St John Chrysostom','ambrose':'St Ambrose','jerome':'St Jerome','gregory':'St Gregory the Great','hilary':'St Hilary','cyril':'St Cyril','leo':'St Leo','remigius':'Remigius','rabanus':'Rabanus Maurus','athanasius':'St Athanasius','basil':'St Basil','alcuin':'Alcuin'}
BAD=re.compile(r"\b(jew|jews|jewish|synagogue|heretic|heretics|heresy|protestant|protestants|luther|calvin|mahomet|manichee|manichees|arian|arians|circumcis\w*|harlots?|whores?|eunuchs?|negro\w*|base-born|bastards?|illegitimate|concubin\w*|polygam\w*|savages?|turks?|african?s?|cham|blacks?|ethiop\w*|inferior\w*|weaker sex|people of israel|judaism|judaiz\w*|unbelievers|infidels?|sodom\w*|incest\w*|adulter\w*|ravish\w*|debauch\w*|impostor|paine|virginity of|menstru\w*|dung)\b",re.I)
WEAK=re.compile(r"^(him|thee|them|me|us|taken|and|but|for|therefore|thus|then|so|he|she|they|it|this|that|these|those|which|who|whom|or|nor|hence|also|again|moreover|wherefore|because|yet|next|his|her|their|such|as|now|after|if|accordingly|further|likewise|here|there|what|whence|secondly|thirdly|i\.e|ver|see|ibid)\b",re.I)
def sents(t):
    t=re.sub(r'\s+',' ',t).strip()
    t=re.sub(r'\b(St|Sts|SS|Ep|Epist|chap|ch|c|v|ver|vv|tom|lib|hom|Hom|cap|q|a|art|Ps|Dr|Mr|Rev|p|ed|viz|cf|i|ii|iii|iv|vi|vii|viii|ix|x|xi|xii|l|b|B|n|num|Isa|Matt|Cor|Rom|Gen|Heb|Jer|Eccl)\.(?=\s)',lambda m:m[1]+'\x01',t)
    return [x.replace('\x01','.') for x in re.split(r'(?<=[.!?])["”’\']?\s+(?=[“"\'‘A-Z])',t)]
def balance(t):
    """typographic quotation marks, or None when they do not pair up"""
    t=t.strip();t=re.sub(r'(^|[\s(\[—-])"',r'\1“',t).replace('"','”');d=0
    for ch in t:
        if ch=='“':
            if d:return None
            d=1
        elif ch=='”':
            if not d:return None
            d=0
    return None if d else t
def inner(t):return t.replace('“','‘').replace('”','’')
def clip(t,mx=430,mn=80):
    t=re.sub(r'\s*\((?:ver|vers)\.? ?[\d, -]+\)|\s*\[Psalm \d+:[\d-]+\]','',t)
    return clip0(t,mx,mn)
def clip0(t,mx,mn):
    """whole sentences only, taken from the start of the note; returns (text, was shortened)"""
    full=re.sub(r'\s+',' ',t).strip();out='';ss=sents(t)
    while ss and WEAK.match(ss[0].lstrip('“"\'')) and len(ss)>1: ss=ss[1:]
    if not ss or WEAK.match(ss[0].lstrip('“"\'')):return None
    for s in ss:
        if out and len(out)+len(s)>mx:break
        if not out and len(s)>mx+120:return None
        out=(out+' '+s).strip()
    if re.search(r'INTERPRETATION|\[or |(^|\s)\d{1,3}\. ',out):return None
    if len(sents(out)[-1].split())<4 and len(sents(out))>1:out=' '.join(sents(out)[:-1])
    if len(out)<mn or not re.search(r'[.!?]["”’\']?$',out):return None
    if out.count('(')!=out.count(')') or out.count('[')!=out.count(']'):return None
    out=balance(out)
    return (out,len(out)<len(full)) if out else None
def fathers(s,n,d,cap):
    c=[]
    for x in d.get('f',[]):
        if len(x)>5:continue   # shorter excerpts made for the verse panel in the app
        a=AU.get(str(x[2]),{}).get('n','');src=(x[3] or '').strip();k=series(s,n,a,src)
        if not k or re.sub(r'[^A-Za-z]','',src).isupper():continue
        if x[1]-x[0]>6 or BAD.search(x[4]):continue
        q=clip(x[4])
        if q:c.append((x[0],x[1],k,src,q[0],q[1],2))
    def cat(a,b,who,src,en):
        w=next((v for kk,v in CAT.items() if kk in who.lower()),None)
        if not w or 'pseudo' in who.lower() or BAD.search(en):return
        # some entries carry a second speaker on a new line ("Haymo: …"): keep only this author's own words
        ps=[]
        for q in en.split('\n'):
            if re.match(r'\s*[A-Z][\w.\- ]{2,24}: ',q):break
            ps.append(q)
        en=re.sub(r'^\s*(ord|interlin|ap\. \w+|non occ)\.?: ','','\n'.join(ps))
        if re.search(r': Or[;,]|^\s*\S{1,4}\.? \w+\.?: ',en):return
        if re.search(r'\b(Anselm|Haymo|Severianus|Theoph\w+|Titus): ',en):return
        q=clip(en)
        if q:c.append((a,b,w,'in St Thomas’s Golden Chain',q[0],q[1],3))
    for a,b,items in d.get('c',[]):
        for who,src,en in items:cat(a,b,who,src,en)
    if s=='john' and os.path.exists(f'{R}/catena/john-{n}.json') and not d.get('c'):
        for u in J(f'catena/john-{n}.json'):
            for it in u['items']:cat(u['from'],u['to'],it['f'],it.get('src'),it['en'])
    return c
STOP=set("which their there these those shall should would could where whose after before every other thing things being having because through under upon about against whether between himself themselves therefore saying according".split())
stem=lambda x:{w[:5] for w in re.findall(r"[a-z]{5,}",x.lower()) if w not in STOP}
FLAT=re.compile(r"^(a |an |by |besides|since|you see|see |now|to |in |of |from |for|not |no |on |at |with|again|another|having|being|when|do |does|let no|observe|mark |well|indeed|yes|yea|again)",re.I)
GOOD=re.compile(r"\b(God|Christ|Lord|love|faith|grace|soul|prayer|pray|hope|charity|mercy|humility|heart|Holy Spirit|Church|sin|cross|joy|peace)\b")
def score(x,vt):
    q=x[4];sc=2.2*min(5,len(stem(q)&stem(' '.join(vt.get(v,'') for v in range(x[0],min(x[1],x[0]+6)+1)))))+min(4,len(set(GOOD.findall(q))))
    if FLAT.match(q.lstrip('“')):sc-=2.5
    if x[5]:sc-=.5
    n=len(q);sc-=abs(n-270)/130
    if re.search(r'\b(ver\.|\[|as I said|I said before|they say|he saith|saith he)',q):sc-=2.5
    return sc
def pick(c,cap,nv,vt,floor):
    """spread over the chapter: best note in each stretch of verses, varying the author"""
    out=[];used=collections.Counter();seen=set();step=max(1,nv/cap)
    for i in range(cap):
        a,b=1+i*step,1+(i+1)*step
        z=[(score(x,vt)-1.5*used[x[2]]*(x[2]!='Haydock'),x) for x in c if a<=x[0]<b and x[4] not in seen]
        z=[y for y in z if y[0]>=floor]
        if not z:continue
        x=max(z,key=lambda y:y[0])[1];used[x[2]]+=1;seen.add(x[4]);out.append(x)
    return sorted(out,key=lambda x:x[0])
HNAMES='Calmet|Haydock|Menochius|Challoner|Worthington|Witham|Tirinus|Berthier|Houbigant|Du Hamel|Bristow|Cornelius a Lapide|Grotius|Estius|Pastorini|Muis|Kennicott|Bossuet|Vence|Polus|Jansenius'
def haydock(d,cap,nv,skip,vt):
    c=[]
    for a,b,x in (d.get('h') or {}).get('n',[]):
        if BAD.search(x) or a in skip:continue
        for part in re.sub(r'\s*-{2,}\s*',' ¶ ',x).split('¶'):
            part=re.sub(r'\s*\((?:'+HNAMES+r'|[A-Z]\.)\)','',part).strip();part=re.sub(r'\[\d+\]','',part);part=re.sub(r'\s*\((?:(?:St\. [A-Z]\w+|ver\. \d+\.?|'+HNAMES+r'|&c\.?)[;,.]?\s*)+\)','',part)
            m=re.match(r'([A-Z][^.!?]{1,45})\.\s+(?=[A-Z])',part);lem=''
            if m and (len(m[1].split())<=3 or stem(m[1])&stem(' '.join(vt.get(v,'') for v in range(a,b+1)))):lem=m[1];part=part[m.end():]
            if re.match(r'[A-Z]?[a-zæ]+ [a-zæ]+ (in|et|est|non|ad|qui|per|cum)\b',part):continue
            if lem in('Him','Thee','Them','Me','Us','You','Not','Was','It','And','For','But','He','Of','The'):continue
            q=clip(part,400,95)
            if q and not HNO.search(q[0]) and (len(q[0])>150 or GOOD.search(q[0])):c.append((a,b,'Haydock',lem,q[0],q[1],1))
    return pick(c,cap,nv,vt,-1.2)
HNO=re.compile(r"\b(Ver|Greek|Hebrew|Hebrews? [ivxl]+|Heb|Septuagint|Sept|Syr|Syriac|Chald|Chaldee|Sixtus|Ed|edit|MSS|Vulgate|Calmet|Grotius|Epist|tom|lib|Usher|Kennicott|Houbigant|Mr|Dr|p)\b|&c| [ivxl]+\. \d|\bA\.M\.|\bchap\.")
MASSDAYS=sorted(k for k in D['mass'] if k in LECT and k>='2026-12-28')
READ_AT=collections.defaultdict(list)
RK={'SOLEMNITY':0,'HOLY_WEEK':0,'TRIDUUM':0,'SUNDAY':1,'FEAST':2,'MEMORIAL':3}
for k in MASSDAYS:
    seen=set()
    for r in LECT[k]['r']:
        for p in r['p']:
            key=(p[0],p[1])
            if key in seen:continue
            seen.add(key);READ_AT[key].append((RK.get(LECT[k]['t'],4),k,r['k'],r['ref']))
fmt=lambda iso:(lambda d:f"{d.strftime('%A')} {d.day} {d.strftime('%B %Y')}")(datetime.date.fromisoformat(iso))
CSS=""":root{--bg:#f7f5ef;--fg:#1d1d1f;--mut:#5f6368;--card:#fff;--line:#e3ded2;--acc:#7d621a;--link:#1a5fb4}
@media(prefers-color-scheme:dark){:root{--bg:#141414;--fg:#ececec;--mut:#a7a7a7;--card:#1e1e1e;--line:#333;--acc:#d4b25a;--link:#8ab4f8}}
*{box-sizing:border-box}html{scroll-padding-top:70px}body{margin:0;background:var(--bg);color:var(--fg);font:18px/1.65 Georgia,"Times New Roman",serif}
a{color:var(--link)}header{border-bottom:1px solid var(--line);background:var(--card)}header .w{display:flex;align-items:center;gap:10px;padding:10px 16px}
header img{width:34px;height:34px}header a.b{font:700 1.05rem system-ui,sans-serif;color:var(--fg);text-decoration:none}header nav{margin-left:auto;display:flex;gap:14px;font:600 .9rem system-ui,sans-serif}header nav a{padding:8px 0;text-decoration:none}
.w{max-width:760px;margin:0 auto;padding:0 16px}main{padding:18px 0 40px;overflow-wrap:break-word}
.crumb,.dr{font:.85rem system-ui,sans-serif;color:var(--mut);margin:.3em 0}.crumb a{color:var(--mut)}
h1{font-size:1.9rem;line-height:1.2;margin:.3em 0 .3em}h1 span{display:block;font-size:1.15rem;font-weight:400;color:var(--mut);margin-top:.25em}
h2{font:700 1.12rem system-ui,sans-serif;margin:2em 0 .6em;color:var(--acc)}h3{font-size:1.12rem;margin:1.4em 0 .3em}
.gist{border-left:4px solid var(--acc);background:var(--card);padding:12px 16px;border-radius:0 10px 10px 0;margin:1em 0}.gist p{margin:.3em 0}
.v{margin:.35em 0}.v sup{font:700 .68em system-ui,sans-serif;color:var(--acc);margin-right:.35em}.v sup a{color:inherit;text-decoration:none}.cn{font-size:.88rem;color:var(--mut);margin:.2em 0 .8em 1.2em;padding-left:.8em;border-left:2px solid var(--line)}.v:target{background:var(--card);outline:2px solid var(--acc);outline-offset:4px;border-radius:4px}
.n{margin:0 0 .9em;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:10px}.n p{margin:.2em 0}.n .r{font:600 .85rem system-ui,sans-serif}.n .s{font:.85rem system-ui,sans-serif;color:var(--mut)}blockquote{margin:.3em 0}
ul{padding-left:1.2em}li{margin:.35em 0}.ch{list-style:none;padding:0}.ch li{margin:0;border-bottom:1px solid var(--line)}.ch a{display:block;padding:10px 2px;text-decoration:none}.ch b{color:var(--acc);font:700 .9rem system-ui,sans-serif;margin-right:.5em}
.btn{display:inline-block;padding:11px 18px;border-radius:999px;background:var(--acc);color:#fff;text-decoration:none;font:600 .95rem system-ui,sans-serif;margin:6px 6px 0 0}.btn.o{background:none;color:var(--acc);border:1.5px solid var(--acc)}
@media(prefers-color-scheme:dark){.btn:not(.o){color:#141414}}
.pn{display:flex;justify-content:space-between;gap:14px;margin-top:2em;font:.95rem system-ui,sans-serif}.pn a{padding:10px 0}
.note{font:.82rem/1.5 system-ui,sans-serif;color:var(--mut);margin-top:2.5em;border-top:1px solid var(--line);padding-top:1em}.note a{color:var(--mut)}
"""
def page(path,title,desc,body,ld,noindex=False):
    url=BASE+path;up='../'*path.count('/')
    t=title if 'Golden Chain' in title else title+' | Golden Chain'
    h=f'''<!doctype html><html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Golden Chain"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}brand/og-image.jpg?v=6"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{up}brand/mark.svg?v=6" type="image/svg+xml"><link rel="stylesheet" href="{up}brand/page.css?v=1"><script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(",",":")).replace("</","<\\/")}</script></head><body>
<header><div class="w"><img src="{up}brand/mark.svg?v=6" alt="" width="34" height="34"><a class="b" href="{up}">Golden Chain</a><nav><a href="{up}bible/">Bible</a><a href="{up}mass/">Mass</a><a href="{up}catechism/">Catechism</a></nav></div></header>
<main class="w">
{body}
</main></body></html>'''
    fp=os.path.join(R,path,'index.html');os.makedirs(os.path.dirname(fp),exist_ok=True);open(fp,'w',encoding='utf-8').write(h);return len(h)
def crumbs(l):return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":BASE+p} for i,(n,p) in enumerate(l)]}
def art(title,desc,path,about):return {"@context":"https://schema.org","@type":"Article","headline":title[:110],"description":desc,"inLanguage":"en","dateModified":TODAY,"isPartOf":{"@type":"WebSite","name":"Golden Chain","url":BASE},"mainEntityOfPage":BASE+path,"about":about,"image":BASE+"brand/og-image.jpg","author":{"@type":"Organization","name":"Golden Chain","url":BASE},"publisher":{"@type":"Organization","name":"Golden Chain","url":BASE}}
def trim(t,m=155):
    t=re.sub(r'\s+',' ',t).strip()
    if len(t)<=m:return t
    c=t[:m];k=max(c.rfind('. '),c.rfind('? '),c.rfind('! '))
    return c[:k+1] if k>105 else c[:c.rfind(' ')].rstrip(',;:.')+'…'
def foot(where,path,extra=''):
    sub=f"Golden Chain mistake: {where}";from urllib.parse import quote
    return f'<p class="note">{extra}Bible text: Douay-Rheims, Challoner revision (public domain). Spot a mistake? <a href="mailto:{MAIL}?subject={quote(sub)}&amp;body={quote("Page: "+BASE+path+chr(10)+chr(10)+"What is wrong:"+chr(10))}">Report it</a> so it can be fixed.</p>'
URLS=[];sizes=[];nof=[]
# stylesheet
open(os.path.join(R,'brand/page.css'),'w',encoding='utf-8').write(CSS)
# clear old generated folders
for b in IDX:shutil.rmtree(os.path.join(R,'bible',b['slug']),ignore_errors=True)
shutil.rmtree(os.path.join(R,'mass'),ignore_errors=True)
CH=[(s,n) for s in ORDER for n in range(1,BK[s]['chapters']+1)]
G={s:(J(f'guide/{s}.json') if s in GI else {}) for s in ORDER}
for k,v in JOHN.items():G['john'].setdefault(k,v)
def chal(x):
    if len(x)<3 or not x[2] or BAD.search(x[2]):return ''
    c=re.sub(r'\s*\.\.\.\.\s*',': ',x[2],count=1);return f'<p class="cn"><strong>Challoner’s note.</strong> {e(c)}</p>'
COMM={}
def comm(s,n):
    for a,z,f in CI['books'][s]['chunks']:
        if a<=n<=z:
            if f not in COMM:
                if len(COMM)>3:COMM.clear()
                COMM[f]=J('comm/'+f)['ch']
            return COMM[f].get(str(n),{})
    return {}
def note(x,s,n):
    a,b,who,src,q,short,_=x;r=f'verse {a}' if a==b else f'verses {a}–{b}'
    if who=='Haydock':return f'<div class="n"><p class="r"><a href="#v{a}">On {r}</a></p><p>{"<strong>"+e(src)+".</strong> " if src else ""}{e(q)}</p></div>'
    return f'<div class="n"><p class="r"><a href="#v{a}">On {r}</a></p><blockquote>“{e(inner(q))}{" …" if short else ""}”</blockquote><p class="s">{e(who)}{", <i>"+e(src)+"</i>" if not src.startswith("in ") else ", "+e(src)}</p></div>'
# St Thomas: his lectures in short where we have them, otherwise passages of the Summa (public-domain translation) on verses of the chapter
TBAD=re.compile(BAD.pattern[:-1]+r'|\b(reprobat\w*|damned|venereal|fornicat\w*|lust\w*|seminal|slaves?|bondm[ae]n|heretic\w*|slay|killed?|usur\w*|women|woman|matrimony|virgin\w*|marriage)\b)' if BAD.pattern.endswith(')') else BAD.pattern+r'|\b(reprobat\w*|damned|venereal|fornicat\w*|lust\w*|seminal|slaves?|bondm[ae]n|heretic\w*|slay|killed?|usur\w*|women|woman|matrimony|virgin\w*|marriage)\b',re.I)
def thomas(s,n,d,vt,nm):
    out=[]
    for a,b,t in d.get('x',[]):
        r=f'verse {a}' if a==b else f'verses {a}–{b}';out.append(f'<div class="n"><p class="r"><a href="#v{a}">On {r}</a></p>'+''.join(f'<p>{e(x)}</p>' for x in t.split('\n'))+'</div>')
    src='Our own short version, written from the Latin.' if out else ''
    if not out:
        c=[]
        for a,b,ref,ti,x,url in d.get('t',[]):
            if x.startswith(('…','“…','Objection')) or TBAD.search(x) or TBAD.search(ti) or 'Suppl' in ref:continue
            k=len(stem(x)&stem(' '.join(vt.get(v,'') for v in range(a,b+1))));c.append((k-(len(x)>1100),a,b,ref,ti,x,url))
        seen=set()
        for k,a,b,ref,ti,x,url in sorted(c,key=lambda y:-y[0]):
            if k<3 or a in seen or len(seen)>=3:continue
            seen.add(a);out.append((a,b,ref,ti,x,url))
        out=[f'<div class="n"><p class="r"><a href="#v{a}">On '+(f'verse {a}' if a==b else f'verses {a}–{b}')+f'</a></p><p><strong>{e(ti)}</strong></p>'+''.join(f'<p>{e(z)}</p>' for z in x.split('\n'))+f'<p class="s">St Thomas Aquinas, <i>Summa Theologiae</i> ({e(ref)})</p></div>' for a,b,ref,ti,x,url in sorted(out,key=lambda y:y[0])]
        src='Translated by the Fathers of the English Dominican Province (1911–25).' if out else ''
    lk=''
    if d.get('l'):
        code=d['l'][0][3] if len(d['l'])==1 else d['l'][0][3].rsplit('.L',1)[0];lk=f'<p><a href="https://aquinas.cc/la/en/~{code}" rel="noopener">Read his whole commentary on {e(nm)}, Latin and English</a> (Aquinas Institute, free)</p>'
    if not out and not lk:return ''
    stat['t']+=len(out)
    return f'<h2>St Thomas Aquinas on {e(nm)}</h2>'+''.join(out)+lk+(f'<p class="dr">{src}</p>' if src else '')
stat=collections.Counter()
for i,(s,n) in enumerate(CH):
    b=BK[s];B=J(f'bible/{s}.json') if i==0 or CH[i-1][0]!=s else B
    ch=next(c for c in B['chapters'] if c['n']==n);vs=ch['verses'];nv=len(vs)
    g=G[s][str(n)];nm=cname(s,n);path=f'bible/{s}/{n}/';d=comm(s,n)
    vt={x[0]:x[1] for x in vs};F=pick(fathers(s,n,d,8),7,nv,vt,2.2 if s=='psalms' else 3.5);H=haydock(d,max(3,8-len(F)),nv,{x[0] for x in F},vt);stat['f']+=len(F);stat['h']+=len(H)
    if len(F)+len(H)<2:nof.append((s,n,len(F),len(H)))
    title=f"{nm}: {g[0]}";
    full=title+' | Meaning and commentary' if len(title)<44 else title
    desc=trim(f"{nm} explained: {g[1]} {g[2]}")
    alt=''
    if s=='psalms' and heb(n)!=str(n):alt=f'<p class="dr">Psalm {heb(n)} in most Bibles is Psalm {n} in the Douay-Rheims, whose numbering is used on this page.</p>'
    elif b['dr']!=b['name']:alt=f'<p class="dr">In the Douay-Rheims Bible this book is called {e(b["dr"])}.</p>'
    q=[f'<p class="crumb"><a href="../../">Bible</a> › <a href="../">{e(b["name"])}</a> › {e(nm)}</p>',f'<h1>{e(nm)}<span>{e(g[0])}</span></h1>',alt,
     f'<div class="gist"><p><strong>In plain words.</strong> {e(g[1])}</p><p><strong>Why it matters.</strong> {e(g[2])}</p></div>',
     f'<p><a class="btn" href="../../../#read-{s}-{n}-1">Read with full commentary</a> '+('<a class="btn o" href="#notes">Skip to the notes</a>' if F or H else '')+'</p>',
     f'<h2 id="text">The text of {e(nm)}</h2>',''.join(f'<p class="v" id="v{v}"><sup><a href="#v{v}">{v}</a></sup>{e(t)}</p>{cn}' for v,t,cn in ((x[0],x[1],chal(x)) for x in vs))]
    if F or H:q.append('<div id="notes"></div>')
    if F:q.append(f'<h2>What the Fathers and Doctors say about {e(nm)}</h2>'+''.join(note(x,s,n) for x in F))
    q.append(thomas(s,n,d,vt,nm))
    if H:q.append(f'<h2>{"More notes" if F else "Notes on "+e(nm)}</h2>'+''.join(note(x,s,n) for x in H)+'<p class="dr">From George Leo Haydock’s Catholic Bible Commentary (1859), shortened.</p>')
    W=[w for k,w in D['words'].items() if k.rsplit('|',1)[0]==f'{s}|{n}']
    if W:q.append('<h2>Word by word</h2>'+''.join(f'<div class="n"><p class="r"><a href="#v{w["r"][2]}">Verse {w["r"][2]}: {e(w["w"])}</a></p><p><strong>{e(w["q"])}</strong></p><p>{e(w["a"])}</p></div>' for w in W))
    faq=[]
    if VA.get(f'{s}|{n}'):
        q.append('<h2>Hard questions about this chapter</h2>')
        for x in VA[f'{s}|{n}']:
            q.append(f'<div class="n"><p class="r"><a href="#v{x["v"]}">{e(x["ref"])}: {e(x["t"])}</a></p><p><strong>The objection.</strong> {e(x["claim"])}</p><p><strong>An answer.</strong> {e(x["why"][0])}</p><p>{e(x["cath"])}</p><p class="s">{e(x["src"])}</p></div>')
    ra=sorted(READ_AT.get((s,n),[]))[:5]
    if ra:q.append(f'<h2>When {e(nm)} is read at Mass</h2><ul>'+''.join(f'<li><a href="../../../mass/{k}/">{e(fmt(k))}</a>: {e(LECT[k]["n"])} ({e(rf)})</li>' for _,k,rk,rf in sorted(ra,key=lambda z:z[1]))+'</ul>')
    pr=CH[i-1] if i else None;nx=CH[i+1] if i+1<len(CH) else None
    q.append('<div class="pn">'+(f'<a href="../../{pr[0]}/{pr[1]}/" rel="prev">‹ {e(cname(*pr))}</a>' if pr else '<span></span>')+(f'<a href="../../{nx[0]}/{nx[1]}/" rel="next">{e(cname(*nx))} ›</a>' if nx else '')+'</div>')
    q.append(foot(nm,path,'The notes here are a small choice from the commentary in the app, taken from old public-domain translations. '))
    sizes.append(page(path,full,desc,'\n'.join(x for x in q if x),[art(title,desc,path,f"{nm} (Bible)"),crumbs([('Golden Chain',''),('Bible','bible/'),(b['name'],f'bible/{s}/'),(nm,path)])]));URLS.append((path,'0.7'))
# book hubs
for s in ORDER:
    b=BK[s];I=D['intro'].get(s,{});path=f'bible/{s}/';nm=b['name']
    desc=trim(re.sub('<[^>]+>','',I.get('lede') or f'Every chapter of {nm} with a plain-words guide and the Church Fathers.'))
    q=[f'<p class="crumb"><a href="../">Bible</a> › {e(nm)}</p>',f'<h1>{e(nm)}<span>{"The psalms" if s=="psalms" else "Chapter by chapter"}, with the Church Fathers</span></h1>']
    if b['dr']!=nm:q.append(f'<p class="dr">In the Douay-Rheims Bible this book is called {e(b["dr"])}.</p>')
    if I.get('lede'):q.append(f'<div class="gist"><p>{I["lede"] if "<" in I["lede"] else e(I["lede"])}</p></div>')
    if I.get('outline'):q.append(f'<h2>Outline of {"the " if s=="psalms" else ""}{e(nm)}</h2><ul>'+''.join(f'<li><strong>{a if a==z else f"{a}–{z}"}</strong> {e(t)}</li>' for a,z,t in I['outline'])+'</ul>')
    q.append(f'<h2>All {b["chapters"]} {"psalms" if s=="psalms" else "chapters"}</h2>' if b['chapters']>1 else '<h2>The chapter</h2>')
    q.append('<ul class="ch">'+''.join(f'<li><a href="{n}/"><b>{e(cname(s,n)) if s=="psalms" else n}</b>{e(G[s][str(n)][0])}</a></li>' for n in range(1,b['chapters']+1))+'</ul>')
    if I.get('christ'):q.append(f'<h2>Christ in {e(nm)}</h2><p>{I["christ"] if "<" in I["christ"] else e(I["christ"])}</p>')
    if I.get('hard'):q.append('<h2>Common questions</h2>'+''.join(f'<h3>{e(a)}</h3><p>{e(z)}</p>' for a,z in I['hard']))
    k=ORDER.index(s);pr=ORDER[k-1] if k else None;nx=ORDER[k+1] if k+1<len(ORDER) else None
    q.append('<div class="pn">'+(f'<a href="../{pr}/">‹ {e(BK[pr]["name"])}</a>' if pr else '<span></span>')+(f'<a href="../{nx}/">{e(BK[nx]["name"])} ›</a>' if nx else '')+'</div>');q.append(foot(nm,path))
    ti=f'{"Book of " if s not in NT and s!="psalms" else ""}{nm}: summary of every chapter' if s!='psalms' else 'The Psalms: all 150 explained'
    sizes.append(page(path,ti,desc,'\n'.join(q),[crumbs([('Golden Chain',''),('Bible','bible/'),(nm,path)])]));URLS.append((path,'0.8'))
q=['<h1>The Catholic Bible, chapter by chapter<span>All 73 books, each chapter in plain words with the Church Fathers</span></h1>','<p>Every chapter has its own page: a short guide in plain words, the full Douay-Rheims text, and notes from the Fathers, St Thomas’s Golden Chain and Haydock. The app has the commentary in full, on almost every verse.</p><p><a class="btn" href="../#reader">Open the Bible in the app</a></p>']
for lab,f in(('Old Testament',lambda s:s not in NT),('New Testament',lambda s:s in NT)):q.append(f'<h2>{lab}</h2><ul class="ch">'+''.join(f'<li><a href="{s}/">{e(BK[s]["name"])} <span class="dr">· {BK[s]["chapters"]} {"psalms" if s=="psalms" else "chapters" if BK[s]["chapters"]>1 else "chapter"}</span></a></li>' for s in ORDER if f(s))+'</ul>')
q.append(foot('Bible index','bible/'));page('bible/','Catholic Bible explained, chapter by chapter','All 73 books of the Catholic Bible, chapter by chapter: a guide in plain words, the Douay-Rheims text, and notes from the Church Fathers.','\n'.join(q),[crumbs([('Golden Chain',''),('Bible','bible/')])]);URLS.append(('bible/','0.9'))
# Mass days
LAB={'First Reading':'First reading','Responsorial Psalm':'Responsorial psalm','Second Reading':'Second reading','Gospel':'Gospel'};TXT={}
def text(p):
    s,c,a,z=p[0],p[1],p[2],p[3] if len(p)>3 else p[2]
    if s not in TXT:TXT[s]={x['n']:x['verses'] for x in J(f'bible/{s}.json')['chapters']}
    return [(x[0],x[1]) for x in TXT[s].get(c,[]) if a<=x[0]<=z]
md=lambda t:e(t).replace('&#x27;','’') if False else e(t)
bad=[]
for i,k in enumerate(MASSDAYS):
    L=LECT[k];M=D['mass'][k];path=f'mass/{k}/';day=fmt(k);yr=f" (Year {L['y']})" if L['t'] in('SUNDAY',) else ''
    title=f"Mass readings, {day}: {L['n']}{yr}";refs=' · '.join(r['ref'] for r in L['r'])
    desc=trim(f"{M['t']}. {M['o']}")
    q=[f'<p class="crumb"><a href="../">Mass readings</a> › {e(day)}</p>',f'<h1>Mass readings for {e(day)}<span>{e(L["n"])}{e(yr)}</span></h1>',f'<div class="gist"><p><strong>{e(M["t"])}.</strong> {e(M["o"])}</p></div>',f'<p class="dr">{e(refs)}</p>',f'<p><a class="btn" href="../../#mass-{k}">Open today’s Mass in the app</a></p>'.replace('today’s Mass','this Mass')]
    for r in L['r']:
        q.append(f'<h2>{e(LAB.get(r["k"],r["k"]))}: {e(r["ref"])}</h2>');seen=set();got=0;lastc=None
        for p in r['p']:
            for v,t in text(p):
                if (p[0],p[1],v) in seen:continue
                seen.add((p[0],p[1],v));got+=1;q.append(f'<p class="v"><sup>{v if len({x[1] for x in r["p"]})==1 else f"{p[1]}:{v}"}</sup>{e(t)}</p>')
        if not got:bad.append((k,r['ref']))
        cs=[];[cs.append((p[0],p[1])) for p in r['p'] if (p[0],p[1]) not in cs]
        q.append('<p class="dr">'+' · '.join(f'<a href="../../bible/{s}/{c}/">{e(cname(s,c))} explained</a>' for s,c in cs)+'</p>')
    q.append('<h2>Notes on the readings</h2>'+''.join(f'<div class="n"><p class="r">{e(a)}</p><p>{e(t)}</p></div>' for a,t in M['n']))
    if M.get('k'):q.append('<h2>Key words</h2><ul>'+''.join(f'<li><strong>{e(w[0])}</strong>: {e(w[1])}'+(f', Latin <i lang="la">{e(w[2])}</i>' if len(w)>2 and w[2] else '')+(f'. {e(w[3])}' if len(w)>3 else '')+'</li>' for w in M['k'])+'</ul>')
    pr=MASSDAYS[i-1] if i else None;nx=MASSDAYS[i+1] if i+1<len(MASSDAYS) else None
    q.append('<div class="pn">'+(f'<a href="../{pr}/">‹ {e(fmt(pr))}</a>' if pr else '<span></span>')+(f'<a href="../{nx}/">{e(fmt(nx))} ›</a>' if nx else '')+'</div>')
    q.append(foot(day,path,'Readings follow the Roman Lectionary; your country or parish may keep a different feast. The words read aloud at Mass come from your country’s approved translation, so they will differ from the text here. '))
    sizes.append(page(path,title,desc,'\n'.join(q),[art(title,desc,path,f"Roman Catholic Mass readings, {day}"),crumbs([('Golden Chain',''),('Mass readings','mass/'),(day,path)])]));URLS.append((path,'0.6'))
q=['<h1>Daily Mass readings explained<span>The readings of each day, with notes</span></h1>','<p>Each day has the full readings in the Douay-Rheims, a short explanation, notes on the hard points and the key Greek, Hebrew and Latin words.</p><p><a class="btn" href="../#mass">Open today’s Mass in the app</a></p>']
m0=None
for k in MASSDAYS:
    m=datetime.date.fromisoformat(k).strftime('%B %Y')
    if m!=m0:q.append(('</ul>' if m0 else '')+f'<h2>{m}</h2><ul class="ch">');m0=m
    d=datetime.date.fromisoformat(k);q.append(f'<li><a href="{k}/"><b>{d.strftime("%a")} {d.day}</b>{e(LECT[k]["n"])}: {e(D["mass"][k]["t"])}</a></li>')
q.append('</ul>');q.append(foot('Mass index','mass/'));page('mass/','Daily Mass readings explained','Catholic Mass readings for each day with the full text, a short explanation, and notes from Scripture, the Fathers and St Thomas.','\n'.join(q),[crumbs([('Golden Chain',''),('Mass readings','mass/')])]);URLS.append(('mass/','0.9'))
# sitemap: home, policies, catechism, bible, mass
old=[u for u in re.findall(r'<loc>([^<]+)</loc>',open(os.path.join(R,'sitemap.xml')).read())]
keep=[u for u in old if '/bible/' not in u and '/mass/' not in u]
xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{TODAY}</lastmod></url>\n' for u in keep)+''.join(f'<url><loc>{BASE}{p}</loc><lastmod>{TODAY}</lastmod></url>\n' for p,_ in URLS)+'</urlset>\n'
open(os.path.join(R,'sitemap.xml'),'w').write(xml)
print('pages',len(sizes),'MB',round(sum(sizes)/1e6,1),'avg KB',round(sum(sizes)/len(sizes)/1e3,1),'max KB',round(max(sizes)/1e3));print('notes',dict(stat),'few notes',len(nof),nof[:12]);print('mass days',len(MASSDAYS),'missing text',bad[:20]);print('sitemap',len(keep)+len(URLS))
