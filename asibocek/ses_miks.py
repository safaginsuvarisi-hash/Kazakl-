import subprocess,numpy as np,json,wave
from scipy.signal import butter,sosfilt
sr=48000
def load(n,af): 
    b=subprocess.run(['ffmpeg','-v','error','-i',f'v/{n}.mp3','-af',af,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(b,np.float32).astype(float); k=np.where(np.abs(x)>np.abs(x).max()*.03)[0]; x=x[max(0,k[0]-400):k[-1]+1800]; return x/np.abs(x).max()
st=lambda n,f='shifted',t=1:f'rubberband=pitch={2**(n/12):.4f}:formant={f}:tempo={t}'
flt=lambda x,t,f,o=2:sosfilt(butter(o,f,t,fs=sr,output='sos'),x)
def asi(x,d=2.6,h=.35):  # sert, baskın
    n=len(x);t=np.arange(n)/sr; sub=x*(1+h*np.sign(np.sin(2*np.pi*46*t))) ; y=np.tanh(sub*d)/np.tanh(d); y=flt(y,'low',7500)+.45*flt(y,'band',[1800,3800])+.35*flt(y,'band',[110,260]); return y/np.abs(y).max()
def uzat(x,a,b,k):  # ünlüyü uzat
    i,j=int(a*sr),int(b*sr); p=x[i:j].astype(np.float32)
    q=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'rubberband=tempo={1/k}','-f','f32le','-'],input=p.tobytes(),capture_output=True).stdout,np.float32).astype(float)
    c=int(.012*sr);r=np.linspace(0,1,c);h=x[:i+c].copy();h[-c:]=h[-c:]*(1-r)+q[:c]*r;g=x[j-c:].copy();q=q[c:].copy();g[:c]=g[:c]*r+q[-c:]*(1-r);return np.concatenate([h,q[:-c],g])
L={}
L['z1']=load('z1_0',st(3.2,t=1.04));L['z2']=load('z2_0',st(3.2,t=1.0));L['z3']=load('z3_0',st(3.6,t=.92))
L['f1']=load('f1_1',st(4.5,t=1.0));L['f2']=load('f2_1',st(4.5,t=.98))
y=load('a1b_1',st(-3.2));e=np.array([np.sqrt(np.mean(y[i:i+480]**2)) for i in range(0,len(y)-480,480)]);print('yeter',len(y)/sr,np.round(e,2).tolist())
L['a1']=asi(uzat(y,.283,.355,8.5) if len(y)/sr>.5 else uzat(y,.24,.34,6),4)
L['a2']=asi(load('a2_1',st(-3.2)),3.4);L['a3']=asi(load('a3_1',st(-2.2,t=.88)),1.3,.08);L['a4']=asi(load('a4_0',st(-3)),1.4,.12)
for k in L: print(k,round(len(L[k])/sr,2))
dur={k:len(v)/sr for k,v in L.items()}
t={};c=.12
t['z1']=c;c+=dur['z1']+.02;t['CIRT1']=c;c+=.62;t['f1']=c;c+=dur['f1']+.12;t['YUDUM']=c;c+=1.25;t['z2']=c;c+=dur['z2'];t['CIRT2']=c;c+=.6;t['BARDAK']=c;c+=1.55;t['a1']=c;c+=dur['a1']+.02;t['a2']=c;c+=dur['a2']+.1;t['PAT']=c;c+=1.0;t['a3']=c;c+=dur['a3']+.12;t['KURK']=c;c+=1.0;t['z3']=c;c+=dur['z3']+.18;t['f2']=c;c+=dur['f2']+.55;t['a4']=c;c+=dur['a4']+.15;t['KART']=c;c+=2.1;T=round(c*30)/30
t['END']=T;N=int(T*sr);V=np.zeros(N);X=np.zeros(N);M=np.zeros(N);rng=np.random.default_rng(3)
G={'z':.62,'f':.60,'a':1.0}
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.05]**2))
env={}
for k,x in L.items():
    i=int(t[k]*sr);g=G[k[0]]*.2/rms(x)*(1.15 if k in('a1','a2','a3') else 1);V[i:i+len(x)]+=x[:N-i]*g
    h=sr//30;en=[float(np.sqrt(np.mean(x[a:a+h]**2))) for a in range(0,len(x),h)];mx=max(en);env[k]=[round(min(1,q/mx*1.15),2) for q in en]
def put(t0,x,a):
    i=int(t0*sr);x=x[:max(0,N-i)];X[i:i+len(x)]+=x/np.abs(x).max()*a
nz=lambda n:rng.standard_normal(n)
def rip(t0):
    n=int(.5*sr);u=np.arange(n)/sr;g=np.zeros(n);q=0
    while q<.45: a=int(q*sr);m=min(n-a,600);g[a:a+m]+=np.exp(-np.arange(m)/190)*rng.uniform(.5,1);q+=rng.uniform(.004,.012)
    put(t0-.05,flt(nz(n),'band',[900,7500])*(g+.25)*np.clip((.5-u)/.15,0,1),.5)
rip(t['CIRT1']);rip(t['CIRT2'])
n=int(.75*sr);u=np.arange(n)/sr;put(t['YUDUM']+.12,flt(nz(n),'band',[900,3200])*(1+.8*np.sin(2*np.pi*(28+20*u)*u))*np.sin(np.pi*u/.75)**.6,.16) # höpürdetme
def ting(t0,a,f=2900):
    n=int(.7*sr);u=np.arange(n)/sr;put(t0,sum(np.sin(2*np.pi*f*r*u)*np.exp(-u*d) for r,d in((1,9),(1.52,13),(2.31,20)))+.3*nz(n)*np.exp(-u*300),a)
ting(t['BARDAK']+.62,.22)
for r in np.arange(t['YUDUM'],t['CIRT2'],.42): 
    n=int(.03*sr);u=np.arange(n)/sr;put(r,np.sin(2*np.pi*2100*u)*np.exp(-u*190)+.4*nz(n)*np.exp(-u*400),.05) # tespih
n=int(.9*sr);u=np.arange(n)/sr;put(t['BARDAK']+.7,np.sin(2*np.pi*(48*u))*np.sin(np.pi*u/.9),.25)
n=int(.22*sr);u=np.arange(n)/sr;put(t['PAT']-.2,flt(nz(n),'band',[500,3000])*(u/.22)**2,.2)
n=int(.6*sr);u=np.arange(n)/sr;put(t['PAT'],flt(nz(n),'band',[700,6500])*np.exp(-u*38)*1.3+np.sin(2*np.pi*(75+120*np.exp(-u*40))*u)*np.exp(-u*13)*1.1,.95)
n=int(.7*sr);u=np.arange(n)/sr;put(t['PAT']+.12,np.sin(2*np.pi*(900*u-520*u*u)+3*np.sin(2*np.pi*9*u))*np.exp(-u*2.5),.10);ting(t['PAT']+.85,.1,3600)
n=int(.4*sr);u=np.arange(n)/sr;put(t['KURK']+.15,flt(nz(n),'band',[250,1800])*np.sin(np.pi*u/.4)**2,.22);put(t['KURK']+.5,np.sin(2*np.pi*(70+60*np.exp(-u*40))*u)*np.exp(-u*18),.35)
for i in range(14): 
    n=int(.02*sr);u=np.arange(n)/sr;put(t['z3']-.05+i*.085,np.sin(2*np.pi*1500*u)*np.exp(-u*260),.05) # diş takırtısı
R=t['f2']+dur['f2']+.08
def dum(t0,a,f=95): n=int(.3*sr);u=np.arange(n)/sr;put(t0,np.sin(2*np.pi*(f+50*np.exp(-u*50))*u)*np.exp(-u*14)+.15*nz(n)*np.exp(-u*90),a)
dum(R,.3,150);dum(R+.14,.3,120);n=int(.5*sr);u=np.arange(n)/sr;put(R+.28,flt(nz(n),'high',5000)*np.exp(-u*8),.16)
# müzik: hicaz, darbuka
hz=lambda m:440*2**((m-69)/12)
def nt(t0,m,d,a,b=0):
    i=int(t0*sr);n=min(int(d*sr),N-i)
    if n<=0:return
    u=np.arange(n)/sr;f=hz(m);x=(np.sign(np.sin(2*np.pi*f*u))*.35+np.sin(2*np.pi*f*u)) if b else sum(np.sin(2*np.pi*f*h*u)/h**1.2*np.exp(-u*(3+h*1.6)) for h in range(1,7));M[i:i+n]+=x*np.minimum(1,u/.004)*np.exp(-u*(5 if b else 2.5))*np.minimum(1,(n-np.arange(n))/300)*a
def drum(t0,k,a):
    i=int(t0*sr);n=min(int(.16*sr),N-i)
    if n<=0:return
    u=np.arange(n)/sr;M[i:i+n]+=(np.sin(2*np.pi*(88+60*np.exp(-u*60))*u)*np.exp(-u*22) if k=='D' else (np.sin(2*np.pi*420*u)*np.exp(-u*60)+.35*nz(n)*np.exp(-u*90)))*a
def cal(a,b,v):
    s=.21;mel=[62,None,63,66,67,66,63,62,66,67,69,67,66,63,62,None,69,70,69,67,66,67,66,63,62,63,66,63,62,None,57,None];i=0;p=a
    while p<b-.1:
        m=mel[i%32]
        if m: nt(p,m+12,.4,.11*v)
        if i%4==0: nt(p,[38,38,43,38][(i//8)%4],.38,.2*v,1)
        d='D-TkD-Tk'[i%8]
        if d!='-': drum(p,d,(.34 if d=='D' else .13)*v)
        p+=s;i+=1
    k=int(b*sr);q=int(.04*sr);M[k-q:k]*=np.linspace(1,0,q);M[k:]=0
cal(0,t['BARDAK']+.62,1)
K=M.copy();M[:]=0;cal(t['KURK'],T,1.0);M+=K
M*=.2*.42/rms(M)
hush=np.ones(N)
for k in L: i=int(t[k]*sr);hush[max(0,i-1500):i+len(L[k])]=.6
o=V+M*np.convolve(hush,np.ones(2400)/2400,'same')+X*.8;o[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));o=np.tanh(o*1.1/max(1,np.abs(o).max()/1.3))
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o/np.abs(o).max()*.95*32767).astype(np.int16).tobytes());w.close()
w=wave.open('vox.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((V/np.abs(V).max()*.95*32767).astype(np.int16).tobytes());w.close()
open('tim.js','w').write('const T='+json.dumps(t)+',ENV='+json.dumps(env)+',DUR='+json.dumps(dur)+';');print({k:round(v,2) for k,v in t.items()})
