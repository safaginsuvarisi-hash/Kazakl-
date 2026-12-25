from racon import *
Gs=lambda n,t=1.16,mx=.1:berrak(rb(bosluk(load(n),mx),4.2,t),.4)   # Genç 1
Ks=lambda n,t=1.12,s=.4:berrak(rb(bosluk(load(n),.1),2.2,t),s)     # Genç 2
Ds=lambda n,t=1.12,mx=.16:berrak(rb(bosluk(load(n),mx),-2.6,t),.4) # Çaycı Dayı
k1,k2=bol2(Rc('p1_7'),.3)
L={'g1':Gs('G1a'),'g2':Ks('g2e2'),'d1':Ds('d1a'),'g3':Gs('g3a',1.14),'a1':k1,'a1b':k2,'a2':Rc('p2_6',.16),'g4':Gs('g4a',1.02,.25),'k1':Ks('k1e',1.08,1),'d2':Ds('d2a1',1.06),'a3':Rc('p3_5')}
d={k:len(v)/sr for k,v in L.items()};t={};c=.12
def g(k,e=0):
    global c;t[k]=c;c+=e
for k,e in(('g1',.1),('g2',.12),('d1',.1),('g3',.12)): g(k,d[k]+e)
g('BARDAK',.95);g('a1',d['a1']);g('a1b',d['a1b']+.12);g('a2',d['a2']+.12);g('CUZ',1.0);g('g4',d['g4']+.15);g('PAAT',.8);g('k1',d['k1']+.1);g('DAYI',.62);g('d2',d['d2']+.1);g('AURA',1.15);g('YUDUM',.9);g('a3',d['a3']+.15);g('KART',1.7)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'g':.84,'k':.95,'d':.86,'a':1.0}[k[0]]*(1.2 if k in('a1','a1b') else 1))
m.ting(t['BARDAK']+.47,.12);m.tokat(t['PAAT']+.23,.5);m.pof(t['CUZ']+.25,.12)
m.ting(t['DAYI']+.4,.14,2200)
for i,f in enumerate((1318,1661,1976,2637)): m.ting(t['AURA']+.06+i*.08,.1,f)
mel=[67,None,71,None,74,None,71,None,72,None,76,None,74,None,None,None];m.muzik(0,t['BARDAK']+.4,mel,[43,48,50,43],.18)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['DAYI']+.4,m.T,mel2,[45,41,48,43],.18);m.yaz(t,d,js='tim9.js',o='mix9.wav');print({k:round(v,1) for k,v in t.items()},m.T)
