import shutil,random,os
from pick import *
from stt import summa_by_chapter,lectures,unq
import cat2
SRC='/home/claude/work/comm0/';OUT='/home/claude/golden-chain/comm/'
CIX=json.load(open(SRC+'index.json'))
def fix(t):
    t=t
    for a,b in (('ï¿½',''),):t=t.replace(a,b)
    return t
# --- Golden Chain: two openings that were missing, and section labels that stopped short
NAMES={'Jerome':'Jerome','Rabanus':'Rabanus Maurus','Pseudo-Chrys':'Pseudo-Chrysostom','Gloss':'The Gloss','Chrys':'Chrysostom','Remigius':'Remigius','Remig':'Remigius','Hilary':'Hilary','Ambrose':'Ambrose','Aug':'Augustine','Pseudo-Athan':'Pseudo-Athanasius','Cyril of Alexandria':'Cyril of Alexandria','Cyril':'Cyril of Alexandria','Isidore':'Isidore of Pelusium','Leo':'Leo','Bede':'Bede','Pseudo-Jerome':'Pseudo-Jerome','Pseudo-Chrysostom':'Pseudo-Chrysostom','Augustine':'Augustine'}
def opening(f,a,b):
    raw=open(f'/tmp/aq/{f}.htm','rb').read().decode('utf-8','replace')
    P=[p for p in re.split(r'(?=<p[\s>]|<hr|<h\d)',raw,flags=re.I)];out=[]
    for p in P[a:b]:
        t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',p))).strip()
        if not t or re.match(r'\[ed\. note',t):continue
        t=re.sub(r'\s*\[(?:ed\. note|margin note|note)[^\]]*(?:\[[^\]]*\][^\]]*)*\]','',t);t=re.sub(r'\s*\[p\. \d+\]\s*',' ',t)
        t=re.sub(r'\s+([,.;:])',r'\1',t)
        m=re.match(r'(Pseudo-[A-Z]\w+|Cyril of Alexandria|[A-Z][a-z]+)\s*\.?\s*(,[^:“‘"�]{0,90}?)?:\s+(?=\S)',t)
        if m and m[1].strip() in NAMES:out.append([NAMES[m[1].strip()],(m[2] or '').strip(' ,.:'),t[m.end():]])
        elif out:out[-1][2]+='\n\n'+t
        else:print('  ?',t[:100])
    return out
def quotes(t):
    n=t.count('�')
    if not n:return t
    r='';op=False
    for i,ch in enumerate(t):
        if ch!='�':r+=ch;continue
        pv=t[i-1] if i else ' ';nx=t[i+1] if i+1<len(t) else ' '
        if pv.isalpha() and nx.isalpha():r+='’'
        elif pv in ' ([-' or i==0:r+='“'
        else:r+='”'
    return r

UNITN={'gloss':'The Gloss','chrysostom':'Chrysostom','alcuin':'Alcuin','cyril':'Cyril of Alexandria','basil':'Basil','origen':'Origen','theophylact':'Theophylact','ephesus':'Council of Ephesus','bede':'Bede','augustine':'Augustine','hilary':'Hilary','gregory':'Gregory'}
def fix_catena(s,C):
    def lab(c,old,new):
        for e in C[str(c)]['c']:
            if (e[0],e[1])==old:e[0],e[1]=new;return
        print('label not found',s,c,old)
    def add(c,a,b,items):
        L=C[str(c)].setdefault('c',[]);L.append([a,b,items]);L.sort(key=lambda e:e[0])
    if s=='matthew':
        L=opening('CAMatthew',70,129)
        for a in L:a[2]=quotes(a[2])
        add(1,1,1,L);lab(5,(14,14),(14,16));lab(14,(2,5),(1,5));lab(16,(39,39),(1,4));lab(17,(2,4),(1,4));lab(18,(2,6),(1,6));lab(19,(2,8),(1,8));lab(21,(2,9),(1,9));lab(24,(2,2),(1,2));lab(27,(62,64),(62,66))
        lab(17,(14,18),(14,17));lab(17,(19,21),(18,20));lab(17,(22,23),(21,22));lab(17,(24,27),(23,26))
        add(15,39,39,[a for e in C['16']['c'] if e[0]==1 for a in e[2]][:3])
    if s=='mark':
        L=opening('CAMark',11,18)
        for a in L:a[2]=quotes(a[2])
        add(1,1,1,L)
        for e in C['9']['c']:e[0]=max(1,e[0]-1);e[1]-=1
        lab(8,(34,38),(34,39))
    if s=='luke':
        from luke12 import L12
        add(12,49,53,L12);lab(2,(36,37),(36,38));lab(9,(37,42),(37,43))
    if s=='john':
        U=json.load(open(R+'catena/john-1.json'));L=C['1']['c'];have={(e[0],e[1]) for e in L}
        for v in(1,3,4,14):
            it=[[UNITN[x['f']],x['src'],x['en']] for u in U if u['from']==v==u['to'] for x in u['items']];add(1,v,v,it)
        for e in C['6']['c']:
            if e[0]>=52:e[0]+=1;e[1]+=1
            elif e[1]==50:e[1]=52
        lab(19,(12,15),(12,16));lab(19,(23,23),(23,24));lab(21,(18,18),(18,19))
    for c in C:
        N=max(D[s][int(c)])
        for e in C[c].get('c',[]):
            if e[1]>N:print('clip',s,c,e[0],e[1],'->',N);e[1]=N
CAPSW=re.compile(r"\b(On|Of|The|And|In|To|From|For|A|With|By)\b")
def father(e):
    t=e['t'];c0,c1=e['cut'];x=unq(show(t,True));hd=e['hd']
    x=('' if x.startswith('“…') or not c0 else '… ')+x+('' if x.endswith('…”') or not c1 else ' …')
    m=re.match(r'(Chapter \d+)',hd);src=e['src']+(', chapter '+m[1].split()[1] if m else '')
    return [e['v'],e['z'],AID[e['a']],src,x,e['url']]
if __name__=='__main__':
    shutil.rmtree(OUT);os.makedirs(OUT)
    NEW=choose(target=4,th=4.8);B=summa_by_chapter();st=collections.Counter()
    for s in ORDER:
        b=CIX['books'].get(s)
        if not b:print('no comm',s);continue
        files={}
        for a,z,f in b['chunks']:files[f]=json.load(open(SRC+f))
        def ch(c):
            for a,z,f in b['chunks']:
                if a<=c<=z:return files[f]['ch'].setdefault(str(c),{})
        allc={str(c):ch(c) for c in D[s]}
        if s in('matthew','mark','luke','john'):fix_catena(s,allc)
        for e in NEW.get(s,[]):
            L=ch(e['c']).setdefault('f',[]);L.append(father(e));st['fathers']+=1
        AU_Y={int(k):v['y'] for k,v in AU.items()}
        for c in D[s]:
            d=ch(c)
            if d.get('f'):d['f'].sort(key=lambda x:(x[0],AU_Y.get(x[2],9999)))
            T=[[y['v'],y['z'],y['ref'],y['ti'],y['x'],y['url']] for y in B.get((s,c),[])]
            if T:d['t']=T;st['summa']+=len(T)
            l=lectures(s,c)
            if l:d['l']=l;st['lect']+=len(l)
            b['n'][str(c)]=[len(d.get('h',{}).get('n',[])),sum(len(x[2]) for x in d.get('c',[])),len(d.get('f',[])),len(T)]
        import digest
        for c in D[s]:
            x=digest.X.get((s,c))
            if x:ch(c)['x']=[[a0,b0,t] for a0,b0,t in x];st['digest']+=len(x)
        # smaller files, so that a chapter opens quickly on a phone: whole chapters, about 450 KB at most
        intro=next((x['intro'] for x in files.values() if x.get('intro')),None);parts=[];cur=[];size=0
        for c in D[s]:
            d=ch(c);n=len(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode())
            if cur and size+n>450_000:parts.append(cur);cur=[];size=0
            cur.append((c,d));size+=n
        parts.append(cur);b['chunks']=[]
        for i,p in enumerate(parts,1):
            f=f'{s}.{i}.json';o={'b':s,'ch':{str(c):d for c,d in p}}
            if i==1 and intro:o['intro']=intro
            json.dump(o,open(OUT+f,'w'),ensure_ascii=False,separators=(',',':'));z=os.path.getsize(OUT+f);st['bytes']+=z;st['files']+=1;st['max']=max(st['max'],z);b['chunks'].append([p[0][0],p[-1][0],f])
    json.dump(CIX,open(OUT+'index.json','w'),ensure_ascii=False,separators=(',',':'))
    print(st)
