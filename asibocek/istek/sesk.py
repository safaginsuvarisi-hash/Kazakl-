import subprocess,numpy as np,json,wave
from scipy.signal import butter,sosfilt,sosfiltfilt,stft
sr=48000
def ff(x,af): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',af,'-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32).astype(float)
def load(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v2/{n}.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float); k=np.where(np.abs(x)>np.abs(x).max()*.025)[0]; x=x[max(0,k[0]-500):k[-1]+2200].copy(); x[-900:]*=np.linspace(1,0,900); return x/np.abs(x).max()
rb=lambda x,p=0,t=1,f='shifted':ff(x,f'rubberband=pitch={2**(p/12):.4f}:tempo={t}:formant={f}:pitchq=quality:transients=smooth')
def bosluk(x,mx=.2):  # iç boşluğu kısalt
    h=480;e=np.array([np.abs(x[i:i+h]).max() for i in range(0,len(x),h)])<.03;o=[];i=0
    while i<len(e):
        j=i
        while j<len(e) and e[j]==e[i]: j+=1
        s=x[i*h:j*h]
        if e[i] and len(s)>mx*sr: k=int(mx*sr/2);s=np.concatenate([s[:k],s[-k:]])
        o.append(s);i=j
    return np.concatenate(o)
def berrak(x,siddet=1):  # temiz EQ + yumuşak kompresör; bozma yok
    x=ff(x,f'highpass=f=85,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=1:g={2.5+1.5*siddet},treble=g=2:f=7000,acompressor=threshold=-20dB:ratio={2+siddet*1.5}:attack=4:release=90:makeup=2,deesser=i=0.25')
    return x/np.abs(x).max()
def uzat(x,a,b,k,kay=0): # ünlü uzatma, istenirse yükselen perde
    i,j=int(a*sr),int(b*sr);q=ff(x[i:j],f'rubberband=tempo={1/k}:pitch={2**(kay/12):.4f}:formant=preserved:pitchq=quality:transients=smooth');c=int(.018*sr);r=np.linspace(0,1,c);h=x[:i+c].copy();h[-c:]=h[-c:]*(1-r)+q[:c]*r;g=x[j-c:].copy();q=q[c:].copy();g[:c]=g[:c]*r+q[-c:]*(1-r);return np.concatenate([h,q[:-c],g])
def sesli(x): return [round(float(np.sqrt(np.mean(x[i:i+960]**2))),2) for i in range(0,len(x)-960,960)]
class Mix:
    def __init__(s,T): s.N=int(T*sr);s.T=T;s.V=np.zeros(s.N);s.X=np.zeros(s.N);s.M=np.zeros(s.N);s.r=np.random.default_rng(3);s.H=np.ones(s.N);s.env={}
    def ses(s,k,x,t,g):
        i=int(t*sr);a=np.abs(x)>.05;x=x*g*.17/np.sqrt(np.mean(x[a]**2));x=x[:s.N-i];s.V[i:i+len(x)]+=x;s.H[max(0,i-2000):i+len(x)]=.5;h=sr//30;e=[float(np.sqrt(np.mean(x[q:q+h]**2))) for q in range(0,len(x),h)];m=max(e);s.env[k]=[round(min(1,q/m*1.15),2) for q in e]
    def put(s,t,x,a): i=int(t*sr);x=x[:max(0,s.N-i)];s.X[i:i+len(x)]+=x/np.abs(x).max()*a
    def nz(s,d): return s.r.standard_normal(int(d*sr))
    def u(s,d): return np.arange(int(d*sr))/sr
    def flt(s,x,t,f): return sosfilt(butter(2,f,t,fs=sr,output='sos'),x)
    def yirt(s,t):
        u=s.u(.4);g=np.zeros(len(u));q=0
        while q<.34: a=int(q*sr);m=min(len(u)-a,600);g[a:a+m]+=np.exp(-np.arange(m)/190)*s.r.uniform(.5,1);q+=s.r.uniform(.005,.013)
        s.put(t-.04,s.flt(s.nz(.4)[:len(u)],'band',[1000,6000])*(g+.15)*np.clip((.4-u)/.12,0,1),.24)
    def tokat(s,t,a=.55): u=s.u(.35);s.put(t,s.flt(s.nz(.35),'band',[800,5500])*np.exp(-u*48)+.8*np.sin(2*np.pi*(90+110*np.exp(-u*45))*u)*np.exp(-u*20),a)
    def ting(s,t,a,f=2900): u=s.u(.5);s.put(t,sum(np.sin(2*np.pi*f*r*u)*np.exp(-u*d) for r,d in((1,11),(1.52,15))),a)
    def pof(s,t,a=.12): u=s.u(.25);s.put(t,s.flt(s.nz(.25),'band',[250,1500])*np.sin(np.pi*u/.25)**2,a)
    def muzik(s,a,b,mel,bas,ad=.23):
        def nt(t0,m,d,v,l):
            i=int(t0*sr);n=min(int(d*sr),s.N-i)
            if n<=0:return
            u=np.arange(n)/sr;f=440*2**((m-69)/12);s.M[i:i+n]+=sum(np.sin(2*np.pi*f*h*u)/h**1.6*np.exp(-u*(l+h*1.5)) for h in range(1,5))*np.minimum(1,u/.006)*np.minimum(1,(n-np.arange(n))/400)*v
        p=a;i=0
        while p<b-.1:
            m=mel[i%len(mel)]
            if m: nt(p,m,.45,.1,3)
            if i%4==0: nt(p,bas[(i//8)%len(bas)],.45,.16,4)
            p+=ad;i+=1
        k=int(b*sr);q=int(.06*sr);s.M[max(0,k-q):k]*=np.linspace(1,0,min(q,k));s.M[k:int(min(s.T,b+.6)*sr)]=0
    def yaz(s,t,dur,oran=.16,js='tim.js',o='mix.wav'):
        a=np.abs(s.M)>.01;s.M*=.17*oran/np.sqrt(np.mean(s.M[a]**2));m=s.V+s.M*np.convolve(s.H,np.ones(4800)/4800,'same')+s.X*.62;m[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))
        for n,x in((o,m),('vox_'+o,s.V)):
            w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x/np.abs(x).max()*.93*32767).astype(np.int16).tobytes());w.close()
        t['END']=s.T;open(js,'w').write('const T='+json.dumps(t)+',ENV='+json.dumps(s.env)+',DUR='+json.dumps(dur)+';')
Zs=lambda n,t=1.04:berrak(rb(bosluk(load(n)),2.2,t),.4)
Fs=lambda n,t=1.02:berrak(rb(bosluk(load(n)),2.8,t),.3)
As=lambda n,t=1.0:berrak(rb(bosluk(load(n)),-1.2,t),.6)      # sakin, tok
def Ab(n,t=1.0,p=.8,mx=.12): return berrak(rb(bosluk(load(n),mx),p,t,'preserved'),2.2)  # bağırma: perde yüksek, ton temiz
