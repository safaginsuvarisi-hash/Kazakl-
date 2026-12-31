import numpy as np,subprocess,json,os,wave
from scipy.signal import butter,sosfilt,fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__)));SR=48000;TE=1.08
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def wr(p,x):
    x=np.atleast_2d(x);w=wave.open(p,'wb');w.setnchannels(x.shape[0]);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1).T*32767).astype(np.int16).tobytes());w.close()
AU='atempo=1.08,afftdn=nr=6:nf=-50,highpass=f=70,equalizer=f=180:t=h:w=200:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2.5,lowpass=f=11500,deesser=i=0.25:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=150:makeup=2,aresample=48000'

K=[f'k{i:02d}' for i in range(1,21)];KM=json.load(open('../sinek/ses/kelime.json'));MT=dict(l.strip().split('|') for l in open('../sinek/metin.txt'));MT['k08']=MT['k08b']
GAP=[.2,.4,.45,.6,.3,.35,.75,.7,.55,.75,.35,.8,.45,.5,.45,.7,.35,.4,.45,7.6]
SEC={'k08':'k08b'}
def ses(k):
    o=f'/tmp/w_{k}.wav';subprocess.run(['ffmpeg','-y','-v','error','-i',f'../sinek/ses/{SEC.get(k,k)}.mp3','-ac','1','-af',AU,o],check=True);x=dec(o);i=np.where(np.abs(x)>np.abs(x).max()*.03)[0];b0=max(0,i[0]-int(.02*SR));x=x[b0:i[-1]+int(.07*SR)];w=480
    e=np.array([np.sqrt(np.mean(x[j:j+w]**2)) for j in range(0,len(x)-w,w)]);q=e<e.max()*.03;j=0;kes=[]
    while j<len(q):
        if q[j]:
            m=j
            while m<len(q) and q[m]: m+=1
            if m-j>30 and j>3 and m<len(q)-3: kes.append((j*w+int(.14*SR),m*w-int(.14*SR)))
            j=m
        else: j+=1
    def mp(t):
        z=max(0,t/TE*SR-b0);return max(0,z-sum(min(max(z-a,0),b-a) for a,b in kes))/SR
    km=KM[SEC.get(k,k)];tw=MT[k].split()
    if len(km)!=len(tw):
        import difflib;nz=lambda q:q.lower().strip('.,!?');sm_=difflib.SequenceMatcher(None,[nz(q[2]) for q in km],[nz(q) for q in tw]);ye=[None]*len(tw)
        for b_ in sm_.get_matching_blocks():
            for z_ in range(b_.size): ye[b_.b+z_]=km[b_.a+z_][:2]
        z_=0
        while z_<len(tw):
            if ye[z_] is None:
                m_=z_
                while m_<len(tw) and ye[m_] is None: m_+=1
                t0_=ye[z_-1][1] if z_ else km[0][0];t1_=ye[m_][0] if m_<len(tw) else km[-1][1];L_=[len(q) for q in tw[z_:m_]];c_=np.cumsum([0]+L_)/sum(L_)
                for g_ in range(z_,m_): ye[g_]=[t0_+(t1_-t0_)*c_[g_-z_],t0_+(t1_-t0_)*c_[g_-z_+1]]
                z_=m_
            else: z_+=1
        print('hizalandı',k,[q[2] for q in km]);km=ye
    W=[[round(mp(q[0]),3),round(mp(q[1]),3),t] for q,t in zip(km,tw)]
    for a,b in kes[::-1]: x=np.concatenate([x[:a],x[b:]])
    a=np.abs(x);r=np.sqrt((x[a>.02*a.max()]**2).mean());x=x*.13/r;f=int(.008*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x,W
T={};D={};KL={};S={};t=.25
for k,g in zip(K,GAP): S[k],W=ses(k);T[k]=round(t,3);D[k]=round(len(S[k])/SR,3);KL[k]=[[round(t+a,3),round(t+b,3),w] for a,b,w in W];t+=len(S[k])/SR+g
SON=round(t,2);N=int(SON*SR);V=np.zeros(N)
for k in K: i=int(T[k]*SR);V[i:i+len(S[k])]+=S[k]
open('tim.js','w').write(f'const T={json.dumps(T)},DUR={json.dumps(D)},SON={SON},KL={json.dumps(KL,ensure_ascii=False)};')
son=lambda k:T[k]+D[k];w_=lambda k,i:KL[k][i][0]
rng=np.random.default_rng(5);M=np.zeros((2,N+SR*4));X=np.zeros((2,N+SR*4));f0=lambda n:440*2**((n-69)/12);U=lambda d:np.arange(int(d*SR))/SR
def put(B,s,x,g=1,pan=0):
    i=int(s*SR)
    if i<0 or i>=B.shape[1]: return
    x=x[:B.shape[1]-i];B[0,i:i+len(x)]+=x*g*np.sqrt((1-pan)/2)*1.414;B[1,i:i+len(x)]+=x*g*np.sqrt((1+pan)/2)*1.414
flt=lambda x,k,f:sosfilt(butter(2,f,k,fs=SR,output='sos'),x);gur=lambda d:rng.standard_normal(int(d*SR))
def piz(n,d=.5): u=U(d);f=f0(n);return sum(np.sin(2*np.pi*f*h*u)*np.exp(-u*(6+h*4))/h**1.2 for h in range(1,7))*np.minimum(1,u*500)*.6
def mar(n,d=.7): u=U(d);f=f0(n);return (np.sin(2*np.pi*f*u)*np.exp(-u*7)+.3*np.sin(2*np.pi*f*3.9*u)*np.exp(-u*24))*np.minimum(1,u*900)
def cal(n,d=2.6): u=U(d);f=f0(n);return (np.sin(2*np.pi*f*u)*np.exp(-u*2)+.4*np.sin(2*np.pi*f*2.01*u)*np.exp(-u*3.4)+.15*np.sin(2*np.pi*f*5.2*u)*np.exp(-u*12))*np.minimum(1,u*500)
def koro(ns,d,at=.7):
    u=U(d);e=np.minimum(1,u/at)*np.minimum(1,(d-u)/1.4);o=0
    for n in ns:
        for dt in(-.005,0,.006):
            f=f0(n)*(1+dt)*(1+.003*np.sin(2*np.pi*4.6*u+n));ph=2*np.pi*np.cumsum(f)/SR;o=o+sum(np.sin(h*ph)*w for h,w in((1,1),(2,.45),(3,.22),(4,.08)))
    return o*e/len(ns)/3

# müzik: ağır pad + yumuşak mallet + nabız; finalde koro
AK=[[50,57,62,65],[46,58,62,65],[48,55,60,64],[45,57,61,64]];q=0.;b=0;BAR=3.2;FN=T['k20']-.1
while q<T['k18']-.1:
    c=AK[b%4];d=min(BAR+1.2,T['k18']+1.2-q);g=.5 if q>=0 else .75;put(M,q,koro([c[0],c[1]],d,.8),g*.8);put(M,q,koro(c[1:],d,.9),g*.42)
    if q>=0:
        for z in range(8):
            put(M,q+z*BAR/8,mar(c[1+[0,1,2,1,0,2,1,2][z]]+12,.6),.17,(-1)**z*.35)
            if z%4==0: u=U(.4);put(M,q+z*BAR/8,np.sin(2*np.pi*(52*u+40*(1-np.exp(-u*30))/30))*np.exp(-u*9),.55)
        if b>4:
            for z in range(16): put(M,q+z*BAR/16,flt(gur(.04),'high',6000)*np.exp(-U(.04)*80),.045,(-1)**z*.3)
    q+=BAR;b+=1
put(M,T['k18'],koro([45,52],son('k19')-T['k18']+.6,.6),.3)
dl=SON-FN+.6;put(M,FN,koro([48,55,60,64,67],dl,.45),.95);put(M,FN,koro([72,76,79],dl,1.),.34);u=U(1.2);put(M,FN,np.sin(2*np.pi*(44*u+50*(1-np.exp(-u*20))/20))*np.exp(-u*3.4),.9)
for i,n in enumerate([72,76,79,84,88,91,96]): put(M,FN+.1+i*.13,cal(n),.18,(i-3)*.15)
ir=np.exp(-U(1.8)*3.2)*rng.standard_normal(int(1.8*SR));ir/=np.sqrt((ir**2).sum())
for h in(0,1): M[h]+=.38*fftconvolve(M[h],ir)[:M.shape[1]]
def hop(s,a,b,d,g,p=0): u=U(d);f=a*(b/a)**(u/d);put(X,s,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/d)**.6,g,p)
def vus(s,d=.35,g=.25): x=flt(gur(d),'band',[400,2600])*np.sin(np.pi*U(d)/d)**2;put(X,s,x,g)
def tok(s,f=90,g=.8,d=.35): u=U(d);put(X,s,np.sin(2*np.pi*(f*u+f*.9*(1-np.exp(-u*28))/28))*np.exp(-u*12),g)
def pat_(s,g=.7): put(X,s,flt(gur(.12),'band',[700,5200])*np.exp(-U(.12)*42),g);tok(s,130,g*.8,.2)
def slap(s,g=.6): put(X,s,flt(gur(.4),'band',[180,1500])*np.exp(-U(.4)*10),g);[hop(s+.03+i*.05,rng.uniform(180,320),rng.uniform(420,760),.07,g*.35,rng.uniform(-.5,.5)) for i in range(7)]
def ting(s,n=88,g=.2,p=0): put(X,s,cal(n,1.2),g,p)
def honk(s,d=.22,f=150,g=.4):
    u=U(d);ph=2*np.pi*np.cumsum(f*(1+.35*np.sin(np.pi*u/d))*(1+.05*np.sin(2*np.pi*38*u)))/SR;x=sum(np.sin(h*ph)/h**.6 for h in range(1,16))+rng.standard_normal(len(u))*.8;x=flt(x,'band',[350,2200])*(.6+.4*np.sign(np.sin(2*np.pi*34*u)));put(X,s,x*np.sin(np.pi*u/d)**.5,g*.4)
def karala(s,d,g=.12):
    z=s
    while z<s+d: put(X,z,flt(gur(.1),'band',[1800,6500])*np.hanning(int(.1*SR)),g*rng.uniform(.6,1));z+=.105

def viz(s,d,g,f=190,k=None):
    u=U(d);v=f*(1+.05*np.sin(2*np.pi*5.3*u)+.03*np.sin(2*np.pi*11*u+1));v=v if k is None else v*np.interp(u,[0,d],k);ph=2*np.pi*np.cumsum(v)/SR;x=sum(np.sin(h*ph)/h**1.05 for h in range(1,11));e=np.minimum(1,u/.06)*np.minimum(1,(d-u)/.12);put(X,s,flt(x*e,'band',[160,3200]),g)
def tik(s,n=6,d=.09,g=.1):
    for i in range(n): put(X,s+i*d,flt(gur(.03),'band',[1800,6500])*np.exp(-U(.03)*160),g,rng.uniform(-.4,.4))
ting(w_('k01',1),93,.14);viz(w_('k02',1)-.05,.75,.17,190,[.9,1.15]);tik(w_('k02',3)-.1,9,.11,.12)
hop(w_('k03',2),500,200,.25,.16);tok(w_('k03',4)+.1,210,.6,.16);tok(w_('k03',6)+.05,240,.7,.16);ting(w_('k03',7)+.1,84,.24)
for i in range(6): tok(w_('k04',2)-.1+i*.13,150-8*i,.45,.12);hop(w_('k04',2)-.1+i*.13,300,180,.09,.14)
put(X,w_('k05',3),flt(gur(.18),'band',[600,3000])*np.exp(-U(.18)*22),.5);hop(w_('k05',3),420,160,.3,.24)
for i in range(7): z=T['k06']+.15+i*.42;tok(z,85,.5,.16);vus(z,.3,.24)
z=T['k07']-.15;viz(z,son('k07')+.5-z,.26,150,[.35,1.0]);ting(w_('k07',2)+.1,91,.2)
viz(T['k08']-.05,D['k08']+.55,.24,165,[1,.55]);hop(w_('k08',3),700,160,.6,.26)
for i in(0,1): vus(w_('k09',3)-.25+i*.16,.25,.3);tok(w_('k09',3)+i*.16,230,.6,.14);ting(w_('k09',3)+i*.16,88+i*3,.24)
for i in range(6): hop(w_('k09',6)+i*.16,520+40*(i%2),760,.12,.07)
u=U(1.6);put(X,T['k10']-.1,flt(gur(1.6),'low',420)*np.minimum(1,u/1.2),.55);hop(w_('k10',2)-.1,140,60,1.,.3);tok(w_('k10',3),52,.9,.6)
for i in range(26): put(X,w_('k11',2)-.1+i*.05,mar(84+[0,3,5,7,10][i%5]+(i//9)*3,.08),.06,rng.uniform(-.7,.7))
ting(son('k11')-.05,96,.2);hop(T['k12'],420,110,1.3,.26);u=U(1.7);put(X,T['k12'],flt(gur(1.7),'low',500)*np.sin(np.pi*u/1.7),.5);viz(son('k12')-.15,.9,.30,200,[1,1.5]);z=son('k12')+.42;tok(z,48,1.2,.6);pat_(z,.9) if 'pat_' in globals() else None
for i in range(3): hop(w_('k13',1)+i*.17,600+i*140,900+i*160,.1,.18,(i-1)*.4);ting(w_('k13',1)+i*.17,86+i*3,.16)
tik(T['k14']+.1,8,.14,.1);hop(w_('k14',5),300,560,.2,.2);slap(w_('k14',7)-.05,.3);tok(w_('k14',7),180,.5,.15);ting(w_('k14',7)+.1,90,.2)
for i in range(4): hop(w_('k15',5)+i*.2,600,900+i*90,.12,.12)
ting(w_('k15',7),93,.2);hop(w_('k16',2),420,170,.3,.2);slap(w_('k16',5),.5);tok(w_('k16',5),160,.6,.18)
z=w_('k16',7)-.1
while z<son('k16')+.45: hop(z,rng.uniform(190,260),rng.uniform(360,560),.11,.16);z+=.17
vus(T['k17']-.15,.7,.4);ting(w_('k17',2),96,.18);viz(T['k18']+.3,.5,.08);vus(FN-.5,.6,.35);viz(FN+1.2,1.6,.05,200,[.9,1.2]);vus(son('k20')+1.9,.7,.3);ting(son('k20')+2.5,84,.14);ting(son('k20')+3.0,91,.10)
M=M[:,:N];X=X[:,:N];rms=lambda x:np.sqrt((x**2)[np.abs(x)>1e-4].mean())
env=np.convolve(np.abs(V),np.ones(SR//5)/(SR//5),'same');akt=np.clip(env/.03,0,1);h=np.hanning(SR//2);akt=np.convolve(akt,h/h.sum(),'same')
vr=rms(V);M*=vr*10**(-13/20)/rms(M);M*=1+.6*(1-akt);X*=.68*np.abs(V).max()/np.abs(X).max()
f=np.ones(N);f[-int(.12*SR):]=np.linspace(1,0,int(.12*SR));mx=(np.vstack([V,V])+M+X)*f
wr('/tmp/mix0.wav',mx/np.abs(mx).max()*.95)
r=subprocess.run(['ffmpeg','-i','/tmp/mix0.wav','-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr;L=float(json.loads(r[r.rindex('{'):])['input_i'])
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/mix0.wav','-af',f'volume={-14-L}dB,alimiter=limit=0.89:level=false','-ar','48000','mix.wav'],check=True)
print('süre',SON,'müzik',round(20*np.log10(vr/rms(M)),1),'LUFS önce',L);print(T)
