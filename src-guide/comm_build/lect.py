import re,html,json,glob
def tx(f):
    s=open(f'/tmp/aq/{f}.htm','rb').read().decode('utf-8','replace');return re.sub(r'[ \t\r\xa0]+',' ',html.unescape(re.sub(r'<[^>]+>','',s)))
A=json.load(open('align.json'))
R={}   # slug|ch -> [(v1,v2)]
for f,s in (('SS1Cor','1-corinthians'),('SS2Cor','2-corinthians'),('SSGalatians','galatians'),('SSEph','ephesians'),('SSPhilippians','philippians'),('SSColossians','colossians'),('SS1Thes','1-thessalonians'),('SSHebrews','hebrews'),('SSPhilemon','philemon')):
    t=tx(f);L=re.findall(r'(\d+)-(\d+): ?[\w ]+? (\d+):(\d+)([a-c])?(?:[-–](?:(\d+):)?(\d+)([a-c])?)?',t)
    d={}
    for c,l,c2,a,_,c3,b,_ in L:
        if c==c2:d.setdefault(int(c),{})[int(l)]=(int(a),int(b or a))
    print(s,{c:len(x) for c,x in d.items()})
    for c,x in d.items():R[f'{s}|{c}']=[x[k] for k in sorted(x)]
for n in range(1,22):
    t=tx(f'John{n}') if n!=1 else tx('John1');P=re.split(r'LECTURE (\d+)',t);r=[]
    for i in range(1,len(P)-1,2):
        body=P[i+1][:2500];k=[];last=0
        for m in re.finditer(r'(?:^|\s)(\d{1,2})[a-c]? (?=[“"‘(\[A-Za-z])',body):
            x=int(m[1])
            if (not k and x<=71) or (k and x in(k[-1],k[-1]+1)):k.append(x)
            elif k and x>k[-1]+1 and x>99:break
        r.append((k[0],k[-1]) if k else None)
    R[f'john|{n}']=r
bad=0;tot=0
for k,r in R.items():
    if k not in A or not A[k][2]:continue
    N,main,al,_=A[k];al=[tuple(x) for x in al]
    if len(al)!=len(r):print('LEN',k,len(al),len(r),al,r);continue
    for a,b in zip(al,r):
        tot+=1
        if b and (abs(a[0]-b[0])>0 or abs(a[1]-b[1])>0):bad+=1
    if any(b and (abs(a[0]-b[0])>1 or abs(a[1]-b[1])>1) for a,b in zip(al,r)):print(k,N,'align',al,'isid',r)
print(bad,tot);json.dump(R,open('isid.json','w'))
