import numpy as np,subprocess,json,os,wave
from scipy.signal import butter,sosfilt,fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__)));SR=48000
K=['u1','c1','u2','c2','u3','c3','u4','c4','u5','c5','u6','c6','u7','c7','u8','u9'];DOS={}
if os.path.exists('secim.json'): DOS=json.load(open('secim.json'))
GAP=dict(u1=.22,c1=.2,u2=.45,c2=.25,u3=.95,c3=.35,u4=1.75,c4=.3,u5=1.25,c5=.25,u6=.75,c6=.45,u7=1.2,c7=.65,u8=.95,u9=5.3)
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def wr(p,x):
    x=np.atleast_2d(x);w=wave.open(p,'wb');w.setnchannels(x.shape[0]);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1).T*32767).astype(np.int16).tobytes());w.close()
AU='afftdn=nr=6:nf=-50,highpass=f=70,equalizer=f=180:t=h:w=200:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2.5,lowpass=f=11500,deesser=i=0.25:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=150:makeup=2,aresample=48000'
AC='highpass=f=95,equalizer=f=3000:t=q:w=1.2:g=1.5,deesser=i=0.3:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=6:release=130:makeup=2,aresample=48000'
def ses(k):
    p=f'ses/{DOS.get(k,k)}.mp3';o=f'/tmp/v_{k}.wav';subprocess.run(['ffmpeg','-y','-v','error','-i',p,'-ac','1','-af',AU if k[0]=='u' else AC,o],check=True);x=dec(o);i=np.where(np.abs(x)>np.abs(x).max()*.03)[0];x=x[max(0,i[0]-int(.02*SR)):i[-1]+int(.07*SR)]
    # cümle arası uzun boşluğu 0.32 sn'ye indir
    w=480;e=np.array([np.sqrt(np.mean(x[j:j+w]**2)) for j in range(0,len(x)-w,w)]);q=e<e.max()*.03;j=0;kes=[]
    while j<len(q):
        if q[j]:
            m=j
            while m<len(q) and q[m]: m+=1
            if m-j>32 and j>3 and m<len(q)-3: kes.append((j*w+int(.16*SR),m*w-int(.16*SR)))
            j=m
        else: j+=1
    for a,b in kes[::-1]: x=np.concatenate([x[:a],x[b:]])
    a=np.abs(x);r=np.sqrt((x[a>.02*a.max()]**2).mean());x=x*.13/r;f=int(.008*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f)
    # en uzun iç boşluk = ikinci cümle başı
    e=np.array([np.sqrt(np.mean(x[j:j+w]**2)) for j in range(0,len(x)-w,w)]);q=e<e.max()*.05;best=(0,0);j=0
    while j<len(q):
        if q[j]:
            m=j
            while m<len(q) and q[m]: m+=1
            if j>8 and m<len(q)-8: best=max(best,(m-j,m*.01))
            j=m
        else: j+=1
    return x,best[1]
T={};D={};BOL={};S={};t=.3
for k in K: S[k],b=ses(k);T[k]=round(t,3);D[k]=round(len(S[k])/SR,3);BOL[k]=round(t+b,3) if b else round(t+D[k]*.45,3);t+=len(S[k])/SR+GAP[k]
SON=round(t,2);N=int(SON*SR);V=np.zeros(N);W={'u':np.zeros(N),'c':np.zeros(N)}
for k in K: i=int(T[k]*SR);V[i:i+len(S[k])]+=S[k];W[k[0]][i:i+len(S[k])]+=S[k]
AG={}
for q,x in W.items():
    h=SR//30;e=np.array([np.sqrt(np.mean(x[max(0,j*h-h//2):j*h+h]**2)) for j in range(N//h+2) if j*h<N]);e=e/np.percentile(e[e>.01],88);AG[q]=[round(float(z),2) for z in np.clip((e-.12)*1.05,0,1)]
open('tim.js','w').write(f'const T={json.dumps(T)},DUR={json.dumps(D)},BOL={json.dumps(BOL)},SON={SON},AG={json.dumps(AG)};')
# olay zamanları (film.js ile aynı)
son=lambda k:T[k]+D[k];a_=lambda k,q:T[k]+D[k]*q
pat=son('u3')+.16;kaz=son('u4')+.08;cam=son('u5')+.1;zipla=cam+.45;isik=T['u9']-.1;atla=son('u9')+1.15;iner=atla+.62;silk=iner+.45;bit=silk+.95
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
# müzik: oyuncu pizzicato, u8'de susar; u9'da sıcak koro
vur=60/112;AK=[[48,60,64,67],[45,57,60,64],[50,57,62,65],[43,59,62,67]];q=0.0;b=0
while q<T['u8']-.35:
    c=AK[b//4%4];h=b%4;put(M,q,piz(c[0] if h%2==0 else c[0]+7),.5 if h%2==0 else .36)
    if h%2: put(M,q,piz(c[1],.3),.2,-.3);put(M,q,piz(c[2],.3),.2,.3)
    for z in(0,.5):
        if rng.random()<.62: put(M,q+z*vur,mar(c[1+rng.integers(0,3)]+12),.17,rng.uniform(-.5,.5))
    if h%2: put(M,q,flt(gur(.05),'high',5000)*np.exp(-U(.05)*70),.07,.2)
    q+=vur;b+=1
dl=atla-.1-isik
put(M,isik,koro([48,55,60,64,67],dl+.9,.5),.62);put(M,isik,koro([72,76],dl+.9,1),.2)
for i,n in enumerate([72,76,79,84,88,91]): put(M,isik+.1+i*.11,cal(n),.2,(i-2.5)*.18)
q=bit+.6;b=0
while q<SON-.5: put(M,q,piz([48,55,52,55][b%4]),.45);put(M,q+vur/2,mar([72,76,79,84][b%4]),.18);q+=vur*.75;b+=1
put(M,SON-.55,piz(48,.55),.6);put(M,SON-.55,mar(84,.55),.25)
ir=np.exp(-U(1.3)*4.4)*rng.standard_normal(int(1.3*SR));ir/=np.sqrt((ir**2).sum())
for h in(0,1): M[h]+=.24*fftconvolve(M[h],ir)[:M.shape[1]]
# efektler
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
karala(.02,1.15);hop(a_('u1',.55),300,620,.25,.16);ting(a_('u1',.66),91,.14)
for i in range(3): hop(T['c1']+.1+i*.15,420+i*90,700+i*120,.09,.13,(i-1)*.4)
for i in range(3): honk(T['u2']+.25+i*.3-.1,.11,120,.1)
u0=a_('u2',.42);n=int((a_('u2',.9)-u0)/.06)
for i in range(n): put(X,u0+i*.06,mar(84+i%5,.08),.06)
ting(a_('u2',.9),96,.16);honk(T['c2']-.18,.16,190,.2)
vus(pat-.26,.3,.35);pat_(pat,1);hop(pat+.06,700,180,.35,.3)
for i in range(3): hop(T['c3']+.35+i*.57,520,190,.2,.2)
hop(a_('u4',.13),900,300,.25,.13);tok(a_('u4',.26),240,.5,.14);ting(a_('u4',.27),79,.14);hop(a_('u4',.4),700,240,.25,.13);tok(a_('u4',.55),180,.6,.16);ting(a_('u4',.78),100,.22);ting(a_('u4',.84),103,.16)
z=kaz
while z<kaz+.92: put(X,z,flt(gur(.1),'band',[500,2600])*np.hanning(int(.1*SR)),.5,rng.uniform(-.3,.3));tok(z,70,.22,.1);z+=.12
hop(kaz+.8,300,900,.2,.25);honk(kaz+1.05,.16,210,.3);honk(kaz+1.28,.14,230,.26)
s=T['c4'];x=flt(gur(D['c4']+.5),'high',3000);x*=np.minimum(1,U(len(x)/SR)[:len(x)]*4)*np.linspace(1,.2,len(x));put(X,s-.1,x,.045);hop(s-.05,300,1300,.7,.12)
hop(cam-.1,1200,240,.3,.2);slap(cam+.2,.55);hop(zipla-.32,260,640,.24,.22);slap(zipla,.95);honk(zipla+.3,.3,140,.3)
z=T['u6']+.3
while z<T['c6']-.4: hop(z,rng.uniform(170,260),rng.uniform(320,520),.09,.09,rng.uniform(-.4,.4));z+=rng.uniform(.18,.34)
ting(a_('u6',.12),84,.12);ting(a_('u6',.5),88,.14);ting(a_('u6',.56),91,.12);honk(son('u6')+.15,.35,130,.26)
z=T['c6']-.05
while z<son('c6')+.35: put(X,z,flt(gur(.07),'band',[400,2400])*np.hanning(int(.07*SR)),.24,rng.uniform(-.6,.6));honk(z+.04,.08,rng.uniform(330,520),.09,);z+=.13
for i in range(6): put(X,son('c6')+.38+.12+i*.13,mar([72,74,76,79,81,84][i],.4),.3,(i-2.5)*.2)
honk(son('u7')+.3,.3,120,.2)
tok(son('u8')+.42,260,.4,.1)
hop(atla-.02,240,900,.35,.4);vus(atla,.6,.4);honk(atla+.08,.4,230,.42);tok(iner,60,1.3,.6);pat_(iner,.7);slap(iner+.02,.5)
z=silk
while z<bit: vus(z,.09,.42);slap(z,.2);z+=.085
for i,d in enumerate((.25,.42,.5,.33,.6)): slap(silk+d,.5)
hop(bit+.12,500,1100,.1,.2);hop(bit+.24,560,1200,.1,.2);honk(bit+.3,.34,170,.55)
M=M[:,:N];X=X[:,:N];rms=lambda x:np.sqrt((x**2)[np.abs(x)>1e-4].mean())
env=np.convolve(np.abs(V),np.ones(SR//5)/(SR//5),'same');akt=np.clip(env/.03,0,1);h=np.hanning(SR//2);akt=np.convolve(akt,h/h.sum(),'same')
vr=rms(V);M*=vr*10**(-12/20)/rms(M);M*=1+.6*(1-akt);X*=.68*np.abs(V).max()/np.abs(X).max()
f=np.ones(N);f[-int(.12*SR):]=np.linspace(1,0,int(.12*SR));mx=(np.vstack([V,V])+M+X)*f
wr('/tmp/mix0.wav',mx/np.abs(mx).max()*.95)
r=subprocess.run(['ffmpeg','-i','/tmp/mix0.wav','-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr;L=float(json.loads(r[r.rindex('{'):])['input_i'])
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/mix0.wav','-af',f'volume={-14-L}dB,alimiter=limit=0.89:level=false','-ar','48000','mix.wav'],check=True)
print('süre',SON,'müzik',round(20*np.log10(vr/rms(M)),1),'LUFS önce',L);print(T)
