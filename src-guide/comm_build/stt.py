# St Thomas in his own (public-domain English) words: Summa passages by verse; and which of his lectures treats a verse
from summa import *
S_=pickle.load(open('/home/claude/work/summa.pkl','rb'))
PFX=re.compile(r'^[“(‘]?(And|But|For|Therefore|Thus|Hence|Wherefore|Now|Then|So|This|These|He|She|It|They|Such|Accordingly|Consequently|Moreover|Again|Because|Also)\b')
def unq(t):
    """mark a passage that opens or closes inside a quotation"""
    d=0;lead=False
    for ch in t:
        if ch=='“':d+=1
        elif ch=='”':
            if d==0:lead=True
            else:d-=1
    if lead:t='“… '+t
    if d>0:t=t.rstrip()+' …”'
    return t
def cutw(t,n):
    S=sents2(t);o=[];k=0
    for x in S:
        w=words(x)
        if o and k+w>n:break
        o.append(x);k+=w
    r=' '.join(o)
    return show(r)+(' …' if len(o)<len(S) else '')
# left out of the verse panels: articles that need a teacher beside them (civil penalties for heresy, servitude, the unnatural vices, marital
# impediments) and the article written before the dogma of the Immaculate Conception was defined
SKIPA={('3010',a) for a in(8,9,10,11,12)}|{('3011',3),('3011',4),('3064',2),('3064',3),('3064',4),('3154',5),('3154',11),('3154',12),('1092',1),('1099',2),('4027',2),('4028',4),('5094',0),('5039',0),('5052',0),('5058',0),('5064',0),('5065',0),('5053',0),('5056',0),('5060',0),('5062',0),('3156',0),('5032',0)}
def entry(e):
    if (e['q'],e['a']) in SKIPA or (e['q'],0) in SKIPA:return None
    ref=f"{'ST '+e['part'] if e['part']!='Suppl.' else 'ST Suppl.'}, q. {e['qn']}, a. {e['a']}"
    if e['k']=='c':
        t,c0,c1,n=window(e['t'],e['pos'],70,170);x=('… ' if c0 else '')+unq(show(t))+(' …' if c1 else '');lab='';sc=3
        if n>230 or n<12:return None
    elif e['k']=='r':
        if words(e['t'])<=190:x=unq(show(e['t']))
        else:
            t,c0,c1,n=window(e['t'],e['pos'],70,170);x=('… ' if c0 else '')+unq(show(t))+(' …' if c1 else '')
        lab=f"reply to objection {e['n']}" if e['n'] else 'reply';sc=2.6
    elif e['k']=='s':
        s=cutw(e['t'],90);a=cutw(e['co'],75)
        if not a:return None
        x='On the contrary, '+unq(s)+'\nI answer that, '+unq(a);lab='';sc=2.2
    else:
        if not e['rep'] or words(e['rep'])<12 or words(e['t'])>130:return None
        x='Objection: '+unq(show(e['t']))+'\nSt Thomas replies: '+unq(cutw(e['rep'],150));lab=f"objection {e['n']} and reply";sc=1.4
    if re.match(r'(Wherefore the|Therefore the) (first|second|third|\w+) objection',x):return None
    sc+=min(e['w'],40)/22
    # does he go on to speak about the verse itself?
    vw=vwords(e['s'],e['c'],e['v']);out=re.sub(r'“[^”]*”',' ',x);sc+=min(sum(1 for w in cont(out) if w in vw),8)*.18
    if len(MK.findall(e['t']))>7:sc-=.5
    if e['part']=='Suppl.':sc-=.6
    sc-=min(1.6,.55*len(re.findall(r'\b(reprobat\w*|damned|hell|venereal|fornicat\w*|lust\w*|adulter\w*|murder\w*|heretic\w*|infidel\w*|slay|Jews)\b',x)))
    return dict(s=e['s'],c=e['c'],v=e['v'],z=e['z'],ref=ref+(', '+lab if lab else ''),url=e['q']+'#article'+str(e['a']),ti=e['ti'],x=x,sc=sc,art=(e['q'],e['a']))
def summa_by_chapter(cap=5):
    L=[y for y in (entry(e) for e in S_) if y];by=collections.defaultdict(list);cnt=collections.Counter();seen=set();art=set()
    for y in sorted(L,key=lambda y:-y['sc']):
        k=(y['s'],y['c'],y['v'])
        if cnt[k]>=cap or (k,y['art']) in art or (k,y['x'][:120]) in seen:continue
        cnt[k]+=1;art.add((k,y['art']));seen.add((k,y['x'][:120]));by[y['s'],y['c']].append(y)
    for k in by:by[k].sort(key=lambda y:(y['v'],-y['sc']))
    return by
AL=json.load(open('/home/claude/work/align.json'));IS=json.load(open('/home/claude/work/isid.json'))
CODE2={'john':'Ioan','romans':'Rom','1-corinthians':'1Cor','2-corinthians':'2Cor','galatians':'Gal','ephesians':'Eph','philippians':'Philip','colossians':'Col','1-thessalonians':'1Thess','2-thessalonians':'2Thess','1-timothy':'1Tim','2-timothy':'2Tim','titus':'Titus','philemon':'Philemon','hebrews':'Heb','isaiah':'Isaiah','jeremiah':'Jerem','lamentations':'Lam','job':'Job','matthew':'Matt','psalms':'Psalm'}
def lectures(s,c):
    """[[from,to,lecture number,code]] for a chapter; one whole-chapter entry where lectures cannot be told apart"""
    N=max(D[s][c]);A=AL.get(f'{s}|{c}')
    if not A or s not in CODE2:return []
    k=CODE2[s]
    if s in('job','psalms','matthew'):return [[1,N,0,f"{k}.{'Ps' if s=='psalms' else 'C'}{c}"]]
    if s=='1-corinthians' and 8<=c<=10:return []
    main,al=A[1],A[2]
    if s=='philemon':return [[1,3,1,'Philemon.L1'],[4,25,2,'Philemon.L2']]
    if not al or len(al)==1:return [[1,N,0,f'{k}.C{c}']]
    al=[list(x) for x in al];r=IS.get(f'{s}|{c}')
    if r:
        if len(r)==len(al)-1:r=[None]+r
        if len(r)==len(al):
            for i,b in enumerate(r):
                if b and abs(b[0]-al[i][0])<=2:al[i][0]=b[0]
                if b and abs(b[1]-al[i][1])<=2 and b[1]>=al[i][0]:al[i][1]=b[1]
            for i in range(1,len(al)):
                if al[i][0]>al[i-1][1]+1:al[i-1][1]=al[i][0]-1
    if s=='1-corinthians' and c==7:al[-1][1]=14
    if s=='ephesians' and c==1:al[0][1]=5;al[1][0]=6
    out=[]
    for (lab,*_),(a,b) in zip(main,al):
        m=re.search(r'l\. (\d+)',lab)
        if not m:return [[1,N,0,f'{k}.C{c}']]
        out.append([a,min(b,N),int(m[1]),f'{k}.C{c}.L{m[1]}'])
    return out
if __name__=='__main__':
    B=summa_by_chapter();n=sum(map(len,B.values()));print(n,sum(len(y['x']) for L in B.values() for y in L)/1e6)
    import random;random.seed(5);A=[y for L in B.values() for y in L]
    for y in random.sample(A,14):print('\n##',y['s'],y['c'],y['v'],'|',D[y['s']][y['c']][y['v']][:100],'\n ',y['ref'],'·',y['ti'],round(y['sc'],1),'\n ',y['x'])
    for a in(('romans',8),('john',3),('hebrews',11),('isaiah',1),('jeremiah',1),('lamentations',3),('1-corinthians',7),('psalms',22),('matthew',5)):print(a,lectures(*a))
