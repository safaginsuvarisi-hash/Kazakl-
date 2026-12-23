# def (bendir) + mırıltı; enstrüman melodisi yok. Efektler sahneye bağlı.
import json,numpy as np,subprocess,wave
from scipy.signal import butter,sosfilt
SR=48000;T=json.load(open('timings.json'));S=T['sentences'];D=T['duration'];N=int(D*SR)
B=lambda n:S[n-1]['start'];E=lambda n:S[n-1]['end'];rg=np.random.default_rng(4)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,a:sosfilt(butter(2,a,fs=SR,output='sos'),x)
t_=lambda d:np.arange(int(d*SR))/SR
def add(buf,x,t,g=1):
    i=int(t*SR)
    if i<0 or i>=len(buf):return
    x=x[:len(buf)-i];buf[i:i+len(x)]+=x*g
mus=np.zeros(N);sfx=np.zeros(N)
def dum(d=.5):t=t_(d);return np.sin(2*np.pi*(78*t+14*(1-np.exp(-t*18))/18*2))*np.exp(-t*8)+bp(rg.normal(size=len(t)),200,900)*np.exp(-t*45)*.5
def tek(d=.2):t=t_(d);return bp(rg.normal(size=len(t)),1400,5200)*np.exp(-t*32)*.9+np.sin(2*np.pi*310*t)*np.exp(-t*30)*.35
def hum(f,d,v='u'):
    t=t_(d);vib=1+.006*np.sin(2*np.pi*4.8*t)*np.clip(t*1.5,0,1);o=np.zeros(len(t))
    for det in(-.004,0,.0045):
        ph=2*np.pi*np.cumsum(f*(1+det)*vib)/SR
        for k in range(1,9):
            fr=f*k;a=1/k**1.3*(np.exp(-((fr-380)/220)**2)+.35*np.exp(-((fr-900)/260)**2)+.12);o+=a*np.sin(k*ph+det*900*k)
    env=np.clip(t/.18,0,1)*np.clip((d-t)/.3,0,1);return o*env
n=lambda m:440*2**((m-69)/12)
bpm=92;b=60/bpm
def seg(a,z,mel,drum=1,dr=1):
    k=0;t=a
    while t<z-.1:
        if drum:
            for q,f in((0,dum),(1,tek),(1.5,tek),(2,dum),(3,tek)):
                if t+q*b<z:add(mus,f(),t+q*b,(.9 if f is dum else .4)*drum)
        t+=4*b
    t=a;i=0
    while t<z-.3:
        m,l=mel[i%len(mel)];d=min(l*b,z-t)
        if m and d>.4:add(mus,hum(n(m),d*1.05),t,.32);add(mus,hum(n(m-12),d*1.05),t,.2)
        t+=l*b;i+=1
    if dr:
        t=a
        while t<z:d=min(8*b,z-t);add(mus,hum(n(50),d+.3),t,.16);add(mus,hum(n(57),d+.3),t,.12);t+=8*b
happy=[(62,1),(66,1),(69,2),(67,1),(66,1),(64,2),(66,1),(67,1),(69,2),(66,1),(64,1),(62,2)]
calm=[(62,4),(65,4),(64,4),(57,4),(62,4),(65,2),(67,2),(69,4),(62,4)]
seg(.1,B(5)-.1,happy,.8);seg(B(6)-.1,B(9)-.1,happy,1);seg(B(9),B(13)-.2,calm,0);seg(B(13)-.1,B(15)-.1,happy,.7)
seg(E(15)-.3,B(18)-.1,happy,.9);seg(B(18)+.8,B(21)-.35,happy,1.1);seg(B(21)-.35,B(24)-.15,calm,.18);seg(B(24)-.1,D-.4,happy,.9)
# efektler
def noise(d,a,z):return bp(rg.normal(size=int(d*SR)),a,z)
def pop(f0,f1,d=.12):t=t_(d);f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)
def drip():return pop(500+rg.random()*300,1300+rg.random()*500,.07)
def pour(d):
    x=noise(d,500,3500)*.35;t=t_(d)
    x=x*np.clip(t/.1,0,1)*np.clip((d-t)/.2,0,1)
    for q in np.arange(0,d-.1,.05):add(x,drip(),q+rg.random()*.03,.3)
    return x
def chime(m=84):
    o=np.zeros(int(1.3*SR))
    for i,k in enumerate((0,4,7,12)):t=t_(1.0);add(o,np.sin(2*np.pi*n(m+k)*t)*np.exp(-t*5)+.3*np.sin(2*np.pi*n(m+k)*2.76*t)*np.exp(-t*11),i*.07,.35)
    return o
def splash(d=.7):t=t_(d);return noise(d,300,4000)*np.exp(-t*7)*np.clip(t/.01,0,1)
def step():t=t_(.12);return noise(.12,600,3500)*np.sin(np.pi*t/.12)**2
def thud():t=t_(.16);return np.sin(2*np.pi*120*t)*np.exp(-t*28)+noise(.16,300,1500)*np.exp(-t*40)*.6
def pant():
    t=t_(.13);return noise(.13,900,2600)*np.sin(np.pi*t/.13)
def lap():return pop(420,900,.06)+.5*noise(.06,1200,4000)*np.sin(np.pi*t_(.06)/.06)
def bark():
    t=t_(.17);f=520+260*np.sin(np.pi*t/.17);ph=2*np.pi*np.cumsum(f)/SR;return (sum(np.sin(k*ph)/k for k in range(1,7))+noise(.17,500,2500)*.8)*np.sin(np.pi*t/.17)**.6
def rep(f,a,z,st,g):
    q=a
    while q<z:add(sfx,f(),q+rg.random()*.012,g*(.85+.3*rg.random()));q+=st
def whoosh(d=.45):
    t=t_(d);return noise(d,250,1800)*np.sin(np.pi*t/d)**2
add(sfx,chime(79),.2,.5);add(sfx,pour(B(2)-B(1)-.05),B(1)-.05,.8);add(sfx,pop(300,900,.16),B(2)+.05,.8);add(sfx,bark(),B(2)+.35,.4)
rep(step,B(3),B(4),.263,.55);rep(step,B(4),B(5)-.1,.263,.2);add(sfx,whoosh(),B(4)-.25,.6)
add(sfx,noise(.3,700,3000)*np.exp(-t_(.3)*9),B(5)+1.1,.8);add(sfx,chime(86),B(6)-.05,.7);add(sfx,thud(),B(6)+.38,.6);add(sfx,thud(),B(6)+.85,.6)
rep(thud,B(7)+.1,B(7)+1.45,.27,.55);add(sfx,splash(),B(7)+1.55,.8);rep(lambda:pop(260,420,.13),B(7)+1.9,B(8)-.2,.42,.8);add(sfx,chime(84),B(8)+.1,.6)
add(sfx,pop(250,700,.2),B(9)+.1,.5);rep(pant,B(9)+1,B(11)-.1,.24,.4);rep(lap,B(11)+.35,B(12)-.2,.26,.6)
add(sfx,pop(300,800,.2),B(12)+.5,.6);rep(pant,B(12)+1.1,B(13)-.2,.26,.28)
add(sfx,pop(700,300,.14),B(13),.6);add(sfx,thud(),B(13)+.5,.7);add(sfx,pop(700,300,.14),B(14),.6);add(sfx,thud(),B(14)+.5,.7);add(sfx,chime(88),E(15)-.35,.8)
rep(thud,B(16),B(16)+1.1,.25,.5);add(sfx,splash(),B(16)+1.2,.8);add(sfx,pour(.9),B(16)+1.9,.5);add(sfx,pop(300,560,.2),B(17)+.2,.6);add(sfx,pop(560,300,.22),B(17)+1.1,.6)
add(sfx,pop(200,900,.2),B(18)+.75,.6);add(sfx,thud(),B(18)+.95,.8);L=(B(20)-B(19)-.1)/3
for i in range(3):add(sfx,whoosh(.35),B(19)-.1+i*L,.6);add(sfx,thud(),B(19)+.1+i*L,.9)
rep(drip,B(18)+1,B(20)-.1,.3,.3);rep(lap,B(20)+.1,B(21)-.6,.2,.6);add(sfx,bark(),E(20)+.15,.35)
add(sfx,chime(84),B(21)+.6,.4);add(sfx,chime(88),B(22)+.1,.5)
for i in range(3):add(sfx,pop(300+i*120,700+i*150,.15),B(23)+.1+i*.35,.5)
add(sfx,pop(400,900,.2),B(23)+.95,.5);add(sfx,chime(86),B(24)-.05,.8)
for q in np.arange(B(24)+.7,B(26)-.4,.8):
    for j in range(3):add(sfx,pop(2600+rg.random()*600,3400,.06),q+j*.09,.16)
rep(step,B(26),B(27)-.1,.263,.4);add(sfx,bark(),B(26)+.5,.3);rep(drip,B(27),E(27),.45,.4);add(sfx,chime(84),E(27)+.2,.7)
def rev(x,g):
    ir=rg.normal(size=int(.9*SR))*np.exp(-t_(.9)*6);ir=lp(ir,4000);ir/=np.sqrt((ir**2).sum());from scipy.signal import fftconvolve;return x+g*fftconvolve(x,ir)[:len(x)]
mus=lp(rev(mus,.35),6500);sfx=rev(sfx,.12)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
v=np.pad(v,(0,max(0,N-len(v))))[:N]
def grms(x):w=SR//10;r=np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1));return np.sqrt((r[r>r.max()*.1]**2).mean())
gv=grms(v);mus*=gv*10**(-14/20)/grms(mus);sfx*=gv*10**(-7/20)/grms(sfx);cap=.6*np.abs(v).max();sfx=np.tanh(sfx/cap)*cap
f=np.clip(np.minimum(t_(D)/.2,(D-t_(D))/.8),0,1)[:N];mix=v+(mus+sfx)*np.pad(f,(0,N-len(f)))
mix/=np.abs(mix).max()*1.05
with wave.open('mix.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
subprocess.run("ffmpeg -v error -y -i mix.wav -af 'loudnorm=I=-14:TP=-1.2:LRA=11' -ar 48000 -ac 2 final.wav",shell=True,check=True);print('ok',D)
