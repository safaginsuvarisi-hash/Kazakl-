import json, subprocess, wave, numpy as np
from scipy.signal import lfilter
sr=48000; TL=json.load(open('TL.json')); T=TL['total']; N=int(T*sr)
place=json.load(open('place.json'))
subprocess.run('ffmpeg -loglevel error -y -i voice.mp3 -ar 48000 -ac 1 work/v.wav',shell=True)
w=wave.open('work/v.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
V=np.zeros(N)
for x,ps,pe in place:
    seg=a[int(ps*sr):int(pe*sr)]; i=int((x-0.05)*sr); V[i:i+len(seg)]+=seg[:max(0,N-i)]
rng=np.random.default_rng(9); hz=lambda m:440*2**((m-69)/12); lp=lambda x,c: lfilter([c],[1,c-1],x)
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
# tension: drop music during reading of the paper (12,5..13 end) to low drone
a0=int(TL['12']['sents'][5]*sr); M[a0:]*=np.linspace(1,0.15,N-a0)**0.5
note(hz(38),TL['12']['sents'][5],T-TL['12']['sents'][5],0.12,'str'); note(hz(44),TL['13']['t0'],T-TL['13']['t0'],0.07,'str')
M[-int(4*sr):]*=np.linspace(1,0,int(4*sr))
X=np.zeros(N)
out=[('01',3,'01',6),('00',3,'00',4),('02',3,'02',4),('05',0,'05',1),('06',0,'06',3),('07',5,'07',6),('08',2,'08',6),('09',0,'09',8),('10',0,'10',1),('11',0,'11',2)]
wenv=np.zeros(N)
def tt_(k,i): s=TL[k]['sents']; return s[i] if i<len(s) else TL[k]['end']
for k1,i1,k2,i2 in out: wenv[int(tt_(k1,i1)*sr):int(tt_(k2,i2)*sr)]=1
wenv[int(TL['00']['end']*sr):int(TL['01']['t0']*sr)]=1; wenv[int(TL['14']['t0']*sr):]=1
wenv=lp(wenv,0.00008); X+=lp(rng.standard_normal(N),0.01)*wenv*0.5
cr=np.zeros(N)
for _ in range(1300):
    p=rng.integers(0,N-2000); L=rng.integers(200,1200); cr[p:p+L]+=rng.standard_normal(L)*np.exp(-np.arange(L)/180)*rng.uniform(0.05,0.25)
X+=cr*(1-wenv)*0.25
def hit(t,f0,dec,amp,noise=0.1):
    i=int(t*sr); L=int(0.3*sr); tt=np.arange(L)/sr; X[i:i+L]+=(np.sin(2*np.pi*f0*tt)+lp(rng.standard_normal(L),noise))*np.exp(-tt*dec)*amp
# bolt slide (01,6)
t=tt_('01',6)+1.2; i=int(t*sr); L=int(0.35*sr); X[i:i+L]+=lp(rng.standard_normal(L),0.3)*np.linspace(1,0.2,L)*0.6; hit(t+0.35,180,30,0.8,0.3)
# knocks at muhtar door
for j in range(3): hit(tt_('05',0)+0.4+j*0.35,110,25,0.8)
# sandik lock click (05,3)
hit(tt_('05',3)+2.9,900,60,0.4,0.5)
# ink pad open (10,6)
hit(tt_('10',6)+0.3,600,50,0.3,0.4)
# fall in snow (11,1)
hit(tt_('11',1)+0.5,60,12,1.0,0.05)
# heartbeat under kuma's last words (13,2..end)
hb=tt_('13',2)
while hb<TL['13']['end']+1.5:
    hit(hb,50,20,1.0,0.02); hit(hb+0.22,50,22,0.7,0.02); hb+=0.9
env=np.abs(V); env=lp(env,0.0005); duck=1-0.35*np.clip(env*12,0,1)
mix=V+M*0.45*duck+X*0.22; mix/=max(1,np.abs(mix).max()/0.95)
o=wave.open('work/mix_raw.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close(); print('ok')
