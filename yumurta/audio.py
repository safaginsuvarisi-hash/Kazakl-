import numpy as np, wave, json, subprocess
from scipy.signal import lfilter, butter, sosfilt
sr=48000; tm=json.load(open('timings.json')); T=tm['duration']; N=int(T*sr); S=[x['start'] for x in tm['sentences']]; w=lambda i,j: tm['sentences'][i-1]['words'][j]['f0']/30
HIT=w(1,1)+.1; SLIP=w(6,7)-.12; POP=w(8,5); rng=np.random.default_rng(5); hz=lambda m:440*2**((m-69)/12)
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
def cut(x,f=.2): k=int(x*sr); q=int(f*sr); M[k-q:k]*=np.linspace(1,0,q); M[k:]=0
def nz(a,b,lo,hi,amp,fade=.5):
    i,j=int(a*sr),min(N,int(b*sr)); n=j-i; e=np.minimum(1,np.arange(n)/(fade*sr))*np.minimum(1,(n-np.arange(n))/(fade*sr)); t=np.arange(n)/sr; x=bp(rng.standard_normal(n),lo,hi); X[i:j]+=x/np.std(x)*e*amp*(.7+.3*np.sin(2*np.pi*.35*t))
def put(t0,x,a):
    i=int(t0*sr); x=x[:max(0,N-i)]; X[i:i+len(x)]+=x/np.abs(x).max()*a
note(81,0,1,.05); note(76,.3,1,.05); cut(HIT,.05)
score(S[1]-.1,SLIP-.1); cut(SLIP,.05)            # kayınca müzik susar
score(S[7]-.2,T,1.1)
nz(0,S[1],200,700,.02); nz(S[3]-.1,S[4],200,700,.02); nz(S[5]-.1,w(7,6),200,700,.03); nz(S[9]-.1,T,200,700,.02)
def crack(t0,a):
    n=int(.22*sr); t=np.arange(n)/sr; x=bp(rng.standard_normal(n),1500,7500)*np.exp(-t*70)
    for d in (.018,.04): k=int(d*sr); x[k:]+=.6*(bp(rng.standard_normal(n),2000,8000)*np.exp(-t*110))[:n-k]
    y=bp(rng.standard_normal(n),200,900)*np.exp(-t*28); put(t0,x/np.abs(x).max()+.6*y/np.abs(y).max(),a)
hs=lambda i:(lambda v:v-np.floor(v))(np.sin(i*127.1+311.7)*43758.5453)
for i in range(9): crack(HIT+hs(i*5)*.32,.42 if i==0 else .28)
def cluck(t0,a=.12):
    for d,f in ((0,520),(.17,480),(.33,720)):
        n=int(.11*sr); t=np.arange(n)/sr; ph=2*np.pi*np.cumsum(f*(1+.5*np.sin(np.pi*t/.11)))/sr; put(t0+d,(np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph))*np.sin(np.pi*t/.11)**1.5,a)
cluck(S[2]+.1,.09); cluck(S[2]+.9,.07); cluck(S[2]+1.5,.08); cluck(w(4,4)+.1,.1); cluck(POP-.55,.13); cluck(S[9]+.2,.07)
n=int(.25*sr); t=np.arange(n)/sr; put(POP,np.sin(2*np.pi*(500+500*t/.25)*t)*np.exp(-t*18),.08)
for r in np.arange(S[5]+.05,w(6,4),.31):
    n=int(.13*sr); t=np.arange(n)/sr; put(r,bp(rng.standard_normal(n),500,2600)*np.sin(np.pi*t/.13)**2,.1)
n=int(.4*sr); t=np.arange(n)/sr; put(SLIP,bp(rng.standard_normal(n),1800,6000)*np.sin(np.pi*np.clip(t/.4,0,1))**.7,.25)
n=int(.3*sr); t=np.arange(n)/sr; put(SLIP+.42,np.sin(2*np.pi*(60+50*np.exp(-t*40))*t)*np.exp(-t*15),.4); crack(SLIP+.5,.25)
V=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32); V=np.pad(V,(0,max(0,N-len(V))))[:N]
vr=np.sqrt(np.mean(V[np.abs(V)>.02]**2)); mr=np.sqrt(np.mean(M[np.abs(M)>.002]**2)); M*=vr*.24/mr
mix=V+M+X*.8; mix[-int(.6*sr):]*=np.linspace(1,0,int(.6*sr))
o=wave.open('mix.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(mix/max(1,np.abs(mix).max()/.95),-1,1)*32767).astype(np.int16).tobytes()); o.close()
