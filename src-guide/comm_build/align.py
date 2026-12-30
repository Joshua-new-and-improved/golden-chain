import re,html,json,pickle,unicodedata,collections
R='/home/claude/golden-chain/'
W=pickle.load(open('la.pkl','rb'))
def nz(s):
    s=html.unescape(s).lower().replace('æ','ae').replace('œ','oe').replace('ǽ','ae')
    s=''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c))
    s=s.replace('j','i').replace('v','u').replace('ae','e').replace('oe','e').replace('y','i').replace('ph','f').replace('mh','m').replace('ch','c').replace('th','t')
    return re.findall(r'[a-z]+',s)
B={'Io':'john','Mt':'matthew','Rom':'romans','Iob':'job','Heb':'hebrews','Is':'isaiah','I Cor':'1-corinthians','II Cor':'2-corinthians','Eph':'ephesians','Gal':'galatians','I Tim':'1-timothy','II Tim':'2-timothy','Col':'colossians','Philip':'philippians','Tit':'titus','I Thes':'1-thessalonians','II Thes':'2-thessalonians','Philem':'philemon'}
S=collections.defaultdict(list)   # (slug,ch) -> [(label,anchor,file,html)]
for f,ti,a,b in W:
    m=re.match(r'Super (I Cor|II Cor|I Tim|II Tim|I Thes|II Thes|Philip|Philem|Io|Mt|Rom|Iob|Heb|Is|Eph|Gal|Col|Tit)\.?(\*| \[reportatio vulgata\])?, (?:cap\. (\d+))?(.*)$',ti)
    if m:
        s=B[m[1]];ch=int(m[3] or 1);rest=m[4].strip()
        if 'pr' in rest and not m[3]:continue
        S[s,ch].append((rest,a,f,b,m[2] or ''));continue
    m=re.match(r'In (Jeremiam|Threnos), cap\. (\d+)(.*)$',ti)
    if m:S['jeremiah' if m[1][0]=='J' else 'lamentations',int(m[2])].append((m[3].strip(),a,f,b,''));continue
    m=re.match(r'Super Psalmo (\d+) n\. (\d+)',ti)
    if m:S['psalms',int(m[1])].append(('n. '+m[2],a,f,b,''))
V={}
def vul(s):
    if s not in V:V[s]=json.load(open(R+f'bible/{s}.vulgate.json'))
    return V[s]
def lem(b):  # italic lemma phrases in order
    return [nz(x) for x in re.findall(r'<I>(.*?)</I>',b,re.S)]
def grams(w,n):return [tuple(w[i:i+n]) for i in range(len(w)-n+1)]
def align(s,ch):
    vv=vul(s).get(str(ch));
    if not vv:return None
    N=max(map(int,vv));vw={int(k):nz(t) for k,t in vv.items()}
    # 3-gram index with idf inside chapter
    G=collections.defaultdict(set)
    full=[];own=[]
    for v in range(1,N+1):
        for w in vw.get(v,[]):full.append(w);own.append(v)
    for i in range(len(full)-2):G[tuple(full[i:i+3])].add(own[i])
    # 2-grams unique in chapter as weak evidence
    G2=collections.defaultdict(set)
    for i in range(len(full)-1):G2[tuple(full[i:i+2])].add(own[i])
    out=[]
    for lab,a,f,b,var in S[s,ch]:
        sc=collections.Counter()
        for w in lem(b):
            for g in set(grams(w,3)):
                if g in G and len(G[g])==1:sc[next(iter(G[g]))]+=2
            if len(w)<=3:
                for g in set(grams(w,2)):
                    if len(G2.get(g,()))==1:sc[next(iter(G2[g]))]+=1
        out.append((lab,a,f,b,var,sc))
    return N,out
def part(N,scs):
    L=len(scs);INF=-1e9
    import functools
    cum=[[0]*(N+1) for _ in scs]
    for i,sc in enumerate(scs):
        for v in range(1,N+1):cum[i][v]=cum[i][v-1]+min(sc.get(v,0),6)
    best=[[INF]*(N+1) for _ in range(L+1)];bk=[[0]*(N+1) for _ in range(L+1)];best[0][0]=0
    for i in range(1,L+1):
        for e in range(1,N+1):
            for st in range(0,e):
                if best[i-1][st]>INF/2:
                    x=best[i-1][st]+cum[i-1][e]-cum[i-1][st]
                    if x>best[i][e]:best[i][e]=x;bk[i][e]=st
    r=[];e=N
    for i in range(L,0,-1):
        st=bk[i][e];r.append((st+1,e));e=st
    return r[::-1],best[L][N]
if __name__=='__main__':
    out={}
    for (s,ch) in sorted(S,key=lambda k:(k[0],k[1])):
        x=align(s,ch)
        if not x:print('no vulgate',s,ch);continue
        N,o=x
        main=[y for y in o if not y[4]] or o
        if s=='1-corinthians' and ch>=11:main=[y for y in o if 'v.' not in y[0]] or o
        if s=='matthew':main=o
        if len(main)>N:print('MANY',s,ch,len(main),N)
        r,sc=part(N,[y[5] for y in main]) if len(main)<=N else (None,0)
        out[f'{s}|{ch}']=(N,[(y[0],y[1],y[2],y[4],len(re.sub('<[^>]+>','',y[3]).split())) for y in main],r,sc)
    json.dump(out,open('align.json','w'))
    for k in ['romans|8','john|3','philippians|2','hebrews|4','1-corinthians|7','1-corinthians|13','isaiah|1','jeremiah|1','psalms|22','lamentations|3','matthew|5','matthew|6','job|19']:
        if k in out:print(k,out[k][0],[(a[0],r) for a,r in zip(out[k][1],out[k][2] or [])],out[k][3])
