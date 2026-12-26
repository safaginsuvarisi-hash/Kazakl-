# Short sesi: 1. bölüm sesleri + dikey kurguya özel müzik
import json,re,numpy as np,subprocess,wave
src=open('snd.py').read();head=src[:src.index("theme=[")]
T=json.load(open('timings.json'))['sentences'];sr=48000
dec=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
V0=dec('voice.mp3');pick=[1,2,3,20,28,29,30,31,32,33,35];gap={1:.12,2:.16,3:.22,20:.5,28:.2,29:.25,30:.2,31:.62,32:.75,33:.2,35:0}
t=.12;out=[];segs=[]
for n in pick:
    s=T[n-1];a,b=s['start'],s['end'];x=V0[int((a-.03)*sr):int((b+.09)*sr)].copy();f=int(.02*sr);x[:f]*=np.linspace(0,1,f);x[-f*2:]*=np.linspace(1,0,f*2);segs.append((t-.03,x))
    out.append(dict(n=n,a=t,b=t+b-a,w=[[q['w'],q['f0']/30-a+t,q['f1']/30-a+t] for q in s['words']]));t+=b-a+gap[n]
D0=round((t+2.7)*30)/30
V=np.zeros(int(D0*sr)+sr)
for a,x in segs:i=max(0,int(a*sr));V[i:i+len(x)]+=x
e=np.array([np.sqrt(np.mean(V[i:i+1600]**2)) for i in range(0,len(V)-1600,1600)]);e=np.clip(e/np.percentile(e[e>.01],88),0,1)
open('timv.js','w').write('const TM='+json.dumps(dict(dur=D0,s=out,env=[round(float(v),2) for v in e]),ensure_ascii=False)+';')
exec(head.replace("D=TM['duration']","D=%f"%D0))
A={o['n']:o['a'] for o in out};B={o['n']:o['b'] for o in out}
exec(src[src.index("def wind("):src.index("for a,b in((0,22.6)")]);R=A[32]-.12;Z=B[35]+.12
P=lambda t0,t1,ds,g,br=900,a=.3,r=.5:put(M,t0,pad([hz(d,73.42) for d in ds],t1-t0+r,br,a,r),g)
P(0,A[20],[0,4,7],.45,900,a=.05);P(A[20],A[28],[0,1,7],.55,700);P(A[28],R-.1,[0,1],.55,500,r=.1)
bt=.42;k=0;q=0
while q<R-.45:
    put(M,q,daf('D'),.5);put(M,q+bt*.5,daf('k'),.22);put(M,q+bt*.75,daf('T'),.26);q+=bt
for i,d in enumerate([7,5,4,3,4,1,0]):put(M,.05+i*.42,santur(hz(d,293.66)),.30,.2*(-1)**i)
put(M,A[3],ney(hz(4,293.66),1.1),.2);put(M,A[3]+1.0,ney(hz(3,293.66),1.2),.2)
put(M,A[28],ney(hz(8,293.66),.9,sl=1),.24);put(M,A[28]+.85,ney(hz(7,293.66),1.1),.22)
n=int((R-A[30])*sr);tt=np.arange(n)/n;put(X,A[30],bp(rg.standard_normal(n),300,2600)*tt**3,.7)
put(M,0,boom(1.5),.5);put(M,A[2]-.05,boom(1.4),.7);put(M,A[20]-.05,boom(1.2),.5)
put(M,R,boom(3),1.1);P(R,A[35]-.1,[0,4,7,11,14],.95,2600,a=.04)
for i,d in enumerate([7,9,11,14]):put(M,R+.05+i*.12,santur(hz(d,293.66)),.34)
q=R
while q<Z-.1:
    for j,c in enumerate('DkTk'):put(M,q+j*.14,daf(c),.5 if c=='D' else .28)
    q+=.56
P(A[35]-.1,Z,[0,1,7],.6,900);put(M,Z,boom(3),1.0);P(Z,D0-.4,[0,1,7],.6,800,a=.05);[put(M,Z+.35+i*.62,daf('D'),.5) for i in range(4)]
put(M,Z+.2,ney(hz(4,293.66),1.7,sl=1),.24)
wind(0,R,.3);wind(Z,D0,.3)
for q in[A[2]-.15,A[3]-.12,A[20]-.15,A[28]-.12,A[29]-.12,A[30]-.1,A[33]-.2,A[35]-.12,Z-.2]:whoosh(q,.45,.7,800)
for q in(R+.1,R+.8):whoosh(q,.6,.8,260)
ir=rg.standard_normal((sr*2,2))*np.exp(-np.arange(sr*2)/sr*3)[:,None];ir=np.stack([bp(ir[:,k],200,6000) for k in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));M=M+.25*np.stack([fftconvolve(M[:,k],ir[:,k])[:len(M)] for k in(0,1)],1)
V=V[:N];M=M[:N];X=X[:N];rms=lambda x:np.sqrt(np.mean(x**2));act=abs(V)>.02*abs(V).max();vr=rms(V[act])
en=np.convolve(act.astype(float),np.hanning(9600)/np.hanning(9600).sum(),'same')
M=np.tanh(M/rms(M)*.3)/.3;Mx=M*(vr*10**(-4/20)*10**(-7*en/20))[:,None];Xs=X/rms(X)*vr*10**(-16/20);l=.6*abs(V).max();Xs=np.tanh(Xs/l)*l
Y=V[:,None]+Mx+Xs;Y*=np.clip((D-np.arange(N)/sr)/.25,0,1)[:,None];Y/=abs(Y).max()/.95
print('süre',D0,{k:round(v,2) for k,v in A.items()},'müzik/ses dB',20*np.log10(rms(Mx.mean(1)[act])/vr))
with wave.open('mixv.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(sr);f.writeframes((Y*32767).astype(np.int16).tobytes())
