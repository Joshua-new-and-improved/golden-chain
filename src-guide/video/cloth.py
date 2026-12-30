import numpy as np,time,bpy
from skimage.measure import marching_cubes
def cap(P,a,b,ra,rb):
    a=np.asarray(a,float);b=np.asarray(b,float);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1)[...,None];return np.linalg.norm(P-(a+t*d),axis=-1)-(ra+(rb-ra)*t[...,0])
def cone(P,a,b,ra,rb):
    """flat-ended cone (negative inside)"""
    a=np.asarray(a,float);b=np.asarray(b,float);d=b-a;L=np.linalg.norm(d);d=d/L;h=(P-a)@d;r=np.linalg.norm((P-a)-h[...,None]*d,axis=-1);R=ra+(rb-ra)*np.clip(h/L,0,1);return np.maximum(r-R,np.maximum(-h,h-L))
def ell(P,c,r):r=np.asarray(r,float);q=(P-np.asarray(c))/r;return (np.linalg.norm(q,axis=-1)-1)*r.min()
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def mc(f,lo,hi,h=.22):
    lo=np.array(lo,float);hi=np.array(hi,float);n=((hi-lo)/h).astype(int)+1;g=np.stack(np.meshgrid(*[lo[i]+h*np.arange(n[i]) for i in range(3)],indexing='ij'),-1)
    D=f(g);D[0]=D[-1]=1;D[:,0]=D[:,-1]=1;D[:,:,0]=D[:,:,-1]=1
    v,F,_,_=marching_cubes(D,0);return v*h+lo,F[:,::-1]
S=.1
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def obj(n,V,F):
    m=bpy.data.meshes.new(n);m.from_pydata([tuple(x) for x in (np.asarray(V)*S)],[],[list(map(int,f)) for f in F]);m.update();o=bpy.data.objects.new(n,m);bpy.context.scene.collection.objects.link(o);return o
def ev(o):
    dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);m=e.to_mesh();V=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',V);F=[tuple(p.vertices) for p in m.polygons];V=V.reshape(-1,3)/S;e.to_mesh_clear();return V,F
def remesh(V,F,h):
    o=obj('r',V,F);m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=h*S;m.use_smooth_shade=True;V,F=ev(o);bpy.data.objects.remove(o);return V,F
def cut(V,F,keep):
    F=[f for f in F if all(keep[i] for i in f)];u=sorted({i for f in F for i in f});r={a:b for b,a in enumerate(u)};return V[u],[tuple(r[i] for i in f) for f in F]
def biggest(V,F):
    import scipy.sparse as sp
    from scipy.sparse.csgraph import connected_components as cc
    e=np.array([(f[i],f[(i+1)%len(f)]) for f in F for i in range(len(f))]);n,l=cc(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(V),)*2),directed=False);k=np.bincount(l).argmax();return cut(V,F,l==k)
def sim(V,F,colliders,frames=70,grow=.0,pin=None,mass=.25,bend=.4,tension=14,thick=.012,self_col=False,sub=1,qual=7,floor=None,air=1.2,gravity=-9.81,smooth=2,keys=None,hold=25,shrink=None,smax=.35,pinst=1.0,selfd=.008,vkeys=None):
    """drape V,F over colliders; keys = list of body vertex arrays (same topology as colliders[0]) played over frames-hold frames"""
    sc=bpy.context.scene;sc.gravity=(0,gravity,0);sc.frame_start=1;sc.frame_end=frames;cs=[]
    for i,(a,b) in enumerate(colliders):
        c=obj(f'c{i}',a if not(i==0 and keys is not None) else keys[0],b)
        if i==0 and keys is not None and len(keys)>1:
            c.shape_key_add(name='B');ks=[]
            for n,k in enumerate(keys):
                sk=c.shape_key_add(name=f'k{n}');sk.data.foreach_set('co',(np.asarray(k)*S).ravel().astype(np.float32));ks.append(sk)
            mv=frames-hold
            for n,sk in enumerate(ks):
                f0=1+mv*n/(len(ks)-1)
                for m in range(len(ks)):
                    sk.value=1.0 if m==n else 0.0;sk.keyframe_insert('value',frame=1+mv*m/(len(ks)-1))
            for l in c.data.shape_keys.animation_data.action.layers:
                for t in l.strips:
                    for cb in t.channelbags:
                        for fc in cb.fcurves:
                            for kp in fc.keyframe_points:kp.interpolation='LINEAR'
        c.modifiers.new('c','COLLISION');c.collision.thickness_outer=thick;c.collision.cloth_friction=12;cs.append(c)
    if floor is not None:
        c=obj('fl',[(-60,floor,-60),(60,floor,-60),(60,floor,60),(-60,floor,60)],[(3,2,1,0)]);c.modifiers.new('c','COLLISION');c.collision.thickness_outer=.004;c.collision.cloth_friction=15;cs.append(c)
    o=obj('cloth',V,F)
    if vkeys is not None:
        o.shape_key_add(name='B');ks=[]
        for n,k in enumerate(vkeys):
            sk=o.shape_key_add(name=f'k{n}');sk.data.foreach_set('co',(np.asarray(k)*S).ravel().astype(np.float32));ks.append(sk)
        mv=frames-hold
        for n,sk in enumerate(ks):
            for q in range(len(ks)):
                sk.value=1.0 if q==n else 0.0;sk.keyframe_insert('value',frame=1+mv*q/(len(ks)-1))
        for l in o.data.shape_keys.animation_data.action.layers:
            for t in l.strips:
                for cb in t.channelbags:
                    for fc in cb.fcurves:
                        for kp in fc.keyframe_points:kp.interpolation='LINEAR'
    m=o.modifiers.new('cl','CLOTH');st=m.settings;st.quality=qual;st.mass=mass;st.tension_stiffness=tension;st.compression_stiffness=tension;st.shear_stiffness=5;st.bending_stiffness=bend;st.air_damping=air;st.shrink_min=-grow;st.tension_damping=5;st.compression_damping=5
    if pin is not None:
        g=o.vertex_groups.new(name='pin')
        for i in np.flatnonzero(pin>0):g.add([int(i)],float(pin[i]),'ADD')
        st.vertex_group_mass='pin';st.pin_stiffness=pinst
    if shrink is not None:
        g=o.vertex_groups.new(name='shr')
        for i in np.flatnonzero(shrink>0):g.add([int(i)],float(shrink[i]),'ADD')
        st.vertex_group_shrink='shr';st.shrink_max=smax
    m.collision_settings.collision_quality=3;m.collision_settings.distance_min=thick;m.collision_settings.use_self_collision=self_col;m.collision_settings.self_distance_min=selfd
    m.point_cache.frame_start=1;m.point_cache.frame_end=frames
    if smooth:
        k=o.modifiers.new('s','SMOOTH');k.factor=.5;k.iterations=smooth
    if sub:
        k=o.modifiers.new('u','SUBSURF');k.levels=sub;k.render_levels=sub
    t=time.time()
    for f in range(1,frames+1):sc.frame_set(f)
    V2,F2=ev(o);print('sim %.1fs'%(time.time()-t),len(V),'->',len(V2),flush=True)
    for x in cs+[o]:bpy.data.objects.remove(x)
    return V2,F2
def tri(F):
    T=[]
    for f in F:
        for i in range(1,len(f)-1):T.append((f[0],f[i],f[i+1]))
    return np.array(T)
def subdiv(V,F,l=1):
    o=obj('q',V,F);k=o.modifiers.new('u','SUBSURF');k.levels=l;r=ev(o);bpy.data.objects.remove(o);return r
