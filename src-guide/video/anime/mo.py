import cv2,numpy as np,sys
SH=[('march',0),('burn',3.894),('burnb',6.62),('town',9.564),('read',12.739),('bread',14.812),('door',16.815),('gate',19.065),('judge',20.615),('judgec',22.42),('face',23.971),('icon',25.1),('q2',27.836),('heart',29.72),('sky',33.019),('wcath',34.92),('wafr',36.02),('wasia',37.06),('book',38.276),('girl',40.98),('phone',43.183),('end',51.329),('',56.4)]
G=[]
for f in sys.argv[1:]:
    c=cv2.VideoCapture(f)
    while 1:
        ok,x=c.read()
        if not ok:break
        G.append(cv2.GaussianBlur(cv2.resize(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY),(270,480),interpolation=cv2.INTER_AREA),(0,0),1))
D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_FAST)
for (n,a),(_,b) in zip(SH,SH[1:]):
    i0,i1=int(a*30)+8,int(b*30)-3;v=[];w=[]
    for i in range(i0,max(i1-10,i0+1),10):
        f=D.calc(G[i],G[i+10],None)*4;A,B=np.mgrid[:480,:270].reshape(2,-1).astype(np.float32);M=np.stack([A,B,A*0+1],1);r=f.reshape(-1,2)-M@np.linalg.lstsq(M,f.reshape(-1,2),rcond=None)[0];m=np.hypot(r[:,0],r[:,1]);v.append(np.percentile(m,90));w.append(m.mean())
    print(f'{n:7s} {a:6.2f}-{b:5.2f}  own movement per 1/3 s: mean {np.mean(w):5.1f}px  p90 {np.mean(v):5.1f}px')
