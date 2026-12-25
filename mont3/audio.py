import numpy as np, wave, json, subprocess
from scipy.signal import lfilter, butter, sosfilt
sr=48000; tm=json.load(open('timings.json')); T=tm['duration']; N=int(T*sr); S=[x['start'] for x in tm['sentences']]; w=lambda i,j: tm['sentences'][i-1]['words'][j]['f0']/30
TEAR=w(6,6)+0.05; rng=np.random.default_rng(5); hz=lambda m:440*2**((m-69)/12)
bp=lambda x,a,b: sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
M=np.zeros(N); X=np.zeros(N)
def note(m,t0,dur,amp,kind='p'):
    i=int(t0*sr); n=min(int(dur*sr),N-i)
    if n<=0: return
    t=np.arange(n)/sr; f=hz(m)
    if kind=='p': e=np.exp(-t*1.9)*np.minimum(1,t/.006); x=sum(np.sin(2*np.pi*f*h*t)*a*np.exp(-t*h*.6) for h,a in((1,1),(2,.4),(3,.16),(4,.06)))
    else: e=np.minimum(1,t/.9)*np.clip((dur-t)/.9,0,1); x=sum(np.sin(2*np.pi*f*d*(1+.003*np.sin(2*np.pi*5*t)*0+0)*t+.6*np.sin(2*np.pi*4.8*t)*.3+q) for d,q in((1,0),(1.003,1),(.997,2)))/3
    M[i:i+n]+=x*e*amp*np.minimum(1,(n-np.arange(n))/(.05*sr))
prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]; mel=[76,72,71,72,69,67,69,None,76,77,76,72,71,69,68,69]
def score(a,b,v=1,m=True):
    t=a;i=0
    while t<b-.2:
        r,ch=prog[i%4]; note(r-12,t,min(2.6,b-t+.5),.10*v,'s'); note(r,t,min(2.6,b-t+.5),.05*v,'s')
        for j,k in enumerate([ch[0],ch[1],ch[2],ch[1]]):
            if t+j*.55<b: note(k,t+j*.55,1.2,.05*v)
        for j in (0,1):
            q=mel[(i*2+j)%16]
            if m and q and t+j*1.1<b: note(q,t+j*1.1,1.8,.065*v)
        t+=2.2;i+=1
prog2=[(48,[60,64,67]),(53,[60,65,69]),(55,[59,62,67]),(48,[60,64,67])]
t=0;i=0
while t<S[5]-.1:  # komik kısım: hafif, zıplayan majör piyano
    r,ch=prog2[i%4]; note(r-12,t,.3,.10)
    for j,kk in enumerate([ch[0],ch[2],ch[1],ch[2]]):
        if t+.27+j*.27<S[5]: note(kk,t+.27+j*.27,.25,.045)
    t+=1.08;i+=1
k=int(S[5]*sr); M[k-int(.2*sr):k]*=np.linspace(1,0,int(.2*sr)); M[k:]=0
score(S[6]-.2,T,1.1)
def nz(a,b,lo,hi,amp,fade=.5):
    i,j=int(a*sr),min(N,int(b*sr)); n=j-i; e=np.minimum(1,np.arange(n)/(fade*sr))*np.minimum(1,(n-np.arange(n))/(fade*sr)); t=np.arange(n)/sr; x=bp(rng.standard_normal(n),lo,hi); X[i:j]+=x/np.std(x)*e*amp*(.7+.3*np.sin(2*np.pi*.35*t))
nz(0,S[6],200,700,.02); nz(S[6]-.1,T,180,650,.03)
i=int((S[4]+.8)*sr); n=int(.25*sr); t=np.arange(n)/sr; X[i:i+n]+=np.sin(2*np.pi*(70+60*np.exp(-t*40))*t)*np.exp(-t*18)*.5+bp(rng.standard_normal(n),300,1500)*np.exp(-t*50)*.4
# kumaş yırtılması: hızlanan çıtırtılar
n=int(.55*sr); t=np.arange(n)/sr; g=np.zeros(n); q=0
while q<.5: a=int(q*sr); m=min(n-a,int(.012*sr)); g[a:a+m]+=np.exp(-np.arange(m)/(.004*sr))*rng.uniform(.5,1); q+=rng.uniform(.004,.013)
x=bp(rng.standard_normal(n),900,7000)*(g+.25)*np.minimum(1,t/.02)*np.clip((.55-t)/.15,0,1); i=int((TEAR-.12)*sr); X[i:i+n]+=x/np.abs(x).max()*.6
for r in np.arange(w(5,3),S[5]-.2,.07):  # diş takırtısı
    i=int(r*sr); n=int(.015*sr); X[i:i+n]+=bp(rng.standard_normal(n),2000,6000)*np.exp(-np.arange(n)/(.003*sr))*.25
for r in np.arange(S[6]+.1,S[7],.62):  # kar adımları
    i=int(r*sr); n=int(.16*sr); t=np.arange(n)/sr; x=bp(rng.standard_normal(n),500,2600)*np.sin(np.pi*t/.16)**2; X[i:i+n]+=x/np.abs(x).max()*.09
V=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32); V=np.pad(V,(0,max(0,N-len(V))))[:N]
vr=np.sqrt(np.mean(V[np.abs(V)>.02]**2)); mr=np.sqrt(np.mean(M[np.abs(M)>.002]**2)); M*=vr*.24/mr
mix=V+M+X*.8; mix[-int(.6*sr):]*=np.linspace(1,0,int(.6*sr))
o=wave.open('mix.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(mix/max(1,np.abs(mix).max()/.95),-1,1)*32767).astype(np.int16).tobytes()); o.close()
