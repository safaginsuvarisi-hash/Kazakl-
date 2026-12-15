import numpy as np, wave, json
sr=48000; S=[s[0] for s in json.load(open('sub.json'))]; C=S[1:]; T=37.67; N=int(T*sr)
rng=np.random.default_rng(5)
hz=lambda m:440*2**((m-69)/12)
M=np.zeros(N); X=np.zeros(N)
def note(buf,f,t0,dur,amp,kind='piano'):
    i0=int(t0*sr); n=min(int(dur*sr),N-i0)
    if n<=0: return
    tt=np.arange(n)/sr
    if kind=='piano':
        env=np.exp(-tt*2.2)*np.minimum(1,tt/0.005); s=sum(np.sin(2*np.pi*f*h*tt)*a for h,a in ((1,1),(2,0.45),(3,0.18),(4,0.08)))
    else:
        env=np.minimum(1,tt/1.2)*np.clip(np.minimum(1,(dur-tt)/1.0),0,1); vib=1+0.004*np.sin(2*np.pi*5*tt)
        s=sum(np.sin(2*np.pi*f*d*vib*tt+ph) for d,ph in ((1,0),(1.003,1),(0.997,2),(2,0.5)))/4
    buf[i0:i0+n]+=s*env*amp
CUT=C[11]-0.05
chords=[(57,[57,60,64]),(53,[53,57,60]),(48,[48,52,55]),(55,[55,59,62]),(57,[57,60,64]),(53,[53,57,60]),(50,[50,53,57]),(52,[52,56,59])]
mel=[76,74,72,71,72,69,67,64,72,74,76,72,71,69,68,69]
cd=2.2; t0=0; ci=0
while t0<CUT-0.05:
    root,ch=chords[ci%8]; dur=min(cd,CUT-t0)
    note(M,hz(root-12),t0,dur+0.6,0.10,'str')
    for m in ch: note(M,hz(m),t0,dur+0.6,0.045,'str')
    for j,m in enumerate([ch[0],ch[1],ch[2],ch[1]]):
        if t0+j*cd/4<CUT: note(M,hz(m),t0+j*cd/4,2.0,0.07)
    if ci>=1:
        for j in range(2):
            mt=t0+j*cd/2
            if mt<CUT: note(M,hz(mel[(ci*2+j)%16]),mt,2.5,0.11)
    t0+=cd; ci+=1
k=int(CUT*sr); M[k:]=0; fd=int(0.03*sr); M[k-fd:k]*=np.linspace(1,0,fd)
note(M,hz(40),CUT+0.1,6,0.12,'str'); note(M,hz(46),CUT+0.1,5,0.05,'str')
note(M,hz(45),C[12]+0.1,4,0.16); note(M,hz(57),C[12]+0.1,4,0.07); note(M,hz(64),C[12]+1.4,3,0.08); note(M,hz(60),C[13]+0.4,2.5,0.07)
M[:sr]*=np.linspace(0.3,1,sr)
def lpf(x,a):
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
def cough(t0,amp):
    i=int(t0*sr); L=int(0.28*sr); X[i:i+L]+=lpf(rng.standard_normal(L),0.15)*np.exp(-np.arange(L)/(0.07*sr))*amp
for c in (C[6]+0.2,C[6]+0.9,C[6]+1.6): cough(c,0.9)
# sopa thuds
for j in range(3):
    i=int((C[8]+0.5+j*0.45)*sr); L=int(0.35*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*70*tt)+lpf(rng.standard_normal(L),0.06))*np.exp(-tt*14)*1.2
# fire crackle
a,b=int(C[9]*sr),int(C[10]*sr); n=b-a; cr=np.zeros(n)
for _ in range(60):
    p=rng.integers(0,n-2000); L=rng.integers(200,1500); cr[p:p+L]+=rng.standard_normal(L)*np.exp(-np.arange(L)/200)*rng.uniform(0.1,0.4)
X[a:b]+=cr*0.3+lpf(rng.standard_normal(n),0.02)*0.25
# barn wind
a=int(C[10]*sr); X[a:]+=lpf(rng.standard_normal(N-a),0.01)*0.6*np.minimum(1,np.arange(N-a)/sr)
# hit
i=int(CUT*sr); L=int(1.2*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*48*tt)*1.3+lpf(rng.standard_normal(L),0.03)*0.8)*np.exp(-tt*3.5)
w=wave.open('voice_tight.wav'); V=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; V=np.pad(V,(0,max(0,N-len(V))))[:N]
mix=V+M*0.5+X*0.22; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
