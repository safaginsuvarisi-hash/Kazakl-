import numpy as np,json,wave
from scipy.signal import butter,sosfilt
sr=48000;J=json.load(open('tim.json'));T=J['T'];N=int(T*sr);S=J['S'];rng=np.random.default_rng(3)
at=lambda i,k,f=0:S[i-1][k-1][0]+(S[i-1][k-1][1]-S[i-1][k-1][0])*f
hz=lambda m:440*2**((m-69)/12);M=np.zeros(N+sr*4);X=np.zeros(N+sr*4)
def put(B,t,x,a):
    i=max(0,int(t*sr));B[i:i+len(x)]+=x[:len(B)-i]*a
def pl(m,d=2.2):
    t=np.arange(int(d*sr))/sr;f=hz(m);return sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(1.6+h*.9)) for h,a in((1,1),(2,.35),(3,.14),(5,.04)))*np.minimum(1,t/.005)*np.minimum(1,(d-t)/.1)
def pad(m,d):
    t=np.arange(int(d*sr))/sr;e=np.minimum(1,t/1.2)*np.clip((d-t)/1.3,0,1);return sum(np.sin(2*np.pi*hz(m)*q*t+p)+.25*np.sin(4*np.pi*hz(m)*q*t) for q,p in((1,0),(1.003,1),(.997,2)))/3*e
pr=[(50,[62,66,69]),(47,[62,66,71]),(43,[62,67,71]),(45,[61,64,69])];me=[81,78,76,74,78,76,74,71,74,76,78,None,76,73,69,None]
t=0;i=0;B=3.2
mute=lambda x:at(14,1)-.2<x<at(15,1)
while t<T-1:
    r,c=pr[i%4];put(M,t,pad(r,B+1.2),.12);[put(M,t,pad(k,B+1.2),.045) for k in c]
    for j in range(8):
        x=t+j*B/8
        if x<T-1.5 and not mute(x):put(M,x,pl([c[0],c[1],c[2],c[1]][j%4]+(0 if j<4 else 12)),.055 if j%4 else .08)
    for j in range(2):
        q=me[(i*2+j)%16];x=t+j*B/2
        if q and x>5 and x<T-3 and not mute(x):put(M,x,pl(q,3),.075)
    t+=B;i+=1
put(M,T-3.2,pl(74,3.4),.12);put(M,T-3.2,pl(50,3.4),.12)
def tick(m,t,a=.2):put(X,t,pl(m,.9),a)
def wh(t,d,lo,hi,a):
    n=int(d*sr);x=sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(n))*np.sin(np.pi*np.arange(n)/n)**2;put(X,t,x/np.abs(x).max(),a)
tick(74,at(2,1,.16));tick(81,at(2,1,.16)+.18);wh(at(2,1,.55),1,500,2500,.06);tick(86,at(1,2,.62),.12)
wh(at(5,1)+.35,.85,600,3000,.08);tick(78,at(5,1)+1.2);tick(76,at(5,2)+.65);tick(81,at(5,2)+1.15);wh(at(6,1),.5,500,2200,.05)
for f,m in((.2,81),(.68,74)):wh(at(8,1,f)+.35,.45,400,1800,.04);tick(m,at(8,1,f)+.8,.28)
wh(at(10,1,.22),.5,900,4500,.09);wh(at(10,1)+1.1,1.2,300,1600,.06)
for k,m in((1,64),(2,62),(3,69)):tick(m,at(12,k,.5 if k==1 else .35)+.4,.26)
xs=sorted([-1.75+.25*k for k in range(23)]+[-2,4],key=lambda a:abs(a-1));sc=[62,64,66,69,71,74,76,78,81,83,86]
for i,x in enumerate(xs):
    if x not in(0,1,3):tick(sc[int(round(min(9.4,(x-1)**2)))],at(13,1)+.05+i*.05,.08)
wh(at(13,1,.45),1.6,400,3000,.09)
tick(81,at(15,1)+.08,.3);tick(74,at(15,1)+.24,.3);tick(86,at(15,2,.45),.15);tick(74,at(16,1)+.3,.16);wh(at(16,2)+.2,2,400,2500,.07)
rd=lambda p:np.frombuffer(wave.open(p).readframes(-1),np.int16).astype(float)/32768
V=rd('voice.wav');V=np.pad(V,(0,max(0,N-len(V))))[:N];M=M[:N];X=X[:N]
rms=lambda x,th:np.sqrt(np.mean(x[np.abs(x)>th]**2));vr=rms(V,.02);M*=vr*10**(-14/20)/rms(M,.001);X*=min(1,.5*np.abs(V).max()/np.abs(X).max())
mx=V+M+X;k=int(.7*sr);mx[-k:]*=np.linspace(1,0,k);mx/=np.abs(mx).max()/.9
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mx*32767).astype('<i2').tobytes());w.close();print(vr,rms(M,.001),np.abs(X).max())
