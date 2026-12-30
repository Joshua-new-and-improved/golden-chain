import re,html,glob,collections,json,pickle
def t(f):
    s=open(f,encoding='latin-1').read();return re.sub(r'<script.*?</script>','',s,flags=re.S|re.I)
W=[]
for f in sorted(glob.glob('/tmp/la/*.html')):
    s=t(f)
    for m in re.finditer(r'<P TITLE="([^"]+)">(.*?)</P>',s,re.S):
        a=re.search(r'NAME="(\w+)"',m[2]);W.append((f.split('/')[-1],html.unescape(m[1]),a and a[1],m[2]))
pickle.dump(W,open('la.pkl','wb'))
K=collections.OrderedDict()
for f,ti,a,b in W:
    if re.match(r'(Super (Io|Mt|Rom|Iob|Heb|Is|I Cor|II Cor|Eph|Gal|I Tim|Col|Phili|II Tim|Tit|I Thes|II Thes|Philem|Psal)|In Jer|In Thr)',ti):
        k=re.sub(r'\d+','#',ti);K.setdefault(k,[f,ti,a,0]);K[k][3]+=1
for k,v in K.items():print(k,v)
