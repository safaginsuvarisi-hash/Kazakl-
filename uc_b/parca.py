import os,sys,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sahne import *
from PIL import Image
I,TOP=int(sys.argv[1]),int(sys.argv[2]);OUT='domuz2/parca';os.makedirs(OUT,exist_ok=True)
D=bpy.data.objects;MESH={o.name:np.array([v.co[:] for v in o.data.vertices]) for k in G.values() for o in k if o.type=='MESH'}
kil=D['kil'];kp=np.empty(len(kil.data.points)*3,np.float32);kil.data.points.foreach_get('position',kp);kp=kp.reshape(-1,3).astype(float)
# çamur: seviye altında kahverengi
nt=de.node_tree;b=nt.nodes['Principled BSDF'];co=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(co.outputs['Object'],sx.inputs[0]);no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=7;no.inputs['Detail'].default_value=6;nt.links.new(co.outputs['Object'],no.inputs['Vector'])
a1=nt.nodes.new('ShaderNodeMath');a1.operation='MULTIPLY_ADD';a1.inputs[1].default_value=.55;nt.links.new(no.outputs['Fac'],a1.inputs[0]);nt.links.new(sx.outputs['Z'],a1.inputs[2]);LV=nt.nodes.new('ShaderNodeMath');LV.operation='SUBTRACT';nt.links.new(a1.outputs[0],LV.inputs[1]);LV.inputs[0].default_value=-5;mu=nt.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.use_clamp=True;mu.inputs[1].default_value=26;nt.links.new(LV.outputs[0],mu.inputs[0])
old=b.inputs['Base Color'].links[0].from_socket;mc=nt.nodes.new('ShaderNodeValToRGB');mc.color_ramp.elements[0].color=(.035,.017,.008,1);mc.color_ramp.elements[1].color=(.13,.068,.032,1);n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=22;n2.inputs['Detail'].default_value=8;nt.links.new(co.outputs['Object'],n2.inputs['Vector']);nt.links.new(n2.outputs['Fac'],mc.inputs[0]);mm=nt.nodes.new('ShaderNodeMix');mm.data_type='RGBA';nt.links.new(mu.outputs[0],mm.inputs[0]);nt.links.new(old,mm.inputs[6]);nt.links.new(mc.outputs[0],mm.inputs[7]);nt.links.new(mm.outputs[2],b.inputs['Base Color']);mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=.52;mr.inputs[4].default_value=.24;nt.links.new(mu.outputs[0],mr.inputs[0]);nt.links.new(mr.outputs[0],b.inputs['Roughness'])
def poz(don=False,kay=(0,0),**k):
    R=lambda v:(np.stack([-v[:,1],v[:,0]-.1,v[:,2]],1) if don else v)+[kay[0],kay[1],0]
    for n,v in MESH.items():
        o=D[n];b_=n=='isbacak'
        if n=='iskelet':p=dict(k);p['yur']=None;w=M.poz(v,**p);w[:,2]+=.008*np.cos(4*np.pi*k['yur']) if k.get('yur') is not None else 0
        else:w=M.poz(v,bacak=b_,**k)
        o.data.vertices.foreach_set('co',R(w).astype(np.float32).ravel());o.data.update()
    kil.data.points.foreach_set('position',R(M.poz(kp,**k)).astype(np.float32).ravel());kil.data.update_tag()
DOGA=[o for o in D if o.name in('zemin','dokuntu','cim','agacg','yapraklar','cali')]
# ek parçalar
q=dt[(dv[dt].mean(1)[:,0]>.885)];u,iv=np.unique(q,return_inverse=True);eb=ob('etburun',(dv[u],iv.reshape(-1,3)),de)
met=N('metal');met.p(Base_Color=(.55,.57,.60,1),Metallic=1.,Roughness=.28);met.l(met.bump(met.gur(60,d=8),.15,.002),met.b.inputs['Normal'])
kr=ob('kurek',M.mesh(lambda p:M.smin(M.smax(M.el(p,(1.085,0,.415),(.115,.085,.125),M.rot('y',38)),-M.el(p,(1.105,0,.435),(.112,.082,.122),M.rot('y',38)),.003),M.rc(p,(.965,0,.535),(1.03,0,.485),.026,.024),.02),(.90,-.12,.24),(1.24,.12,.60),.004),met.m)
def yumru(p):
    r=np.linalg.norm(p*[1,1,1.12],axis=-1);return r-.30-.018*np.sin(p[...,0]*17+1)*np.sin(p[...,1]*15)*np.sin(p[...,2]*16+2)-.03*np.sin(p[...,0]*7+2)*np.cos(p[...,2]*6)
tm=N('truf');vo=tm.n('TexVoronoi');vo.inputs['Scale'].default_value=17;tm.l(tm.n('TexCoord').outputs['Object'],vo.inputs['Vector']);tm.l(tm.ramp(vo.outputs['Distance'],(.0,(.12,.075,.045)),(.5,(.045,.026,.016)),(.9,(.018,.010,.007))),tm.b.inputs['Base Color']);tm.p(Roughness=.6);iv_=tm.n('Math',operation='SUBTRACT');iv_.inputs[0].default_value=1;tm.l(vo.outputs['Distance'],iv_.inputs[1]);tm.l(tm.bump(iv_.outputs[0],1.,.03),tm.b.inputs['Normal'])
tr=ob('mantar',M.mesh(yumru,(-.4,)*3,(.4,)*3,.012),tm.m);tr.location=(50,0,1)
cam_=N('camur');cam_.l(cam_.ramp(cam_.gur(5,d=8),(.3,(.030,.015,.007)),(.7,(.085,.045,.022))),cam_.b.inputs['Base Color']);cam_.p(Roughness=.12);cam_.l(cam_.bump(cam_.gur(6,d=5),.55,.03),cam_.b.inputs['Normal'])
t=np.linspace(0,2*np.pi,160,endpoint=False);rr=1+.07*np.sin(3*t+1)+.05*np.sin(5*t)+.03*np.sin(9*t+2);V=[np.stack([.16+1.0*s_*rr*np.cos(t),-.02+.60*s_*rr*np.sin(t),np.full(160,.022-.020*s_**8)],1) for s_ in(1,.97,.9,.6,.3,.02)];V=np.concatenate(V);F=[[i*160+j,i*160+(j+1)%160,(i+1)*160+(j+1)%160,(i+1)*160+j] for i in range(5) for j in range(160)];bi=ob('birikinti',(V,np.array(F)),cam_.m)
KS=[]
g_=np.linspace(-1.6,1.6,260);X_,Z_=np.meshgrid(g_,g_,indexing='ij');Y_=.03*np.sin(X_*9+Z_*4)*np.cos(Z_*11)+.015*rng.standard_normal(X_.shape);ii=np.arange(260*260).reshape(260,260);ks=ob('kesit',(np.stack([X_+100,Y_,Z_],-1).reshape(-1,3),np.stack([ii[:-1,:-1],ii[1:,:-1],ii[1:,1:],ii[:-1,1:]],-1).reshape(-1,4)),bpy.data.materials['toprak']);KS.append(ks)
tas=N('tas');tas.l(tas.ramp(tas.gur(6,d=8),(.3,(.13,.115,.10)),(.7,(.32,.29,.25))),tas.b.inputs['Base Color']);tas.p(Roughness=.85);tas.l(tas.bump(tas.gur(25,d=8),.5,.02),tas.b.inputs['Normal'])
rt=np.random.default_rng(8);L=[]
for i in range(26):
    r=rt.uniform(.03,.11);c=np.array([100+rt.uniform(-1.5,1.5),-.01,rt.uniform(-1.5,1.3)]);e=np.array([r*rt.uniform(1,1.7),r*.7,r]);L.append(M.mesh(lambda p:M.el(p,c,e,M.rot('y',rt.integers(0,1)*30))+.006*np.sin(p[...,0]*40+i)*np.sin(p[...,2]*33),c-e*1.4,c+e*1.4,.012))
KS.append(ob('taslar',M.merge(L),tas.m));L=[]
for i in range(9):
    x=100+rt.uniform(-1.4,1.4);n=24;w=np.cumsum(rt.normal(0,.045,n));K=np.linspace(0,1,n);L.append(M.tube(np.stack([x+w,-.045+.02*np.sin(K*9),1.6-K*rt.uniform(.6,1.9)],1),.026*(1-K*.9),8))
KS.append(ob('kokler',M.merge(L),kb.m))
EK=[eb,kr,tr,bi]+KS;HEP=[o for k in G.values() for o in k]
def kamA(k=1.):kamera((1.25,-5.2,.95),(.17,0,.42),50/k,5.6)
def kamB(k=1.):kamera((2.15,-1.10,.62),(.82,0,.57),60/k,3.2)
def kare(ad,gor,kam_,W,H,plaka=False,golge=True,sinir=None,orn=40,mist=True,dof=False):
    f=f'{OUT}/{ad}.webp'
    gor=set(gor);[setattr(o,'hide_render',True) for o in HEP+EK+DOGA]
    for o in HEP+EK:
        if o.name in gor:o.hide_render=False
    if plaka:
        for o in DOGA:o.hide_render=False
    z=D['zemin'];z.is_shadow_catcher=not plaka
    if golge and not plaka:z.hide_render=False
    kam_();cam.data.dof.use_dof=dof;sc.render.film_transparent=not plaka or not mist;sc.use_nodes=plaka and mist
    sc.render.resolution_x,sc.render.resolution_y,sc.render.resolution_percentage=W,H,100;sc.cycles.samples=orn
    sc.render.use_border=bool(sinir);sc.render.use_crop_to_border=True
    if sinir:sc.render.border_min_x,sc.render.border_max_x,sc.render.border_min_y,sc.render.border_max_y=sinir
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath='/tmp/'+ad+'.png';t0=time.time();bpy.ops.render.render(write_still=True)
    m=Image.open('/tmp/'+ad+'.png').convert('RGBA');(m.convert('RGB') if plaka else m).save(f,quality=90,method=5);print('SURE',ad,m.size,round(time.time()-t0,1),flush=True)
ISK=['iskelet','isbacak','kafa','dis'];BUR=['bkemik','kikirdak'];DER=['deri','kuyruk','goz','kil','toynak']
SA=(0,1,.33,.71);SB=(0,1,.10,.97);J=[]
def A(ad,gor,s=SA,W=1350,H=2400,lv=-5,**p):J.append((ad,lambda:(poz(**p),setattr(LV.inputs[0],'default_value',lv),kare(ad,gor,kamA,W,H,sinir=s))))
def B(ad,gor,lv=-5,golge=False,**p):J.append((ad,lambda:(poz(**p),setattr(LV.inputs[0],'default_value',lv),kare(ad,gor,kamB,1080,1920,sinir=SB,golge=golge))))
for i in range(12):A(f'isk_yur{i:02d}',ISK,yur=i/12)
A('isk_dur',ISK);A('isk_burun',ISK+BUR)
for i,a in enumerate((0,14,28,42,50,45,52,40)):A(f'kas_kaz{i}',ISK+BUR+['kas'],bas=a)
for i,a in enumerate((0,16)):A(f'deri_dur{i}',DER,bas=a)
CD=[x for x in DER if x!='kil']
for i,(a,l) in enumerate(((0,.52),(0,.80),(14,.80),(-8,.80))):A(f'camur{i}',CD,lv=l,bas=a)
for i in range(12):A(f'deri_yur{i:02d}',DER,yur=i/12)
A('yavru_yan0',DER,yavru=True);A('yavru_yan1',DER,yavru=True,yur=.25,gen=.5);A('yavru_yan2',DER,yavru=True,yur=.75,gen=.5);A('yavru_arka',DER,yavru=True,don=True);A('yavru_camur',CD,lv=.80,yavru=True)
B('b_kafa',ISK);B('b_kemik',['bkemik']);B('b_kikirdak',['kikirdak']);B('b_et',['etburun']);B('b_kurek',['kurek']);B('b_kas',ISK+BUR+['kas']);B('b_deri',DER);B('b_deri2',DER,bas=9);B('b_camur',CD,lv=.80)
J.append(('birikinti',lambda:kare('birikinti',['birikinti'],kamA,1350,2400,sinir=(0,1,.28,.50),golge=False)))
def kC(x,h):
    def f():cam.location=(x,-6,h);cam.rotation_euler=(math.pi/2,0,0);cam.data.lens=36*6/(.95 if x==50 else 2.6);cam.data.dof.use_dof=False
    return f
J.append(('mantar',lambda:kare('mantar',['mantar'],kC(50,1),700,700,golge=False)));J.append(('kesit',lambda:kare('kesit',['kesit','taslar','kokler'],kC(100,0),1300,1300,golge=False,orn=64)))
J.append(('plakaA',lambda:kare('plakaA',[],lambda:kamA(1.4),1512,2688,plaka=True,orn=70,dof=True)));J.append(('plakaB',lambda:kare('plakaB',[],lambda:kamB(1.3),1080,1920,plaka=True,orn=70,dof=True)))
sel=os.environ.get('SEC','');J=[j for j in J if not sel or any(j[0].startswith(x) for x in sel.split(','))]
J=J[::-1]
for ad,f in J[I::TOP]:f()
