import json, subprocess, wave, numpy as np
from scipy.signal import lfilter
sr=48000; T=362.88; N=int(T*sr)
t=json.load(open('timings.json'))['sentences']
TL=json.loads(open('anim.js').read().split('const TL = ')[1].split(';\n')[0].rstrip(';'))
keys=[k for k in TL if k!='total']; starts=[x for k in keys for x in TL[k]['sents']]
assert len(starts)==len(t)
subprocess.run('ffmpeg -loglevel error -y -i voice.mp3 -ar 48000 -ac 1 work/v.wav',shell=True)
w=wave.open('work/v.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
V=np.zeros(N)
for s,st in zip(t,starts):
    seg=a[int((s['start']-0.05)*sr):int((s['end']+0.12)*sr)]
    i=int((st-0.05)*sr); V[i:i+len(seg)]+=seg[:max(0,N-i)]
rng=np.random.default_rng(6); hz=lambda m:440*2**((m-69)/12)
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
chords=[(57,[57,60,64]),(53,[53,57,60]),(48,[48,52,55]),(55,[55,59,62]),(57,[57,60,64]),(50,[50,53,57]),(53,[53,57,60]),(52,[52,56,59])]
mel=[76,74,72,71,72,69,67,64,72,74,76,72,71,69,68,69]
cd=3.2; t0=0; ci=0
while t0<T-2:
    root,ch=chords[ci%8]
    note(hz(root-12),t0,cd+0.8,0.08,'str')
    for m in ch: note(hz(m),t0,cd+0.8,0.03,'str')
    for j,m in enumerate([ch[0],ch[2],ch[1],ch[2]]): note(hz(m),t0+j*cd/4,2.5,0.045)
    if ci%2==1: note(hz(mel[ci%16]),t0,3.0,0.06); note(hz(mel[(ci+1)%16]),t0+cd/2,3.0,0.05)
    t0+=cd; ci+=1
M[-int(4*sr):]*=np.linspace(1,0,int(4*sr))
X=np.zeros(N)
lp=lambda x,c: lfilter([c],[1,c-1],x)
# fire crackle under room scenes; wind under outdoor ones (by section)
outdoor={'a':(TL['01']['sents'][6],TL['01']['end']),'b':(TL['02']['t0'],TL['02']['sents'][2]),'c':(TL['04']['t0'],TL['04']['sents'][2]),'d':(TL['10']['t0'],TL['10']['end']),'e':(TL['12']['sents'][1],TL['12']['sents'][4]),'title':(TL['00']['end'],TL['01']['t0']),'end':(TL['14']['t0'],T)}
wenv=np.zeros(N)
for a0,b0 in list(outdoor.values()): wenv[int(a0*sr):int(b0*sr)]=1
wenv=lp(wenv,0.00008); X+=lp(rng.standard_normal(N),0.01)*wenv*0.5
cr=np.zeros(N)
for _ in range(1500):
    p=rng.integers(0,N-2000); L=rng.integers(200,1200); cr[p:p+L]+=rng.standard_normal(L)*np.exp(-np.arange(L)/180)*rng.uniform(0.05,0.25)
X+=cr*(1-wenv)*0.25
# door knocks at dawn (13)
for kf in (8,20,32):
    i=int((TL['13']['sents'][0]+kf/30)*sr); L=int(0.2*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*95*tt)+lp(rng.standard_normal(L),0.1))*np.exp(-tt*22)*1.0
# stick hit (05,1)
i=int((TL['05']['sents'][1]+0.2)*sr); L=int(0.3*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*70*tt)+lp(rng.standard_normal(L),0.08))*np.exp(-tt*16)*1.0
# duck music under voice a little
env=np.abs(V); env=lp(env,0.0005); duck=1-0.35*np.clip(env*12,0,1)
mix=V*1.0+M*0.45*duck+X*0.22
mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
