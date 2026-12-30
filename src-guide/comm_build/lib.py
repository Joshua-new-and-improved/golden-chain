import json,re,html,collections,math,unicodedata,sys
sys.path.insert(0,'/tmp')
R='/home/claude/golden-chain/'
IDX=json.load(open(R+'bible/index.json'));ORDER=[b['slug'] for b in IDX]
D={};WEB={}
for s in ORDER:
    b=json.load(open(R+f'bible/{s}.json'));D[s]={c['n']:{v[0]:v[1] for v in c['verses']} for c in b['chapters']}
    w=json.load(open(R+f'bible/{s}.web.json'));WEB[s]={int(c):{int(v):t for v,t in x.items()} for c,x in w.items() if c.isdigit()}
STOP=set("the and that for with his him her she they them their thou thee thy you your unto shall will have hath has was were are not but from this which who whom what when then there said saying say into upon out all one our its also may might let art wast were been being be is of to in a an on by as he it or if so no nor i me my we us do did does these those than how very more most every any some such because before after about over under again against even now yet therefore where whose while would should could".split())
def norm(t):
    t=unicodedata.normalize('NFD',t.lower());t=''.join(c for c in t if not unicodedata.combining(c));return re.findall(r"[a-z]+",t.replace("’","'").replace("'s",""))
def stem(w):
    for a,b in (('eth',''),('est',''),('ing',''),('ed',''),('es',''),('s','')):
        if w.endswith(a) and len(w)-len(a)>=3:w=w[:-len(a)];break
    return w[:6]
def cont(t):return [stem(w) for w in norm(t) if len(w)>2 and w not in STOP]
VS={};DF=collections.Counter()
for s in ORDER:
    for c in D[s]:
        for v,t in D[s][c].items():
            x=set(cont(t));VS[s,c,v]=x
WS={}
for s in ORDER:
    for c in WEB[s]:
        for v,t in WEB[s][c].items():WS[s,c,v]=set(cont(t))
for x in list(VS.values())+list(WS.values()):DF.update(x)
NN=len(VS)+len(WS)
def idf(w):return math.log(NN/(1+DF.get(w,0)))
# WEB -> Douay verse map (nearest by shared rare words, preferring the same number)
def cands(s,c,v,dc=1,dv=3):
    for cc in range(c-dc,c+dc+1):
        for vv in range(v-dv,v+dv+1):yield cc,vv
def w2d(s,c,v):
    q=WS.get((s,c,v));best=None
    if not q:return None
    tot=sum(map(idf,q)) or 1
    for cc,vv in cands(s,c,v,1,4):
        x=VS.get((s,cc,vv))
        if x is None:continue
        sc=sum(idf(w) for w in q&x)/tot+(.08 if (cc,vv)==(c,v) else 0)-(0.02*(cc!=c))
        if best is None or sc>best[0]:best=(sc,cc,vv)
    return best
W2D={}
for k in WS:
    b=w2d(*k)
    if b and b[0]>.2:W2D[k]=(b[1],b[2])
D2W=collections.defaultdict(list)
for (s,c,v),(a,b) in W2D.items():D2W[s,a,b].append((c,v))
def vwords(s,c,v):
    x=set(VS.get((s,c,v),()))
    for a,b in D2W.get((s,c,v),()):x|=WS[s,a,b]
    return x
def locate(s,c,v,quote,ctx=''):
    """best Douay verse for a citation (any numbering) judged by the words quoted; returns (score,shared,c,v)"""
    q=set(cont(quote))
    if not q:return None
    tot=sum(map(idf,q));best=None
    C=set(cands(s,c,v,1,2))
    if (s,c,v) in W2D:C.add(W2D[s,c,v])
    for cc,vv in C:
        if (s,cc,vv) not in VS:continue
        x=vwords(s,cc,vv);sh=q&x;w=sum(map(idf,sh))
        nom=(cc,vv)==(c,v) or W2D.get((s,c,v))==(cc,vv)
        sc=w+(2.5 if nom else 0)
        if best is None or sc>best[0]:best=(sc,w,len(sh),w/tot,cc,vv,nom)
    return best
