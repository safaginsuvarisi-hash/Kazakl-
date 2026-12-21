import numpy as np, wave, json
from scipy.signal import lfilter
sr=48000; S=json.load(open('sub.json')); C=[s[0] for s in S[1:]]; T=25.8; N=int(T*sr)
rng=np.random.default_rng(7); hz=lambda m:440*2**((m-69)/12)
M=np.zeros(N); X=np.zeros(N)
lpf=lambda x,a: lfilter([a],[1,a-1],x)
def note(buf,f,t0,dur,amp,kind='piano'):
    i0=int(t0*sr); n=min(int(dur*sr),N-i0)
    if n<=0 or i0<0: return
    tt=np.arange(n)/sr
    if kind=='piano':
        env=np.exp(-tt*2.4)*np.minimum(1,tt/0.005); s=sum(np.sin(2*np.pi*f*h*tt)*a for h,a in ((1,1),(2,0.4),(3,0.15),(4,0.06)))
    elif kind=='clar':
        env=np.minimum(1,tt/0.08)*np.clip((dur-tt)/0.25,0,1); vib=1+0.005*np.sin(2*np.pi*5.2*tt)
        s=sum(np.sin(2*np.pi*f*h*vib*tt)*a for h,a in ((1,1),(3,0.35),(5,0.15),(7,0.06)))
    else:
        env=np.minimum(1,tt/1.0)*np.clip((dur-tt)/0.8,0,1); vib=1+0.004*np.sin(2*np.pi*5*tt)
        s=sum(np.sin(2*np.pi*f*d*vib*tt+ph) for d,ph in ((1,0),(1.003,1),(0.997,2)))/3
    buf[i0:i0+n]+=s*env*amp
# D minor waltz, bar = 3 beats at 0.42s
b=0.42; bar=3*b; CUT=C[6]
prog=[(50,[62,65,69]),(55,[62,67,70]),(57,[61,64,69]),(50,[62,65,69]),(46,[62,65,70]),(43,[62,67,70]),(45,[61,64,67]),(50,[62,65,69])]
mel=[[74,None,72],[70,None,69],[69,None,67],[65,None,None],[70,69,67],[67,65,62],[64,None,61],[62,None,None]]
t0=0.0; i=0
while t0<CUT-0.05:
    root,ch=prog[i%8]
    note(M,hz(root-12),t0,bar,0.13); note(M,hz(root-12),t0,bar+0.3,0.05,'str')
    for j in (1,2):
        if t0+j*b<CUT:
            for m in ch: note(M,hz(m-12),t0+j*b,b*0.9,0.045)
    if i>=2:
        for j,m in enumerate(mel[i%8]):
            if m and t0+j*b<CUT: note(M,hz(m),t0+j*b,(b*2 if j==0 else b)*1.05,0.075,'clar')
    t0+=bar; i+=1
k=int(CUT*sr); fd=int(0.4*sr); M[k-fd:k]*=np.linspace(1,0,fd); M[k:]=0
# distant march chords (muffled), then silence at the last sentence
for j,(ch,d) in enumerate([([62,66,69],1.0),([57,62,66],1.0)]):
    for m in ch: note(M,hz(m),C[6]+0.2+j*0.85,d,0.035,'str')
note(M,hz(38),C[7],T-C[7],0.10,'str'); note(M,hz(45),C[7]+0.5,T-C[7]-0.5,0.04,'str')
M=np.concatenate([lpf(M[:k],0.6),lpf(M[k:],0.08)])
# vinyl crackle all along
cr=np.zeros(N); idx=rng.integers(0,N,int(T*14)); cr[idx]=rng.uniform(-1,1,len(idx)); X+=lpf(cr,0.5)*0.35+lpf(rng.standard_normal(N),0.02)*0.04
# TV static: geldi segment, and the ending
def hiss(a,c,amp):
    i0,i1=int(a*sr),min(N,int(c*sr)); n=i1-i0; e=np.minimum(1,np.arange(n)/(0.3*sr))*np.clip((n-np.arange(n))/(0.4*sr),0,1)
    X[i0:i1]+=(rng.standard_normal(n)-lpf(rng.standard_normal(n),0.05))*e*amp
hiss(C[2],C[3]-0.2,0.18); hiss(C[7]+0.4,T,0.14)
w=wave.open('voice_tight.wav'); V=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; V=np.pad(V,(0,max(0,N-len(V))))[:N]
mix=V+M*0.55+X*0.25; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
