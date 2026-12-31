import os,sys,time,math;H_=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H_)
exec(open(H_+'/sahne.py').read().split("km,ka,de=")[0])
import model_s as F
from PIL import Image
I,TOP=int(sys.argv[1]),int(sys.argv[2]);OUT='sinek/parca';os.makedirs(OUT,exist_ok=True);rg=np.random.default_rng(4)
ka=kas_mat()
def ozel(ad,*K,rough=.4,**p):
    s=N(ad);a=s.n('Attribute',attribute_name='rk').outputs['Fac'];g=s.gur(70,d=6);x=s.n('Math',operation='MULTIPLY_ADD');s.l(g,x.inputs[0]);x.inputs[1].default_value=.22;s.l(a,x.inputs[2]);s.l(s.ramp(x.outputs[0],*K),s.b.inputs['Base Color']);s.p(Roughness=rough,**p);s.l(s.bump(g,.35,.004),s.b.inputs['Normal']);return s.m
mg=ozel('gogus',(.08,(.012,.012,.014)),(.42,(.075,.075,.082)),(.75,(.21,.21,.22)),(1.,(.33,.32,.31)),rough=.42,Coat_Weight=.15)
mk=ozel('karin',(.08,(.016,.012,.008)),(.45,(.13,.085,.035)),(.8,(.30,.22,.10)),(1.,(.40,.33,.20)),rough=.40,Coat_Weight=.2,Subsurface_Weight=.08,Subsurface_Scale=.03)
mb=ozel('bas',(.08,(.02,.018,.018)),(.5,(.15,.13,.12)),(.9,(.42,.38,.34)),rough=.45)
gz=N('goz');gz.l(gz.ramp(gz.gur(5,d=3),(.3,(.15,.010,.008)),(.7,(.36,.030,.018))),gz.b.inputs['Base Color']);gz.p(Roughness=.16,Coat_Weight=.9,Coat_Roughness=.06,Subsurface_Weight=.15,Subsurface_Scale=.01)
oc=duz('ocel',(.62,.17,.03),.06,Coat_Weight=1.,Subsurface_Weight=.4,Subsurface_Scale=.01);kr=N('kara');kr.l(kr.ramp(kr.gur(30,d=5),(.3,(.016,.012,.010)),(.7,(.055,.042,.034))),kr.b.inputs['Base Color']);kr.p(Roughness=.38,Coat_Weight=.2);kr=kr.m
ho=N('hortum');ho.l(ho.ramp(ho.gur(24,d=5),(.3,(.10,.06,.035)),(.7,(.30,.20,.12))),ho.b.inputs['Base Color']);ho.p(Roughness=.38,Subsurface_Weight=.25,Subsurface_Scale=.02);ha=duz('halter',(.80,.58,.20),.35,Subsurface_Weight=.4,Subsurface_Scale=.03);pd=duz('yastik',(.78,.56,.24),.28,Subsurface_Weight=.6,Subsurface_Scale=.01,Coat_Weight=.6);da=duz('damar',(.085,.045,.022),.4);kl=duz('kilk',(.010,.008,.007),.35)
def cam_mat(ad,renk,f0,f1,rough=.05,irid=False):
    m=bpy.data.materials.new(ad);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*renk,1);b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=1.
    if irid:
        no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=5;cr_=t.nodes.new('ShaderNodeValToRGB');e=cr_.color_ramp.elements
        while len(e)<4:e.new(.5)
        for i,(x,c) in enumerate(((.3,(.45,.70,.85)),(.45,(.75,.62,.80)),(.58,(.85,.80,.55)),(.72,(.50,.80,.70)))):e[i].position=x;e[i].color=(*c,1)
        tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],no.inputs['Vector']);t.links.new(no.outputs['Fac'],cr_.inputs[0]);t.links.new(cr_.outputs[0],b.inputs['Base Color'])
    tr=t.nodes.new('ShaderNodeBsdfTransparent');mx=t.nodes.new('ShaderNodeMixShader');lw=t.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.35;mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=f0;mr.inputs[4].default_value=f1;t.links.new(lw.outputs['Facing'],mr.inputs[0]);t.links.new(mr.outputs[0],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(b.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],t.nodes['Material Output'].inputs['Surface']);return m
zar=cam_mat('zar',(.7,.75,.8),.20,.60,.08,True);hay=cam_mat('hayalet',(.45,.72,.95),.05,.80,.04)
# --- sabit parçalar
bv,bt=F.bas();gv,gt=F.gogus();kv,kt=F.karin();ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)
def rgog(v):
    y=np.abs(v[:,1]);k=np.minimum(ss(abs(y-.040),.008,.016),ss(abs(y-.105),.009,.018));return .62-.52*(1-k)*ss(v[:,2],.47,.52)*(v[:,0]>-.05)-.15*ss(-v[:,2],-.42,-.30)
def rkar(v):
    k=np.ones(len(v))
    for c in(-.17,-.27,-.37,-.46):k=np.minimum(k,.35+.65*ss(abs(v[:,0]-c),.004,.03))
    return .70*k-.5*(1-ss(np.abs(v[:,1])+.03*np.sin(v[:,0]*30),.012,.045))*ss(v[:,2],.42,.47)
O={}
O['bas']=ob('bas',(bv,bt),mb,attr={'rk':('FLOAT',.72-.6*(1-ss(np.abs(bv[:,1]),.022,.036))*ss(bv[:,2],.44,.49))});O['gogus']=ob('gogus',(gv,gt),mg,attr={'rk':('FLOAT',rgog(gv))});O['karin']=ob('karin',(kv,kt),mk,attr={'rk':('FLOAT',rkar(kv))})
for a,v,t in(('hbas',bv,bt),('hgogus',gv,gt),('hkarin',kv,kt)):O[a]=ob(a,(v,t),hay)
O['goz']=ob('goz',F.goz(),gz.m);O['ocel']=ob('ocel',F.nokta_goz(),oc);O['anten']=ob('anten',F.anten(),kr);O['hortum']=ob('hortum',F.hortum(1),ho.m);O['hortum0']=ob('hortum0',F.hortum(.12),ho.m);O['hortumE']=ob('hortumE',F.hortum(.86),ho.m)
b1,y1,d1,y2=F.kaslar();O['boyuna']=ob('boyuna',b1,ka,attr={'yon':('FLOAT_VECTOR',y1),'uc':('FLOAT',np.full(len(y1),.1))});O['dikine']=ob('dikine',d1,ka,attr={'yon':('FLOAT_VECTOR',y2),'uc':('FLOAT',np.full(len(y2),.1))})
# kıllar
def killar(ad,v,t,n,L0,L1,yon,sec,r=.0016,dik=.8):
    tr=v[t[:,:3]];c=np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]);al=np.linalg.norm(c,axis=1)+1e-12;m=tr.mean(1);w=al*sec(m);i=rg.choice(len(al),n,p=w/w.sum());P=tr[i].mean(1);nn=c[i]/al[i][:,None];o=m.mean(0);nn=nn*np.sign((nn*(P-o)).sum(1))[:,None];d=A_(yon)+rg.normal(0,.18,(n,3));d-=(d*nn).sum(1)[:,None]*nn;d/=np.linalg.norm(d,axis=1)[:,None]+1e-9;L=rg.uniform(L0,L1,n)[:,None]
    cu=bpy.data.hair_curves.new(ad);cu.add_curves([5]*n);pt=np.stack([P+L*(nn*dik*u+d*(1.1*u*u)) for u in(0,.25,.5,.75,1)],1);cu.points.foreach_set('position',pt.astype(np.float32).ravel());cu.points.foreach_set('radius',np.tile(np.array([1,.9,.7,.45,.1])*r,n).astype(np.float32));o=bpy.data.objects.new(ad,cu);cu.materials.append(kl);sc.collection.objects.link(o);O[ad]=o
A_=lambda x:np.array(x,float)
killar('kg',gv,gt,1500,.018,.040,(-1,0,.1),lambda m:1.*(m[:,2]>.36),.0011);killar('kg2',gv,gt,70,.10,.17,(-1,0,.3),lambda m:1.*(m[:,2]>.52),.0028,.9);killar('kk',kv,kt,2200,.016,.036,(-1,0,-.1),lambda m:1.*(m[:,0]<-.12),.0010);killar('kk2',kv,kt,60,.07,.12,(-1,0,.1),lambda m:1.*(m[:,0]<-.38),.0022);killar('kb',bv,bt,420,.014,.035,(1,0,.2),lambda m:1.*(np.abs(m[:,1])<.07)*(m[:,0]>.40),.0010);killar('kb2',bv,bt,26,.07,.12,(.6,0,1),lambda m:1.*(np.abs(m[:,1])<.075)*(m[:,2]>.50),.0024,.9)
# --- pozlu parçalar
DIN=[]
def sil_din():
    for o in DIN:
        d=o.data;bpy.data.objects.remove(o);bpy.data.meshes.remove(d) if isinstance(d,bpy.types.Mesh) else None
    DIN.clear()
def bacaklar(kip='dur',e=0.,yastik=None):
    L=[];Y=[];K=[]
    for i in range(3):
        for s in(1,-1):
            f=2*np.pi*(e+(0 if (i+(s>0))%2 else .5));kw={}
            if kip=='yur':kw=dict(dx=-.10*np.cos(f),kal=.075*max(0,np.sin(f)))
            if kip=='uc':kw=dict(ucus=True)
            m,(H,Kn,B,T,y,c)=F.bacak(i,s,**kw);L.append(m)
            if yastik=='hep' or (yastik and (i,s)==yastik):a,k=F.yastik(T,y,c,kil=yastik!='hep',n=170);Y.append(a);K+= [k] if k else []
            v,t=m;n=60;q=rg.uniform(.12,.98,n);P=Kn+(B-Kn)*q[:,None];a=rg.uniform(0,6.283,n);r=np.stack([np.cos(a),np.sin(a),np.zeros(n)],1);dd=(B-Kn)/np.linalg.norm(B-Kn);K+=[tube_(P[j]+r[j]*.012,P[j]+r[j]*.034+dd*.026) for j in range(n)]
    DIN.append(ob('bacak',M.merge(L),kr));
    if Y:DIN.append(ob('yastik',M.merge(Y),pd))
    if K:DIN.append(ob('bkil',M.merge(K),kl))
tube_=lambda a,b:M.tube([a,(a+b)/2,b],[.0016,.0012,.0003],4)
def kanatlar(aci=None,yan=(1,-1)):
    for s in yan:m,d=F.kanat(s,aci);DIN.append(ob('kanat',m,zar));DIN.append(ob('damar',d,da))
def halterler(a=0.):DIN.append(ob('halter',F.halter(a),ha))
# --- mutfak
ah=N('ahsap');tc=ah.n('TexCoord').outputs['Object'];mp=ah.n('Mapping');mp.inputs['Scale'].default_value=(.10,1.0,1);ah.l(tc,mp.inputs['Vector']);g1=ah.gur(2.2,mp.outputs[0],9,.62);ah.l(ah.ramp(g1,(.30,(.055,.020,.008)),(.48,(.135,.055,.020)),(.62,(.21,.095,.038)),(.8,(.10,.040,.015))),ah.b.inputs['Base Color']);ah.p(Roughness=.33,Coat_Weight=.35,Coat_Roughness=.18);ah.l(ah.bump(g1,.30,.03),ah.b.inputs['Normal'])
def kare_(ad,x0,x1,y0,y1,z,mat):return ob(ad,(np.array([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],float),np.array([[0,1,2,3]])),mat,False)
masa=kare_('masa',-40,40,-14,16,0,ah.m);al=N('alci');al.p(Base_Color=(.46,.45,.42,1),Roughness=.95);al.l(al.bump(al.gur(3.2,d=9,r=.7),.55,.05),al.b.inputs['Normal']);tavan=kare_('tavan',-60,60,-14,60,0,al.m)
ODA=[];em=lambda ad,c,g:(lambda m:(m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].__setattr__('default_value',(*c,1)),m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].__setattr__('default_value',g),m)[-1])(duz(ad,c,.8))
def kutu_(ad,x,y,z,a,b,h,mat):
    v=np.array([[x+i*a/2,y+j*b/2,z+k*h] for k in(0,1) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],float);f=np.array([[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]);ODA.append(ob(ad,(v,f),mat,False))
def sil_(ad,x,y,z,prof,mat):
    a=np.linspace(0,2*np.pi,48,endpoint=False);V=np.concatenate([np.stack([x+r*np.cos(a),y+r*np.sin(a),np.full(48,z+h)],1) for r,h in prof]);f=np.array([[i*48+j,i*48+(j+1)%48,(i+1)*48+(j+1)%48,(i+1)*48+j] for i in range(len(prof)-1) for j in range(48)]);ODA.append(ob(ad,(V,f),mat))
kutu_('duvar',0,40,-10,160,1,90,duz('duvar',(.10,.17,.17),.9));kutu_('pencere',-9,39,9,17,.6,24,em('pen',(.85,.94,1.),2.4));
for x in(-17.6,-9,-.4):kutu_('cita',x,38.4,8,.9,.6,26,duz('cita',(.75,.72,.66),.6))
kutu_('cita2',-9,38.4,20.5,18,.6,.8,duz('cita2',(.75,.72,.66),.6));kutu_('raf',16,36,18,22,5,.8,duz('raf',(.25,.12,.05),.5))
for i,(x,c) in enumerate(((8,(.62,.10,.06)),(12,(.80,.52,.08)),(16,(.15,.34,.16)),(20,(.72,.66,.55)),(24,(.10,.25,.45)))):sil_('kavanoz',x,36,18.8,[(0,0),(1.6,0),(1.6,4.4-.5*(i%2)),(1.1,5),(1.1,5.6),(0,5.6)],duz('kv%d'%i,c,.25))
sil_('kupa',7.4,11.,0,[(0,.1),(2.4,.1),(2.7,.6),(2.8,5.6),(2.6,5.7),(2.5,1)],duz('kupa',(.16,.33,.42),.18,Coat_Weight=.8));sil_('tabak',-8.5,10,0,[(0,.1),(3,.1),(5,.7),(4.9,.85),(2.8,.35),(0,.35)],duz('tabak',(.82,.80,.75),.18))
for i in range(5):a=i*1.3;kutu_('ekmek',-9+1.6*np.cos(a),10+1.2*np.sin(a),.4+i*.25,2.2,1.7,.5,duz('ek%d'%i,(.55,.30,.10),.8))
sek=duz('seker',(.55,.53,.49),.45,Subsurface_Weight=.5,Subsurface_Scale=.05);kutu_('sekerk',-2.3,5.2,0,1.1,1.1,1.0,sek);kutu_('sekerk',-3.2,6.8,0,1.1,1.1,1.0,sek);kutu_('sekerk',2.4,6.6,0,1.1,1.1,1.0,sek)
# --- tekil eşyalar
def terlik():
    def tab(p):
        x=p[...,0];w=1.02+.20*np.sin((x+1.9)*1.05)-.10*np.cos(x*1.6);d2=np.sqrt((np.maximum(np.abs(x)-1.75,0)/1.)**2+(p[...,1]/w)**2)-.95;return smax_(d2*.9,np.abs(p[...,2]-.05*np.cos(x*.9))-.17,.10)
    def bant(p):
        r=np.sqrt((p[...,1]/1.08)**2+((p[...,2]+.05)/.98)**2);return smax_(smax_(np.abs(r-1)-.075,np.abs(p[...,0]-1.05+.18*p[...,2])-.62,.06),-p[...,2]-.08,.05)
    return M.mesh(tab,(-3.1,-1.5,-.35),(3.1,1.5,.35),.035),M.mesh(bant,(.1,-1.4,-.25),(2.1,1.4,1.2),.03)
smax_=M.smax;tb,bn=terlik();O['ttaban']=ob('ttaban',tb,duz('ttab',(.045,.085,.30),.6));tc2=N('tbant');tc2.p(Base_Color=(.50,.030,.030,1),Roughness=.45);tc2.l(tc2.bump(tc2.gur(9,d=6),.4,.05),tc2.b.inputs['Normal']);O['tbant']=ob('tbant',bn,tc2.m)
for k in('ttaban','tbant'):O[k].location=(50,0,0);O[k].rotation_euler=(math.radians(-52),0,math.radians(18))
def parmak_f(p):
    d=M.rc(p,(-6,0,0),(1.2,0,.05),1.55,1.32);d=smin_(d,M.el(p,(1.5,0,.02),(1.25,1.30,1.12)),.5);d=d+.03*np.exp(-((p[...,0]+1.6)/.10)**2)*(p[...,2]>.4)+.03*np.exp(-((p[...,0]+1.95)/.08)**2)*(p[...,2]>.4);return smax_(d,-tir(p,.10),.10)
def tir(p,g=0.):
    return smax_(smax_(M.el(p,(.95,0,-.10),(1.72+g,1.06+g,1.56+g*.2)),-(p[...,0]+.35-g),.12),-(p[...,2]-.62),.1)
smin_=M.smin;tn=N('ten');tn.l(tn.ramp(tn.gur(2,d=6),(.3,(.55,.27,.18)),(.7,(.70,.40,.29))),tn.b.inputs['Base Color']);tn.p(Roughness=.45,Subsurface_Weight=.4,Subsurface_Scale=.15);tn.b.inputs['Subsurface Radius'].default_value=(1,.35,.2);tn.l(tn.bump(tn.gur(9,d=8),.35,.05),tn.b.inputs['Normal'])
O['parmak']=ob('parmak',M.mesh(parmak_f,(-6.4,-1.8,-1.8),(3,1.8,1.8),.034),tn.m);O['tirnak']=ob('tirnak',M.mesh(tir,(-.6,-1.3,.4),(3,1.3,1.6),.03),duz('tir',(.80,.52,.44),.22,Coat_Weight=.7,Subsurface_Weight=.35,Subsurface_Scale=.05))
for k in('parmak','tirnak'):O[k].location=(100,0,0)
O['damla']=ob('damla',M.mesh(lambda p:np.maximum(M.el(p,(.575,-.0,-.02),(.17,.15,.128)),-p[...,2]+.001),(.36,-.2,-.01),(.80,.2,.14),.004),duz('damla',(.42,.012,.018),.04,Coat_Weight=1.,Subsurface_Weight=.5,Subsurface_Scale=.05))
# --- ışık
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.80,.86,.95,1);w.node_tree.nodes['Background'].inputs[1].default_value=.85
def gunes(az,elv,g,c,a):
    L=bpy.data.lights.new('g','SUN');L.energy=g;L.color=c;L.angle=math.radians(a);o=bpy.data.objects.new('g',L);d=Vector((math.cos(az)*math.cos(elv),math.sin(az)*math.cos(elv),math.sin(elv)));o.rotation_euler=d.to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
gunes(math.radians(-70),math.radians(46),3.3,(1,.90,.76),14);gunes(math.radians(118),math.radians(30),2.6,(.80,.90,1),9)
cd=bpy.data.cameras.new('k');cam=bpy.data.objects.new('k',cd);sc.collection.objects.link(cam);sc.camera=cam;cd.sensor_fit='VERTICAL';cd.sensor_height=36
def kamera(p,h,f,ap):cam.location=p;cam.rotation_euler=(Vector(h)-Vector(p)).to_track_quat('-Z','Y').to_euler();cd.lens=f;cd.dof.focus_distance=(Vector(h)-Vector(p)).length;cd.dof.aperture_fstop=ap
K={'A':((1.55,-3.15,1.25),(.04,0,.34),50,.35),'Y':((1.95,-1.05,.72),(.40,0,.40),62,.35),'H':((-.95,-1.55,.98),(-.10,-.10,.44),62,.35),'P':((1.35,-1.75,.42),(.50,0,.27),62,.35),'F':((1.02,-1.12,.23),(.585,-.355,.050),128,.35),'G':((.98,-.72,.60),(.455,-.17,.455),92,.5),'T':((50.6,-9,1.5),(50,0,0),50,9),'N':((102.6,-7.2,6.8),(100.25,0,.3),58,9)}
sc.render.engine='CYCLES';sc.cycles.use_denoising=True;sc.cycles.max_bounces=8;sc.cycles.transparent_max_bounces=24;sc.cycles.adaptive_threshold=.03;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - High Contrast';sc.view_settings.exposure=.10;sc.use_nodes=False
def kare(ad,gor,k,W=1080,Hh=1920,plaka=None,golge=True,s=None,orn=44,bol=1.):
    for o in list(O.values())+ODA+[masa,tavan]:o.hide_render=True
    for g in gor:O[g].hide_render=False
    if plaka=='masa':masa.hide_render=False;masa.is_shadow_catcher=False
    elif plaka=='tavan':tavan.hide_render=False
    elif golge:tavan.hide_render=False
    if plaka:
        for o in ODA:o.hide_render=plaka=='tavan' and o.name.split('.')[0] in('kupa','tabak','ekmek','sekerk')
    tavan.is_shadow_catcher=not plaka;p,h,f,ap=K[k];kamera(p,h,f/bol,ap);cd.dof.use_dof=bool(plaka);sc.render.film_transparent=not plaka;sc.render.resolution_x,sc.render.resolution_y=W,Hh;sc.render.resolution_percentage=100;sc.cycles.samples=orn;sc.render.use_border=bool(s);sc.render.use_crop_to_border=True
    if s:sc.render.border_min_x,sc.render.border_max_x,sc.render.border_min_y,sc.render.border_max_y=s
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath='/tmp/'+ad+'.png';t0=time.time();bpy.ops.render.render(write_still=True);m=Image.open('/tmp/'+ad+'.png').convert('RGBA');(m.convert('RGB') if plaka else m).save(f'{OUT}/{ad}.webp',quality=90,method=5);print('SURE',ad,m.size,round(time.time()-t0,1),flush=True)
KIL=['kg','kg2','kk','kk2','kb','kb2'];GOV=['bas','gogus','karin','anten']+KIL;HAY=['hbas','hgogus','hkarin'];TAM=GOV+['goz','ocel','hortum0'];J=[]
SA=(0,1,.22,.84)
def J_(ad,gor,k='A',bacak=None,kan=0,hal=None,yas=None,once=None,**kw):
    def f():
        sil_din()
        if bacak:bacaklar(*bacak,yastik=yas)
        if kan!=0:kanatlar(None if kan=='dur' else kan)
        if hal is not None:halterler(hal)
        if once:once()
        if k=='A':kw.setdefault('W',1350);kw.setdefault('Hh',2400);kw.setdefault('s',SA)
        kare(ad,gor,k,**kw)
    J.append((ad,f))
D=('dur',)
J_('hayalet',HAY,bacak=D);J_('zirh',GOV,bacak=D);J_('kas1',HAY+['boyuna'],bacak=D);J_('kas2',HAY+['boyuna','dikine'],bacak=D)
U=[68,46,12,-20,-30,2,34,60]
for i,a in enumerate(U):J_(f'kas_uc{i}',HAY+['boyuna','dikine'],bacak=D,kan=a)
for i,a in enumerate(U):J_(f'yarim_uc{i}',GOV,bacak=('uc',),kan=a,golge=False)
for i,a in enumerate(U):J_(f'tam_uc{i}',TAM,bacak=('uc',),kan=a,hal=-.7*math.radians(a),golge=False)
for i in range(8):J_(f'tam_yur{i}',TAM,bacak=('yur',i/8),kan='dur',hal=0.)
J_('tam',TAM,bacak=D,kan='dur',hal=0.);J_('hal_uc',GOV,bacak=('uc',),kan=30,hal=0.,golge=False)
J_('h_yok',GOV,'H',bacak=D,kan=52)
for i,a in enumerate((0,.5,-.5)):J_(f'h_var{i}',GOV,'H',bacak=D,kan=52,hal=a)
Y0=GOV
J_('y_kor',Y0+['hortum0'],'Y',bacak=D,kan='dur',hal=0.);J_('y_goz',Y0+['hortum0','goz'],'Y',bacak=D,kan='dur',hal=0.);J_('y_ocel',TAM,'Y',bacak=D,kan='dur',hal=0.)
J_('g_goz',TAM,'G',golge=False)
J_('f_yok',[],'F',bacak=D);J_('f_var',[],'F',bacak=D,yas=(0,-1),orn=70)
J_('p_yok',GOV+['goz','ocel','damla'],'P',bacak=D,kan='dur');J_('p_ust',GOV+['goz','ocel','damla','hortum0'],'P',bacak=D,kan='dur');J_('p_em',GOV+['goz','ocel','damla','hortumE'],'P',bacak=D,kan='dur')
J_('terlik',['ttaban','tbant'],'T',W=1080,Hh=1080,golge=False);J_('parmak',['parmak','tirnak'],'N',W=1080,Hh=1920,golge=False)
for n,k,b,pl in(('plakaA','A',1.4,'masa'),('plakaTavan','A',1.4,'tavan'),('plakaY','Y',1.3,'masa'),('plakaP','P',1.3,'masa'),('plakaF','F',1.3,'masa'),('plakaH','H',1.3,'masa')):J_(n,[],k,W=int(1080*b),Hh=int(1920*b),plaka=pl,bol=b,orn=80,s=None if k!='A' else (0,1,0,1))
sel=os.environ.get('SEC','').strip();J=[j for j in J if not sel or any(j[0]==x or(x[-1]=='*' and j[0].startswith(x[:-1])) for x in sel.split(','))][::-1]
for ad,f in J[I::TOP]:f()
