import numpy as np,json,wave,subprocess,re
from scipy.signal import lfilter,butter,fftconvolve,sosfilt
sr=48000;TM=json.load(open('timings.json'));D=TM['duration'];N=int(D*sr);rg=np.random.default_rng(7)
S=lambda i:TM['sentences'][i-1]['start'];E=lambda i:TM['sentences'][i-1]['end']
M=np.zeros((N+sr*8,2));X=np.zeros((N+sr*8,2))
def put(B,t,x,g=1,p=0):
    i=int(max(0,t)*sr);n=min(len(x),len(B)-i)
    if n<=0:return
    B[i:i+n,0]+=x[:n]*g*np.sqrt((1-p)/2)*1.41;B[i:i+n,1]+=x[:n]*g*np.sqrt((1+p)/2)*1.41
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
lp=lambda x,a,o=2:sosfilt(butter(o,a,'low',fs=sr,output='sos'),x)
def env(n,a,r):
    e=np.ones(n);A=min(int(a*sr),n);Rr=min(int(r*sr),n);e[:A]=np.sin(np.linspace(0,np.pi/2,A))**2;e[n-Rr:]*=np.cos(np.linspace(0,np.pi/2,Rr))**2;return e
# D hicaz: D Eb F# G A Bb C
H=[0,1,4,5,7,8,10];hz=lambda d,base=146.83:base*2**((H[d%7]+12*(d//7))/12)
cs={}
def santur(f,d=2.6):
    k=(round(f,1),d)
    if k in cs:return cs[k]
    n=int(d*sr);t=np.arange(n)/sr;x=np.zeros(n)
    for dt in(-.7,0,.8):
        for h in range(1,9):
            fh=f*h*(1+.00035*h*h)*2**(dt/1200*3)
            if fh<15000:x+=np.sin(2*np.pi*fh*t+rg.random()*6)*np.exp(-t*(1.5+.85*h))/h**1.15
    x+=bp(rg.standard_normal(n),1800,5200)*np.exp(-t*160)*.6
    x*=np.minimum(1,t/.0015);cs[k]=x/abs(x).max();return cs[k]
def ney(f,d,v=.9,sl=0):
    n=int(d*sr);t=np.arange(n)/sr;vb=np.clip((t-.35)/.5,0,1)*.0085*np.sin(2*np.pi*4.9*t);fr=f*(1+vb)*2**(-sl*np.exp(-t*9)/12);ph=2*np.pi*np.cumsum(fr)/sr
    x=np.sin(ph)+.42*np.sin(2*ph+.4)+.16*np.sin(3*ph)+.05*np.sin(4*ph);br=bp(rg.standard_normal(n),f*.9,min(f*5,9000))*.55
    return (x*(1+.05*np.sin(2*np.pi*4.9*t))+br*.5)*env(n,.12,.28)*v*.45
def pad(fs,d,br=1100,a=1.6,r=2.2):
    n=int(d*sr);t=np.arange(n)/sr;x=np.zeros(n)
    for f in fs:
        for dt in(-6,-2,3,7):
            ph=f*2**(dt/1200)*t+rg.random();x+=2*(ph%1)-1
    x=lp(x,br,2)+.4*bp(x,600,1000);return x/len(fs)/4*env(n,a,r)
def daf(k):
    if k in cs:return cs[k]
    n=int(.7*sr);t=np.arange(n)/sr
    if k=='D':x=np.sin(2*np.pi*(72*t+9*(1-np.exp(-t*30))/30*6))*np.exp(-t*8)+.25*bp(rg.standard_normal(n),180,900)*np.exp(-t*30)
    else:x=bp(rg.standard_normal(n),900,3800)*np.exp(-t*(34 if k=='T' else 60))*.7+.25*np.sin(2*np.pi*240*t)*np.exp(-t*30)
    x+=bp(rg.standard_normal(n),5000,11000)*np.exp(-t*12)*.10*(k!='k');cs[k]=x/abs(x).max();return cs[k]
def boom(d=3.2):
    n=int(d*sr);t=np.arange(n)/sr;return (np.sin(2*np.pi*(38*t+30*(1-np.exp(-t*9))/9))*np.exp(-t*1.7)+.3*lp(rg.standard_normal(n),300)*np.exp(-t*5))
def tune(t0,t1,seq,bt,g=.2,oc=0,fn='s',p=.15):
    t=t0;i=0
    while t<t1-.1:
        d,l=seq[i%len(seq)]
        if d is not None:
            if fn=='s':
                x=santur(hz(d+7*oc,293.66));put(M,t+rg.normal(0,.004),x,g*(.85+.3*rg.random()),p*np.sin(i))
                if l>=1.5:
                    for q in range(int(l*bt/.11)):put(M,t+.11*q,santur(hz(d+7*oc,293.66),1.2),g*.28*(1-q*.03 if q<25 else .2),-p)
            else:
                dd=min(l*bt*1.04,t1-t)
                if dd>.2:put(M,t,ney(hz(d+7*oc,293.66),dd,1,sl=1 if i%3==0 else 0),g,-.12)
        t+=l*bt;i+=1
def rhythm(t0,t1,pat,bt,g=.3):
    t=t0;i=0
    while t<t1:
        c=pat[i%len(pat)]
        if c!='.':put(M,t+rg.normal(0,.003),daf(c),g*(1 if c=='D' else .55)*(.9+.2*rg.random()),.1)
        t+=bt;i+=1
def P(t0,t1,ds,g=.3,br=900,base=73.42,a=1.6,r=2.0):put(M,t0,pad([hz(d,base) for d in ds],t1-t0+r*.7,br,a,r),g)
theme=[(0,1),(2,.5),(3,.5),(4,1.5),(3,.5),(4,.5),(5,.5),(4,2),(3,.5),(2,.5),(3,1),(1,1),(0,2)]
soft=[(4,1.5),(3,.5),(2,1),(1,1),(2,1),(0,2),(None,1)]
light=[(0,.5),(2,.5),(4,.5),(2,.5),(3,.5),(5,.5),(4,1),(2,.5),(3,.5),(4,.5),(7,.5),(5,.5),(4,.5),(3,1)]
w=S(32)-.15
P(0,18,[0,4,7],.34,700);tune(1.0,9,soft,.75,.16,0,'n');tune(9.1,15,[(0,1),(4,1),(5,1),(7,1.5)],.6,.13)
put(M,S(4)+1.6,boom(),.35);put(M,17.9,boom(),.5);P(17.4,23,[0,4,7,9],.5,1500,a=.6);tune(18.0,22.6,theme,.34,.2);rhythm(18.0,22.5,'D..TD.TkD.TkD.TT',.17,.36)
P(22.7,29,[0,4,7],.4,1300,a=.5);rhythm(22.9,28.4,'D.kTD.T.D.kTDkTk',.165,.40);tune(23,28.4,theme,.33,.19)
P(28.6,45,[0,3,7],.32,650);tune(29.2,33,soft,.7,.17,0,'n');tune(33.4,37.4,[(7,.5),(9,.5),(11,1),(None,1)],.42,.14);tune(38,45,[(4,1),(None,1),(3,1),(None,1),(2,1),(None,1),(0,1),(None,1)],.42,.13)
P(45,57.6,[0,4,9],.32,1000);tune(45.4,54,light,.55,.10);tune(54.2,57.5,[(4,.5),(5,.5),(7,1),(9,.5),(7,1.5)],.45,.17)
P(57.5,70,[0,1,7],.42,520);[put(M,t,daf('D'),.36) for t in np.sort(np.r_[np.arange(58,69.6,1.05),np.arange(58.24,69.6,1.05)])];tune(62,69,[(1,1.5),(0,1.5)],.8,.12,0,'n')
rhythm(70,78,'D.kD.kD.kDTk',.13,.34);P(70,82,[0,3,7],.42,900);tune(70.3,82,theme,.52,.17,0,'n')
P(82,89.2,[0,3],.3,500);tune(82.4,88.6,[(4,2),(3,1),(1,1),(0,2.5)],.75,.2,0,'n')
P(88.6,w+.1,[0,1],.55,420,a=2.5,r=.2);n=int(3.4*sr);t=np.arange(n)/sr;put(X,w-3.4,bp(rg.standard_normal(n),300,2500)*(t/3.4)**3,.5)
for k,tt in enumerate(np.cumsum(np.linspace(.42,.10,13))+w-3.5):
    if tt<w-.05:put(M,tt,daf('D'),.18+.02*k)
put(M,w,boom(4),.95);P(w,w+6,[0,4,7,11,14],.85,2600,a=.12,r=2.5);tune(w+.1,w+3.5,[(7,.5),(9,.5),(11,.5),(14,1.5)],.36,.26)
rhythm(w+.3,102.5,'D..kT.k.D.TkT.kk',.19,.34);P(96,107.5,[0,4,7],.4,1300);tune(96.2,102.6,theme,.42,.19)
tune(103,107.4,light,.44,.14);tune(107.5,115.3,soft,.82,.2,0,'n');P(107.4,119,[0,3,5,9],.42,1000);tune(112,118.6,[(0,1),(4,1),(7,1),(4,1)],.6,.10)
P(119,131.4,[0,4,7],.4,1500);rhythm(119.4,131.3,'D.TkD.T.DkT.D.Tk',.18,.32);tune(119.4,131.3,light+theme,.38,.18)
rhythm(131.4,135.6,'DkTkDkTk',.14,.26);tune(131.4,135.6,[(4,.5),(3,.5),(4,.5),(5,.5)],.3,.15);P(131.4,136.4,[0,3,7],.35,900)
P(136.2,148.2,[0,4,8,11],.5,1700);tune(136.8,148,[(7,1),(11,1),(9,1),(14,1),(None,1)],.4,.09,0);tune(138.6,141.3,[(4,2),(5,2)],.7,.16,0,'n')
put(M,S(51)-.35,boom(2),.7);rhythm(S(52)-.3,S(53)-.8,'DkkDkkDkkTkT',.115,.42);P(S(52)-.4,154.5,[0,4,7],.45,1400,a=.4);tune(S(52)-.2,S(53)-.7,theme,.3,.2)
P(153.4,171.6,[0,3,7],.36,800);tune(158.6,171.2,[(0,1),(2,1),(3,1),(4,3),(5,1),(4,1),(3,1),(2,1),(1,1.5),(0,2.5)],.78,.21,0,'n')
P(171.6,190.6,[0,3,5,9],.36,1000);tune(172,183,soft,.62,.13);tune(S(61),190.4,[(7,1),(5,.5),(4,1.5),(3,.5),(4,1),(2,1),(0,2)],.72,.19,0,'n')
P(190.5,206.6,[0,4,7],.42,1300);put(M,191.4,boom(),.35);tune(191,206,theme,.7,.17);tune(200,206,[(4,2),(5,1),(7,3)],.7,.17,0,'n')
put(M,206.8,boom(),.55);P(206.6,211.2,[0,4,7,11],.7,2200,a=.3);tune(206.8,211,[(0,.5),(2,.5),(4,.5),(7,1.5),(9,.5),(11,2)],.36,.24);rhythm(206.8,210.8,'D..TD.Tk',.2,.36)
P(211.2,218,[0,1,7],.38,600);tune(211.8,217.6,[(4,1.5),(3,1),(1,1),(0,2)],.75,.18,0,'n')
P(217.6,223,[0,4,7],.6,1200,a=1);rhythm(217.8,222.9,'D..DD.TkD..DDTTT',.16,.42);put(M,S(72)+.1,boom(4),.85);tune(S(72),223,theme,.3,.22)
P(223,D-1,[0,4,9,11],.42,1500);tune(223.4,D-3,light,.55,.14);tune(224,D-3,soft,.78,.15,0,'n');put(M,E(73)+.55,boom(4),.7)
# yankı
ir=rg.standard_normal((int(2.6*sr),2))*np.exp(-np.arange(int(2.6*sr))/sr*2.6)[:,None];ir=np.stack([bp(ir[:,k],200,6000) for k in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
M=M+.30*np.stack([fftconvolve(M[:,k],ir[:,k])[:len(M)] for k in(0,1)],1)
# efektler
def wind(a,b,g,lo=250,hi=900):
    n=int((b-a)*sr);t=np.arange(n)/sr;x=bp(rg.standard_normal(n),lo,hi)*(.6+.4*np.sin(2*np.pi*.21*t+1)*np.sin(2*np.pi*.13*t));put(X,a,x*env(n,1.2,1.2),g)
def whoosh(t,d=.9,g=.5,c=700):
    n=int(d*sr);u=np.arange(n)/n;put(X,t,bp(rg.standard_normal(n),c*.5,c*2.4)*np.sin(np.pi*u)**2.2,g)
for a,b in((0,22.6),(70,92.6),(96,119),(153,171.5),(191,206)):wind(a,b,.34)
def hoof(a,b,st,g):
    t=a
    while t<b:
        for o in(0,.09,.2):
            n=int(.09*sr);q=np.arange(n)/sr;put(X,t+o,(np.sin(2*np.pi*150*q)*np.exp(-q*60)+.5*bp(rg.standard_normal(n),500,1800)*np.exp(-q*70)),g*rg.uniform(.7,1))
        t+=st
hoof(4.9,6.2,.55,.35);hoof(70.1,72.5,.42,.6);hoof(78.6,81.7,.6,.4);hoof(150.3,153,.36,.75)
sc=open('sc.js').read()
for m in re.finditer(r"^\[(\d+),(-?[\d.]+),'(\w?)'",sc,re.M):
    if int(m[1]) and m[3] in'wk' and m[3]:whoosh(S(int(m[1]))+float(m[2])-.5,1.0,.75,600)
for a,b,st,g in((18.2,22,.98,.3),(w,96,1.0,.6),(96.4,102.3,.95,.45),(190.5,193.5,.7,.5)):
    t=a
    while t<b:whoosh(t,.55,g,260);t+=st
def crack(a,b,g):
    n=int((b-a)*sr);x=np.zeros(n);k=rg.integers(0,n-900,int((b-a)*26));
    for q in k:x[q:q+700]+=rg.standard_normal(700)*np.exp(-np.arange(700)/70)*rg.uniform(.2,1)
    x=bp(x,900,7000)+.5*lp(rg.standard_normal(n),220);put(X,a,x*env(n,.6,.6),g)
crack(S(61)+2.4,S(62)-.2,.35);crack(217.7,223.2,.6)
for i in range(9):put(X,127+i*.52,santur(1320*(1+.12*(i%3)),.9),.10,.3*(-1)**i)
for i in range(3):put(X,S(18)+.3+i*.12,santur(1174*[1,1.26,1.5][i],1.4),.12)
for i in range(7):put(X,S(12)+i*(E(13)-S(12))/7,santur(880*(1+.0),1.),.13)
# karışım
def dec(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
V=dec('voice.mp3');V=np.pad(V,(0,max(0,N-len(V))))[:N];M=M[:N];X=X[:N]
act=abs(V)>.02*abs(V).max();rms=lambda x:np.sqrt(np.mean(x**2))
e=np.convolve(abs(V),np.ones(480)/480,'same')[::480]
o=np.zeros(len(e));c=0
for i,v in enumerate(e):c=v if v>c else c*.982;o[i]=c
o=np.convolve(o,np.ones(9)/9,'same');o=np.clip(o/np.percentile(e[e>.01],85),0,1)**.6;en=np.interp(np.arange(N),np.arange(len(o))*480,o)
vr=rms(V[act]);M=np.tanh(M/rms(M)*.28)/.28;g=vr*10**(-4/20)*10**(-8.5*en/20);Mx=M*g[:,None]
Xs=X/rms(X)*vr*10**(-17/20);l=.55*abs(V).max();Xs=np.tanh(Xs/l)*l
Y=V[:,None]+Mx+Xs;Y*=np.clip((D-np.arange(N)/sr)/1.4,0,1)[:,None];Y/=abs(Y).max()/.95
print('müzik-ses farkı konuşurken dB',20*np.log10(rms(Mx.mean(1)[act])/vr),'efekt',20*np.log10(rms(Xs.mean(1)[act])/vr))
with wave.open('mix.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(sr);f.writeframes((Y*32767).astype(np.int16).tobytes())
