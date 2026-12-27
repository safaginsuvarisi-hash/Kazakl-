from racon import *
A='e8a_1';k1,k2=bol2(Rc(A),.27)
h=Rc('e8h_0',.12);w=Rc('e8w_0',.08);w=rb(w,4,2.0);w=w/np.abs(w).max()
L={'h1':h,'s1':Rc('e8s_1',.14),'g1':Rc('e8g_0',.12),'n1':Rc('e8n_4',.16),'a1':k1,'a1b':k2,'u1':Rc('e8u_0',.16),'a2':Rc('e8b_6',.14),'h2':h.copy()}
d={k:len(v)/sr for k,v in L.items()};print({k:round(v,2) for k,v in d.items()},'vir',len(w)/sr);t={};c=.12
def g(k,e=0):
    global c;t[k]=c;c+=e
g('h1',d['h1']+.12);g('PARLA',.6);g('KOS',.95);g('s1',d['s1']+.05);g('ZAMAN',3.3);g('g1',d['g1']+.12);g('n1',d['n1']+.1);g('SUS',.85);g('a1',d['a1']);g('a1b',d['a1b']+.12);g('VIN',1.15);g('OH',1.0);g('DING',.95);g('u1',d['u1']+.6);g('a2',d['a2']+.12);g('KART',1.45);g('h2',d['h2']+.06)
m=Mix(round(c*30)/30)
G={'h':.88,'n':.86,'u':.86,'s':.92,'g':.92,'a':1.0}
for k in L: m.ses(k,L[k],t[k],G[k[0]]*(1.2 if k in('a1','a1b') else 1))
m.ting(t['PARLA']+.02,.14,2300);m.ting(t['PARLA']+.12,.12,3100)
def vin(s,D,a,f0,f1):
    u=m.u(D);x=m.nz(D);y=np.zeros_like(x);n=int(.02*sr)
    y=m.flt(x,'band',[f0,f1])*np.sin(np.pi*u/D)**2;m.put(s,y,a)
vin(t['KOS'],.4,.16,500,2600)
v=w[:int(2.25*sr)].copy();v[-3000:]*=np.linspace(1,0,3000);m.put(t['ZAMAN']+.05,v,.3)
for i in range(9): u=m.u(.03);m.put(t['ZAMAN']+.1+i*.24,m.flt(m.nz(.03),'band',[1800,4500])*np.exp(-u*170),.06)
for q in(2.35,2.62,2.95): u=m.u(.45);m.put(t['ZAMAN']+q,m.flt(m.nz(.45),'band',[200,1800])*np.exp(-u*11),.12)
vin(t['VIN']+.2,.5,.24,400,3000)
u=m.u(.4);m.put(t['VIN']+.64,np.sin(2*np.pi*(55+80*np.exp(-u*35))*u)*np.exp(-u*12)+.35*m.flt(m.nz(.4),'band',[300,2000])*np.exp(-u*28),.45)
for q,f in((0,659),(.33,523)): u=m.u(.8);m.put(t['DING']+q,sum(a*np.sin(2*np.pi*f*r*u)*np.exp(-u*k) for r,a,k in((1,1,4),(2,.35,6),(3,.15,9))),.26)
mel=[72,None,76,None,79,None,76,None,77,None,81,None,79,None,None,None];m.muzik(t['h1'],t['SUS'],mel,[36,43,41,43],.17)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['OH'],t['DING'],mel2,[45,41,48,43],.17);m.muzik(t['a2']-.4,m.T,mel,[36,43,41,43],.17)
m.yaz(t,d,js='tim12.js',o='mix12.wav');print({k:round(v,1) for k,v in t.items()},m.T)
