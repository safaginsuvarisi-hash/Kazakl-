from sesk import *
def yeter(x,k,kay,p,fm):
    e=np.array([np.sqrt(np.mean(x[i:i+480]**2)) for i in range(0,len(x)-480,480)]);n=len(e);a,b=int(n*.22),int(n*.6);g=a+int(np.argmin(e[a:b]));mx=e[g:].max();v=g+int(np.argmax(e[g:]>.8*mx));s=v*.01+.012
    y=uzat(x,s,s+.055,k,kay);print('  ünlü',round(s,2),len(y)/sr);return berrak(rb(y,p,1,fm),2.4)
C=[('ahmet',-1.2,.9,'preserved'),('ahmet',-4.6,-3.4,'shifted'),('emel',-7,-6,'shifted'),('babek',-.3,1,'preserved'),('ahmet',5.5,5.5,'shifted')]
L={};t={};d={};c=.1;m=None
for i,(v,ps,pb,fm) in enumerate(C,1):
    t[f'B{i}']=c;c+=.9
    q={'a':berrak(rb(bosluk(load(f's1{v}_0')),ps),.6),'b':yeter(load(f's2{v}_0'),11,.8,pb,fm),'c':berrak(rb(bosluk(load(f's3{v}_0'),.12),pb,1,fm),2.2),'d':berrak(rb(bosluk(load(f's4{v}_0'),.22),pb,1.03,fm),2.2)}
    for k,e in zip('abcd',(.3,.04,.12,.45)): n=f'{k}{i}';L[n]=q[k];d[n]=len(q[k])/sr;t[n]=c;c+=d[n]+e
t['KART']=c;m=Mix(round((c+2)*30)/30)
for k in L: m.ses(k,L[k],t[k],1 if k[0]=='a' else 1.25)
m.M+=1e-9*np.ones(m.N);m.M[:5]=.02
for i in range(1,6): m.pof(t[f'B{i}']+.05,.06)
m.yaz(t,d,oran=1e-6,js='tim4.js',o='mix4.wav');print(m.T,{k:round(v,1) for k,v in t.items() if k[0]=='B'})
