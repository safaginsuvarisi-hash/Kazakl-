// "Domuz" — 3B görünümlü parçalarla 2B kurgu. Dünya birimi: 1080x1920 (A ve B planı)
let c,KS=1;const CV=document.getElementById('k'),TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-(1-cl(x))**3,ar=(t,a,b)=>cl((t-a)/(b-a)),bk=x=>{x=cl(x);const k=1.7;return 1+(k+1)*(x-1)**3+k*(x-1)**2};
const R=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const w=(k,i)=>KL[k][i][0],son=k=>T[k]+DUR[k],nn=i=>String(i).padStart(2,'0');
const AD=['isk_dur','isk_burun','deri_dur0','deri_dur1','camur0','camur1','camur2','camur3','yavru_yan0','yavru_yan1','yavru_yan2','yavru_arka','b_kafa','b_kemik','b_kikirdak','b_et','b_kurek','b_deri','b_deri2','b_camur','birikinti','mantar','kesit','plakaA','plakaB'];for(let i=0;i<12;i++)AD.push('isk_yur'+nn(i),'deri_yur'+nn(i));for(let i=0;i<8;i++)AD.push('kas_kaz'+i);
const G={};Promise.all(AD.map(a=>new Promise((o,h)=>{const m=new Image();m.onload=()=>{G[a]=m;o()};m.onerror=()=>h(a);m.src='parca/'+a+'.webp'}))).then(()=>window.HAZIR=true,e=>console.error('eksik',e));
const ctx2=()=>{const k=document.createElement('canvas');k.width=1080;k.height=1920;return k.getContext('2d')};const O1=ctx2(),O2=ctx2();
const YA=1172; // A planında ayak çizgisi
const kutu=a=>a[0]==='b'&&a[1]==='_'?[0,57.6,1080,1670.4]:a==='birikinti'?[0,960,1080,422.4]:[0,556.8,1080,729.6];
function par(a,{x=0,y=0,s=1,r=0,al=1,q=c,ox=540,oy=YA,sx=1,sy=1}={}){if(al<=0)return;const b=kutu(a);q.save();q.globalAlpha*=al;q.translate(ox+x,oy+y);if(r)q.rotate(r);q.scale(s*sx,s*sy);q.drawImage(G[a],b[0]-ox,b[1]-oy,b[2],b[3]);q.restore()}
// silme geçişi: p 0..1, yön: 'sag','sol','yukari'
function sil(a,p,yon,o={},x0=60,x1=1060){if(p<=0)return;if(p>=1)return par(a,o);O1.globalCompositeOperation='source-over';O1.clearRect(0,0,1080,1920);par(a,{...o,q:O1});let g;const e=lp(-.12,1.12,p),d=.07;
 if(yon==='yukari'){const y=lp(1215,610,e);g=O1.createLinearGradient(0,y-40,0,y+40);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000')}else{const L=yon==='sag'?lp(x0,x1,e):lp(x1,x0,e);g=O1.createLinearGradient(L-60,0,L+60,0);g.addColorStop(yon==='sag'?1:0,'rgba(0,0,0,0)');g.addColorStop(yon==='sag'?0:1,'#000')}
 O1.globalCompositeOperation='destination-in';O1.fillStyle=g;O1.fillRect(0,0,1080,1920);c.drawImage(O1.canvas,0,0)}
function boya(a,renk,al,o={}){par(a,o);if(al<=0)return;O2.globalCompositeOperation='source-over';O2.clearRect(0,0,1080,1920);par(a,{...o,q:O2});O2.globalCompositeOperation='source-in';O2.fillStyle=renk;O2.fillRect(0,0,1080,1920);c.save();c.globalAlpha=al;c.globalCompositeOperation='multiply';c.drawImage(O2.canvas,0,0);c.restore()}
const pA=(x=0)=>c.drawImage(G.plakaA,-216+x,-384,1512,2688),pB=(x=0,y=0)=>c.drawImage(G.plakaB,-162+x,-288+y,1404,2496);
const F='"Poppins","DejaVu Sans",sans-serif';
function yaz(t,x,y,z,f,al=1,kw=.17){if(al<=0)return;c.save();c.globalAlpha*=al;c.font=`800 ${z}px ${F}`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=z*.16;c.shadowOffsetY=z*.06;c.strokeStyle='#17130f';c.lineWidth=z*kw;c.strokeText(t,x,y);c.shadowColor='transparent';c.fillStyle=f;c.fillText(t,x,y);c.restore()}
const buyuk=(t,x,y,z,f,q)=>{if(q<=0)return;c.save();c.translate(x,y);const s=bk(q);c.scale(s,s);yaz(t,0,0,z,f);c.restore()};
const top3=(x,y,r,a,b,d,al=1)=>{if(r<=.3)return;c.save();c.globalAlpha*=al;const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,d);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.restore()};
const isik=(x,y,r,renk,al)=>{c.save();c.globalAlpha*=al;c.globalCompositeOperation='screen';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,renk);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const parilti=(x,y,q,z=90)=>{if(q<=0||q>=1)return;c.save();c.translate(x,y);c.rotate(q*1.2);c.globalCompositeOperation='screen';c.globalAlpha=Math.sin(q*Math.PI);for(let i=0;i<4;i++){c.rotate(Math.PI/2);const g=c.createLinearGradient(0,0,0,-z*2);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(-z*.11,0);c.lineTo(0,-z*2);c.lineTo(z*.11,0);c.fill()}isik(0,0,z,'rgba(255,255,255,.9)',1);c.restore()};
function topak(n,t,t0,sure,x,y,vx,vy,z=1,sd=0,cm=0){for(let i=0;i<n;i++){const u=(t-t0-R(i+sd)*sure*.45)/(sure*.62);if(u<0||u>1)continue;const a=vx*(R(i+sd+9)-.5)*2+(vx<0?0:0),px=x+a*u+vx*.25*u,py=y-(vy*(.35+R(i+sd+20)*.65))*Math.sin(u*Math.PI*.92)+u*u*60,r=(5+R(i+sd+30)*17)*z;top3(px,py,r,cm?'#9a6a42':'#8d6a48',cm?'#5a351b':'#54361f',cm?'#2a150a':'#24140a',u>.85?(1-u)/.15:1)}}
const toz=(t,x,y,n,yay,al,sd=0)=>{for(let i=0;i<n;i++){const u=(t*.8+R(i+sd))%1,a=R(i+sd+3)*TAU;c.save();c.globalAlpha=al*Math.sin(u*Math.PI)*.4;const px=x+Math.cos(a)*yay*(.3+u),py=y-Math.abs(Math.sin(a))*yay*.34*(.4+u)-u*30,r=50+R(i+sd+6)*70*(.6+u),g=c.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(196,164,124,.9)');g.addColorStop(1,'rgba(196,164,124,0)');c.fillStyle=g;c.fillRect(px-r,py-r,2*r,2*r);c.restore()}};
// toprağın altını gösteren yuvarlak kesit
function kesit(x,y,r,t,kar=0,parla=1){if(r<4)return;c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;c.shadowOffsetY=14;c.fillStyle='#000';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.restore();c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();const k=r*2.7;c.drawImage(G.kesit,x-k*.46,y-k*.52,k,k);isik(x+r*.06,y+r*.12,r*.95,'rgba(255,190,80,.75)',parla*(.55+.2*Math.sin(t*5)));const m=r*1.08;c.save();c.translate(x+r*.06,y+r*.12);c.rotate(Math.sin(t*1.7)*.06);c.drawImage(G.mantar,-m/2,-m/2,m,m);c.restore();if(kar>0){c.fillStyle=`rgba(4,3,3,${kar})`;c.fillRect(x-r,y-r,2*r,2*r)}const g=c.createRadialGradient(x,y,r*.72,x,y,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();c.lineWidth=11;const g2=c.createLinearGradient(x-r,y-r,x+r,y+r);g2.addColorStop(0,'#fff7e2');g2.addColorStop(.5,'#c9b48a');g2.addColorStop(1,'#7c6845');c.strokeStyle=g2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
// kamera
const kam=(x,y,z,r=0)=>{c.translate(540,960);if(r)c.rotate(r);c.scale(z,z);c.translate(-x,-y)};
const sar=(t,t0,g,d=.35)=>{const u=t-t0;return u>0&&u<d?[Math.sin(u*95)*g*(1-u/d),Math.cos(u*113)*g*(1-u/d)]:[0,0]};
const yur=(on,t,h=1.15)=>on+nn(Math.floor(((t*h)%1)*12));
const KOK=[822,1115]; // toprağa değen burun (A)
const BN=[905,905]; // burun ucu (B)
const tg=.1,bas=k=>T[k]-tg;
const SAHNE=[
// 0 ayet: gün batımı, siluet aile
[0,(t,q)=>{c.save();kam(540,900,lp(1.12,1.22,q));pA(lp(-20,20,q));c.save();c.globalCompositeOperation='multiply';let g=c.createLinearGradient(0,-300,0,2000);g.addColorStop(0,'#5a4a86');g.addColorStop(.42,'#ff9a5a');g.addColorStop(.62,'#a04a2c');g.addColorStop(1,'#2a1420');c.fillStyle=g;c.fillRect(-300,-400,1700,2700);c.restore();isik(700,820,620,'rgba(255,190,110,.95)',.95);isik(700,820,120,'rgba(255,244,214,1)',1);
 const sil_=(a,o)=>{O2.globalCompositeOperation='source-over';O2.clearRect(0,0,1080,1920);par(a,{...o,q:O2});O2.globalCompositeOperation='source-in';O2.fillStyle='#1c0d12';O2.fillRect(0,0,1080,1920);c.drawImage(O2.canvas,0,0)};
 const x=lp(-150,90,t/3.1);sil_(yur('deri_yur',t,1.05),{x:x+130,s:.62});for(let i=0;i<3;i++)sil_('yavru_yan'+[1,0,2,0][Math.floor(t*7+i*1.3)%4],{x:x-300-i*150,s:.25,y:-Math.abs(Math.sin(t*11+i))*7});c.restore();
 const a=sm(ar(t,.15,.7));yaz('“Allah dilediğini yaratır.”',540,430,66,'#ffffff',a,.1);yaz('Nûr Suresi, 45',540,525,42,'#ffd27a',sm(ar(t,.5,1.1)),.1)}],
// k01 iskelet yürür
[T.k01-.35,(t,q,t0)=>{const u=t-t0,dur=sm(ar(t,w('k01',5)-.5,w('k01',5)));c.save();kam(lp(520,560,q),lp(900,1010,sm(q)),lp(1.22,1.05,sm(q)));const px=lp(-430,0,eo(ar(t,t0,w('k01',5))));pA(-px*.22-50);
 if(t<w('k01',5)-.02)par(yur('isk_yur',t),{x:px});else par('isk_dur',{x:px});
 const k=bk(ar(t,w('k01',6),w('k01',6)+.4));kesit(800,1370,250*k,t);c.restore()}],
// k02 göremiyor
[bas('k02'),(t,q)=>{const kr=sm(ar(t,w('k02',3)-.1,w('k02',3)+.3));c.save();kam(lp(660,680,q),lp(1000,1015,q),lp(1.28,1.42,q));pA(-50);par('isk_dur');kesit(800,1330,235,t,kr*.93,1-kr);c.save();c.translate(800,1330);const s=bk(ar(t,w('k02',3),w('k02',3)+.3));c.scale(s,s);yaz('?',0,4,230,'#ffd22e');c.restore();c.restore()}],
// k03 koku genleri (B)
[bas('k03'),(t,q)=>{const g0=w('k03',1)-.1;c.save();kam(lp(620,700,q),lp(900,890,q),lp(1.08,1.28,q));pB(lp(10,-14,q));par('b_kafa');const [bx,by]=[800,850];
 const ak=ar(t,g0,son('k03'));isik(bx,by,330,'rgba(255,200,90,.9)',ak*.9);
 for(let i=0;i<130;i++){const u=((t-g0)*.62+R(i))%1;if(t<g0+R(i)*.25)continue;const a0=R(i+5)*TAU,d=lp(720,16,eo(u)),a=a0+u*3.2,x=bx+Math.cos(a)*d,y=by+Math.sin(a)*d*.8;const k=i%3;top3(x,y,(7+R(i+8)*9)*(1-u*.45),['#fff6c0','#c9fbff','#ffd0ec'][k],['#ffc02e','#3fc4e8','#f0609c'][k],['#a85e00','#0b5c86','#8a1650'][k],Math.sin(u*Math.PI)*.95)}
 c.restore();const n=Math.round(1113*eo(ar(t,g0+.1,son('k03')-.25)));buyuk((n>999?'1.'+String(n-1000).padStart(3,'0'):n)+' KOKU GENİ',540,400,84,'#ffd22e',ar(t,g0,g0+.25))}],
// k04 kokuyu aldı / eli yok (A)
[bas('k04'),(t,q)=>{const e=w('k04',2)-.12,b=t>e;c.save();if(!b)kam(660,1030,lp(1.18,1.3,ar(t,T.k04,e)));else{const s=sar(t,w('k04',5),10);kam(700+s[0],1080+s[1],lp(1.9,2.05,ar(t,e,son('k04'))))}pA(-50);par('isk_dur',b?{r:0}:{y:0});
 if(!b){kesit(800,1370,225,t);for(let i=0;i<5;i++){const u=(t*.75+i/5)%1;c.save();c.globalAlpha=Math.sin(u*Math.PI)*.85;c.lineCap='round';c.translate(lp(830,985,u),lp(1180,905,u));c.rotate(-1.1);for(const[l,f]of[[16,'rgba(120,70,10,.45)'],[9,'#ffd76a']]){c.strokeStyle=f;c.lineWidth=l;c.beginPath();for(let k=0;k<=20;k++)c.lineTo(k*5-50,Math.sin(k*.62+t*6)*12);c.stroke()}c.restore()}}
 else{const p=bk(ar(t,w('k04',4),w('k04',4)+.22));c.save();c.translate(690,1140);c.scale(p,p);c.lineCap='round';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=12;for(const[l,f]of[[40,'#2a0a08'],[25,'#ff3b2e']]){c.strokeStyle=f;c.lineWidth=l;c.beginPath();c.moveTo(-85,-85);c.lineTo(85,85);c.moveTo(85,-85);c.lineTo(-85,85);c.stroke()}c.restore()}c.restore()}],
// k05 kürek burun (B)
[bas('k05'),(t,q)=>{const g0=w('k05',1)-.12,p=ar(t,g0,g0+.24),s=sar(t,g0+.22,16);c.save();kam(720+s[0],930+s[1],lp(1.12,1.24,q));pB(-10);par('b_kafa');if(p>0){const z=1-p*p;par('b_kurek',{x:z*520,y:-z*620,r:z*1.1,ox:900,oy:930});parilti(985,1010,ar(t,g0+.3,g0+1.),120)}c.restore()}],
// k06 yumuşak burun ezilir (B)
[bas('k06'),(t,q)=>{const e0=w('k06',3)-.05,ez=t<w('k06',2)?.10*Math.sin((t-T.k06)*9):lp(0,1,sm(ar(t,w('k06',2),e0+.12)))*(t<e0+.12?1:.86+.14*Math.cos((t-e0)*22)*Math.exp(-(t-e0)*4)),s=sar(t,e0+.1,14);c.save();kam(760+s[0],920+s[1],lp(1.25,1.38,q));pB(-16);par('b_kafa');const yk=sm(ar(t,w('k06',2)-.15,e0));
 par('b_et',{ox:800,oy:870,sx:1-.52*cl(ez),sy:1+.42*cl(ez)+(ez<0?ez*.2:0)});
 if(yk>0){const x=lp(1500,930-20*cl(ez),yk);c.save();c.beginPath();c.moveTo(x+18,420);for(let i=0;i<=22;i++)c.lineTo(x+Math.sin(i*1.9)*16+Math.sin(i*.7)*14,420+i*46);c.lineTo(x+900,1432);c.lineTo(x+900,420);c.closePath();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=46;c.shadowOffsetX=-16;c.fillStyle='#3a2212';c.fill();c.shadowColor='transparent';c.clip();c.drawImage(G.kesit,x-60,400,1080,1080);c.restore()}topak(26,t,e0,.9,935,930,-420,380,1,3);c.restore()}],
// k07 kıkırdak + kemik (B)
[bas('k07'),(t,q)=>{const a0=w('k07',1)-.12,b0=w('k07',7)-.1,p=ar(t,a0,a0+.24),r=ar(t,b0,b0+.24),s=sar(t,a0+.22,13),s2=sar(t,b0+.22,13);c.save();kam(lp(740,790,q)+s[0]+s2[0],lp(900,880,q)+s[1]+s2[1],lp(1.3,1.52,q));pB(-16);par('b_kafa');
 if(r>0){const z=(1-r)**2;par('b_kemik',{y:-z*760,ox:860,oy:850})}const it=t>b0-.25?sm(ar(t,b0-.25,b0))*(1-sm(ar(t,b0+.3,b0+.55)))*110:0;if(p>0){const z=(1-p)**2;isik(912,905,230,'rgba(90,210,255,.8)',.45);par('b_kikirdak',{x:z*640+it,r:z*1.6,ox:905,oy:905})}
 if(r>=1)isik(850,850,190,'rgba(255,200,110,.9)',.7*Math.exp(-(t-b0)*1.2));parilti(925,850,ar(t,a0+.3,a0+.95));parilti(850,835,ar(t,b0+.3,b0+.95));c.restore();
 buyuk('KIKIRDAK',540,400,84,'#7fdcff',ar(t,a0+.2,a0+.42)*(t<b0-.1?1:0));buyuk('KEMİK',540,400,84,'#ffe2a0',ar(t,b0+.2,b0+.42))}],
// k08 kaslar + kazma (A)
[bas('k08'),(t,q)=>{const m0=w('k08',2)-.15,k0=w('k08',4),kz=t>k0,cik=son('k08')+1.0,s=kz&&t<cik?[Math.sin(t*61)*3,Math.cos(t*47)*3]:[0,0];c.save();const z=kz?lp(1.36,1.28,ar(t,k0,k0+2.4)):lp(1.14,1.3,ar(t,T.k08,k0));kam((kz?640:lp(560,640,ar(t,T.k08,k0)))+s[0],(kz?1010:960)+s[1],z);pA(kz?-50-ar(t,k0,cik)*46:-50);
 if(!kz){par('isk_burun');sil('kas_kaz0',ar(t,m0,m0+1.),'sol')}else{let i;if(t<k0+.32)i=Math.min(3,Math.floor((t-k0)/.08));else if(t<cik)i=[3,4,6,4,5,7][Math.floor(t*11)%6];else i=Math.max(0,3-Math.floor((t-cik)/.08));
  const cu=eo(ar(t,k0+.3,cik));c.save();c.translate(KOK[0]+18,1190);c.scale(cu,cu);const g=c.createRadialGradient(0,0,10,0,0,150);g.addColorStop(0,'#120803');g.addColorStop(.75,'#2c170b');g.addColorStop(1,'rgba(60,34,18,0)');c.scale(1,.36);c.fillStyle=g;c.beginPath();c.arc(0,0,150,0,TAU);c.fill();c.restore();
  par('kas_kaz'+i,{});if(t>k0+.3&&t<cik+.25){topak(70,t%1.05+0,0,1.05,KOK[0]+10,1180,330,430,1,40);topak(40,(t+.5)%1.05,0,1.05,KOK[0]+10,1180,-380,360,.8,90);toz(t,KOK[0]+10,1190,9,190,1)}
  const o=ar(t,cik-.1,cik+.4);if(o>0){const m=150,x=lp(KOK[0]+20,900,o),y=lp(1190,1150,o)-Math.sin(o*Math.PI)*230;isik(x,y,170,'rgba(255,200,90,.8)',.8);c.save();c.translate(x,y);c.rotate(o*5);c.drawImage(G.mantar,-m/2,-m/2,m,m);c.restore();parilti(x,y-40,ar(t,cik+.35,cik+.9))}}c.restore()}],
// k09 ısındı → deri
[bas('k09'),(t,q)=>{const d0=w('k09',2)-.1,h=sm(ar(t,T.k09-.1,T.k09+.6)),nf=Math.sin(t*13)*.006;c.save();const yk=t>w('k09',3)-.1;kam(yk?760:lp(560,585,q),yk?880:930,yk?lp(1.75,1.9,ar(t,w('k09',3),son('k09'))):lp(1.12,1.2,q));pA(-50);c.fillStyle=`rgba(255,96,20,${h*.13})`;c.fillRect(-300,-400,1700,2700);isik(560,900,620,'rgba(255,90,20,.8)',h*.42);
 const o={sy:1+nf};if(t<d0+.9)boya('kas_kaz0','#ff8a5c',h*.6,o);if(t>=d0){if(t<d0+.9)sil('deri_dur0',ar(t,d0,d0+.8),'sag',o);else boya('deri_dur0','#ff7a60',.62,o)}
 for(let i=0;i<9;i++){const u=(t*.55+i/9)%1,x=170+i*82;c.save();c.globalAlpha=Math.sin(u*Math.PI)*.5*h;c.filter='blur(5px)';c.lineCap='round';c.strokeStyle='#fff1e2';c.lineWidth=15;c.beginPath();for(let k=0;k<=14;k++)c.lineTo(x+Math.sin(k*.6+t*4+i)*15,740-u*240-k*9);c.stroke();c.restore()}
 if(yk){const p=ar(t,w('k09',4),w('k09',4)+.35),x=852,y=838+eo(p)*0;const z=bk(p)*20;c.save();c.translate(x,y);c.scale(z/20,z/20);const g=c.createRadialGradient(-6,2,1,0,6,24);g.addColorStop(0,'#f4fdff');g.addColorStop(.5,'#8fd6f5');g.addColorStop(1,'#2c7fb0');c.fillStyle=g;c.beginPath();c.moveTo(0,-30);c.bezierCurveTo(7,-12,20,-3,20,10);c.arc(0,10,20,0,Math.PI);c.bezierCurveTo(-20,-3,-7,-12,0,-30);c.fill();c.restore()}
 c.restore();buyuk('ISINDI!',540,400,104,'#ff5a3c',ar(t,w('k09',1),w('k09',1)+.2)*(t<d0+.1?1:0));buyuk('SADECE 1 DAMLA',540,400,82,'#7fdcff',yk?ar(t,w('k09',4),w('k09',4)+.25):0)}],
// k10 çamur
[bas('k10'),(t,q)=>{const s0=w('k10',1)+.05,p=ar(t,s0-.32,s0),in_=t>=s0,s=sar(t,s0,20),z=lp(1.1,1.22,q);c.save();kam(560+s[0],980+s[1],z);pA(-50);par('birikinti',{ox:560,oy:1185,s:bk(ar(t,T.k10-.1,T.k10+.3))*1.02,sy:1.15});
 const h=1-ar(t,s0+.2,son('k10')),dy=in_?62+Math.sin(t*5)*4:-Math.sin(p*Math.PI)*170+62*p*p,r=in_?Math.sin(t*6)*.018:0;
 c.save();if(in_||p>.8){c.beginPath();c.rect(-300,-400,1700,1622);c.clip()}boya('deri_dur0','#ff7a60',h*.62,{y:dy,r});if(in_){sil('camur0',ar(t,s0+.05,s0+.6),'yukari',{y:dy,r});const f=ar(t,s0+.7,s0+1.4);if(f>0)par('camur1',{y:dy,r,al:f})}c.restore();
 if(in_){c.save();c.beginPath();c.moveTo(20,1208);c.quadraticCurveTo(560,1262,1080,1196);c.lineTo(1080,1420);c.lineTo(20,1420);c.closePath();c.clip();par('birikinti',{ox:560,oy:1185,s:1.02,sy:1.15});c.restore();topak(90,t,s0,1.1,540,1190,620,640,1.5,7,1);topak(26,(t-s0)%.8,0,.8,540,1200,480,190,.9,60,1)}
 c.restore();const g0=w('k10',2)-.05;buyuk('−2 °C',540,400,130,'#6fd0ff',ar(t,g0,g0+.25))}],
// k11 güneş kremi
[bas('k11'),(t,q)=>{const g0=w('k11',4)-.35;c.save();kam(lp(560,620,q),lp(850,840,q),lp(1.08,1.22,q));pA(-50);par(t>g0+.2?'camur3':'camur1',{sy:1+Math.sin(t*3)*.004});const [sx_,sy_]=[930,330];isik(sx_,sy_,640,'rgba(255,214,120,.9)',.9);top3(sx_,sy_,92,'#fffdf0','#ffe79a','#ffb52e');isik(sx_,sy_,200,'rgba(255,250,220,1)',.8);
 if(t>g0)for(let i=0;i<7;i++){const u=((t-g0)*1.15+i/7)%1,hx=300+i*62,hy=742+Math.abs(i-3)*3;const a=u<.55,k=a?u/.55:(u-.55)/.45,x=a?lp(sx_-40,hx,k):lp(hx,hx-330,k),y=a?lp(sy_+70,hy,k):lp(hy,hy-420,k),an=a?Math.atan2(hy-sy_-70,hx-sx_+40):Math.atan2(-420,-330);c.save();c.translate(x,y);c.rotate(an);c.globalAlpha=a?1:1-k;c.globalCompositeOperation='screen';const g=c.createLinearGradient(-95,0,30,0);g.addColorStop(0,'rgba(255,200,60,0)');g.addColorStop(1,'#ffe27a');c.fillStyle=g;c.beginPath();c.roundRect(-95,-7,125,14,7);c.fill();c.restore();if(!a&&k<.35)isik(hx,hy,70,'rgba(255,230,140,1)',1-k/.35)}
 c.restore();buyuk('GÜNEŞ KREMİ',500,560,88,'#ffd22e',ar(t,w('k11',4),w('k11',4)+.25))}],
// k12 yavrular
[bas('k12'),(t,q)=>{const e0=w('k12',3)-.05,ka=ar(t,e0,e0+.35);c.save();const s=ka>0?[Math.sin(t*50)*3,Math.cos(t*43)*3]:[0,0];kam(lp(520,480,ka)+s[0],lp(960,1040,ka)+s[1],lp(1.05,1.42,sm(ka)));pA(-50);par(ka>0?'deri_dur1':'deri_dur0',{sy:1+Math.sin(t*3)*.004});
 for(let i=0;i<7;i++){const b=T.k12+.05+i*.13,u=eo(ar(t,b,b+1.25)),hd=180+i*82,x0=-420-i*60;if(ka<=0||t<e0+i*.03){par('yavru_yan'+[1,0,2,0][Math.floor(t*9+i*1.7)%4],{x:lp(x0,hd,u)-540,y:46+(i%3)*14-Math.abs(Math.sin(t*15+i))*18,s:.33})}
  else{const a=t*6.5+i*.9,x=440+Math.cos(a)*165+Math.sin(t*9+i)*26,y=54-Math.abs(Math.sin(a*1.25+i))*105;par(i%2?'yavru_arka':'yavru_yan'+(i%3),{x:x-540,y,s:.34,r:Math.sin(a*1.6)*.75,oy:YA})}}
 if(ka>0)toz(t,440,1200,16,240,1,5);c.restore()}],
// k13 sıraya
[bas('k13'),(t,q)=>{c.save();kam(490,1030,lp(1.36,1.26,q));pA(-50);par('deri_dur0',{sy:1+Math.sin(t*3)*.004});toz(t,440,1200,10,240,1-ar(t,T.k13,T.k13+.5),5);for(let i=0;i<6;i++){const b=T.k13+.22+i*.2,p=ar(t,b,b+.2),x=205+i*98;if(t<b){const a=t*6.5+i*.9;par('yavru_yan'+(i%3),{x:lp(440+Math.cos(a)*165,x,ar(t,b-.25,b))-540,y:50-Math.abs(Math.sin(a*1.25+i))*80,s:.33,r:Math.sin(a*1.6)*.5});continue}par('yavru_arka',{x:x-540,y:50-Math.sin(p*Math.PI)*60+Math.sin(t*10+i)*2,s:.36,sy:1+.12*Math.sin(p*Math.PI*2)*(1-p)});const z=bk(ar(t,b+.1,b+.3));if(z>0){top3(x,1290,33*z,'#fff3c4','#ffd22e','#c98a00');c.save();c.translate(x,1292);c.scale(z,z);yaz(i+1+'',0,0,40,'#fff');c.restore()}}c.restore()}],
// k14 yüz yakın: soru
[bas('k14'),(t,q)=>{c.save();kam(lp(640,690,q),lp(880,840,q),lp(1.05,1.3,sm(q)));pB(lp(14,-20,q));par('b_deri',{ox:200,oy:1100,r:Math.sin(t*1.6)*.008,sy:1+Math.sin(t*3)*.003});c.restore()}],
// k15 Hayır
[bas('k15'),(t,q)=>{c.save();kam(720,810,lp(1.5,1.62,q));pB(-20);par('b_deri2',{ox:200,oy:1100});c.restore();c.fillStyle=`rgba(0,0,0,${.35+.45*q})`;c.fillRect(0,0,1080,1920)}],
// k16 Allah yarattı
[bas('k16'),(t,q,t0)=>{const u=t-t0;c.save();kam(540,lp(930,900,q),lp(1.22,1.04,eo(u/3.5)));pA(lp(-20,-90,q));isik(780,420,1100,'rgba(255,206,120,.85)',.62);c.save();c.globalCompositeOperation='screen';c.translate(860,120);for(let i=0;i<9;i++){const a=1.15+i*.17+Math.sin(t*.35+i)*.03;c.save();c.rotate(a);const g=c.createLinearGradient(0,0,1700,0);g.addColorStop(0,'rgba(255,226,160,.30)');g.addColorStop(1,'rgba(255,226,160,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(1700,-46-20*R(i));c.lineTo(1700,46+20*R(i+3));c.fill();c.restore()}c.restore();
 const x=lp(-190,60,q);par(yur('deri_yur',t,.95),{x:x+50});for(let i=0;i<4;i++)par('yavru_yan'+[1,0,2,0][Math.floor(t*7+i*1.3)%4],{x:x+[-370,-210,-60,110][i],y:52+(i%2)*26-Math.abs(Math.sin(t*11+i))*8,s:.33});
 for(let i=0;i<46;i++){const k=(t*.09+R(i))%1;isik(R(i+4)*1200-60+Math.sin(t+i)*26,1500-k*1400,5+R(i+7)*11,'rgba(255,240,190,1)',Math.sin(k*Math.PI)*.9)}
 c.restore();const p=ar(t,T.k16-.05,T.k16+.35);c.save();c.translate(540,470);const s=lp(.86,1,eo(p))*(1+u*.006);c.scale(s,s);yaz('Allah yarattı.',0,0,132,'#ffe08a',p,.14);c.restore();const son_=ar(t,SON-.5,SON);if(son_>0){c.fillStyle=`rgba(0,0,0,${son_})`;c.fillRect(0,0,1080,1920)}}]
];
// iki kelimelik altyazı, vurgu sarı
const VUR=new Set('hayvan toprağın altından göremiyor. binden fazla aldı! kürek ezilir. kıkırdak kemik kalın kaslar. saban ısındı. terlemiyor. Çamura serinliyor. güneş kremi yavrular eziyor. ayrı yer sen'.split(' '));
const ALT=[];for(const k in KL){if(k==='k16')continue;const L=KL[k];let i=0;while(i<L.length){let g=[L[i]];if(i+1<L.length&&!/[.!?,]$/.test(L[i][2])&&(L[i][2]+L[i+1][2]).length<=17)g.push(L[i+1]);ALT.push(g);i+=g.length}}
ALT.forEach((g,i)=>{g.a=g[0][0]-.04;const n=ALT[i+1];g.b=Math.min(g[g.length-1][1]+.35,n?n[0][0]-.04:9e9)});
function altyazi(t){for(const g of ALT){if(t<g.a||t>=g.b)continue;const z=74;c.font=`800 ${z}px ${F}`;const bo=c.measureText(' ').width*.86,W=g.map(q=>c.measureText(q[2]).width),top=W.reduce((a,b)=>a+b,0)+bo*(g.length-1),s=.84+.16*bk((t-g.a)/.13);c.save();c.translate(540,1440);c.scale(s,s);let x=-top/2;g.forEach((q,i)=>{const v=VUR.has(q[2])||VUR.has(q[2].toLowerCase());yaz(q[2],x+W[i]/2,0,z,v?'#ffd22e':'#ffffff');x+=W[i]+bo});c.restore()}}
function ciz(fr){const t=fr/30;c.setTransform(KS,0,0,KS,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,1080,1920);let i=0;while(i+1<SAHNE.length&&t>=SAHNE[i+1][0])i++;const a=SAHNE[i][0],b=i+1<SAHNE.length?SAHNE[i+1][0]:SON;SAHNE[i][1](t,cl((t-a)/(b-a)),a);
 c.setTransform(KS,0,0,KS,0,0);const v=c.createRadialGradient(540,880,620,540,960,1230);v.addColorStop(0,'rgba(10,6,4,0)');v.addColorStop(1,'rgba(10,6,4,.46)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
 const fl=t<1?0:Math.max(0,1-Math.abs(t-SAHNE[1][0])/.16);if(fl>0){c.fillStyle=`rgba(255,246,226,${fl})`;c.fillRect(0,0,1080,1920)}const f2=Math.max(0,1-(t-SAHNE[SAHNE.length-1][0])/.5);if(t>=SAHNE[SAHNE.length-1][0]&&f2>0){c.fillStyle=`rgba(255,240,205,${f2*.9})`;c.fillRect(0,0,1080,1920)}
 altyazi(t)}
function boyut(k){KS=k;CV.width=1080*k;CV.height=1920*k;c=CV.getContext('2d')}boyut(1);
const FILM={N:Math.round(SON*30),ciz,boyut,jpg:q=>CV.toDataURL('image/jpeg',q)};
