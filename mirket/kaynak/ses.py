import numpy as np,subprocess,json,re,os,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;S='/home/claude/repo/mirket/mirket/';C='c' in sys.argv[1:]
L=[l.strip().split('|') for l in open(S+'istek/metin.txt') if '|' in l]
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def trim(x):
    i=np.where(np.abs(x)>np.abs(x).max()*.03)[0];return x[max(0,i[0]-int(.02*SR)):i[-1]+int(.06*SR)]
# cümle arası boşluk; bazı yerlerde görüntüye nefes payı
EK={'a4':1.5,'b5':.5,'c5':.3,'c6':.6,'c11':.5,'d4':.5,'e4':.4,'e5':.8,'f3':.8,'g4':.4,'g6':.6,'h2':.6,'h3':1.4}
def durak(x,n):
    if n<2: return []
    w=int(.02*SR);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);q=e<e.max()*.035;G=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if i>5 and j<len(q)-5: G.append((j-i,(i+j)/2*w/SR,j*w/SR))
            i=j
        else: i+=1
    return sorted(g[2]-.06 for g in sorted(G)[::-1][:n-1])
PAR={};t=2.2;T={};D={};A={};P=[np.zeros(int(t*SR))];sus=lambda s:P.append(np.zeros(int(s*SR)))
for i,(k,s) in enumerate(L):
    x=trim(dec(S+(f'ses_n/{k}.wav' if C else f'ses/{k}.mp3')))
    # cümle içi noktadaki boşluğa göre altyazı zamanını tahmin için uzunluk oranı yeterli
    T[k]=round(t,3);D[k]=round(len(x)/SR,3);P.append(x);t+=len(x)/SR;A[k]=[q.strip() for q in re.findall(r'[^.!]+[.!]+',s)]
    PAR[k]=[round(t-len(x)/SR+u,3) for u in durak(x,len(A[k]))]
    if len(PAR[k])!=len(A[k])-1: print('DURAK?',k)
    g=EK.get(k,0)+(.75 if i+1<len(L) and L[i+1][0][0]!=k[0] else .45)
    if i==len(L)-1: g=4.2
    sus(g);t+=g
T['SON']=round(t,3);v=np.concatenate(P);N=len(v);json.dump([T,D],open('zaman.json','w'))
open('tim.js','w').write(f'const T={json.dumps(T)},DUR={json.dumps(D)},ALT={json.dumps(A,ensure_ascii=False)},PAR={json.dumps(PAR)};')
import wave
def wr(p,x):
    x=np.atleast_2d(x);w=wave.open(p,'wb');w.setnchannels(x.shape[0]);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1).T*32767).astype(np.int16).tobytes());w.close()
wr('ham.wav',v)
AF=('aresample=48000,equalizer=f=200:t=h:w=200:g=2,equalizer=f=3000:t=q:w=1.2:g=1,aexciter=amount=0.6:drive=4:blend=0:freq=8000:ceil=18000,aecho=0.9:0.6:24|41:0.12|0.07,highpass=f=70,deesser=i=0.3:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=140:makeup=2,alimiter=limit=0.89')
if C: AF=('aresample=48000,afftdn=nr=6:nf=-50,highpass=f=70,equalizer=f=180:t=h:w=200:g=2,equalizer=f=7500:t=q:w=1:g=-1,lowpass=f=11500,deesser=i=0.25:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2:attack=10:release=160:makeup=2,alimiter=limit=0.89')
subprocess.run(['ffmpeg','-y','-v','error','-i','ham.wav','-af',AF,'-ar','48000','voice.wav'],check=True)
V=dec('voice.wav');V=np.pad(V,(0,max(0,N-len(V))))[:N];V/=np.abs(V).max()
rng=np.random.default_rng(4);M=np.zeros((2,N+SR*4));X=np.zeros((2,N+SR*4))
f0=lambda n:440*2**((n-69)/12)
def put(B,s,x,g=1,pan=0):
    i=int(s*SR)
    if i<0 or i>=B.shape[1]: return
    x=x[:B.shape[1]-i];B[0,i:i+len(x)]+=x*g*np.sqrt((1-pan)/2)*1.414;B[1,i:i+len(x)]+=x*g*np.sqrt((1+pan)/2)*1.414
def kal(n,d=1.8):
    u=np.arange(int(d*SR))/SR;f=f0(n);return (np.sin(2*np.pi*f*u)*np.exp(-u*3.2)+.35*np.sin(2*np.pi*f*2.0*u)*np.exp(-u*6)+.18*np.sin(2*np.pi*f*5.4*u)*np.exp(-u*22))*np.minimum(1,u*400)
def pad(ns,d):
    u=np.arange(int(d*SR))/SR;e=np.minimum(1,u/1.6)*np.minimum(1,(d-u)/1.6);o=0
    for n in ns:
        for dt in(-.004,.004): f=f0(n)*(1+dt);o=o+np.sin(2*np.pi*f*u+dt*900)+.3*np.sin(4*np.pi*f*u)*(.6+.4*np.sin(2*np.pi*.13*u+n))
    return o*e/len(ns)/2
def bas(n,d=.9): u=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f0(n)*u)*np.exp(-u*3)*np.minimum(1,u*120)
def flt(x,k,f): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def gur(d): return rng.standard_normal(int(d*SR))
def davul(f=70,d=.45): u=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*(f+f*.7*np.exp(-u*30))*u)*np.exp(-u*9)
sek=flt(gur(.07),'high',6000)*np.exp(-np.arange(int(.07*SR))/SR*60)
AK={'C':[48,55,60,64],'Am':[45,52,57,60],'F':[41,48,53,57],'G':[43,50,55,59],'Dm':[38,45,53,57],'Em':[40,47,52,55]}
MOD={'a':(['C','F','C','G'],0,.55),'b':(['C','Am','F','G'],1,1),'c':(['Am','F','C','G'],1,.9),'d':(['C','G','Am','F'],2,1),'e':(['Am','Am','Dm','Em'],3,1),'f':(['Am','F','Dm','Em'],0,.6),'g':(['F','C','G','C'],2,1),'h':(['C','F','Am','F'],0,.6)}
SECB=[(s,(T[next(k for k,_ in L if k[0]==s)]-.6 if s!='a' else 0)) for s in 'abcdefgh'];PENT=[0,2,4,7,9]
vur=60/84
for i,(s,b) in enumerate(SECB):
    e=SECB[i+1][1] if i<7 else T['SON'];ak,tip,yog=MOD[s];bar=vur*4;n=0;q=b
    while q<e-.4:
        c=AK[ak[n%4]];d=min(bar+1.2,e-q+1.4);put(M,q,pad(c,d),.20 if tip in(0,3) else .13)
        if tip: put(M,q,bas(c[0]),.26);put(M,q+2*vur,bas(c[1]),.18)
        for h in range(8):
            z=q+h*vur/2
            if z>=e-.3: break
            if tip in(1,2) and h%2: put(M,z,sek,.05,.3)
            if tip==3:
                if h in(0,3,4,6): put(M,z,davul(62 if h%4==0 else 88),.24 if h%4==0 else .13)
            if rng.random()<(.72 if tip in(1,2) else .34)*yog or h==0:
                nt=c[2+rng.integers(0,2)]+12+(12 if rng.random()<.25 else 0) if h%2==0 else 60+12+PENT[rng.integers(0,5)]
                put(M,z,kal(nt),.15 if h%2==0 else .10,rng.uniform(-.5,.5))
        n+=1;q=b+n*bar
# hafif yankı
ir=np.exp(-np.arange(int(1.6*SR))/SR*3.6)*rng.standard_normal(int(1.6*SR));ir/=np.sqrt((ir**2).sum())
for h in(0,1): M[h]=(M[h]+.32*fftconvolve(M[h],ir)[:M.shape[1]])
# doğa sesleri (kısık)
w=flt(gur(M.shape[1]/SR+.1)[:M.shape[1]],'band',[180,700]);u=np.arange(M.shape[1])/SR;w*=.5+.5*np.sin(2*np.pi*.06*u)*np.sin(2*np.pi*.023*u+1)
yr=np.interp(u,[0,T['a4']+1,T['c1'],T['c1']+1.5,T['c9']-.5,T['c9']+.5,T['h3'],T['h3']+3,T['h4'],T['SON']],[1,.8,.8,.15,.15,.7,.6,.3,.6,1]);X+=w*yr*.05
def kaz(s,d,g=.16):
    z=s
    while z<s+d: put(X,z,flt(gur(.09),'band',[700,3200])*np.hanning(int(.09*SR)),g*rng.uniform(.6,1),rng.uniform(-.3,.3));z+=.13
def cik(s,a=900,b=1500,d=.12,g=.12): k=np.arange(int(d*SR))/SR;f=a+(b-a)*np.sin(np.pi*k/d);put(X,s,np.sin(2*np.pi*np.cumsum(f)/SR)*np.hanning(len(k)),g)
kaz(T['c10']+D['c10']*.6,1.2,.1);kaz(T['d2']+.4,1.6,.1);kaz(T['d3'],D['d3']-.3,.14);kaz(T['g6'],D['g6']*.4,.1)
for i in range(5): cik(T['e2']+.5+i*.55,700,1050,.16,.07)
k=np.arange(int(1.1*SR))/SR;put(X,T['e3']+.1,np.sin(2*np.pi*np.cumsum(2600-900*k+60*np.sin(2*np.pi*28*k))/SR)*np.exp(-k*2.2)*np.minimum(1,k*30),.09,.3)
for i in range(4): cik(T['e4']-.1+i*.16,1200,700,.07,.13)
for i in range(3): cik(T['g5']+.2+i*.34,1900,2700,.11,.08)
z=T['h3']+.5
while z<T['h4']-.8:
    for j in range(3): k=np.arange(int(.03*SR))/SR;put(X,z+j*.05,np.sin(2*np.pi*4300*k)*np.hanning(len(k)),.035,.5)
    z+=.62
M=M[:,:N];X=X[:,:N]
rms=lambda x:np.sqrt((x**2)[np.abs(x)>1e-4].mean())
a=np.abs(V);env=np.convolve(a,np.ones(SR//5)/(SR//5),'same');akt=np.clip(env/.05,0,1);akt=np.convolve(akt,np.hanning(SR//2)/np.hanning(SR//2).sum(),'same')
vr=rms(V[akt>.5]);M*=vr*10**(-12/20)/rms(M);M*=1+.55*(1-akt)
X*=min(1,.6*np.abs(V).max()/np.abs(X).max())
fd=np.ones(N);n=int(3.2*SR);fd[-n:]=np.linspace(1,0,n)**1.3;fd[:SR//2]*=np.linspace(0,1,SR//2)
mx=np.vstack([V,V])*.9+(M+X)*fd;mx/=max(1,np.abs(mx).max()/.95);wr('mix.wav',mx);print('süre',T['SON'],'ses/müzik dB',round(20*np.log10(vr/rms(M)),1))
