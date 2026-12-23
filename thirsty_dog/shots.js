let TL; const B=n=>TL.sentences[n-1].start, E=n=>TL.sentences[n-1].end;
const blink=(t,o=0)=>{const q=(t+o)%3.1;return q<.16?sin(q/.16*PI):0};
const talk=0;
function skyDay(t){c.fillStyle=grad(0,1500,[0,'#4fb7dd'],[.55,'#a9e0e2'],[1,'#ffe6b0']);c.fillRect(-900,-1200,2900,4400)}
function desert(t,px=0,night=0){ // paralaks kum tepeleri
  cam(540+px*.12,960,1,()=>{dune(1010,46,1.2,'#f7cf8d',{n:18})});cam(540+px*.3,960,1,()=>{dune(1120,54,3.4,'#f2b86f',{n:26})});}
const SH=[];const shot=(a,b,f,tr)=>SH.push({a,b,f,tr});
function build(){SH.length=0;const g=.12;
// 0 — fener açılışı
shot(0,B(1)-.08,(t,p)=>{c.fillStyle=grad(0,1920,[0,'#141a4a'],[.6,'#37327a'],[1,'#7a4a8a']);c.fillRect(0,0,1080,1920);stars(80,1300,t);cam(540,960,1+t*.03,()=>{dune(1560,40,.4,'#4b3b7c',{edge:'rgba(190,160,240,.4)',rip:'rgba(20,10,50,.2)'});lantern(540,820,1.75,t,back(.15,.75,t))});
  const a=ss(.25,.7,t);c.globalAlpha=a;c.textAlign='center';c.font='bold 122px "Comic Relief"';c.lineJoin='round';c.strokeStyle='#2a1c4d';c.lineWidth=22;for(const[i,w]of['Little Lantern','Stories'].entries()){c.strokeText(w,540,1270+i*128);c.fillStyle='#ffe08a';c.fillText(w,540,1270+i*128)}c.globalAlpha=1});
// 1 — ayakkabıya dolan su
shot(B(1)-.08,B(3)-g,(t,p,T)=>{const t2=T-B(2),pk=back(0,.5,t2);skyDay(t);sun(850,330,110,T);cloud(240,420,1.2);cam(540,960-pk*30,1.0+t*.012,()=>{desert(T);dune(1330,30,2,'#eda75c',{n:30});
  if(t2>0){c.save();c.beginPath();c.rect(-200,0,1500,1462);c.clip();dog(610,1790-pk*330,1.35,{sit:1,dir:-1,hrot:.06*sin(T*6),look:[-.5,.5],up:8,brow:0,tongue:.4+.15*sin(T*14),ear:.3*sin(T*8),blink:blink(T)},T);c.restore()};
  const fil=clamp(t/(B(2)-B(1)-.1));shadow(560,1470,330,.25);at(540,1470,2.7,sin(T*2)*.01,()=>shoe(.15+.85*fil,T));
  if(fil<1){const x=420;c.strokeStyle='#8fe0f7';c.lineWidth=42;c.lineCap='round';c.beginPath();c.moveTo(x+sin(T*9)*4,-100);c.lineTo(x,1215+(1-fil)*40);c.stroke();c.strokeStyle='#d8f7ff';c.lineWidth=12;c.beginPath();c.moveTo(x-9,-100);c.lineTo(x-8,1200);c.stroke()}
  for(let i=0;i<9;i++){const q=(T*1.5+i*.123)%1;if(fil<1||i<3)drop(420+(rnd(i)-.5)*420*q,1215-sin(q*PI)*170*(.5+rnd(i+3)),.7*(1-q*.4))}})});
// 2 — yol, güneş
shot(B(3)-g,B(5)-g,(t,p,T)=>{const up=ss(B(4)-.25,B(4)+.45,T);const tr=t*105;cam(540,960-up*430,1+up*.18,()=>{skyDay(t);const sx=640,sy=260+up*60;sun(sx,sy,130+up*50,T);cloud(150+t*8,330,1.1);cloud(980+t*5,560,.8);desert(T,tr);
  cam(540+tr,960,1,()=>{palm(1240,1290,.9,T);dune(1270,34,5.2,'#eda75c',{n:60,h:900});c.fillStyle='rgba(255,226,170,.75)';c.beginPath();c.moveTo(-900,1500);c.lineTo(2600,1480);c.lineTo(2600,1610);c.lineTo(-900,1640);c.fill();rock(120,1400,.8);rock(1500,1700,1.1);rock(760,1760,.6);
   const mx=430+tr+t*22;shadow(mx,1575,150);man(mx,1570,1.05,{walk:t*.95,rot:.07,lid:.42,mouth:'pant',mo:.5+.5*sin(T*9),brow:-.8,sweat:1,hl:[-60,-90+sin(t*6)*12],hr:[104,-86-sin(t*6)*12],hy:8+sin(t*6)*4},T);
   for(let i=0;i<4;i++){const q=(t*.95*2+i*.25)%1;c.globalAlpha=(1-q)*.5;circ(mx-60-q*110,1565-q*34,12+q*24,'#ffe3b0')}c.globalAlpha=1})})});
// 3 — kuru boğaz
shot(B(5)-g,B(6)-g,(t,p,T)=>{skyDay(t);sun(880,300,120,T);desert(T,300);c.fillStyle='rgba(255,170,70,.16)';c.fillRect(0,0,1080,1920);const co=T-B(5)-1.15,k=co>0&&co<.35?sin(co/.35*PI):0;cam(540,960,1+t*.03,()=>man(540,2030+k*22,2.35,{lid:.4,mouth:k?'o':'dry',brow:-1,look:[.2,.5],sweat:1,arms:1,hr:[34,-300],bend:40,headFront:0,hrot:sin(T*2)*.05+k*.12,hy:-8},T));
  if(co>0)for(let i=0;i<26;i++){const q=clamp(co*1.1-rnd(i)*.15);if(q>0&&q<1){c.globalAlpha=(1-q);circ(590+q*(260+rnd(i+4)*330),1190+(rnd(i+8)-.4)*q*260+q*q*160,7+rnd(i)*20*(1+q),i%2?'#f0c078':'#fbe0ab')}}c.globalAlpha=1});
// 4 — kuyu!
shot(B(6)-g,B(7)-g,(t,p,T)=>{const j=Math.abs(sin(clamp(t/.95)*PI*2))*(t<.95?1:0);skyDay(t);sun(200,300,90,T);cloud(760,420,1.1);cam(540,960,1.04-ss(0,.4,t)*.04,()=>{desert(T,500);palm(900,1310,1.25,T);dune(1300,24,.7,'#eda75c',{n:50,h:900});wellTop(740,1560,1.05,true);wellTop(740,1560,1.05);
  shadow(270,1590,150-j*50);man(270,1585-j*130,1.08,{pup:1.15,up:12,brow:0,look:[.7,.1],mouth:'grin',hl:[-150,-420-j*30],hr:[150,-430-j*30],bl:-1,br:-1,fl:[-48-j*20,j*8],fr:[50+j*24,j*4]},T);
  for(let i=0;i<6;i++){const a=i*PI/3+T;sparkle(740+cos(a)*(270+20*sin(T*5)),1400+sin(a)*190,.9+.4*sin(T*7+i*2),.9)}})});
// 5 — kuyuya iniş ve içiş
shot(B(7)-g,B(9)-g,(t,p,T)=>{const d0=B(7),wd=1.55,dn=ss(d0,d0+wd,T),y=lerp(620,2290,dn);const dr=T-(d0+wd+.12),ah=T-B(8);
  cam(540,lerp(900,1930,dn),1+ss(B(8)-.2,B(8)+.3,T)*.28,()=>{shaft(T,1);const go=dn<1&&dn>0,w=y/95;
  if(ah>-.05){man(560,2440,1,{happy:1,mouth:'grin',belly:22,hl:[-120,-330],hr:[70,-190],br:2,bl:-1,sweat:0,hy:sin(T*4)*3},T);water(T,1)}
  else if(dn>=1){const s=sin(dr*7);man(560,2440,1,{mouth:'drink',lid:.55,brow:0,belly:clamp(dr/1.6)*22,headFront:1,hl:[-34,-352+s*8],hr:[62,-350+s*8],hrot:-.1+s*.04,look:[0,.6]},T);at(562,2096+s*8,1,0,()=>{shp(P(p=>{p.moveTo(-46,-16);p.quadraticCurveTo(0,44,50,-16);p.closePath()}),'#7fd8f5',{lw:5,shade:.05})});water(T,1);for(let i=0;i<5;i++){const q=(T*1.7+i*.2)%1;c.globalAlpha=1-q;drop(560+(i-2)*22,2130+q*190,.5)}c.globalAlpha=1}
  else{climb(y,w,T,{look:[0,.8]});water(T,1)}
  if(ah>0)for(let i=0;i<8;i++){const a=i*PI/4+.3,q=back(0,.4,ah);sparkle(560+cos(a)*300*q,2040+sin(a)*240*q,1+.3*sin(T*8+i),clamp(1.6-ah*.7))}
  })});
// 6 — yukarıda köpek
shot(B(9)-g,B(10)-g,(t,p,T)=>{const u=back(.05,.6,t),see=T-(E(9)-.75),k=see>0;skyDay(t);sun(880,280,95,T);cloud(220,390,1);cam(540+ss(0,.8,see)*30,1000,1+ss(-.2,.5,see)*.08,()=>{desert(T,500);palm(110,1300,1.1,T);dune(1300,24,.7,'#eda75c',{n:50,h:900});wellTop(330,1560,1.05,true);
  c.save();c.beginPath();c.rect(-300,-200,1700,1650);c.clip();man(330,1905-u*170,1.05,{mouth:k?'o':'smile',up:k?14:0,brow:0,look:k?[1,.35]:[-.4,-.4],hl:[-150,-305],hr:[150,-305],hrot:k?.08:0,blink:k?0:blink(T,1)},T);c.restore();wellTop(330,1560,1.05);for(const q of[-1,1]){circ(330+q*158,1424,30,INK);circ(330+q*158,1424,23,SK)}
  shadow(820,1610,140);dog(810,1605,.95,{sit:1,dir:-1,lid:.35,brow:-1,tongue:.5+.2*sin(T*13),bob:sin(T*13)*3,look:[-.7,-.2]},T)})});
// 7 — köpeğin yüzü, ıslak çamur
shot(B(10)-g,B(12)-g,(t,p,T)=>{const m=ss(B(11)-.15,B(11)+.5,T);skyDay(t);sun(200,260,95,T);desert(T,700);cam(540,960+m*120,1,()=>{dune(1300,20,.7,'#eda75c',{n:50,h:900});
  shp(P(p=>{p.moveTo(180,1640);p.bezierCurveTo(200,1540,840,1520,930,1640);p.bezierCurveTo(900,1770,240,1780,180,1640)}),'#8a563e',{lw:6,sw:20});c.globalAlpha=.5;c.fillStyle='#c79277';c.fill(ell(480,1610,120,18));c.fill(ell(730,1670,80,13));c.globalAlpha=1;
  if(m<.5)cam(540,960,1+t*.03,()=>dog(455,1690,2.5,{sit:1,bob:sin(T*12)*3,hrot:sin(T*1.5)*.04,lid:.4,brow:-1,up:4,tongue:1+.12*sin(T*12),look:[0,.2],ear:-.1},T));
  else{const l=sin(T*8);dog(430,1640,1.45,{hx:36,hy:138+l*10,hrot:.3,lid:.5,brow:-1,tongue:.62+l*.25,look:[.2,.8],tail:-1.1},T)}
  })});
// 8 — aynı susuzluk
shot(B(12)-g,B(13)-g,(t,p,T)=>{const th=back(.5,1,t);skyDay(t);desert(T,600);dune(1300,24,.7,'#eda75c',{n:50,h:900});cam(540,960,1+t*.02,()=>{shadow(320,1660,160);shadow(800,1660,140);man(320,1655,1.15,{look:[.8,.5],brow:-.9,up:6,mouth:'flat',hr:[44,-275],br:2.4,hrot:.06,blink:blink(T)},T);dog(800,1655,1.05,{sit:1,dir:-1,lid:.3,brow:-1,tongue:.5+.2*sin(T*13),look:[-.6,-.7]},T);
  at(540,560,th,0,()=>{shp(P(p=>{const n=11;for(let i=0;i<n;i++){const a=i*2*PI/n,r=1;p.ellipse(cos(a)*330,sin(a)*190,130,120,0,0,7);p.closePath()}}),'#fff',{lw:14,shade:0,ink:INK});c.fillStyle='#fff';for(let i=0;i<11;i++){const a=i*2*PI/11;c.fill(ell(cos(a)*330,sin(a)*190,126,116))}c.fill(ell(0,0,370,230));
   at(-190,20,1.25,0,()=>headMan({lid:.45,brow:-1,mouth:'pant',mo:.5+.5*sin(T*12),dir:1},T));at(200,20,1.35,0,()=>dogHead({lid:.45,brow:-1,tongue:.6+.2*sin(T*12),dir:-1},T));at(0,40,1,0,()=>{for(const q of[-14,16])line([[-26,q],[26,q]],13,'#d9503f')})});
  for(const[x,y,r]of[[400,905,34],[372,975,20]]){c.globalAlpha=clamp(th);shp(ell(x,y,r,r*.85),'#fff',{lw:7,shade:0});c.globalAlpha=1}})});
// 9 — kova yok, bardak yok
shot(B(13)-g,B(16)-g,(t,p,T)=>{const q=T-B(15),idea=T-(E(15)-.35),k=T<B(14)?-1:1;skyDay(t);sun(900,250,90,T);desert(T,600);dune(1300,24,.7,'#eda75c',{n:50,h:900});const it=(b,x,f)=>{const a=T-b;if(a>-.1&&q<0){at(x,560,back(-.1,.3,a)*1.5,sin(T*3)*.05,()=>{shp(ell(0,0,140,140),'#fff',{lw:9,shade:.05});f();const z=ss(.45,.7,a);if(z>0){line([[-86,-86],[-86+172*z,-86+172*z]],26,INK);line([[-86,-86],[-86+172*z,-86+172*z]],15,'#e2473d')}})}};
  cam(540,960+ss(.6,1.1,q)*70,1+ss(-.1,.5,q)*.1,()=>{shadow(540,1690,170);man(540,1685,1.25,q<0?{look:[k*.9,-.5],up:8,brow:0,mouth:'flat',hrot:k*.09,hl:[-165,-255],hr:[165,-255],bl:.6,br:.6}:idea>0?{pup:1.15,up:16,brow:0,mouth:'grin',look:[.5,.7],hr:[128,-440],br:-1.4,bare:0,fr:[70,-46],frot:-.35}:{look:[.5,1],brow:-.5,mouth:'flat',hr:[70,-330],br:2.3,hrot:.1,fr:[66,-30-10*sin(T*9)],frot:-.25},T);
  if(idea>0){at(540,760,back(0,.35,idea)*.62,0,()=>lantern(0,-60,1,T,1))}});
  it(B(13),300,()=>{shp(P(p=>{p.moveTo(-58,-36);p.lineTo(58,-36);p.lineTo(42,62);p.lineTo(-42,62)}),'#b9824f',{sw:16});line([[-54,-6],[54,-6]],7,INK);line([[-46,34],[46,34]],7,INK);c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,-36,56,PI,0);c.stroke()});
  it(B(14),780,()=>{shp(P(p=>{p.moveTo(-46,-54);p.lineTo(40,-54);p.lineTo(30,56);p.lineTo(-36,56)}),'#5cb7b0',{sw:16});c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.arc(42,-4,30,-1.4,1.5);c.stroke();c.strokeStyle='#5cb7b0';c.lineWidth=9;c.stroke()})});
// 10 — ayakkabıyı doldur
shot(B(16)-g,B(17)-g,(t,p,T)=>{const w=1.25,dn=ss(0,w,t),y=lerp(700,2290,dn),f=t-w;cam(540,lerp(980,2030,dn),1+ss(w,w+.6,t)*.35,()=>{shaft(T,1);if(f<0){climb(y,y/95,T,{bare:'r',look:[0,.8]});water(T,1)}else{const dip=ss(0,.35,f),lift=back(.75,1.25,f),hy=lerp(-190,-40,dip)-lift*230;man(500,2440,1,{bare:'r',look:[.8,.7-lift],mouth:lift>.5?'grin':'smile',brow:0,up:6,hl:[-104,-170],hr:[170,hy],br:.4},T);if(lift>.2)at(700,2440+hy+66,.95,.04,()=>shoe(1,T));water(T,1);if(lift<=.2)at(700,2440+hy+66,.95,.04,()=>{c.globalAlpha=.55;shoe(dip,T);c.globalAlpha=1});
  if(f>.2)for(let i=0;i<10;i++){const q=(f*1.1+i*.1)%1;c.globalAlpha=1-q;drop(700+(rnd(i)-.5)*240,2380-sin(q*PI)*130+q*60,.6)}c.globalAlpha=1}})});
// 11 — iki el lazım
shot(B(17)-g,B(18)-g,(t,p,T)=>{const h=t<1.05?0:1;cam(540,2010-ss(1.2,2,t)*60,1.3,()=>{shaft(T,1);man(500,2440,1,h?{bare:'r',look:[.7,-.9],mouth:'o',brow:-.6,up:8,hl:[-150,-330],hr:[165,-250],bl:-.7,br:.5}:{bare:'r',look:[.7,.4],mouth:'flat',brow:-.6,hl:[-120,-300+sin(T*9)*14],hr:[165,-250],br:.5},T);at(690,2256,.95,.04+sin(T*6)*.03,()=>shoe(1,T));water(T,1);
  if(!h)at(330,1960,back(.2,.5,t),0,()=>qm());else at(330,1940,back(1.05,1.35,t),.15,()=>qm())})});
// 12 — dişlerde
shot(B(18)-g,B(19)-g,(t,p,T)=>{const k=back(.75,1.05,t);cam(540,1500,1+k*.04,()=>{shaft(T,.8)});cam(540,960,1,()=>{const j=sin(T*22)*(k>.9?2:0);man(540+j,2110,2.45,{bare:'r',mouth:t>.8?'teeth':'open',mo:1.3,pup:1.1,look:t>.8?[.5,.7]:[.6,.6],brow:t>.8?.9:0,up:t>.8?0:10,hl:[-190,-330],hr:[190,-330],bl:-1,br:-1,hrot:-.03+sin(T*3)*.02,hx:-14},T);if(t<=.8)at(lerp(860,680,ss(.2,.8,t)),lerp(1640,1270,ss(.2,.8,t)),1.95,.05,()=>shoe(1,T));
  if(t>.8)for(let i=0;i<4;i++){const q=(T*1.2+i*.25)%1;c.globalAlpha=1-q;drop(560+i*60,1300+q*330,.8)}c.globalAlpha=1})});
// 13 — yukarı, yukarı
shot(B(19)-g,B(20)-g,(t,p,T)=>{const D=B(20)-B(19),st=clamp((t-g)/(D-.1))*3,n=Math.min(2,Math.floor(st)),fr=back(0,.55,st-n),y=2230-(n+fr)*520;const slip=st>1.55&&st<1.75?18*sin(T*40):0;cam(540,y-120,1.02,()=>{shaft(T,1);climb(y+slip,n+fr,T,{bare:'r',mouth:'teeth',brow:1,look:[.2,-.9],sweat:1,hy:-4},1);water(T,1);for(let i=0;i<5;i++){const q=(T*1.1+i*.2)%1;c.globalAlpha=1-q;drop(640+(i%3)*24,y-190+q*620,.55)}c.globalAlpha=1})});
// 14 — köpek içiyor
shot(B(20)-g,B(21)-.35,(t,p,T)=>{const l=sin(T*16);skyDay(t);sun(230,300,95,T);cloud(800,400,1.1);cam(540,1080,1.12+t*.03,()=>{desert(T,500);palm(1010,1310,1.1,T);dune(1300,24,.7,'#eda75c',{n:50,h:900});shadow(260,1650,170);shadow(700,1650,190);
  man(250,1700,1.12,{bare:'r',happy:1,mouth:'grin',hr:[176,-200],hl:[-80,-150],br:.5,rot:.05,hrot:.1+sin(T*3)*.03},T);at(500,1640,1.05,0,()=>shoe(.9-clamp(t/3)*.5,T));
  at(690,0,1,0,()=>dog(0,1645,1.12,{hx:28,hy:62+l*5,hrot:.2,happy:1,tongue:.45+l*.3,tail:sin(T*24)*.55,bob:Math.abs(sin(T*8))*-4,ear:.2*sin(T*8)},T),-1);
  for(let i=0;i<3;i++){const q=((t*.55+i*.33)%1);heart(640+i*70+sin(T*3+i)*16,1290-q*330,.7+.2*i,'#ff6f7d',sin(q*PI))}})},'x');
// 15 — gece: yıldızlardan hikâye
shot(B(21)-.35,B(23)-g,(t,p,T)=>{const c2=ss(.8,E(21)-B(21)+.2,t),gl=ss(B(22)-.2,B(22)+1.2,T);nightSky(T);cam(540,960-t*7,1+t*.012,()=>{
  const man_=[[180,470],[250,500],[330,500],[400,480],[455,515],[540,545],[590,590],[580,640],[380,645],[200,640],[172,560],[180,470],[290,445],[400,480]],dg=[[640,960],[655,860],[800,860],[850,770],[890,740],[920,780],[960,810],[900,850],[840,850],[830,960],[800,860],[655,860],[600,780]];
  for(const[pt,o]of[[man_,0],[dg,.25]]){const pr=clamp(c2*1.3-o)*(pt.length-1);if(pr>0){c.save();c.shadowColor='#ffe39a';c.shadowBlur=22;c.strokeStyle='rgba(255,232,170,.75)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(...pt[0]);for(let i=1;i<pt.length;i++){const k=clamp(pr-i+1);if(k<=0)break;c.lineTo(lerp(pt[i-1][0],pt[i][0],k),lerp(pt[i-1][1],pt[i][1],k))}c.stroke();c.restore()}pt.forEach((q,i)=>{if(pr>=i)sparkle(q[0],q[1],.75+.2*sin(T*4+i),1)})}
  if(gl>0){glow(540,600,760,'rgba(255,214,120,.55)',gl);for(let i=0;i<16;i++){const q=(T*.22+rnd(i))%1;sparkle(120+rnd(i+7)*840,200+q*1000,.5+.5*rnd(i+2),gl*sin(q*PI),'#ffe9a8')}}});
  village(T)},'x');
// 16 — hayvanlar soruyor
shot(B(23)-g,B(24)-g,(t,p,T)=>{dusk(T);dune(1240,26,.7,'#e58d62',{n:50,h:900});const po=i=>back(.1+i*.35,.55+i*.35,t);camel(330,1560+(1-po(0))*700,1.25,{look:[.6,-.8],up:0,brow:null,blink:blink(T),hrot:sin(T*1.4)*.05},T);cat(740,1650+(1-po(1))*600,1.35,{look:[0,-.9],hrot:.1*sin(T*1.7),blink:blink(T,1)},T);turtle(330,1740+(1-po(2))*400,1.25,{look:[0,-.9]},T);bird(745,lerp(-200,1296,po(2)),1.1,{look:[0,-.7],flap:t<1.4?sin(T*30)*.7:sin(T*2)*.05},T);
  at(560,640,back(.9,1.3,t)*1.5,.08*sin(T*2),()=>qm())},'x');
// 17 — evet: her canlı
shot(B(24)-g,B(26)-g,(t,p,T)=>{const y=ss(B(25)-.2,B(25)+.6,T),hop=i=>-Math.abs(sin(T*4.2+i))*26;dusk(T);cam(540,960,1.08-y*.08,()=>{glow(540,700,900,'rgba(255,225,130,.6)');dune(1240,26,.7,'#e58d62',{n:50,h:900});
  for(let i=0;i<13;i++){const g2=back(.2+i*.13,.7+i*.13,t);if(g2>0)flower(40+i*84+rnd(i)*30,1330+rnd(i+4)*470,g2*(.8+rnd(i)*.5),i,T)}
  camel(330,1560+hop(0)*.4,1.25,{happy:1},T);cat(745,1650+hop(1),1.35,{happy:1,hrot:.12*sin(T*4)},T);turtle(330,1750+hop(2)*.5,1.2,{happy:1},T);bird(860+cos(T*2)*60,930+sin(T*4)*50,1.1,{flap:sin(T*26)*.8,happy:1},T);dog(600,1800+hop(3)*.7,.8*back(.1,.5,T-B(25)+.2),{happy:1,tongue:.4,tail:sin(T*22)*.5},T);
  for(let i=0;i<7;i++){const q=(T*.35+i*.143)%1;heart(130+rnd(i)*820,1150-q*800,.6+rnd(i+3)*.7,['#ff6f7d','#ffd05e','#7fdccf'][i%3],sin(q*PI))}})});
// 18 — gün batımı
shot(B(26)-g,B(27)-g,(t,p,T)=>{dusk(T,1);const tr=t*90;cam(540+tr*.3,960,1,()=>{dune(1150,46,2.2,'#e07a5f',{n:20})});cam(540+tr,960,1,()=>{palm(1050,1320,1.1,T);dune(1320,28,4.4,'#c95f5a',{n:60,h:900});const x=360+tr+t*50;shadow(x,1640,150);shadow(x+330,1640,120);man(x,1635,1.1,{bare:'r',walk:t*.95,happy:1,mouth:'grin',hl:[-100,-190+sin(t*6)*30],hr:[110,-190-sin(t*6)*30]},T);dog(x+340,1635,.95,{walk:t*1.7,happy:1,tongue:.35,tail:sin(T*20)*.4,bob:-Math.abs(sin(T*8))*8},T);
  for(let i=0;i<5;i++)c.globalAlpha=1})},'x');
// 19 — tek ayakkabı su + kapanış
shot(B(27)-g,TL.duration+1,(t,p,T)=>{const en=ss(E(27)+.15,E(27)+.8,T);dusk(T,1);cam(540,960+en*60,1+t*.012,()=>{dune(1150,46,2.2,'#e07a5f',{n:20});dune(1330,20,4.4,'#c95f5a',{n:50,h:900});glow(540,1200,620,'rgba(255,220,130,.6)');shadow(540,1500,300,.3);at(540,1500,2.4,0,()=>{for(let i=0;i<3;i++){const g3=back(.35+i*.18,.95+i*.18,t);at(-78+i*32,-84,g3,(i-1)*.22+sin(T*1.6+i)*.03,()=>{line([[0,6],[4,-40],[0,-82-(i==1?26:0)]],8,INK);line([[0,6],[4,-40],[0,-82-(i==1?26:0)]],4,'#4f9a5c');flower(0,-86-(i==1?26:0),.62,i,T)})}shoe(1,T)});
  for(let i=0;i<8;i++){const q=(T*.3+rnd(i))%1;sparkle(180+rnd(i+3)*720,1420-q*700,.7,sin(q*PI))}});
  if(en>0){c.globalAlpha=en;c.fillStyle=grad(0,900,[0,'rgba(50,25,75,.8)'],[1,'rgba(50,25,75,0)']);c.fillRect(0,0,1080,900);c.textAlign='center';c.lineJoin='round';const tx=(s,y,z,col)=>{c.font=`bold ${z}px "Comic Relief"`;c.strokeStyle='#3a1f4f';c.lineWidth=z*.18;c.strokeText(s,540,y);c.fillStyle=col;c.fillText(s,540,y)};tx('Be kind to every',330,98,'#fff6dc');tx('living thing.',448,98,'#ffe08a');tx('Sahih al-Bukhari 2363',560,44,'#ffdcc0');c.globalAlpha=1}});
}
function qm(){glow(0,0,160,'rgba(255,255,255,.5)');c.font='bold 230px "Comic Relief"';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=26;c.strokeText('?',0,80);c.fillStyle='#ffd257';c.fillText('?',0,80)}
function flower(x,y,s,i,t){at(x,y,s,sin(t*1.5+i)*.12,()=>{for(let k=0;k<5;k++)at(0,0,1,k*2*PI/5,()=>shp(ell(0,-24,15,20),['#ff8fa0','#fff3e0','#ffd05e','#b9a0f0'][i%4],{lw:5,sw:6,sx:2,sy:2}));shp(ell(0,0,12,12),'#ffb23e',{lw:4,shade:0})})}
function dusk(t,late){c.fillStyle=late?grad(0,1400,[0,'#5b4a9c'],[.45,'#d9688a'],[.8,'#ff9f63'],[1,'#ffd27a']):grad(0,1400,[0,'#5fa9d6'],[.5,'#ffc7a0'],[1,'#ffe3a6']);c.fillRect(-900,-900,2900,3900);sun(late?760:820,late?1040:360,late?170:100,t);cloud(220,430,1.1,.55);cloud(860,640,.8,.45)}
function nightSky(t){c.fillStyle=grad(0,1700,[0,'#0f1646'],[.6,'#2c3b86'],[1,'#6a5aa8']);c.fillRect(0,0,1080,1920);stars(120,1250,t);circ(890,220,72,'#fff2c4');circ(860,204,64,'#121a4c')}
function village(t){const I={edge:'rgba(170,160,240,.35)',rip:'rgba(10,10,50,.18)'};dune(1380,40,1.2,'#3a3a7e',I);const ho=(x,y,w,h,k)=>{shp(P(p=>p.roundRect(x,y-h,w,h+60,10)),k?'#5a4a8a':'#4d4280',{ink:'#1d1a3d',sw:30});for(const q of[.25,.65]){const X=x+w*q,Y=y-h*.62;glow(X+20,Y+30,110,'rgba(255,190,90,.55)',.8+.2*sin(t*5+x+q));shp(P(p=>{p.moveTo(X,Y+62);p.lineTo(X,Y+20);p.arc(X+20,Y+20,20,PI,0);p.lineTo(X+40,Y+62);p.closePath()}),'#ffd27a',{lw:6,ink:'#1d1a3d',shade:0})}for(let i=0;i<w-24;i+=44)shp(P(p=>p.rect(x+8+i,y-h-18,24,20)),k?'#5a4a8a':'#4d4280',{ink:'#1d1a3d',lw:6,shade:0})};
  ho(60,1530,250,230,1);ho(270,1570,210,170,0);ho(690,1540,270,260,1);palm(560,1590,1.05,t,1);palm(1010,1640,1.3,t,1);dune(1600,26,3,'#2e2f6b',I);lantern(540,1700,.62,t,1)}
// kuyu kesiti
let SHC=null;
function shaft(t,l){ // dünya: yer y=700; kuyu tabanı 2620
  skyDay(t);sun(880,260,90,t);desert(t,500);c.fillStyle='#eda75c';c.fillRect(-300,700,1700,2400);
  c.fillStyle=grad(700,2700,[0,'#e2975a'],[.3,'#b8694a'],[1,'#6d3b4a']);c.fillRect(-300,712,1700,2400);line([[-300,704],[1400,704]],8,'#ffe3ab');
  for(let i=0;i<46;i++){const x=rnd(i)*1300-110,y=780+rnd(i+50)*1900;if(x>130&&x<950)continue;shp(ell(x,y,14+rnd(i+9)*34,10+rnd(i+9)*22,rnd(i)*3),['#c98a63','#a5614d','#8a5160'][i%3],{lw:5,sw:10,sx:3,sy:4})}
  c.fillStyle=grad(560,2600,[0,'#8a5a5c'],[.25,'#5d3c56'],[1,'#33294f']);c.fillRect(230,560,620,2200);
  c.save();c.globalAlpha=.18;for(let r=0;r<34;r++)for(let i=0;i<6;i++){const x=240+i*112-(r%2)*56,y=580+r*62;c.fillStyle=rnd(r*7+i)>.5?'#ffd9b8':'#1d1233';c.beginPath();c.roundRect(x+4,y+4,102,52,12);c.fill()}c.restore();
  for(const s of[0,1])for(let r=0;r<33;r++){const y=500+r*66,w=70+rnd(r*3+s)*22,x=s?850:230-w;const col=['#d9b08c','#c69a78','#cfa684','#b98a6c'][Math.floor(rnd(r*5+s)*4)];if(y<2560)shp(P(p=>p.roundRect(x,y,w,64,13)),col,{lw:6,sw:16,sx:6,sy:7})}
  c.fillStyle=grad(560,1500,[0,'rgba(255,240,180,.38)'],[1,'rgba(255,240,180,0)']);c.beginPath();c.moveTo(300,562);c.lineTo(780,562);c.lineTo(700,1700);c.lineTo(420,1700);c.fill();
  for(let y=640;y<2400;y+=95)for(const x of[330,750])shp(P(p=>p.roundRect(x-46,y-12,92,24,9)),'#a9764f',{lw:6,sw:8,sx:2,sy:4})}
function water(t){c.save();c.globalAlpha=.78;c.fillStyle=grad(2350,2760,[0,'#58c4ea'],[1,'#2a5fa8']);c.beginPath();c.moveTo(232,2760);c.lineTo(232,2350);for(let x=232;x<=848;x+=22)c.lineTo(x,2350+sin(x*.03+t*4)*7);c.lineTo(848,2760);c.fill();c.restore();c.strokeStyle='#d6f6ff';c.lineWidth=7;c.beginPath();for(let x=236;x<=846;x+=22)c.lineTo(x,2350+sin(x*.03+t*4)*7);c.stroke();c.fillStyle='#8a5160';c.fillRect(-300,2620,1700,500);for(let i=0;i<9;i++){c.globalAlpha=.35;line([[270+i*64,2420+rnd(i)*120],[310+i*64,2420+rnd(i)*120]],6,'#d6f6ff')}c.globalAlpha=1}
function climb(y,w,t,o){const s=sin(w*PI*2*.5+.4),k=cos(w*PI);man(540,y+150,1,{hl:[-205,-400+k*62],hr:[205,-400-k*62],bl:-.9,br:-.9,fl:[-190,-20-k*52],fr:[190,-20+k*52],rot:s*.05,hrot:-s*.05,mouth:'smile',brow:0,...o},t)}
// ---- kare ----
let cv,cx,cv2,cx2,vig;
function setup(tl,W,H){TL=tl;build();cv=document.getElementById('v');cv.width=W;cv.height=H;cx=cv.getContext('2d');cv2=new OffscreenCanvas(W,H);cx2=cv2.getContext('2d');vig=new OffscreenCanvas(270,480);const v=vig.getContext('2d'),g=v.createRadialGradient(135,240,150,135,240,300);g.addColorStop(0,'rgba(60,15,60,0)');g.addColorStop(1,'rgba(60,15,60,.30)');v.fillStyle=g;v.fillRect(0,0,270,480)}
function draw(ctx,s,T){c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.scale(cv.width/1080,cv.height/1920);c.save();s.f(T-s.a,(T-s.a)/(s.b-s.a),T);c.restore();c.globalAlpha=1}
function frame(f){const T=f/30;let i=SH.findIndex(s=>T<s.b);if(i<0)i=SH.length-1;const s=SH[i];draw(cx,s,T);
  if(s.tr=='x'&&i&&T-s.a<.4){draw(cx2,SH[i-1],T);cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1-ss(0,.4,T-s.a);cx.drawImage(cv2,0,0);cx.globalAlpha=1}
  cx.setTransform(1,0,0,1,0,0);cx.drawImage(vig,0,0,cv.width,cv.height);const end=TL.duration-T;if(end<.5){cx.fillStyle=`rgba(30,15,50,${1-clamp(end/.5)})`;cx.fillRect(0,0,cv.width,cv.height)}}
