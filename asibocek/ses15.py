from racon import *
k1,k2=bol2(Rc('ega_5',.16),.27)
L={'q1':Rc('egq_6',.12),'d1':Rc('egc_2',.12),'z1':Rc('egz_5',.2),'v1':Rc('egv_5',.12),'a1':k1,'a1b':k2,'s1':Rc('egs_7',.16)}
d={k:len(v)/sr for k,v in L.items()};print({k:round(v,2) for k,v in d.items()});t={};c=0
def g(k,e=0):
    global c;t[k]=c;c+=e
g('TIT',1.35);g('q1',d['q1']+.12);g('d1',d['d1']+.12);g('YIRT',1.25);g('DOV',2.1);g('z1',d['z1']+.15);g('v1',d['v1']+.2);g('BARDAK',.95);g('a1',d['a1']);g('a1b',d['a1b']+.12);g('SOY',1.2);g('SON',1.15);g('s1',d['s1']+.15);g('KART',1.75)
m=Mix(round(c*30)/30)
G={'q':.88,'z':.88,'d':.88,'v':.92,'s':.9,'a':1.0}
for k in L: m.ses(k,L[k],t[k],G[k[0]]*(1.2 if k in('a1','a1b') else 1))
r=np.random.default_rng(3)
def cart(s,a=.3,D=.55): # kumaş yırtılması
    u=m.u(D);x=m.flt(m.nz(D),'band',[900,5200]);e=np.zeros_like(x)
    for q in np.arange(0,D-.05,.022): i=int(q*sr);w=np.exp(-np.arange(len(x)-i)/sr*110);e[i:]+=w*(.6+.4*r.random())
    m.put(s,x*e*np.minimum(1,(D-u)*9),a)
cart(t['YIRT']+.4);cart(t['SOY']+.33)
for i in range(7): m.tokat(t['DOV']+.05+i*.3,.24) if i%2 else m.pof(t['DOV']+.05+i*.3,.3)
m.ting(t['BARDAK']+.47,.12)
for i,f in enumerate((1318,1661,1976)): m.ting(t['SON']+.1+i*.09,.09,f)
mel=[57,None,60,None,64,None,60,None,59,None,56,None,57,None,None,None];m.muzik(0,t['YIRT']+.3,mel,[33,40,38,33],.17)
mel1=[72,None,76,None,79,None,76,None,77,None,81,None,79,None,None,None];m.muzik(t['z1'],t['BARDAK']+.4,mel1,[36,43,41,43],.16)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['SON'],m.T,mel2,[45,41,48,43],.18)
m.yaz(t,d,js='tim15.js',o='mix15.wav');print({k:round(v,1) for k,v in t.items()},m.T)
