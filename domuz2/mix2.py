import numpy as np,subprocess,json,os,wave
from scipy.signal import butter,sosfilt,fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__)));SR=48000;TE=1.08
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def wr(p,x):
    x=np.atleast_2d(x);w=wave.open(p,'wb');w.setnchannels(x.shape[0]);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1).T*32767).astype(np.int16).tobytes());w.close()
AU='atempo=1.08,afftdn=nr=6:nf=-50,highpass=f=70,equalizer=f=180:t=h:w=200:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2.5,lowpass=f=11500,deesser=i=0.25:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=150:makeup=2,aresample=48000'

K=[f'k{i:02d}' for i in range(1,17)];KM=json.load(open('../domuz/ses/kelime.json'));MT=dict(l.strip().split('|') for l in open('../domuz/metin.txt'))
GAP=[.25,.3,.35,.3,.45,.5,.55,1.7,.3,.45,.5,.55,.9,.55,.45,4.3]
def ses(k):
    o=f'/tmp/w_{k}.wav';subprocess.run(['ffmpeg','-y','-v','error','-i',f'../domuz/ses/{k}.mp3','-ac','1','-af',AU,o],check=True);x=dec(o);i=np.where(np.abs(x)>np.abs(x).max()*.03)[0];b0=max(0,i[0]-int(.02*SR));x=x[b0:i[-1]+int(.07*SR)];w=480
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
    W=[[round(mp(a),3),round(mp(b),3),t] for (a,b,_),t in zip(KM[k],MT[k].split())];assert len(KM[k])==len(MT[k].split()),k
    for a,b in kes[::-1]: x=np.concatenate([x[:a],x[b:]])
    a=np.abs(x);r=np.sqrt((x[a>.02*a.max()]**2).mean());x=x*.13/r;f=int(.008*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x,W
T={};D={};KL={};S={};t=3.1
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
AK=[[45,57,60,64],[41,53,57,60],[48,55,60,64],[43,55,59,62]];q=0.;b=0;BAR=3.2;FN=T['k16']-.1
while q<T['k14']-.1:
    c=AK[b%4];d=min(BAR+1.2,T['k14']+1.2-q);g=.5 if q>=3 else .75;put(M,q,koro([c[0],c[1]],d,.8),g*.8);put(M,q,koro(c[1:],d,.9),g*.42)
    if q>=3:
        for z in range(8):
            put(M,q+z*BAR/8,mar(c[1+[0,1,2,1,0,2,1,2][z]]+12,.6),.17,(-1)**z*.35)
            if z%4==0: u=U(.4);put(M,q+z*BAR/8,np.sin(2*np.pi*(52*u+40*(1-np.exp(-u*30))/30))*np.exp(-u*9),.55)
        if b>4:
            for z in range(16): put(M,q+z*BAR/16,flt(gur(.04),'high',6000)*np.exp(-U(.04)*80),.045,(-1)**z*.3)
    q+=BAR;b+=1
put(M,T['k14'],koro([45,52],son('k15')-T['k14']+.6,.6),.3)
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

vus(2.75,.6,.5);tok(3.05,60,.8,.5)
for i in range(9): tok(3.2+i*.5,150,.16,.08);put(X,3.2+i*.5,flt(gur(.12),'band',[1500,6000])*np.exp(-U(.12)*30),.14)
hop(w_('k01',7),500,900,.16,.2);ting(w_('k01',7)+.1,86,.12);hop(w_('k02',3),420,170,.4,.22)
for i in range(16): put(X,w_('k03',1)+i*.09,mar(79+[0,4,7,12][i%4]+(i//4),.1),.09,rng.uniform(-.6,.6))
ting(son('k03')-.1,96,.2);honk(T['k04']+.2,.14,150,.18);ting(w_('k04',1)+.1,91,.16);tok(w_('k04',4),90,.5,.2);tok(w_('k04',5)+.05,80,.5,.2)
vus(w_('k05',1)-.2,.3,.4);tok(w_('k05',1)+.08,200,.7,.2);ting(w_('k05',1)+.08,93,.35);ting(w_('k05',1)+.1,99,.22)
hop(T['k06']-.05,300,700,.12,.22);slap(w_('k06',3),.8);hop(w_('k06',3)+.05,600,120,.45,.3)
for a,i in(('k07',1),('k07',8)): vus(w_(a,i)-.22,.3,.38);tok(w_(a,i)+.1,190,.75,.18);ting(w_(a,i)+.12,88,.24)
x=flt(gur(1.1),'band',[250,1400])*np.sin(np.pi*U(1.1)/1.1);put(X,w_('k08',2)-.15,x,.35)
z=w_('k08',4)+.1
while z<son('k08')+1.0: put(X,z,flt(gur(.16),'band',[350,2600])*np.hanning(int(.16*SR)),.55,rng.uniform(-.3,.3));tok(z,62,.35,.12);z+=.21
ting(son('k08')+1.05,91,.25);honk(son('k08')+1.2,.2,170,.28)
x=flt(gur(1.6),'high',3500)*np.linspace(0,1,int(1.6*SR));put(X,T['k09'],x,.06);hop(T['k09'],240,900,.8,.12);vus(w_('k09',2)-.1,.8,.35)
hop(w_('k10',0),900,200,.35,.2);slap(w_('k10',1)+.05,.95);tok(w_('k10',1)+.05,70,.8,.4);honk(w_('k10',1)+.35,.3,135,.28)
z=w_('k10',1)+.5
while z<son('k10'): hop(z,rng.uniform(150,240),rng.uniform(300,480),.1,.12,rng.uniform(-.4,.4));z+=rng.uniform(.18,.3)
ting(w_('k10',2)+.1,84,.2)
for i in range(6): hop(w_('k11',4)-.3+i*.27,1500,2300,.08,.07)
ting(w_('k11',4),93,.2)
for i in range(12): honk(T['k12']+.1+i*.15,.08,rng.uniform(330,520),.1);tok(T['k12']+.1+i*.13,190,.14,.06)
z=w_('k12',3)
while z<T['k13']+.2: put(X,z,flt(gur(.07),'band',[400,2400])*np.hanning(int(.07*SR)),.24,rng.uniform(-.6,.6));honk(z+.04,.08,rng.uniform(330,520),.1);z+=.13
for i in range(6): put(X,T['k13']+.35+i*.2,mar([72,74,76,79,81,84][i],.4),.32,(i-2.5)*.2)
honk(son('k14')+.12,.18,150,.22);vus(FN-.5,.6,.35)
M=M[:,:N];X=X[:,:N];rms=lambda x:np.sqrt((x**2)[np.abs(x)>1e-4].mean())
env=np.convolve(np.abs(V),np.ones(SR//5)/(SR//5),'same');akt=np.clip(env/.03,0,1);h=np.hanning(SR//2);akt=np.convolve(akt,h/h.sum(),'same')
vr=rms(V);M*=vr*10**(-13/20)/rms(M);M*=1+.6*(1-akt);X*=.68*np.abs(V).max()/np.abs(X).max()
f=np.ones(N);f[-int(.12*SR):]=np.linspace(1,0,int(.12*SR));mx=(np.vstack([V,V])+M+X)*f
wr('/tmp/mix0.wav',mx/np.abs(mx).max()*.95)
r=subprocess.run(['ffmpeg','-i','/tmp/mix0.wav','-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr;L=float(json.loads(r[r.rindex('{'):])['input_i'])
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/mix0.wav','-af',f'volume={-14-L}dB,alimiter=limit=0.89:level=false','-ar','48000','mix.wav'],check=True)
print('süre',SON,'müzik',round(20*np.log10(vr/rms(M)),1),'LUFS önce',L);print(T)
