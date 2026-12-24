import numpy as np, wave, json
from scipy.signal import lfilter
sr=48000; S=json.load(open('sub.json')); C=[s[0] for s in S[1:]]; T=28.58; N=int(T*sr)
rng=np.random.default_rng(3); hz=lambda m:440*2**((m-69)/12); lpf=lambda x,a: lfilter([a],[1,a-1],x)
M=np.zeros(N); X=np.zeros(N)
def note(buf,f,t0,dur,amp,kind='piano'):
    i0=int(t0*sr); n=min(int(dur*sr),N-i0)
    if n<=0 or i0<0: return
    tt=np.arange(n)/sr
    if kind=='piano': env=np.exp(-tt*2.2)*np.minimum(1,tt/0.005); s=sum(np.sin(2*np.pi*f*h*tt)*a for h,a in ((1,1),(2,0.4),(3,0.15)))
    else: env=np.minimum(1,tt/0.9)*np.clip((dur-tt)/0.8,0,1); vib=1+0.004*np.sin(2*np.pi*5*tt); s=sum(np.sin(2*np.pi*f*d*vib*tt+ph) for d,ph in ((1,0),(1.003,1),(0.997,2)))/3
    buf[i0:i0+n]+=s*env*amp
CUT=C[4]; prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]; mel=[76,74,72,71,72,69,67,69]
bt=0.5; t0=0; i=0
while t0<CUT:
    r,ch=prog[(i//2)%4]
    if i%2==0: note(M,hz(r-12),t0,4*bt,0.12,'str'); note(M,hz(r),t0,4*bt,0.05,'str')
    for j,m in enumerate([ch[0],ch[1],ch[2],ch[1]]):
        if t0+j*bt<CUT: note(M,hz(m),t0+j*bt,bt*1.6,0.05)
    if i>=2 and t0<CUT: note(M,hz(mel[i%8]),t0,bt*3,0.07)
    t0+=4*bt*0.5*2; i+=1
k=int(CUT*sr); fd=int(0.3*sr); M[k-fd:k]*=np.linspace(1,0,fd); M[k:]=0
note(M,hz(33),CUT,T-CUT,0.16,'str'); note(M,hz(40),CUT+0.6,T-CUT-0.6,0.06,'str')
M=lpf(M,0.5)
# wind at mother's door
i0,i1=int(C[0]*sr),int(C[0]*sr+1); n=i1-i0; e=np.minimum(1,np.arange(n)/(0.5*sr))*np.clip((n-np.arange(n))/(0.5*sr),0,1)
X[i0:i1]+=lpf(rng.standard_normal(n),0.03)*e*1.2
# sanayi clangs
def clang(t,a=0.35):
    i=int(t*sr); n=int(0.6*sr); tt=np.arange(n)/sr
    if i+n<N: X[i:i+n]+=sum(np.sin(2*np.pi*f*tt) for f in (1210,1790,2630))/3*np.exp(-tt*9)*a
for t in np.arange(0.3,C[4],1.1): clang(t+rng.uniform(-0.1,0.1),0.15)
for t in (C[5]+0.3,C[5]+1.6,C[5]+2.9): clang(t,0.3)
# heartbeat at the end
for j in range(6):
    for d,a in ((0,0.5),(0.28,0.35)):
        i=int((C[5]+0.2+j*0.8+d)*sr); n=int(0.15*sr); tt=np.arange(n)/sr
        if i+n<N: X[i:i+n]+=np.sin(2*np.pi*55*tt)*np.exp(-tt*25)*a
w=wave.open('voice_tight.wav'); V=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; V=np.pad(V,(0,max(0,N-len(V))))[:N]
mix=V+M*0.6+X*0.35; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
