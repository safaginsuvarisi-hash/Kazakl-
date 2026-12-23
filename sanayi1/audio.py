import json, subprocess, wave, numpy as np
from scipy.signal import lfilter
sr=48000; TL=json.load(open('TL.json')); T=TL['total']; N=int(T*sr)
place=json.load(open('place.json'))
subprocess.run('ffmpeg -loglevel error -y -i voice.mp3 -ar 48000 -ac 1 work/v.wav',shell=True)
w=wave.open('work/v.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
V=np.zeros(N)
for x,ps,pe in place:
    seg=a[int(ps*sr):int(pe*sr)]; i=int((x-0.05)*sr); V[i:i+len(seg)]+=seg[:max(0,N-i)]
rng=np.random.default_rng(11); hz=lambda m:440*2**((m-69)/12); lp=lambda x,c: lfilter([c],[1,c-1],x)
def tt_(k,i): s=TL[k]['sents']; return s[i] if i<len(s) else TL[k]['end']
M=np.zeros(N)
def note(f,t0,dur,amp,kind='piano'):
    i0=int(t0*sr); n=min(int(dur*sr),N-i0)
    if n<=0: return
    tt=np.arange(n)/sr
    if kind=='piano': env=np.exp(-tt*1.8)*np.minimum(1,tt/0.006); s=sum(np.sin(2*np.pi*f*h*tt)*q for h,q in ((1,1),(2,0.4),(3,0.15)))
    else:
        env=np.minimum(1,tt/1.5)*np.clip(np.minimum(1,(dur-tt)/1.2),0,1); vib=1+0.003*np.sin(2*np.pi*4.5*tt)
        s=sum(np.sin(2*np.pi*f*d*vib*tt+ph) for d,ph in ((1,0),(1.003,1),(0.997,2)))/3
    M[i0:i0+n]+=s*env*amp
chords=[(50,[50,53,57]),(46,[46,50,53]),(53,[53,57,60]),(52,[52,55,59]),(50,[50,53,57]),(55,[55,58,62]),(57,[57,61,64]),(50,[50,53,57])]
mel=[74,72,69,67,69,65,64,62,69,72,74,72,70,69,67,69]
cd=3.4; t0=0; ci=0
while t0<T-2:
    root,ch=chords[ci%8]
    note(hz(root-12),t0,cd+0.8,0.08,'str')
    for m in ch: note(hz(m),t0,cd+0.8,0.028,'str')
    for j,m in enumerate([ch[0],ch[2],ch[1],ch[2]]): note(hz(m),t0+j*cd/4,2.5,0.042)
    if ci%2==1: note(hz(mel[ci%16]),t0,3.0,0.055); note(hz(mel[(ci+1)%16]),t0+cd/2,3.0,0.045)
    t0+=cd; ci+=1
gain=np.ones(N)
def seg(a,b,g,fade=1.0):
    i,j=int(a*sr),int(b*sr); gain[i:j]=g
seg(tt_('05',8),tt_('06',0),0.25); seg(tt_('05',12),tt_('05',13)+0.5,0.0); seg(tt_('09',5),T,0.6); seg(tt_('11',0),T,0.3)
gain=lp(gain,0.0003); M*=gain
note(hz(38),tt_('05',8),tt_('06',0)-tt_('05',8),0.1,'str'); note(hz(38),tt_('11',2),T-tt_('11',2),0.12,'str'); note(hz(45),tt_('11',3),T-tt_('11',3),0.06,'str')
M[-int(4*sr):]*=np.linspace(1,0,int(4*sr))
X=np.zeros(N)
# environments: day sanayi (clangs+compressor), night interior (fire, creaks)
day=np.zeros(N); day[int(TL['00']['t0']*sr):int(tt_('09',5)*sr)]=1; day[int(TL['11']['t0']*sr):]=1; day=lp(day,0.0002)
night=np.zeros(N); night[int(tt_('09',5)*sr):int(TL['11']['t0']*sr)]=1; night=lp(night,0.0002)
amb=lp(rng.standard_normal(N),0.02)*0.25
X+=amb*day
def clang(t,a=0.3,f0=1200):
    i=int(t*sr); n=int(0.7*sr); tt=np.arange(n)/sr
    if 0<=i and i+n<N: X[i:i+n]+=sum(np.sin(2*np.pi*f*tt) for f in (f0,f0*1.48,f0*2.17))/3*np.exp(-tt*8)*a
t=1.0
while t<T:
    if day[int(t*sr)]>0.5: clang(t,rng.uniform(0.03,0.08),rng.uniform(900,1500))
    t+=rng.uniform(1.2,3.5)
for j in range(8): clang(tt_('01',2)+j*0.55,0.25,1100)
def hiss(a,b,amp):
    i0,i1=int(a*sr),int(b*sr); n=i1-i0; e=np.minimum(1,np.arange(n)/(0.05*sr))*np.clip((n-np.arange(n))/(0.3*sr),0,1)
    X[i0:i1]+=(rng.standard_normal(n)-lp(rng.standard_normal(n),0.1))*e*amp
hiss(tt_('01',2)+1.5,tt_('01',2)+2.6,0.12); hiss(tt_('04',9)+0.3,tt_('04',9)+1.8,0.15)
def whoosh(t,d=0.5,amp=0.3):
    i=int(t*sr); n=int(d*sr); tt=np.arange(n)/sr; X[i:i+n]+=lp(rng.standard_normal(n),0.08)*np.sin(np.pi*tt/d)*amp
whoosh(0.35); whoosh(tt_('07',6)+0.1,0.8,0.25)
# oil gush
i=int((tt_('05',12)+0.15)*sr); n=int(2.0*sr); tt=np.arange(n)/sr; X[i:i+n]+=lp(rng.standard_normal(n),0.05)*np.exp(-tt*1.5)*0.9
for j in range(3): clang(tt_('05',9)+j*0.7,0.08,2400)
# barrel splash
i=int((tt_('07',6)+1.4)*sr); n=int(0.8*sr); tt=np.arange(n)/sr; X[i:i+n]+=lp(rng.standard_normal(n),0.1)*np.exp(-tt*5)*0.6
# night: fire crackle, roof creaks, mouse squeak, key
cr=np.zeros(N)
for _ in range(int(T*6)):
    p=rng.integers(0,N-2000); L=rng.integers(200,1200); cr[p:p+L]+=rng.standard_normal(L)*np.exp(-np.arange(L)/150)*rng.uniform(0.05,0.3)
X+=cr*night*0.5+lp(rng.standard_normal(N),0.004)*night*0.6
for t in np.arange(tt_('09',7),tt_('09',8)+3,1.7): clang(t,0.05,300)
for j in range(3):
    i=int((tt_('09',8)+0.8+j*0.25)*sr); n=int(0.08*sr); tt=np.arange(n)/sr
    if i+n<N: X[i:i+n]+=np.sin(2*np.pi*(3200+800*tt/0.08)*tt)*np.exp(-tt*30)*0.15
for d in (0,0.15,0.35): clang(tt_('10',7)+1.0+d,0.2,700+d*900)
clang(tt_('09',5)+0.8,0.3,500); clang(tt_('09',5)+1.0,0.25,800)
mix=V+M*0.5+X*0.6; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
