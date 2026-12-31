# paint out one loose page that sticks out of his hair like a horn
import numpy as np,cv2
a=np.load('clips/heart.npy').copy();OX,OY=560,120
T=np.array([[0,228,137],[6,238,123],[12,247,98],[18,258,82],[24,264,64],[32,278,40]],float)
P=np.array([(9,-12),(-34,4),(-72,30),(-92,52),(-78,84),(-58,100),(-58,132),(-32,134),(-6,106),(3,60),(10,20)],float);B=np.array([(-130,2),(-96,30),(-66,54),(-36,80),(-8,112),(10,140)],float)
def soft(poly,s=4):m=np.zeros((420,460),np.uint8);cv2.fillPoly(m,[np.round(poly*16).astype(np.int32)],255,cv2.LINE_AA,4);return cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),s/3)[...,None]
for i in range(len(a)):
    t=np.array([np.interp(i,T[:,0],T[:,k]) for k in(1,2)]);R=a[i][OY-60:OY+360,OX-50:OX+410].astype(np.float32);o=t+np.array([50,60.]);p=P+o;b=B+o;M=soft(p,5)
    s=lambda x,y,r=7:np.median(R[int(o[1]+y)-r:int(o[1]+y)+r,int(o[0]+x)-r:int(o[0]+x)+r].reshape(-1,3),0)
    c1,c2,c3=s(-8,-34),s(26,30),s(26,70);hair=s(-110,110);yy,xx=np.mgrid[:420,:460].astype(np.float32);v=np.clip((yy-(o[1]-34))/110,0,1)[...,None];sky=np.where(v<.55,c1*(1-v/.55)+c2*(v/.55),c2*(1-(v-.55)/.45)+c3*((v-.55)/.45))
    H=soft(np.vstack([b,[o[0]+20,o[1]+200],[o[0]-200,o[1]+200],[o[0]-200,o[1]]]),2.4);rim=np.zeros((420,460),np.uint8);cv2.polylines(rim,[np.round((b+[-3,3])*16).astype(np.int32)],False,255,8,cv2.LINE_AA,4);rim=cv2.GaussianBlur(rim.astype(np.float32)/255,(0,0),2.2)[...,None]*H
    mk=((np.maximum(M,soft(np.vstack([b,[o[0]+20,o[1]+200],[o[0]-200,o[1]+200],[o[0]-200,o[1]-60]])+[8,-8],2))[...,0]>.02)*255).astype(np.uint8);sky=cv2.GaussianBlur(cv2.inpaint(np.clip(R,0,255).astype(np.uint8),mk,9,cv2.INPAINT_TELEA),(0,0),5).astype(np.float32)
    N=sky*(1-H)+hair*H;N=N*(1-.8*rim)+np.array([190,132,90.])*.8*rim;ln_=np.zeros((420,460),np.uint8);cv2.polylines(ln_,[np.round(b*16).astype(np.int32)],False,255,2,cv2.LINE_AA,4);N=N*(1-.6*ln_[...,None]/255.)+np.array([60,40,36.])*.6*ln_[...,None]/255.
    R=R*(1-M)+N*M;a[i][OY-60:OY+360,OX-50:OX+410]=np.clip(R,0,255).astype(np.uint8)
cv2.imwrite('/tmp/h.png',np.hstack([a[i][120:480,560:920] for i in(0,6,12,18,24,32)])[...,::-1]);np.save('clips/heartf.npy',a)
