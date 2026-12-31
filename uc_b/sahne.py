import bpy,sys,os,numpy as np,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import model as M
from mathutils import Vector
rng=np.random.default_rng(3);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def ob(ad,vf,mat,duz=True,attr=None):
    v,f=vf;m=bpy.data.meshes.new(ad);m.vertices.add(len(v));m.vertices.foreach_set('co',np.asarray(v,np.float32).ravel());k=f.shape[1];m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.astype(np.int32).ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype=np.int32));m.polygons.foreach_set('loop_total',np.full(len(f),k,np.int32));m.update(calc_edges=True);m.validate()
    m.polygons.foreach_set('use_smooth',np.full(len(m.polygons),duz))
    for n,(t,d) in (attr or {}).items():a=m.attributes.new(n,t,'POINT');a.data.foreach_set('vector' if t=='FLOAT_VECTOR' else 'value',np.asarray(d,np.float32).ravel())
    m.materials.append(mat);o=bpy.data.objects.new(ad,m);sc.collection.objects.link(o);return o
class N:
    def __init__(s,ad):s.m=bpy.data.materials.new(ad);s.m.use_nodes=True;s.t=s.m.node_tree;s.b=s.t.nodes['Principled BSDF']
    def n(s,k,**p):
        q=s.t.nodes.new('ShaderNode'+k)
        for a,b in p.items():setattr(q,a,b)
        return q
    def l(s,a,b):s.t.links.new(a,b)
    def p(s,**k):
        for a,b in k.items():s.b.inputs[a.replace('_',' ')].default_value=b
    def gur(s,sc_,v=None,d=4,r=.55):
        q=s.n('TexNoise');q.inputs['Scale'].default_value=sc_;q.inputs['Detail'].default_value=d;q.inputs['Roughness'].default_value=r
        s.l(v if v is not None else s.n('TexCoord').outputs['Object'],q.inputs['Vector']);return q.outputs['Fac']
    def ramp(s,f,*K):
        q=s.n('ValToRGB');e=q.color_ramp.elements
        while len(e)<len(K):e.new(.5)
        for i,(x,c) in enumerate(K):e[i].position=x;e[i].color=(*c,1)
        s.l(f,q.inputs['Fac']);return q.outputs['Color']
    def bump(s,h,g,d=.002,al=None):
        q=s.n('Bump');q.inputs['Strength'].default_value=g;q.inputs['Distance'].default_value=d;s.l(h,q.inputs['Height'])
        if al:s.l(al,q.inputs['Normal'])
        return q.outputs['Normal']
def kemik_mat():
    s=N('kemik');s.l(s.ramp(s.gur(16),(.3,(.36,.25,.13)),(.52,(.60,.50,.35)),(.75,(.72,.64,.50))),s.b.inputs['Base Color']);s.p(Roughness=.48,Subsurface_Weight=.12,Subsurface_Scale=.01);s.l(s.bump(s.gur(170,d=6),.35,.0015),s.b.inputs['Normal']);return s.m
def kas_mat():
    s=N('kas');y=s.n('Attribute',attribute_name='yon').outputs['Vector'];u=s.n('Attribute',attribute_name='uc').outputs['Fac'];p=s.n('TexCoord').outputs['Object']
    d=s.n('VectorMath',operation='DOT_PRODUCT');s.l(p,d.inputs[0]);s.l(y,d.inputs[1]);k=s.n('VectorMath',operation='SCALE');s.l(y,k.inputs[0]);k2=s.n('Math',operation='MULTIPLY');s.l(d.outputs['Value'],k2.inputs[0]);k2.inputs[1].default_value=.965;s.l(k2.outputs[0],k.inputs['Scale']);v=s.n('VectorMath',operation='SUBTRACT');s.l(p,v.inputs[0]);s.l(k.outputs[0],v.inputs[1]);lif=s.gur(150,v.outputs[0],5,.6)
    et=s.ramp(lif,(.30,(.13,.006,.006)),(.50,(.40,.022,.018)),(.70,(.60,.075,.055)));a=s.n('Math',operation='MULTIPLY_ADD');s.l(lif,a.inputs[0]);a.inputs[1].default_value=.55;s.l(u,a.inputs[2]);kr=s.ramp(a.outputs[0],(.98,(0,0,0)),(1.22,(1,1,1)))
    x=s.n('Mix',data_type='RGBA');s.l(kr,x.inputs['Factor']);s.l(et,x.inputs[6]);x.inputs[7].default_value=(.80,.66,.56,1);s.l(x.outputs[2],s.b.inputs['Base Color']);s.p(Roughness=.33,Subsurface_Weight=.12,Subsurface_Scale=.008,Coat_Weight=.35,Coat_Roughness=.22);s.b.inputs['Subsurface Radius'].default_value=(1,.2,.1);s.l(s.bump(lif,.55,.0022),s.b.inputs['Normal']);return s.m
def deri_mat():
    s=N('deri');s.l(s.ramp(s.gur(5,d=5),(.28,(.42,.135,.10)),(.55,(.58,.24,.185)),(.8,(.66,.33,.26))),s.b.inputs['Base Color']);s.p(Roughness=.52,Subsurface_Weight=.28,Subsurface_Scale=.02);s.b.inputs['Subsurface Radius'].default_value=(1,.35,.2);v=s.n('TexVoronoi');v.inputs['Scale'].default_value=130;s.l(s.n('TexCoord').outputs['Object'],v.inputs['Vector']);s.l(s.bump(v.outputs['Distance'],.22,.002,s.bump(s.gur(38,d=6),.3,.005)),s.b.inputs['Normal']);return s.m
def duz(ad,c,r=.5,**k):s=N(ad);s.p(Base_Color=(*c,1),Roughness=r,**k);return s.m
km,ka,de=kemik_mat(),kas_mat(),deri_mat()
kf,dis=M.kafatasi();G={}
isg,isb=M.iskelet(True)
G['iskelet']=[ob('iskelet',isg,km),ob('isbacak',isb,km),ob('kafa',kf,km),ob('dis',dis,duz('dis',(.72,.66,.50),.25))]
G['burun']=[ob('bkemik',M.burun_kemigi(),km),ob('kikirdak',M.kikirdak(),duz('kik',(.10,.42,.60),.25,Subsurface_Weight=.5,Subsurface_Scale=.02))]
kv,kt=M.kas();yon,uc=M.kas_yon(kv);G['kas']=[ob('kas',(kv,kt),ka,attr={'yon':('FLOAT_VECTOR',yon),'uc':('FLOAT',uc)})]
dv,dt=M.deri();ey=N('goz');ey.p(Base_Color=(.035,.016,.008,1),Roughness=.04,Coat_Weight=1.)
G['deri']=[ob('deri',(dv,dt),de),ob('kuyruk',M.kuyruk(),de),ob('goz',M.goz(),ey.m)]
G['toynak']=[ob('toynak',M.toynak(),duz('toynak',(.055,.032,.022),.42))]
# kıllar
def killar(n=60000):
    tr=dv[dt];cr=np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]);al=np.linalg.norm(cr,axis=1);c=tr.mean(1);w=al*np.where((c[:,0]>.93),.05,1.)*np.where(c[:,2]>.70,1.8,1.);i=rng.choice(len(al),n,p=w/w.sum());r1,r2=rng.random(n),rng.random(n);q=np.sqrt(r1);P=(1-q)[:,None]*tr[i,0]+(q*(1-r2))[:,None]*tr[i,1]+(q*r2)[:,None]*tr[i,2];nn=cr[i]/al[i][:,None]
    if (nn*(P-[P[:,0].mean(),0,.5])).sum(1).mean()<0:nn=-nn
    t=np.array([-1,0,-.45])+rng.normal(0,.22,(n,3));t-=(t*nn).sum(1)[:,None]*nn;t/=np.linalg.norm(t,axis=1)[:,None];L=rng.uniform(.006,.015,n)[:,None]*np.where(P[:,0:1]>.62,.5,1)
    global KIL;KIL=None;cu=bpy.data.hair_curves.new('kil');cu.add_curves([4]*n);pt=np.stack([P,P+(nn*.45+t*.6)*L*.4,P+(nn*.5+t*1.3)*L*.7,P+(nn*.5+t*2.)*L],1);cu.points.foreach_set('position',pt.astype(np.float32).ravel());cu.points.foreach_set('radius',np.tile([.00034,.0003,.0002,.00005],n).astype(np.float32));o=bpy.data.objects.new('kil',cu);h=duz('kil',(.60,.43,.29),.4);cu.materials.append(h);sc.collection.objects.link(o);return o
G['deri'].append(killar())
# --- orman
def zemin_z(x,y):
    r=np.hypot(x-.2,y);k=np.clip((r-1.2)/4,0,1);return .016*np.sin(x*3.1+1)*np.cos(y*2.7)+.008*np.sin(x*9+y*7)+k*(.22*np.sin(x*.55+.6)*np.cos(y*.45)+.10*np.sin(x*1.3+y*.9))-.010
g=np.linspace(-1,1,520);s=np.sign(g)*(abs(g)**2.0)*32;X,Y=np.meshgrid(s,s,indexing='ij');Z=zemin_z(X,Y)+.004*rng.standard_normal(X.shape)*(np.hypot(X,Y)<5);I=np.arange(520*520).reshape(520,520);F=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4)
s_=N('toprak');s_.l(s_.ramp(s_.gur(2.6,d=9,r=.68),(.30,(.045,.024,.012)),(.5,(.13,.075,.038)),(.68,(.21,.135,.07)),(.82,(.12,.15,.045))),s_.b.inputs['Base Color']);s_.p(Roughness=.95);s_.l(s_.bump(s_.gur(26,d=12,r=.72),.9,.03),s_.b.inputs['Normal']);ob('zemin',(np.stack([X,Y,Z],-1).reshape(-1,3),F),s_.m)
def renkli(ad,*K,rough=.6,gec=.0):
    s=N(ad);a=s.n('Attribute',attribute_name='rk').outputs['Fac'];s.l(s.ramp(a,*K),s.b.inputs['Base Color']);s.p(Roughness=rough,Subsurface_Weight=0.);
    if gec:
        t=s.n('BsdfTranslucent');s.l(s.ramp(a,*[(x,tuple(min(1,q*1.7) for q in c)) for x,c in K]),t.inputs['Color']);x=s.n('MixShader');x.inputs[0].default_value=gec;s.l(s.b.outputs[0],x.inputs[1]);s.l(t.outputs[0],x.inputs[2]);s.l(x.outputs[0],s.t.nodes['Material Output'].inputs['Surface'])
    return s.m
def yaprak(P,boy,yat,mat,ad):
    n=len(P);a=rng.uniform(0,2*np.pi,n);e=rng.normal(0,yat,n);r=rng.normal(0,yat,n);d=np.stack([np.cos(a)*np.cos(e),np.sin(a)*np.cos(e),np.sin(e)],1);w=np.stack([-np.sin(a),np.cos(a),np.sin(r)],1);u=np.cross(d,w);L=(boy*rng.uniform(.6,1.3,n))[:,None];T=[(0,0,0),(.28,.26,.05),(.62,.24,.06),(1,0,-.06),(.62,-.24,.06),(.28,-.26,.05)]
    V=np.stack([P+d*L*x+w*L*y+u*L*z for x,y,z in T],1).reshape(-1,3);b=np.arange(n)[:,None]*6;F=np.concatenate([b+[0,1,2,3],b+[0,3,4,5]]);return ob(ad,(V,F),mat,False,{'rk':('FLOAT',np.repeat(rng.random(n),6))})
kuru=renkli('kuru',(.0,(.16,.075,.025)),(.4,(.33,.16,.05)),(.7,(.42,.25,.09)),(1.,(.26,.20,.07)),rough=.7,gec=.15);yes=renkli('yesil',(.0,(.035,.10,.012)),(.5,(.09,.20,.025)),(1.,(.22,.30,.05)),rough=.45,gec=.45)
n=60000;r=rng.uniform(0,1,n)**.75*11;a=rng.uniform(0,2*np.pi,n);x,y=r*np.cos(a),r*np.sin(a);yaprak(np.stack([x,y,zemin_z(x,y)+.006+rng.random(n)*.012],1),.052,.30,kuru,'dokuntu')
def cim(n,mn,mx):
    kx=rng.uniform(-9,9,900);ky=rng.uniform(-3,14,900);i=rng.integers(0,900,n);x=kx[i]+rng.normal(0,.13,n);y=ky[i]+rng.normal(0,.13,n);ok=(np.hypot((x-.2)/1.15,(y+.0)/.75)>.95);x,y=x[ok],y[ok];n=len(x);a=rng.uniform(0,2*np.pi,n);h=rng.uniform(mn,mx,n);d=np.stack([np.cos(a),np.sin(a)],1);w=np.stack([-d[:,1],d[:,0]],1)*.0035;z=zemin_z(x,y);B=np.stack([x,y,z],1);V=[]
    for u in(0,.4,.75,1):
        c=B+np.concatenate([d*(h*.45*u*u)[:,None],(h*(u-.18*u*u))[:,None]],1);ww=np.concatenate([w*(1.05-u),np.zeros((n,1))],1);V+=[c-ww,c+ww]
    V=np.stack(V,1).reshape(-1,3);b=np.arange(n)[:,None]*8;F=np.concatenate([b+[0,1,3,2],b+[2,3,5,4],b+[4,5,7,6]]);ob('cim',(V,F),yes,True,{'rk':('FLOAT',np.repeat(rng.random(n),8))})
cim(60000,.05,.20)
kb=N('kabuk');mp=kb.n('Mapping');mp.inputs['Scale'].default_value=(1,1,.16);kb.l(kb.n('TexCoord').outputs['Object'],mp.inputs['Vector']);gg=kb.gur(17,mp.outputs[0],10,.65);kb.l(kb.ramp(gg,(.32,(.035,.022,.014)),(.55,(.15,.105,.070)),(.75,(.27,.215,.15))),kb.b.inputs['Base Color']);kb.p(Roughness=.95);kb.l(kb.bump(gg,1.,.05),kb.b.inputs['Normal'])
AG=[];yp=[]
yer=[(-2.6,4.6,.20),(-.9,7.2,.24),(1.7,5.4,.19),(3.6,7.5,.26),(-4.6,8.4,.28),(.5,10.5,.24),(5.6,10.6,.3),(-2.6,11.6,.25),(2.7,12.4,.25),(-6.8,12.,.3),(7.6,14.,.3),(-.9,15.,.28),(4.6,16.,.3),(-4.8,16.5,.3),(1.4,18.,.3),(-9.,17.,.3),(8.5,9.,.25)]
for (x,y,r) in yer:
    h=rng.uniform(7,10);z0=float(zemin_z(np.array(x),np.array(y)));K=np.linspace(0,1,16);e=rng.normal(0,.25,2);P=np.stack([x+e[0]*K**2*2,y+e[1]*K**2*2,z0-.1+K*h],1);AG.append(M.tube(P,r*(1-.62*K)*(1+.75*np.exp(-K*28)),18))
    for q in range(9):
        t=rng.uniform(.36,.98);b=P[int(t*15)];a=rng.uniform(0,2*np.pi);L=rng.uniform(1.,2.3)*(1.25-t*.6);u=np.linspace(0,1,7);D=np.stack([b[0]+np.cos(a)*L*u,b[1]+np.sin(a)*L*u,b[2]+L*(.42*u+.1*np.sin(u*4))],1);AG.append(M.tube(D,r*.28*(1-.8*u)+.008,7));m=560;c=D[rng.integers(3,7,m)];yp.append(c+rng.normal(0,.42,(m,3)))
ob('agacg',M.merge(AG),kb.m);yaprak(np.concatenate(yp),.16,.7,yes,'yapraklar')
m=9000;c=np.array([(rng.uniform(-10,10),rng.uniform(4.5,13)) for _ in range(42)])[rng.integers(0,42,m)];q=c+rng.normal(0,.33,(m,2));yaprak(np.stack([q[:,0],q[:,1],zemin_z(q[:,0],q[:,1])+abs(rng.normal(.22,.22,m))],1),.11,.7,yes,'cali')
# ışık, sis, kamera
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;t=w.node_tree;bg=t.nodes['Background'];sk=t.nodes.new('ShaderNodeTexSky');sk.sky_type='NISHITA';sk.sun_disc=False;sk.sun_elevation=math.radians(48);sk.sun_rotation=math.radians(215);sk.dust_density=.8;t.links.new(sk.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.34
def gunes(az,elv,g,c,a=1.2):
    L=bpy.data.lights.new('g','SUN');L.energy=g;L.color=c;L.angle=math.radians(a);o=bpy.data.objects.new('g',L);d=Vector((math.cos(az)*math.cos(elv),math.sin(az)*math.cos(elv),math.sin(elv)));o.rotation_euler=d.to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o);return o
gunes(math.radians(-62),math.radians(40),5.2,(1,.88,.68));gunes(math.radians(120),math.radians(34),2.2,(1,.82,.6),3)
cd=bpy.data.cameras.new('k');cam=bpy.data.objects.new('k',cd);sc.collection.objects.link(cam);sc.camera=cam;cd.sensor_fit='VERTICAL';cd.sensor_height=36
def kamera(p,h,f,ap=4.):cam.location=p;cam.rotation_euler=(Vector(h)-Vector(p)).to_track_quat('-Z','Y').to_euler();cd.lens=f;cd.dof.use_dof=True;cd.dof.focus_distance=(Vector(h)-Vector(p)).length;cd.dof.aperture_fstop=ap
def goster(*g):
    for k,L in G.items():
        for o in L:o.hide_render=k not in g
sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('ORNEK','64'));sc.cycles.use_denoising=True;sc.cycles.max_bounces=6;sc.cycles.adaptive_threshold=.03;sc.render.resolution_x,sc.render.resolution_y=720,1280;sc.render.resolution_percentage=int(os.environ.get('YUZDE','75'));sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - High Contrast';sc.view_settings.exposure=-.30
sc.view_layers[0].use_pass_mist=True;w.mist_settings.start=5;w.mist_settings.depth=26;sc.use_nodes=True;T=sc.node_tree;rl=T.nodes['Render Layers'] if 'Render Layers' in T.nodes else T.nodes.new('CompositorNodeRLayers');co=T.nodes['Composite'] if 'Composite' in T.nodes else T.nodes.new('CompositorNodeComposite');mx=T.nodes.new('CompositorNodeMixRGB');cv=T.nodes.new('CompositorNodeMath');cv.operation='MULTIPLY';cv.inputs[1].default_value=.55;T.links.new(rl.outputs['Mist'],cv.inputs[0]);T.links.new(cv.outputs[0],mx.inputs[0]);T.links.new(rl.outputs['Image'],mx.inputs[1]);mx.inputs[2].default_value=(.50,.68,.86,1);T.links.new(mx.outputs[0],co.inputs[0])
sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=93
