import numpy as np
from engine import *
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
GOLD=(1,.84,.48);PALE=(1,.93,.72);AMB=(1,.62,.24);DIM=(.72,.62,.44);BLUE=(.50,.70,.86);SLATE=(.36,.47,.60);WHITE=(.86,.93,1)
def grid_mesh(G,closeu=False,**k):
    m,n=G.shape[:2];I=np.arange(m*n).reshape(m,n)
    if closeu:I=np.vstack([I,I[:1]])
    F=np.concatenate([np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,3)]);return Mesh(G.reshape(-1,3),F,**k)
def box(c,s,color=DIM,e=.6,w=1.8,M=None,**k):
    c=np.array(c,float);s=np.array(s,float)/2;v=np.array([[x,y,z] for x in(-1,1) for y in(-1,1) for z in(-1,1)],float)*s+c
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)];T=[t for q in f for t in((q[0],q[1],q[2]),(q[0],q[2],q[3]))]
    if M is not None:v=v@M[:3,:3].T+M[:3,3]
    return Mesh(v,T,color=color,e=e,w=w,crease=20,sugg=False,**k)
def lathe(P,n=40,c=(0,0,0),**k):
    """profile [(r,y)...] about the y axis"""
    P=np.array(P,float);a=np.linspace(0,2*np.pi,n,endpoint=False);G=np.stack([P[:,0][None]*np.cos(a)[:,None],np.tile(P[:,1],(n,1)),-P[:,0][None]*np.sin(a)[:,None]],-1)+np.array(c,float)
    k.setdefault('sugg',False);k.setdefault('crease',25);m=grid_mesh(G[:, ::1],closeu=True,border=k.pop('border',False),**k);m.hard=False;return m
def ring(r,y,n=48,c=(0,0,0),a0=0,a1=360):
    a=np.radians(np.linspace(a0,a1,n+1));return np.stack([r*np.cos(a),np.full(n+1,y),r*np.sin(a)],1)+np.array(c,float)
def plane(o,u,v,color=DIM,**k):
    """occluding rectangle o + s u + t v"""
    o,u,v=(np.array(x,float) for x in(o,u,v));return Mesh([o,o+u,o+u+v,o+v],[(0,1,2),(0,2,3)],color=color,sugg=False,crease=None,border=False,**k)
def ashlar(W,H,rh=2.4,bw=5.0,seed=0,holes=(),jit=.25,gap=.10):
    """stone courses as rounded-corner blocks in (u,v); holes = functions (u,v)->inside"""
    r=np.random.default_rng(seed);L=[];y=0.
    while y<H-.05:
        h=min(rh*(1+r.uniform(-jit,jit)),H-y);x=-r.uniform(0,bw)
        while x<W:
            b=bw*(1+r.uniform(-.4,.5));a0=max(x,0)+gap;a1=min(x+b,W)-gap;x+=b
            if a1-a0<.25:continue
            y0,y1=y+gap,y+h-gap;j=lambda:r.uniform(-.05,.05)*rh;c=.12*min(h,a1-a0)
            p=np.array([(a0+c,y0+j()),(a1-c,y0+j()),(a1,y0+c),(a1+j(),y1-c),(a1-c,y1),(a0+c,y1+j()),(a0,y1-c),(a0+j(),y0+c),(a0+c,y0)]);p[-1]=p[0]
            # densify for holes / curved walls
            q=[]
            for s,t in zip(p[:-1],p[1:]):
                n=max(1,int(np.linalg.norm(t-s)/1.2));q.append(s+(t-s)*np.linspace(0,1,n,endpoint=False)[:,None])
            q=np.vstack(q+[p[-1:]])
            if holes:
                ins=np.array([any(f(*z) for f in holes) for z in q])
                if ins.any():
                    seg=[];
                    for z,i in zip(q,ins):
                        if i:
                            if len(seg)>1:L.append(np.array(seg))
                            seg=[]
                        else:seg.append(z)
                    if len(seg)>1:L.append(np.array(seg))
                    continue
            L.append(q)
        y+=h
    return L
def on(L,o,u,v,off=0.):
    o,u,v=(np.array(x,float) for x in(o,u,v));n=np.cross(u,v);return [o+p[:,:1]*u+p[:,1:2]*v+off*n for p in L]
def arch(w,h,n=16,pointed=0.):
    """outline of an arched opening, base centre at the origin, springing at h-w/2 (round) in (u,v)"""
    r=w/2
    if pointed:
        R=r*(1+pointed);sp=h-np.sqrt(R*R-(R-r)**2);a=np.linspace(0,np.arccos((R-r)/R),n);lft=np.stack([R-r-R*np.cos(a)+0,sp+R*np.sin(a)],1);lft[:,0]=-r+R-R*np.cos(a);rt=lft[::-1]*[-1,1];return np.vstack([[-r,0],lft,rt[1:],[r,0]])
    a=np.linspace(np.pi,0,n*2);return np.vstack([[-r,0],np.stack([r*np.cos(a),h-r+r*np.sin(a)],1),[r,0]])
def inarch(w,h,cx=0,cy=0,pad=0,pointed=0.):
    from matplotlib.path import Path
    A=arch(w+2*pad,h+pad,pointed=pointed);p=Path(np.vstack([A,A[:1]]));return lambda u,v:p.contains_point((u-cx,v-cy))
def holed(o,u,v,W,H,A,cx,cy,color=DIM,**k):
    """wall W x H with an arched hole (outline A placed at cx,cy) as an occluder"""
    import mapbox_earcut as ec
    pts=np.vstack([[(0,0),(W,0),(W,H),(0,H)],(A+[cx,cy])]);t=ec.triangulate_float64(pts,np.array([4,len(pts)],np.uint32)).reshape(-1,3)
    o,u,v=(np.array(x,float) for x in(o,u,v));P=o+pts[:,:1]*u+pts[:,1:]*v;return Mesh(P,t,color=color,sugg=False,crease=None,border=False,**k)
_F={}
def font(n):
    if n not in _F:_F[n]=TTFont(f'/home/claude/vid/fonts/{n}.ttf')
    return _F[n]
def glyphs(txt,f='FrakCook',size=1.,steps=5,track=0):
    """text as polylines, baseline at y=0; returns list of (char index, polyline), width"""
    F=font(f);cm=F.getBestCmap();gs=F.getGlyphSet();hm=F['hmtx'];k=size/F['head'].unitsPerEm;x=0;out=[]
    for ci,c in enumerate(txt):
        g=cm.get(ord(c)) or cm.get(ord(' '));pen=DecomposingRecordingPen(gs);gs[g].draw(pen);cur=[];
        for op,a in pen.value:
            if op=='moveTo':cur=[a[0]]
            elif op=='lineTo':cur.append(a[0])
            elif op=='curveTo':
                p=[np.array(q,float) for q in(cur[-1],)+tuple(a)];t=np.linspace(0,1,steps+1)[1:,None];cur+=list(((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]))
            elif op=='qCurveTo':
                pts=list(a);p0=np.array(cur[-1],float)
                for i in range(len(pts)-1):
                    c1=np.array(pts[i],float);e=np.array(pts[i+1],float) if i==len(pts)-2 else (c1+np.array(pts[i+1],float))/2;t=np.linspace(0,1,steps+1)[1:,None];cur+=list((1-t)**2*p0+2*(1-t)*t*c1+t*t*e);p0=e
            elif op in('closePath','endPath'):
                if len(cur)>1:out.append((ci,(np.array([np.asarray(z,float) for z in cur+[cur[0]]])+[x/k,0])*k))
                cur=[]
        x+=hm[g][0]*k+track
    return out,x
def circle(n=40,r=1,c=(0,0)):
    a=np.linspace(0,2*np.pi,n+1);return np.stack([c[0]+r*np.cos(a),c[1]+r*np.sin(a)],1)
