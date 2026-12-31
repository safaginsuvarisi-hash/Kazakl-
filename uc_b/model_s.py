# Kara sinek anatomisi. Boy ~1 birim; x ileri, z yukarı, kamera -y tarafında.
import numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from model import rc,el,smin,smax,rot,mesh,tube,cr,merge,A,S
def bas_f(p):
    q=p.copy();q[...,1]=np.abs(q[...,1]);d=el(p,(.405,0,.42),(.115,.185,.165));d=smin(d,el(p,(.485,0,.36),(.055,.075,.085)),.05);d=smin(d,rc(p,(.30,0,.42),(.38,0,.42),.05,.06),.03);return smax(d,-el(q,(.445,.125,.445),(.110,.098,.150)),.012)
def bas():return mesh(bas_f,(.22,-.24,.20),(.60,.24,.64),.0045)
def gogus_f(p):
    d=el(p,(.13,0,.44),(.225,.185,.195));d=smin(d,el(p,(.14,0,.34),(.17,.13,.11)),.06);q=p.copy();q[...,1]=np.abs(q[...,1])
    d=d+.006*np.exp(-((p[...,0]-.12-.03*np.cos(p[...,1]*9))/.007)**2)*(p[...,2]>.45);d=smin(d,el(p,(-.105,0,.535),(.075,.095,.045),rot('y',-12)),.018);return smin(d,el(q,(.27,.13,.50),(.045,.04,.05)),.02)
def gogus():return mesh(gogus_f,(-.22,-.24,.18),(.40,.24,.68),.005)
def karin_f(p):
    x=p[...,0];d=el(p,(-.29,0,.375),(.265,.185,.170),rot('y',-9))
    for c in(-.17,-.27,-.37,-.46):d=d+.0075*np.exp(-((x-c)/.0075)**2)
    return smin(d,rc(p,(-.10,0,.40),(.0,0,.41),.07,.09),.05)
def karin():return mesh(karin_f,(-.60,-.22,.16),(.06,.22,.60),.005)
def goz(N=2300,yari=True):
    # her petek ayrı kubbe
    i=np.arange(N)+.5;ph=np.arccos(1-2*i/N);th=np.pi*(1+5**.5)*i;U=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1);L=[];c=A([.445,.125,.445]);r=A([.106,.094,.146])
    U=U[(U@A([.25,.9,.1])>-.35)];a=np.arange(7)*2*np.pi/7;D=[(0,0,1.)]+[(np.sin(t)*np.cos(k),np.sin(t)*np.sin(k),np.cos(t)) for t in(.65,1.25) for k in a];D=A(D);F=[[0,1+j,1+(j+1)%7] for j in range(7)]+[t for j in range(7) for t in([1+j,8+j,8+(j+1)%7],[1+j,8+(j+1)%7,1+(j+1)%7])];F=A(F);s=np.sqrt(4*np.pi/N)*.60
    t1=np.cross(U,[.1,.2,.97]);t1/=np.linalg.norm(t1,axis=1)[:,None];t2=np.cross(U,t1);V=U[:,None]*(1-.35*s)+s*(D[None,:,0:1]*t1[:,None]+D[None,:,1:2]*t2[:,None]+.95*D[None,:,2:3]*U[:,None]);V=V*r+c;n=len(U);v=V.reshape(-1,3);f=(np.arange(n)[:,None,None]*15+F[None]).reshape(-1,3)
    b=mesh(lambda p:el(p,c,r*.985),c-r*1.15,c+r*1.15,.006);v,f=merge([(v,f),b]);return merge([(v,f),(v*[1,-1,1],f[:,::-1])])
def nokta_goz():
    L=[mesh(lambda p,c=c:el(p,c,(.0155,.0155,.013)),A(c)-.022,A(c)+.022,.0018) for c in((.405,0,.592),(.375,.024,.588),(.375,-.024,.588))];return merge(L)
def anten():
    L=[]
    for s in S:
        L.append(mesh(lambda p:rc(p,(.505,s*.026,.475),(.556,s*.032,.395),.013,.019),(.47,-.07,.35),(.60,.07,.52),.0035));K=cr([(.54,s*.036,.43),(.60,s*.075,.47),(.64,s*.12,.525)],14);L.append(tube(K,np.linspace(.0045,.001,14),6))
        for j in range(3,13):
            for e in(-1,1):L.append(tube([K[j],K[j]+A([.012,s*.004,e*.032+.006])],[.0014,.0005],4))
    return merge(L)
def hortum(u=1.):
    # u: 1 uzanmış, 0 çekilmiş
    z=.30-.235*u;P=cr([(.49,0,.33),(.505,0,.30-.06*u),(.52,0,.27-.14*u),(.525+.02*u,0,z+.035)],22);r=np.interp(np.linspace(0,1,22),[0,.3,.5,.8,1],[.045,.036,.026,.024,.034]);L=[tube(P,r,16)];e=P[-1]
    def lab(p):
        q=p-e;w=q.copy();w[...,1]=np.abs(w[...,1]);d=el(w,(.004,.030,-.022),(.052,.034,.022));return d+.0022*np.sin(w[...,1]*330)
    L.append(mesh(lab,e-A([.08,.085,.06]),e+A([.08,.085,.03]),.0026));L.append(tube([(.515,.024,.28-.05*u),(.55,.05,.29-.05*u),(.575,.062,.27-.05*u)],[.006,.008,.005],6));L.append(tube([(.515,-.024,.28-.05*u),(.55,-.05,.29-.05*u),(.575,-.062,.27-.05*u)],[.006,.008,.005],6));return merge(L)
def halter(a=0.,tek=None):
    L=[]
    for s in(S if tek is None else(tek,)):
        b=A([-.045,s*.165,.455]);d=A([-.42,s*.85,.12+np.sin(a)*.9]);d/=np.linalg.norm(d);e=b+d*.135;L.append(mesh(lambda p:smin(smin(rc(p,b,e,.0085,.006),el(p,b,(.018,)*3),.015),el(p,e+d*.012,(.028,.026,.026)),.018),np.minimum(b,e)-.05,np.maximum(b,e)+.055,.003))
    return merge(L)
BAC=(((.245,.095,.30),(.56,.33),.50),((.13,.115,.285),(.17,.60),.535),((.01,.105,.30),(-.43,.47),.60))
def bacak(i,s,dx=0.,kal=0.,ucus=False,ayak=True):
    H,(fx,fy),kz=BAC[i];H=A([H[0],H[1]*s,H[2]]);T=A([fx+dx,fy*s,.012+kal])
    if ucus:T=A([fx*.62-.10,fy*.62*s,.10+.03*i]);kz=.40
    m=(H+T)/2;K=A([H[0]*.52+T[0]*.48,H[1]*.45+T[1]*.55,kz+kal*.6]);d=T-K;y=T-K;y[2]=0;y/=np.linalg.norm(y);B=T-y*.17+A([0,0,.055]);L=[tube(cr([H,H*.8+K*.2+[0,0,-.01],(H+K)/2+[0,0,.012],K],16),np.interp(np.linspace(0,1,16),[0,.25,.6,1],[.030,.040,.032,.019]),12),tube(cr([K,K*.6+B*.4+[0,0,.006],B],16),np.interp(np.linspace(0,1,16),[0,.15,1],[.019,.0195,.0125]),10)]
    P=cr([B,B*.6+T*.4+[0,0,-.012],T],26);r=.0095*(1+.38*np.abs(np.sin(np.linspace(0,5*np.pi,26))));r[-3:]*=1.15;L.append(tube(P,r,9));L.append(mesh(lambda p:el(p,K,(.021,)*3),K-.03,K+.03,.004))
    c=np.cross([0,0,1],y)
    if ayak:
        for e in(-1,1):L.append(tube(cr([T,T+y*.022+c*e*.013+[0,0,.010],T+y*.042+c*e*.022+[0,0,-.006]],10),np.linspace(.0058,.0014,10),7))
    return merge(L),(H,K,B,T,y,c)
def yastik(T,y,c,kil=True,n=90,sd=1):
    rg=np.random.default_rng(sd);L=[];K=[]
    for e in(-1,1):
        o=T+y*.020+c*e*.016+A([0,0,.000]);R=np.stack([y,c,[0,0,1.]],1);L.append(mesh(lambda p:el((p-o)@R,(0,0,0),(.021,.0125,.0065)),o-.03,o+.03,.0016))
        if kil:
            for _ in range(n):
                a=rg.uniform(0,2*np.pi);q=np.sqrt(rg.random())*.92;b=o+y*.021*q*np.cos(a)+c*.0125*q*np.sin(a)+A([0,0,-.003]);K.append(tube([b,b+A([0,0,-.005])+y*.0012,A([b[0],b[1],.0004])+y*.0024],[.00055,.00045,.0009],4))
    return merge(L),(merge(K) if K else None)
def kanat_yerel(n=44,m=14):
    u=np.linspace(0,1,n);on=.052*np.sin(np.pi*np.minimum(1,u*1.04))**.6+.012;ar=-(.27*np.sin(np.pi*np.clip(u,0,1)**.82)**.72+.018*(1-u));ar=np.where(u<.16,ar*(.45+u*3.4),ar);v=np.linspace(0,1,m);X=np.repeat(u[:,None],m,1);Y=on[:,None]*(1-v)+ar[:,None]*v;Z=.022*np.sin(X*np.pi)*(1-abs(v-.35))+.004*np.sin(Y*70);return X,Y,Z,on,ar,u
DAM=[[(0,.0),(.25,.035),(.55,.045),(.85,.03),(.99,-.02)],[(0,0),(.3,.012),(.62,.018),(.80,.03)],[(.05,-.005),(.35,-.015),(.7,-.01),(.97,-.035)],[(.05,-.01),(.35,-.05),(.70,-.075),(.86,-.06),(.95,-.045)],[(.05,-.02),(.3,-.10),(.58,-.165),(.72,-.20)],[(.36,-.05),(.40,-.118)],[(.66,-.072),(.62,-.168)],[(.04,-.02),(.16,-.10),(.26,-.19)]]
def kanat(s,aci=None):
    # aci None: dinlenme; sayı: uçuşta kaldırma açısı (derece)
    b=A([.075,s*.148,.545]);
    if aci is None:d=A([-.905,s*.40,-.075]);ch=A([.36,s*.86,.05]);bo=.80
    else:t=np.radians(aci);d=A([-.16,s*np.cos(t),np.sin(t)]);ch=A([.93,0,.28*np.cos(t*1.4)]);bo=.86
    d/=np.linalg.norm(d);ch-=d*(ch@d);ch/=np.linalg.norm(ch);n=np.cross(d,ch);n=n if n[2]>0 else -n;X,Y,Z,on,ar,u=kanat_yerel();W=lambda x,y,z:b+(np.asarray(x)[...,None]*d+np.asarray(y)[...,None]*ch+np.asarray(z)[...,None]*n)*bo
    V=W(X,Y,Z).reshape(-1,3);k,m=X.shape;I=np.arange(k*m).reshape(k,m);F=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4);F=np.concatenate([F[:,:3],F[:,[0,2,3]]]);L=[]
    for D in DAM:
        K=cr([(x,y,0) for x,y in D],26);zz=.022*np.sin(K[:,0]*np.pi)*.8;L.append(tube(W(K[:,0],K[:,1],zz+.0015),np.linspace(.0062,.0028,26),6))
    L.append(tube(W(u,on,.022*np.sin(u*np.pi)*.65),np.linspace(.0075,.003,len(u)),6));L.append(mesh(lambda p:el(p,b,(.026,.02,.016)),b-.035,b+.035,.004));return (V,F),merge(L)
def ig(a,m,b,r,n=26):
    P=cr([a,m,b],n);k=np.linspace(0,1,n);return tube(P,r*(.42+.58*np.sin(np.pi*k)**.7),18)
def kaslar():
    bo=[];di=[];yb=[];yd=[]
    for i in range(6):
        z=.565-.040*i;w=.050-.002*abs(i-2)
        for s in S:g=ig((.305-.01*i,s*.030,z-.03),(.12,s*.042,z+.018),(-.055+.004*i,s*.030,z-.045),.0265);bo.append(g);yb.append(np.tile([1.,0,0],(len(g[0]),1)))
    for i,x in enumerate((.255,.155,.045)):
        for j in(0,1):
            for s in S:g=ig((x+.012-.04*j,s*.088,.595-.018*abs(i-1)),(x-.02*j-.01,s*(.118+.012*j),.46),(x-.035-.02*j,s*.080,.315),.0265);di.append(g);yd.append(np.tile([.12,0,1.],(len(g[0]),1)))
    return merge(bo),np.concatenate(yb),merge(di),np.concatenate(yd)
if __name__=='__main__':
    from PIL import Image
    def goster(L,yaw,pit,W=800,H=640,sc=560,c=(.02,0,.33)):
        Z=np.full((H,W),-9.);I=np.zeros((H,W,3))+30;a,b=np.radians(yaw),np.radians(pit);r=A([np.cos(a),np.sin(a),0]);f=A([np.sin(a)*np.cos(b),-np.cos(a)*np.cos(b),np.sin(b)]);up=np.cross(f,r);up=up if up[2]>0 else -up
        for (v,t),col in L:
            tr=v[t[:,:3]];n=np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
            for w in((1/3,)*3,(.7,.15,.15),(.15,.7,.15),(.15,.15,.7),(.45,.45,.1),(.1,.45,.45),(.45,.1,.45)):
                P=(tr*A(w)[None,:,None]).sum(1)-A(c);x=(W/2+P@r*sc).astype(int);y=(H/2-P@up*sc).astype(int);z=P@f;ok=(x>=0)&(x<W)&(y>=0)&(y<H);o=np.argsort(z[ok]);x,y,z=x[ok][o],y[ok][o],z[ok][o];sh=np.abs(n[ok][o]@(A([.35,-.1,.7])+f*.5));sh=np.clip(sh,0,1)*.8+.2;m=z>Z[y,x];I[y[m],x[m]]=A(col)*sh[m][:,None];Z[y[m],x[m]]=z[m]
        return I
    B=[(bas(),(150,145,140)),(gogus(),(120,120,125)),(karin(),(170,150,100)),(goz(),(170,40,30)),(nokta_goz(),(255,120,60)),(anten(),(90,80,70)),(hortum(),(150,120,90)),(halter(),(240,220,140))]
    LG=[(bacak(i,s)[0],(80,70,65)) for i in range(3) for s in S];KR=[];KU=[]
    for s in S:m,d=kanat(s);KR+=[(m,(170,190,200)),(d,(110,80,50))];m,d=kanat(s,45);KU+=[(m,(170,190,200)),(d,(110,80,50))]
    b,_,d,_=kaslar();J=np.vstack([np.hstack([goster(B+LG+KR,25,12),goster(B+LG+KU,25,12)]),np.hstack([goster([(b,(210,50,45)),(d,(230,110,80)),B[2],B[0]],15,8),goster(B+LG+KR,62,8,sc=900,c=(.4,0,.35))])]);Image.fromarray(J.astype(np.uint8)).save('/tmp/m.jpg',quality=88);print([len(x[0][0]) for x in B])
