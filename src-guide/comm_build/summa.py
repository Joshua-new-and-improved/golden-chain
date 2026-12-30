from mine import *
PART={'1':'I','2':'I-II','3':'II-II','4':'III','5':'Suppl.'}
def sig(q,m,k):
    # accept the match?
    if not m:return False
    sc,w,n,fr,cc,vv,nom=m
    if not nom:return n>=3 and w>=13 and fr>=(.5 if k else .4)
    if k:   # quoted words
        return (n>=2 and w>=7 and fr>=.45) or (n>=3 and w>=10 and fr>=.35) or (nom and n>=1 and fr>=.6 and w>=4) or (nom and n>=4 and w>=16)
    return nom and n>=2 and w>=9 or n>=4 and w>=16
def settle(L,c,v,span):
    cc,vv=L[4],L[5]
    if cc==c and v<=vv<=v+span:vv=v
    return cc,vv,span
E_=[];st=collections.Counter()
def words(t):return len(MK.sub('',t).split())
def show(t,paren=False):   # markers -> plain references
    def f(m):
        s,c,v,l=m[1].split('|');return '('+l+')' if paren else l
    t=MK.sub(f,t);t=re.sub(r'\[\s+','[',t);t=re.sub(r'\(\s*\(([^()]*)\)\s*\)',r'(\1)',t);t=re.sub(r'\s+([,.;:!?)])',r'\1',t);t=re.sub(r'\(\s+','(',t);return re.sub(r'\s+',' ',t).strip()
def window(p,pos,lo=55,hi=150):
    S=sents2(p);o=0;k=0;off=[]
    i=0
    for j,x in enumerate(S):
        a=p.find(x[:40],i);a=i if a<0 else a;off.append(a);i=a+len(x)
    for j in range(len(S)):
        if off[j]<=pos:k=j
    a=b=k;W=[words(x) for x in S];tot=W[k]
    # one sentence before when the cited sentence leans on it
    while a>0 and tot+W[a-1]<=hi and (re.match(r'[“(‘]?(And|But|For|Therefore|Thus|Hence|Wherefore|Now|Then|So|This|These|Those|He|She|It|They|Such|Which|Accordingly|Consequently|Moreover|Again|Because|Also|Nor|Yet|Or|Whence|That|His|Him|Likewise|Similarly|In like manner|In this|Hereby|Whereupon|Secondly|Thirdly|Further|Next|Lastly)\b',S[a]) or tot<25):
        a-=1;tot+=W[a]
        if k-a>=3:break
    while b<len(S)-1 and tot<lo and tot+W[b+1]<=hi:b+=1;tot+=W[b]
    while b<len(S)-1 and tot+W[b+1]<=hi-25 and re.match(r'(That is|Now|For|Therefore|Hence|Thus|Because|By this|This|And|But)\b',S[b+1]):b+=1;tot+=W[b]
    return ' '.join(S[a:b+1]),a>0,b<len(S)-1,tot
if __name__=='__main__':
    for f in sorted(glob.glob('/tmp/sum/*.html')):
        q=f[-9:-5];h=open(f,encoding='utf8',errors='replace').read()
        if q[0] not in PART:continue
        qn=int(q[1:]);arts=re.split(r'(?=<h2 id="article\d+")',h)[1:]
        for A in arts:
            m=re.match(r'<h2 id="article(\d+)"[^>]*>(.*?)</h2>',A,re.S);an=int(m[1]);ti=re.sub(r'^Article \d+\.\s*','',clean(m[2]))
            P=[clean(x) for x in re.findall(r'<p[^>]*>(.*?)</p>',A,re.S)];blk=[];cur=None
            for p in P:
                z=re.match(r'(Objection (\d+)\.|On the contrary,?|I answer that,?|Reply to Objections? (\d+)[^.]*\.|Reply to (?:the )?\w+ [^.]{0,30}\.)\s*',p)
                if z:
                    k=('o',int(z[2])) if z[2] else ('s',0) if z[1].startswith('On the') else ('c',0) if z[1].startswith('I ans') else ('r',int(z[3] or 0));cur=[k,p[z.end():]];blk.append(cur)
                elif cur and p and not re.search(r'New Advent|Copyright|About this page|Contact information',p):
                    if cur[0][0]=='c':blk.append([('c',0),p])
                    else:cur[1]+=' '+p
            corpus=next((b[1] for b in blk if b[0][0]=='c'),'')
            rep={b[0][1]:b[1] for b in blk if b[0][0]=='r'}
            for (k,n),t in blk:
                for mm in MK.finditer(t):
                    s,c,v,l=mm[1].split('|');st['refs']+=1
                    if not v:st['nov']+=1;continue
                    qt,isq=quote_before(t,mm.start());L=locate(s,int(c),int(v),qt)
                    if not sig(qt,L,isq):st['weak']+=1;continue
                    cc,vv,span=settle(L,int(c),int(v),rng(l,int(v)))
                    E_.append(dict(s=s,c=cc,v=vv,z=vv+span if (s,cc,vv+span) in VS else vv,q=q,part=PART[q[0]],qn=qn,a=an,ti=ti,k=k,n=n,w=round(L[1],1),pos=mm.start(),t=t,rep=rep.get(n,''),co=corpus,lab=l,isq=isq));st['ok']+=1
    print(st);pickle.dump(E_,open('summa.pkl','wb'))
    V={(e['s'],e['c'],x) for e in E_ for x in range(e['v'],e['z']+1)};print('verses',len(V),collections.Counter(e['k'] for e in E_));print(collections.Counter(v[0] for v in V).most_common())
