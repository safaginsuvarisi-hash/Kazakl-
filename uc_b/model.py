# Domuz anatomisi: SDF -> mesh (iskelet, kas, deri). x ileri, z yukarı, metre.
import numpy as np
from skimage.measure import marching_cubes
A=np.array
def rc(p,a,b,ra,rb):
    a,b=A(a,float),A(b,float);d=b-a;h=np.clip(((p-a)@d)/(d@d),0,1);return np.linalg.norm(p-a-h[...,None]*d,axis=-1)-(ra+(rb-ra)*h)
def el(p,m,r,R=None):
    q=p-A(m,float)
    if R is not None:q=q@R
    r=A(r,float);k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/(r*r),axis=-1);return k0*(k0-1)/np.maximum(k1,1e-9)
def smin(a,b,k):h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k/4
def smax(a,b,k):return -smin(-a,-b,k)
def rot(ax,deg):
    t=np.radians(deg);c,s=np.cos(t),np.sin(t);return {'x':A([[1,0,0],[0,c,-s],[0,s,c]]),'y':A([[c,0,s],[0,1,0],[-s,0,c]]),'z':A([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
def mesh(f,lo,hi,h):
    lo,hi=A(lo,float),A(hi,float);n=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+h*np.arange(n[i]) for i in range(3)]
    V=np.empty(n,np.float32)
    for i in range(0,n[0],24):
        P=np.stack(np.meshgrid(ax[0][i:i+24],ax[1],ax[2],indexing='ij'),-1);V[i:i+24]=f(P)
    v,t,_,_=marching_cubes(V,0,spacing=(h,)*3);return v+lo,t[:,::-1]
def tube(P,r,n=10):
    P=A(P,float);r=np.broadcast_to(r,(len(P),)).astype(float);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];u=np.cross(T[0],[.13,.31,.94]);v=[];
    for p,t,q in zip(P,T,r):
        u=u-(u@t)*t;u/=np.linalg.norm(u);w=np.cross(t,u);a=np.arange(n)*2*np.pi/n;v.append(p+q*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w))
    v=np.concatenate(v+[P[:1],P[-1:]]);F=[]
    for i in range(len(P)-1):
        for j in range(n):
            a,b=i*n+j,i*n+(j+1)%n;F+=[[a,b,b+n],[a,b+n,a+n]]
    m=len(P)*n
    for j in range(n):F+=[[m,(j+1)%n,j],[m+1,m-n+j,m-n+(j+1)%n]]
    return v,A(F)
def cr(K,n):
    K=A(K,float);K=np.vstack([2*K[0]-K[1],K,2*K[-1]-K[-2]]);o=[]
    for s in np.linspace(0,len(K)-3-1e-6,n):
        i=int(s);t=s-i;a,b,c,d=K[i:i+4];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return A(o)
def merge(L):
    V=[];F=[];o=0
    for v,f in L:V.append(v);F.append(f+o);o+=len(v)
    return np.concatenate(V),np.concatenate(F)
S=(1,-1)
def yan(q,s):return (q[0],q[1]*s,q[2])
# --- deri
def deri_f(p,sis=0.):
    q=p.copy();q[...,1]=np.abs(q[...,1])
    d=rc(p,(-.40,0,.56),(.30,0,.575),.205,.20)
    d=smin(d,el(p,(-.06,0,.50),(.43,.225,.215)),.08)
    d=smin(d,el(q,(-.42,.095,.52),(.185,.125,.225)),.07);d=smin(d,el(q,(.33,.09,.50),(.15,.125,.22)),.07)
    d=smin(d,rc(p,(.33,0,.60),(.64,0,.65),.19,.135),.09)
    b=smin(rc(p,(.64,0,.65),(.85,0,.555),.132,.068),rc(p,(.70,0,.535),(.92,0,.475),.07,.034),.045)
    b=smin(b,el(q,(.70,.075,.565),(.09,.055,.085)),.05);b=smin(b,rc(p,(.84,0,.55),(.995,0,.51),.068,.046),.04)
    b=smin(b,el(q,(.765,.066,.668),(.05,.028,.022),rot('y',22)),.03)
    b=smin(b,el(p,(1.012,0,.507),(.0145,.064,.067),rot('y',-14)),.008)
    b=smax(b,-el(q,(.785,.098,.632),(.024,.02,.015)),.010)
    b=smax(b,-el(q,(1.03,.021,.512),(.022,.0115,.017)),.006)
    b=smax(b,-rc(q,(.985,.02,.462),(.80,.068,.50),.004,.005),.012)
    d=smin(d,b,.05)
    R=rot('z',-22)@rot('y',38)@rot('x',-30)
    k=el(q,(.672,.128,.805),(.070,.013,.130),R);k=smax(k,-el(q,(.715,.150,.812),(.054,.020,.108),R),.010);d=smin(d,k,.035)
    for J in(((.33,.115,.42),(.35,.125,.215),.078,.044),((.35,.125,.215),(.335,.125,.075),.043,.034),((.335,.125,.075),(.35,.125,.045),.036,.034),((-.40,.12,.44),(-.345,.13,.30),.115,.062),((-.345,.13,.30),(-.475,.13,.205),.058,.036),((-.475,.13,.205),(-.455,.13,.075),.037,.032),((-.455,.13,.075),(-.44,.13,.045),.035,.034)):d=smin(d,rc(q,*J),.045)
    return d-sis
def toynak():
    L=[]
    for x in(.36,-.43):
        for y in(.108,.144):
            f=lambda p,x=x,y=y:smax(smax(rc(p,(x-.004,y,.05),(x+.016,y,.0),.019,.026),-p[...,2]+.001,.004),p[...,2]-.052,.006)
            v,t=mesh(f,(x-.06,y-.05,-.02),(x+.08,y+.05,.08),.0025);L.append((v,t));L.append((v*[1,-1,1],t[:,::-1]))
        for y in(.098,.154):
            v,t=mesh(lambda p:rc(p,(x-.045,y,.085),(x-.05,y,.062),.011,.012),(x-.08,y-.03,.03),(x,y+.03,.12),.003);L+=[(v,t),(v*[1,-1,1],t[:,::-1])]
    return merge(L)
def kuyruk():
    a=np.linspace(0,1,60);P=np.stack([-.60-.075*a-.02*np.sin(a*11),.032*np.sin(a*9.5),.63+.02*a-.036*np.cos(a*9.5)+.036],1);return tube(P,.0145*(1-a*.65),12)
def goz():
    v,t=mesh(lambda p:el(p,(.779,.090,.632),(.0205,)*3),(.74,.05,.59),(.82,.13,.67),.0018);return merge([(v,t),(v*[1,-1,1],t[:,::-1])])
# --- iskelet
def kemik(a,b,r,k1,k2,h=.0035,yk=None):
    a,b=A(a,float),A(b,float);d=(b-a)/np.linalg.norm(b-a);n=np.cross(d,[0,1,0]);n/=np.linalg.norm(n);c=A([0,1.,0]);m=(a+b)/2+(n*.012)
    def f(p):
        s=smin(rc(p,a,m,r*1.18,r*.88),rc(p,m,b,r*.88,r*1.12),.01)
        for o,k in((a,k1),(b,k2)):
            for e in(-1,1):s=smin(s,el(p,o+c*e*k*.62,(k*.86,)*3),k*.75)
        return s
    P=np.stack([a,b]);g=max(k1,k2)*2+.02;return mesh(f,P.min(0)-g,P.max(0)+g,h)
def omurga(n=200):return cr([(-.60,0,.655),(-.50,0,.685),(-.38,0,.70),(-.15,0,.725),(.08,0,.72),(.28,0,.695),(.42,0,.665),(.54,0,.67),(.635,0,.70)],n)
def iskelet(ayri=False):
    L=[];B=[];C=omurga(600);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=34
    for i in range(N):
        j=int((i+.5)/N*599);p,t=C[j],T[j];up=np.cross(t,[0,1,0]);up=-up if up[2]<0 else up;x=p[0];s=.62 if x<-.47 else 1.
        sp=.026+.062*np.exp(-((x-.26)/.12)**2)+(.022 if -.42<x<.1 else 0)
        lat=.045 if -.42<x<-.12 else .026
        def f(q,p=p,t=t,up=up,sp=sp,lat=lat,s=s):
            d=rc(q,p-t*.0095,p+t*.0095,.0165*s,.0165*s);d=smin(d,rc(q,p+up*.008,p+up*(.012+sp)*s-t*.016,.007*s,.0052*s),.010)
            w=np.abs(q@A([0,1.,0]));q2=q.copy();q2[...,1]=w;return smin(d,rc(q2,p+up*.006,p+up*.004+A([0,lat*s,0]),.0065*s,.0045*s),.010)
        L.append(mesh(f,p-A([.06,.07,.05]),p+A([.05,.07,.13]),.0036))
    for i in range(14):
        u=i/13;x=.345-.50*u;j=np.argmin(abs(C[:,0]-x));p=C[j];w=.095+.095*np.sin(min(1,.25+u*1.15)*np.pi*.62);bot=.355+.10*max(0,u-.45)**1.0*1.9;xe=x+.03-.055*u;serb=i>8
        K=[p+[0,.015,0],p+[-.012,w*.62,.012],[x-.035,w,p[2]-.10],[x-.045,w*1.03,.50+.02*u],[x-.03,w*.80,bot+.055],[xe,.045+.05*u if not serb else w*.62,bot]]
        P=cr(K,34);r=.0072*(1+.25*np.sin(np.linspace(0,np.pi,34)));v,t=tube(P,r,8);L+=[(v,t),(v*[1,-1,1],t[:,::-1])]
    L.append(mesh(lambda q:el(q,(.21,0,.352),(.17,.022,.012),rot('y',-3)),(.0,-.05,.31),(.42,.05,.39),.004))
    for s in S:
        Y=lambda q:q*A([1,s,1]);M=lambda vt:(vt[0]*[1,s,1],vt[1] if s>0 else vt[1][:,::-1])
        def kurek(p):
            R=rot('y',24);d=el(p,(.325,.128,.60),(.068,.010,.135),R);d=smin(d,rc(p,(.29,.125,.70),(.355,.137,.50),.004,.009),.012);return smin(d,el(p,(.365,.132,.478),(.024,.02,.022)),.03)
        L.append(M(mesh(kurek,(.2,.08,.42),(.46,.18,.76),.004)))
        B.append(M(kemik((.365,.13,.462),(.315,.128,.315),.0155,.025,.021)));B.append(M(kemik((.318,.128,.300),(.345,.126,.185),.0125,.018,.016)));B.append(M(kemik((.285,.130,.345),(.330,.134,.185),.009,.011,.010)))
        B.append(M(mesh(lambda p:np.minimum.reduce([el(p,(.345+a,.126+b,.163+c),(.0125,.012,.0105)) for a in(-.011,.011) for b in(-.012,.012) for c in(-.009,.010)]),(.31,.09,.13),(.38,.16,.20),.003)))
        def parmak(X,z1):
            for y in(.115,.139):
                B.append(M(kemik((X,y,z1),(X-.005,y,.082),.0085,.0105,.0105,.003)));B.append(M(kemik((X-.003,y,.070),(X+.006,y,.040),.0085,.0100,.0085,.003)));B.append(M(mesh(lambda p,y=y:rc(p,(X+.008,y,.030),(X+.026,y,.010),.0105,.006),(X-.02,y-.02,-.01),(X+.05,y+.02,.05),.003)))
            for y in(.101,.153):B.append(M(tube([(X-.018,y,z1-.01),(X-.026,y,.085),(X-.03,y,.066)],[.005,.0045,.005],8)))
        parmak(.345,.142)
        def legen(p):
            d=el(p,(-.355,.075,.675),(.085,.011,.045),rot('y',18)@rot('x',25));d=smin(d,rc(p,(-.40,.078,.635),(-.545,.07,.575),.016,.014),.02);d=smin(d,rc(p,(-.44,.08,.60),(-.45,.012,.525),.013,.011),.02);d=smin(d,rc(p,(-.45,.012,.525),(-.54,.05,.555),.010,.012),.014);return smin(d,el(p,(-.425,.09,.61),(.026,.018,.026)),.015)
        L.append(M(mesh(legen,(-.6,0,.48),(-.24,.13,.76),.004)))
        B.append(M(kemik((-.425,.108,.595),(-.345,.132,.385),.0165,.024,.027)));B.append(M(mesh(lambda p:el(p,(-.313,.135,.375),(.010,.013,.018)),(-.34,.1,.34),(-.29,.17,.41),.003)))
        B.append(M(kemik((-.350,.132,.352),(-.470,.130,.205),.0135,.024,.017)));B.append(M(tube(cr([(-.365,.156,.34),(-.42,.155,.27),(-.468,.147,.205)],14),.0055,8)))
        B.append(M(mesh(lambda p:smin(rc(p,(-.475,.13,.19),(-.525,.13,.235),.015,.012),el(p,(-.468,.13,.175),(.017,.022,.018)),.02),(-.56,.09,.14),(-.43,.17,.27),.003)))
        parmak(-.455,.150)
    k=np.linspace(0,1,9)
    for u in k:L.append(mesh(lambda p,c=A([-.61-.07*u,0,.65-.045*u*u]),r=.0085*(1-.55*u):el(p,c,(r*1.05,r,r)),A([-.61-.07*u,0,.65-.045*u*u])-.015,A([-.61-.07*u,0,.65-.045*u*u])+.015,.002))
    return (merge(L),merge(B)) if ayri else merge(L+B)
def kafatasi():
    def f(p):
        q=p.copy();q[...,1]=np.abs(q[...,1])
        d=smin(el(p,(.675,0,.685),(.062,.062,.062)),rc(p,(.655,0,.735),(.70,0,.70),.030,.045),.05)
        d=smin(d,rc(p,(.73,0,.655),(.90,0,.568),.046,.026),.03);d=smin(d,rc(p,(.88,0,.572),(.965,0,.535),.026,.019),.015)
        d=smin(d,rc(q,(.68,.055,.665),(.71,.083,.615),.013,.012),.02);d=smin(d,rc(q,(.71,.083,.615),(.79,.055,.592),.012,.012),.015)
        d=smin(d,rc(q,(.735,.062,.70),(.775,.058,.672),.009,.008),.02)
        d=smax(d,-el(q,(.757,.068,.645),(.030,.030,.027)),.010);d=smax(d,-el(q,(.71,.068,.655),(.017,.016,.03)),.012)
        d=smax(d,-el(p,(.985,0,.548),(.035,.013,.012)),.006)
        d=smin(d,rc(q,(.80,.030,.575),(.935,.020,.528),.012,.008),.012);return d
    def cene(p):
        q=p.copy();q[...,1]=np.abs(q[...,1]);d=rc(q,(.672,.058,.635),(.690,.062,.535),.013,.022);d=smin(d,el(q,(.683,.060,.585),(.026,.009,.055)),.015);d=smin(d,rc(q,(.690,.062,.530),(.835,.034,.497),.022,.018),.02);return smin(d,rc(q,(.835,.034,.497),(.945,.008,.492),.018,.012),.012)
    dis=[]
    for i in range(11):
        u=i/10;x=.785+.15*u;y=.030-.011*u
        for z0,z1 in((.565-.040*u,.540-.022*u),(.512-.008*u,.533-.022*u)):
            r=.0072-.003*u;v,t=mesh(lambda p:rc(p,(x,y,z0),(x+.002,y,z1),r,r*.7),(x-.015,y-.015,min(z0,z1)-.015),(x+.015,y+.015,max(z0,z1)+.015),.0018);dis+=[(v,t),(v*[1,-1,1],t[:,::-1])]
    for s in S:dis.append(tube(cr([(.895,.022*s,.505),(.905,.036*s,.520),(.898,.043*s,.545)],12),np.linspace(.0062,.0015,12),8))
    a=mesh(f,(.58,-.12,.50),(1.02,.12,.80),.003);b=mesh(cene,(.62,-.11,.45),(1.0,.11,.68),.003);return merge([a,b]),merge(dis)
def burun_kemigi():return mesh(lambda p:smin(rc(p,(.972,0,.528),(.994,0,.518),.013,.016),el(p,(.985,0,.535),(.012,.009,.016)),.01),(.94,-.03,.49),(1.02,.03,.57),.002)
def kikirdak():
    def f(p):
        d=el(p,(1.010,0,.510),(.009,.040,.043),rot('y',-14));q=p.copy();q[...,1]=np.abs(q[...,1]);return smax(d,-el(q,(1.01,.021,.512),(.03,.011,.015)),.004)
    return mesh(f,(.98,-.06,.45),(1.04,.06,.57),.002)
# --- kas: iğ biçimli demetler, aralarında oluk
def kas_f():
    B=[]
    def ig(a,m,b,r,yas=.55,n=(0,1,0)):B.append((cr([a,m,b],7),r,yas,A(n,float)))
    y=.155
    for i in range(7): # sırt-yan geniş kas (latissimus) yelpazesi
        u=i/6;ig((-.30+.02*i,.10+.012*i,.725-.030*i),(.0,.195,.655-.035*i),(.31,.165,.47-.012*i),.034)
    for i in range(5): # trapez/boyun
        u=i/4;ig((.10+.10*i,.03,.755-.012*i),(.24+.055*i,.125,.70-.012*i),(.33+.012*i,.17,.60-.022*i),.032)
    for i in range(6): # karın yan (external oblique)
        ig((.20-.095*i,.17,.47-.004*i),(.10-.095*i,.20,.415),(-.02-.085*i,.10,.325+.010*i),.036)
    for i in range(4):ig((.30,.02+.028*i,.35+.012*i),(-.05,.03+.045*i,.292+.018*i),(-.40,.02+.025*i,.36+.015*i),.034)
    for i in range(4): # boyun-baş
        ig((.34,.13-.02*i,.52+.055*i),(.48,.135-.022*i,.56+.055*i),(.645,.085-.012*i,.585+.045*i),.044)
    ig((.32,.02,.42),(.48,.05,.48),(.66,.04,.525),.05)
    # omuz-ön bacak
    ig((.27,.13,.72),(.30,.17,.62),(.355,.165,.48),.040);ig((.36,.12,.70),(.385,.165,.60),(.38,.16,.47),.036);ig((.33,.16,.56),(.355,.182,.49),(.355,.165,.40),.040)
    ig((.25,.14,.56),(.255,.175,.45),(.290,.15,.345),.055);ig((.41,.13,.52),(.405,.155,.42),(.365,.145,.325),.040);ig((.36,.10,.50),(.40,.08,.44),(.35,.09,.36),.05)
    for dx,dy in((.022,.004),(-.012,.022),(-.026,-.004),(.004,-.022)):ig((.325+dx*1.1,.128+dy*1.1,.345),(.335+dx,.128+dy,.265),(.344+dx*.35,.127+dy*.35,.165),.0205,.35)
    # but
    ig((-.36,.09,.705),(-.40,.165,.62),(-.40,.185,.48),.052);ig((-.50,.07,.655),(-.545,.15,.54),(-.41,.165,.36),.058);ig((-.55,.06,.60),(-.585,.10,.50),(-.46,.12,.335),.048)
    ig((-.31,.11,.65),(-.30,.17,.53),(-.325,.16,.39),.052);ig((-.36,.14,.60),(-.375,.19,.51),(-.345,.17,.39),.044);ig((-.42,.05,.52),(-.44,.075,.42),(-.37,.09,.34),.06);ig((-.47,.03,.60),(-.53,.05,.50),(-.45,.08,.38),.06)
    for a,m,b,r in(((-.385,.14,.36),(-.435,.155,.30),(-.50,.133,.235),.030),((-.37,.115,.36),(-.425,.108,.29),(-.50,.128,.235),.027),((-.335,.14,.35),(-.375,.145,.28),(-.462,.135,.20),.024),((-.345,.12,.35),(-.40,.12,.27),(-.465,.125,.20),.024)):ig(a,m,b,r,.35)
    # yüz
    for i in range(3):ig((.675,.075,.66-.035*i),(.70,.098,.60-.018*i),(.735+.01*i,.075,.525),.026)
    for i in range(3):ig((.77,.075,.60-.012*i),(.85,.06,.565-.016*i),(.955,.035,.535-.014*i),.0165)
    ig((.655,.05,.735),(.69,.08,.705),(.70,.078,.655),.026);ig((.71,.03,.715),(.80,.036,.655),(.93,.02,.575),.022)
    return B
def kas_sdf(p):
    q=p.copy();q[...,1]=np.abs(q[...,1]);ic=deri_f(p,-.034);d=smax(ic,-(p[...,2]-.24),.05);d=np.where(p[...,0]>.60,np.maximum(d,p[...,0]-.60),d)
    en=np.full(p.shape[:-1],9.);
    for P,r,yas,n in kas_f():
        lo=P.min(0)-r*2;hi=P.max(0)+r*2;ms=np.all((q>lo-.02)&(q<hi+.02),-1)
        if not ms.any():continue
        x=q[ms];e=np.full(len(x),9.);k=np.linspace(0,1,7);w=r*(.18+.82*np.sin(np.pi*k)**.75)
        for i in range(6):e=np.minimum(e,rc(x,P[i],P[i+1],w[i],w[i+1]))
        en[ms]=smin(en[ms],e,.0045)
    d=smin(d,en,.006);return smax(d,deri_f(p,-.004),.006)
def kas():return mesh(kas_sdf,(-.70,-.27,.12),(1.0,.27,.86),.0045)
def kas_yon(v):
    q=v*[1,1,1];q=np.abs(v*[0,1,0])+v*[1,0,1];best=np.full(len(v),9.);yon=np.zeros((len(v),3));uc=np.zeros(len(v))
    for P,r,_,n in kas_f():
        for i in range(6):
            d=rc(q,P[i],P[i+1],r*.6,r*.6);m=d<best;t=P[i+1]-P[i];h=np.clip(((q-P[i])@t)/(t@t),0,1);best[m]=d[m];yon[m]=t/np.linalg.norm(t);uc[m]=np.abs((i+h[m])/6*2-1)
    yon[:,1]*=np.where(v[:,1]<0,-1,1);return yon,uc
def deri():return mesh(deri_f,(-.70,-.28,.03),(1.06,.28,1.0),.005)
def ss(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def don(v,w,px,pz,a):
    a=w*a;c,s=np.cos(a),np.sin(a);x,z=v[:,0]-px,v[:,2]-pz;o=v.copy();o[:,0]=px+x*c+z*s;o[:,2]=pz-x*s+z*c;return o
def poz(v,bas=0.,yur=None,gen=.30,bacak=False,yavru=False):
    # bas: derece, + aşağı; yur: 0..1 yürüyüş evresi
    v=np.array(v,float);r=v
    if yur is not None:
        r=v.copy()
        for x0,zp,kz,on in((.345,.47,.175,1),(-.42,.52,.20,0)):
            for sg in(1,-1):
                m=(v[:,1]*sg>0.02)&(abs(v[:,0]-(x0+(0 if on else .0)))<(.13 if on else .17))&(v[:,2]<zp+.06)
                w=(ss(zp+.04-v[:,2],0,.12) if bacak else ss(.42-v[:,2],0,.17))*m*ss(abs(v[:,1]),.02,.07)
                f=2*np.pi*(yur+(0 if (sg>0)==(on==1) else .5)+(.0 if on else .22));a=-gen*np.sin(f);k=max(0,np.cos(f))*.75*gen/.30
                q=don(r,ss(kz+.03-v[:,2],0,.06)*m*(w>0),x0+(.0 if on else -.05),kz,k if on else k*.6);r=don(q,w,x0,zp,a)
        r[:,2]+=.008*np.cos(4*np.pi*yur)
    if bas:
        w=ss(v[:,0],.34,.66)*(v[:,2]>.30);t=np.radians(bas);r=don(r,w*.8,.42,.64,t);p=don(np.array([[.66,0,.62]]),np.array([.8]),.42,.64,t)[0];r=don(r,ss(v[:,0],.60,.72)*(v[:,2]>.30),p[0],p[2],t*.22)
    if yavru:
        h=ss(r[:,0],.45,.65)[:,None];c=np.array([.60,0,.62]);r=r+h*(r-c)*.38;r[:,0]=np.where(r[:,0]<.45,.45+(r[:,0]-.45)*.86,r[:,0]);r[:,1]*=.94
    return r
if __name__=='__main__':
    import sys
    from PIL import Image
    def bas(L,yaw,W=900,H=640,sc=480,c=(.2,0,.45)):
        Z=np.full((H,W),-9.);I=np.zeros((H,W,3));a=np.radians(yaw);r=A([np.cos(a),np.sin(a),0]);f=A([np.sin(a),-np.cos(a),0])
        for (v,t),col in L:
            tr=v[t];n=np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
            for w in((1/3,)*3,(.7,.15,.15),(.15,.7,.15),(.15,.15,.7),(.45,.45,.1),(.1,.45,.45),(.45,.1,.45)):
                P=(tr*A(w)[None,:,None]).sum(1)-A(c);x=(W/2+P@r*sc).astype(int);y=(H/2-P[:,2]*sc).astype(int);z=P@f;ok=(x>=0)&(x<W)&(y>=0)&(y<H);o=np.argsort(z[ok]);x,y,z=x[ok][o],y[ok][o],z[ok][o];nn=n[ok][o]
                sh=np.clip(np.abs(nn@(A([.35,0,.75])+f*.55)),0,1)*.8+.2;m=z>Z[y,x];I[y[m],x[m]]=A(col)*sh[m][:,None];Z[y[m],x[m]]=z[m]
        return I
    k,d=kafatasi();isk=[(iskelet(),(235,225,200)),(k,(240,230,205)),(d,(255,255,245)),(burun_kemigi(),(255,190,80)),(kikirdak(),(90,200,220))]
    km=[(kas(),(200,40,40))];sk=[(deri(),(240,170,165)),(toynak(),(70,50,45)),(kuyruk(),(240,170,165)),(goz(),(30,20,20))]
    print([len(x[0][0]) for x in isk+km+sk])
    J=np.vstack([np.hstack([bas(q,0),bas(q,40)]) for q in(isk,isk[:0]+km+isk,sk)]);Image.fromarray(J.astype(np.uint8)).save('/tmp/m.jpg',quality=88)
