import re,html,sys
sys.path.insert(0,'/home/claude/work')
from lib import *;from cov import comm
def rd(f):return open(f'/tmp/aq/{f}.htm',encoding='latin-1').read()
def tx(h):return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',h))).strip()
def parse(f):
    s=rd(f);P=re.split(r'(?=<p class="MsoNormal"|<h\d|<hr)',s);out=[];ch=0
    for p in P:
        t=tx(p);m=re.match(r'(?:Chapter|CHAPTER)\s+(\d+)',t)
        if m:ch=int(m[1]);continue
        if 'color:red' in p and re.match(r'(Ver\.|\d)',t):out.append([ch,t,[]])
        elif out and t:out[-1][2].append((bool(re.search('color:blue',p)),t))
    return out
if __name__=='__main__':
    for s,f in (('matthew','CAMatthew'),('mark','CAMark')):
        S=parse(f);print(s,len(S));C=comm(s)
        for ch,t,L in S:
            n=[int(x) for x in re.findall(r'(?:^Ver\. |(?<=[\s.?!;:,”]))(\d{1,2})\. ',t)]
            if not n:print('??',ch,t[:90]);continue
            w=sum(len(x[1].split()) for x in L)
            app=[e for e in C.get(str(ch),{}).get('c',[]) if e[0]<=n[-1] and e[1]>=n[0]]
            wa=sum(len(a[2].split()) for e in app for a in e[2])
            if not app or wa<w*.9 or min(e[0] for e in app)>n[0] or max(e[1] for e in app)<n[-1]:print(s,ch,n[0],n[-1],'src words',w,'app',[(e[0],e[1]) for e in app],wa,'|',t[:60])
