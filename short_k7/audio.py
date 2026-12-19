import numpy as np, wave, json
sr=48000; S=[s[0] for s in json.load(open('sub.json'))]; C=S[1:]; T=26.58; N=int(T*sr)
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
CUT=C[6]+0.25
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
note(M,hz(45),C[7]+0.1,4,0.16); note(M,hz(57),C[7]+0.1,4,0.07); note(M,hz(64),C[8]+0.2,3,0.08)
M[:sr]*=np.linspace(0.3,1,sr)
def lpf(x,a):
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
# wind outdoors (0..C1, C5..C6)
wenv=np.zeros(N)
for a0,b0 in ((0,C[1]),(C[5],C[6])): wenv[int(a0*sr):int(b0*sr)]=1
wenv=lpf(wenv,0.0003); X+=lpf(rng.standard_normal(N),0.012)*wenv*0.5
# nene falls (C2+0.6)
i=int((C[2]+0.7)*sr); L=int(0.4*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*65*tt)+lpf(rng.standard_normal(L),0.06))*np.exp(-tt*12)*1.1
# three knocks
for kf in (8,20,32):
    i=int((C[6]+kf/30)*sr); L=int(0.2*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*95*tt)+lpf(rng.standard_normal(L),0.1))*np.exp(-tt*22)*1.2
w=wave.open('voice_tight.wav'); V=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; V=np.pad(V,(0,max(0,N-len(V))))[:N]
mix=V+M*0.5+X*0.22; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
