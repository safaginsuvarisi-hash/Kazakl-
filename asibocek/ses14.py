from racon import *
from scipy.signal import sawtooth
S=Rc('e9a_2');k1,q=bol2(S,.3);k2,k3=bol2(q,.52)
def kat():
    P=[('e9x_0',0,1,1),('e9y_2',0,.02,.9),('e9z_2',0,.01,1),('e9x_0',-2.5,.03,.5),('e9y_2',2,.045,.4)];H=np.zeros(int(2.6*sr))
    for n,s,o,g_ in P:
        y=Rc(n,.08);y=rb(y,s,1) if s else y;y=y/np.abs(y).max();y=rb(y,0.001,max(.6,len(y)/sr/1.0)) if len(y)/sr>1.15 else y;i=int(o*sr);y=y[:len(H)-i];H[i:i+len(y)]+=y*g_
    z=np.where(np.abs(H)>.04)[0];return H[:z[-1]+1500]/np.abs(H).max()
L={'g1':Rc('e9g_0',.12),'t1':Rc('e9t_2',.12),'m1':Rc('e9m_1',.12),'a1':k1,'a1b':k2,'a1c':k3,'b1':berrak(rb(bosluk(load('e9u0'),.12),-2.6,1.12),.4),'a2':Rc('e9b_5',.14),'h1':kat()}
d={k:len(v)/sr for k,v in L.items()};print({k:round(v,2) for k,v in d.items()});t={};c=0
def g(k,e=0):
    global c;t[k]=c;c+=e
g('BEK',1.15);g('g1',d['g1']+.1);g('SEG',.6);g('t1',d['t1']+.2);g('m1',d['m1']+.1);g('ALAY',2.5);g('BARDAK',.95);g('a1',d['a1']);g('a1b',d['a1b']+.02);g('a1c',d['a1c']+.25);g('SIRA',.85);g('DNG',2.0);g('b1',d['b1']+.15);g('a2',d['a2']+.15);g('KIZ',.85);g('h1',max(1.35,d['h1']+.3));g('KART',1.75)
m=Mix(round(c*30)/30)
G={'g':.86,'t':.92,'m':.9,'b':.8,'h':1.1,'a':1.0}
for k in L: m.ses(k,L[k],t[k],G[k[0]]*(1.2 if k in('a1','a1b','a1c') else 1))
m.ting(t['t1']+(d['t1']+.2)*.5,.12,1500) # ekran geri düşer
def vin(s,D,a): u=m.u(D);m.put(s,m.flt(m.nz(D),'band',[500,2800])*np.sin(np.pi*u/D)**2,a)
vin(t['g1']-.12,.35,.14);vin(t['t1']-.12,.35,.14);vin(t['SIRA'],.35,.2)
# davul zurna (kısık)
A,B=t['m1']+.1,t['ALAY']+2.4;b=.21;i=0
while A+i*b<B:
    s=A+i*b;kis=.45 if s<t['ALAY'] else 1
    if i%4 in(0,3): u=m.u(.25);m.put(s,np.sin(2*np.pi*(62+50*np.exp(-u*40))*u)*np.exp(-u*16),.28*kis)
    else: u=m.u(.05);m.put(s,m.flt(m.nz(.05),'band',[1200,4000])*np.exp(-u*90),.07*kis)
    n=[69,72,71,69,71,68,69,64,69,72,74,72,71,68,69,69][i%16]
    if s>t['ALAY']-.05: u=m.u(.2);f=440*2**((n-69)/12)*(1+.008*np.sin(2*np.pi*7*u));y=m.flt(sawtooth(2*np.pi*np.cumsum(f)/sr),'band',[700,3200])*np.minimum(1,u*60)*np.minimum(1,(.2-u)*40);m.put(s,y,.1)
    i+=1
def mee(s,D,a,f0=310):
    u=m.u(D);tr=1+.09*np.sin(2*np.pi*8.5*u);x=sawtooth(2*np.pi*np.cumsum(f0*tr*(1-.12*u/D))/sr);y=m.flt(x,'band',[450,950])+.8*m.flt(x,'band',[1600,2500]);y*=(.62+.38*np.sin(2*np.pi*8.5*u))*np.minimum(1,u*25)*np.minimum(1,(D-u)*9);m.put(s,y,a)
mee(t['ALAY']+1.55,.55,.16);mee(t['h1']+.48,.8,.3)
m.ting(t['BARDAK']+.47,.12)
for q,f in((.17,880),(.32,1175)): u=m.u(.7);m.put(t['DNG']+q,sum(z*np.sin(2*np.pi*f*r*u)*np.exp(-u*k) for r,z,k in((1,1,6),(2,.3,9))),.2)
mel=[64,None,67,None,64,None,None,None,65,None,69,None,65,None,None,None];m.muzik(0,t['m1']-.05,mel,[40,40,41,41],.15)
z=[72,None,74,None,76,None,79,None,84,None,None,None,None,None,None,None];m.muzik(t['DNG']+.45,t['b1'],z,[48,43,48,43],.17)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['KART'],m.T,mel2,[45,41,48,43],.18)
m.yaz(t,d,js='tim14.js',o='mix14.wav');print({k:round(v,1) for k,v in t.items()},m.T)
