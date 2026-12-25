from racon import *
Ys=lambda n,t=1.1:berrak(rb(bosluk(load(n),.14),-4.3,t),.4)
k1,k2=bol2(Rc('r1_9'),.33)
h=load('h2');H=np.zeros(int(1.3*sr))
for p,o,g in((0,0,1),(-3,.03,.8),(3,.045,.75),(5.5,.02,.6),(-1.5,.07,.6),(7.5,.055,.4)):
    y=rb(h,p,1);i=int(o*sr);y=y[:len(H)-i];H[i:i+len(y)]+=y*g
q=np.where(np.abs(H)>np.abs(H).max()*.03)[0];H=berrak(H[q[0]:q[-1]+1500],1)
from scipy.io import wavfile
def hz(n): x=wavfile.read(f'v8/{n}.wav')[1].astype(float);return x/np.abs(x).max()
L={'y1':hz('q5_4.3'),'y2':Ys('y2',1.06),'z1':Zs('z1_0',1) if 0 else berrak(rb(bosluk(load('z1'),.12),2.2,1.1),.4),'f1':Fs('f3_b',1),'a1':k1,'a2':k2,'a3':Rc('r2_8',.18),'h1':hz('c1'),'a4':Rc('r3_3')}
d={k:len(v)/sr for k,v in L.items()};t={};c=.1
def g(k,e=0):
    global c;t[k]=c;c+=e
g('y1',d['y1']+.08);g('y2',d['y2']+.12);g('z1',d['z1']+.12);g('f1',d['f1']+.08);g('HAP',.95);g('BARDAK',1.1);g('a1',d['a1']);g('a2',d['a2']+.12);g('AL',1.05);g('a3',d['a3']+.1);g('SUS',.75);g('h1',d['h1']+.25);g('YUDUM',.95);g('a4',d['a4']+.2);g('KART',1.9)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'z':.8,'y':.82,'f':.8,'h':1.05,'a':1.0}[k[0]]*(1.2 if k in('a1','a2') else 1))
def alkis(a,b,v): # çok hafif alkış
    r=np.random.default_rng(9);x=np.zeros(m.N)
    for q in r.uniform(a,b,int((b-a)*34)):
        u=m.u(.03);i=int(q*sr);y=m.flt(m.nz(.03),'band',[900,3500])*np.exp(-u*150);x[i:i+len(y)]+=y[:max(0,m.N-i)]
    m.X+=x/np.abs(x).max()*v
alkis(t['z1']-.25,t['BARDAK']+.45,.05)
for q in(.4,.48): u=m.u(.12);m.put(t['HAP']+q,m.flt(m.nz(.12),'band',[900,5000])*np.exp(-u*45),.18)
m.ting(t['BARDAK']+.5,.12);m.pof(t['AL']+.24,.2)
mel=[60,None,64,None,67,None,64,None,65,None,69,None,67,None,None,None];m.muzik(0,t['BARDAK']+.45,mel,[36,43,41,43],.19)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['YUDUM'],m.T,mel2,[45,41,48,43],.2);m.yaz(t,d,js='tim8.js',o='mix8.wav');print({k:round(v,1) for k,v in t.items()},m.T)
