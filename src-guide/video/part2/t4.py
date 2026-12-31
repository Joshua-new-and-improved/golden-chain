import sys
from act2 import *
t=time.time() if 'time' in globals() else 0
def nomant(O):
    O.pop('mantle',None);
    for k in('hair','beard'):O[k]=O[k].style(color=(1,.80,.50))
    return O
A=dict(reader=lambda o:bake2('reader','reader','emer',beard='short',ex=[('eyebrows-left-inner-up',.3),('eyebrows-right-inner-up',.3)],face=dict(yaw=0,pitch=-16,brow=(.02,.9),age=.3),orn=('clavi round','diamond'),over=o),
 bound=lambda o:bake2('bound','bound','emer',beard='short',ex=[('eye-left-opened-up',.5),('eye-right-opened-up',.5),('eyebrows-left-inner-up',.5),('eyebrows-right-inner-up',.5)],face=dict(yaw=0,pitch=-5,brow=(0,.6),age=.3),orn=('clavi round','diamond'),lev=2,over=o),
 priest=lambda o:nomant(bake2('priest','priest','sat',beard='long',ex=[('eye-left-closure',1.),('eye-right-closure',1.)],face=dict(shut=True,brow=(.02,.9),age=.7),orn=('clavi round','vine'),over=o)),
 orant=lambda o:bake2('orant','orant','woman',hair='veil',ex=[('eye-left-opened-up',.3),('eye-right-opened-up',.3)],face=dict(yaw=0,pitch=10,brow=(.02,.3),age=.05),orn=('clavi','vine'),over=o),
 orantm=lambda o:bake2('orantm','orantm','man',beard='short',face=dict(yaw=0,pitch=10,brow=(0,.3),age=.4),orn=('clavi round','zig'),over=o),
 judge=lambda o:bake2('judge','judge','jud',beard=None,ex=[('eyebrows-left-down',.6),('eyebrows-right-down',.6)],face=dict(yaw=0,pitch=-6,brow=(-.05,-.5),age=.6,sad=1),orn=('clavi','disc'),over=o),
 guard=lambda o:bake2('guard','guard','knight',beard=None,face=dict(age=.1),orn=('','zig'),parts=('head','hands'),over=o),torch=lambda o:bake2('torch','torch','knight',beard=None,face=dict(age=.1),orn=('','zig'),parts=('head','hands'),over=o))
if __name__=='__main__':
    ims=[]
    for n in sys.argv[1].split(','):
        O=A[n]('new' in sys.argv)
        for pos,tgt,fov in(((7,11,27),(0,9.2,0),40),((2.5,15.6,8.5),(0,15.0,1),34)):
            hy=O['_head'][:3,:3]@np.array([0,7.9,.4])+O['_head'][:3,3];
            if fov==34:tgt=hy;pos=hy+np.array([3.6,.2,7.5])
            c=Cam(pos,tgt,fov,W=700,H=1100);b,Z=render(c,put2(O));ims.append(finish(grade(b,background(700,1100,*NAVY))))
    cv2.imwrite('t4.png',np.hstack(ims)[...,::-1])
