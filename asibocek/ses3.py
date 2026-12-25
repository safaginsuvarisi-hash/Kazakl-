from sesk import *
Ys=lambda n,t=1.06:berrak(rb(bosluk(load(n),.16),-4.3,t),.4)
L={'y1':Ys('cy1_1',1.08),'y2':Ys('cy2_1'),'y3':Ys('cy3_1'),'a1':berrak(rb(uzat(load('a1_1'),.292,.352,11.5,.8),1.2,1,'preserved'),2.4),'a2':Ab('ca1_1',1.02),'a3':Ab('ca2_2',1.12,1.1,.16),'z1':Zs('cz1_0'),'z2':berrak(rb(uzat(load('cz2_1'),.10,.17,9,1),6,1,'shifted'),1),'a4':As('ca3_1',.98)}
d={k:len(v)/sr for k,v in L.items()};t={};c=.1
def g(k,e=0):
    global c;t[k]=c;c+=e
g('y1',d['y1']+.05);g('F1',.85);g('y2',d['y2']+.05);g('F2',1.0);g('y3',d['y3']+.05);g('F3',1.0);g('BARDAK',1.15);g('a1',d['a1']+.03);g('a2',d['a2']+.08);g('a3',d['a3']+.25);g('z1',d['z1']+.25);g('ISIK',1.35);g('z2',d['z2']+.35);g('a4',d['a4']+.2);g('KART',2.0)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'z':.8,'y':.82,'a':1.0}[k[0]]*(1.25 if k in('a1','a2','a3') else 1)*(.85 if k=='z2' else 1))
m.yirt(t['F1']+.3)
for f in('F1','F2','F3'): m.pof(t[f]-.02,.09)
u=m.u(.22);m.put(t['F2']+.5,np.sin(2*np.pi*(900*u+2600*u*u))*np.sin(np.pi*u/.22),.07)
for q in(.42,.5): u=m.u(.12);m.put(t['F3']+q,m.flt(m.nz(.12),'band',[900,5000])*np.exp(-u*45),.2)
m.ting(t['BARDAK']+.5,.12);m.ting(t['ISIK']+.33,.1,1900);u=m.u(.03);m.put(t['ISIK']+.3,m.flt(m.nz(.03),'high',2000)*np.exp(-u*200),.2)
for i in range(6): u=m.u(.06);m.put(t['z2']+d['z2']*.55+i*.09,np.sin(2*np.pi*130*u)*np.exp(-u*50),.12)
huz=[69,None,None,72,71,None,69,None,68,None,None,71,69,None,None,None];m.muzik(0,t['F3'],huz,[45,40],.24)
mel=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['a4']-.1,m.T,mel,[45,41,48,43],.2);m.yaz(t,d,js='tim3.js',o='mix3.wav');print({k:round(v,1) for k,v in t.items()},{k:round(v,1) for k,v in d.items()})
