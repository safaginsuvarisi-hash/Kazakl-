// Temel çizim + karakterler (Canvas 2D)
let c;const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-(1-cl(x))**3;
const bk=x=>{x=cl(x);const k=1.9;return 1+(k+1)*(x-1)**3+k*(x-1)**2};
const R=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const INK='#3a1d2b',FONT='"Poppins","DejaVu Sans",sans-serif';
const P=d=>typeof d==='string'?new Path2D(d):d;
function sek(d,f,s=INK,w=6){const p=P(d);if(f){c.fillStyle=f;c.fill(p)}if(s&&w){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}return p}
function cz(d,s=INK,w=6){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(P(d))}
function el(x,y,rx,ry,f,r=0,s=null,w=6){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
const gr=(x0,y0,x1,y1,...k)=>{const g=c.createLinearGradient(x0,y0,x1,y1);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g};
const rg=(x,y,r,...k)=>{const g=c.createRadialGradient(x,y,0,x,y,r);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g};
function yer(x,y,s,r,fn,sx=1){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s*sx,s);fn();c.restore()}
function kirpik(p,fn){c.save();c.clip(p);fn();c.restore()}
function yaz(t,x,y,z,f,{k='#2a1420',kw=.2,w=800,al='center'}={}){c.font=`${w} ${z}px ${FONT}`;c.textAlign=al;c.textBaseline='middle';if(k){c.strokeStyle=k;c.lineWidth=z*kw;c.lineJoin='round';c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y)}
const mix=(a,b,t)=>{const h=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(lp(v,B[i],cl(t))).toString(16).padStart(2,'0')).join('')};

// ---------------- DOMUZ (sağa bakar, ayak y=0) ----------------
// o: burun 0 sivri-yumuşak..1 yassı disk, ez burun ezilme, sic sıcaklık, cam çamur 0..1, br baş dönüşü, f kare, yur yürüme, goz 0..1, mut mutlu, ag ağız, xr röntgen 0..1, yavru
function domuz(o){const f=o.f||0,nf=Math.sin(f*.09)*(o.hiz||1),S=o.sic||0;
 const T0=mix('#ffc2c4','#ff7a5e',S),T1=mix('#f79aa6','#ea4a3a',S),T2=mix('#e27a8c','#c4302c',S);
 const bacak=(x,far,ph)=>{const a=(o.yur?Math.sin(f*.35+ph)*.45*o.yur:0),l=o.otur?.45:1;yer(x,-78*l,1,a,()=>{const q=`M-27 -30L-22 ${66*l}Q0 ${74*l} 22 ${66*l}L27 -30`,p=sek(q,far?T2:gr(0,-34,0,40,T1,far?T2:T0),null);cz(q.replace('M-27 -30','M-26 6').replace('L27 -30','L26 6'),INK,6);sek(`M-22 ${56*l}L-24 ${78*l}L-3 ${78*l}L0 ${64*l}L3 ${78*l}L24 ${78*l}L22 ${56*l}Z`,'#6b3a44',INK,5);if(o.cam>.05)kirpik(p,()=>{c.fillStyle='#7a4a28';c.fillRect(-40,66*l-190*o.cam,80,240)})})};
 if(!o.gizGolge)el(10,4,190,18,'rgba(50,20,20,.22)');
 bacak(-88,1,1.6);bacak(98,1,3.6);
 // kuyruk
 yer(-168,-178,1,Math.sin(f*.3)*.18*(1+(o.mut||0)),()=>{cz('M0 0C-26 -8 -40 -30 -22 -38C-6 -44 -4 -20 -24 -18C-46 -16 -58 -36 -52 -54',INK,20);cz('M0 0C-26 -8 -40 -30 -22 -38C-6 -44 -4 -20 -24 -18C-46 -16 -58 -36 -52 -54',T1,10)});
 // gövde
 const by=nf*2.2;c.save();c.translate(0,by);
 const g=sek('M-172 -160C-176 -236 -96 -268 0 -266C104 -266 178 -240 182 -160C184 -92 110 -56 0 -54C-106 -54 -168 -88 -172 -160Z',gr(0,-266,0,-54,T0,T0,T1,T2),INK,7);
 kirpik(g,()=>{el(-30,-236,110,22,'rgba(255,255,255,.28)',-.03);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();for(let i=0;i<46;i++){const x=-160+R(i)*320,y=-250+R(i+60)*170;c.moveTo(x,y);c.lineTo(x-12,y+5)}c.stroke();
  if(o.cam>.02){const h=lp(-40,-300,o.cam);c.beginPath();c.moveTo(-220,0);for(let x=-220;x<=220;x+=20)c.lineTo(x,h+Math.sin(x*.045+1)*16+Math.sin(x*.11)*8);c.lineTo(220,0);c.closePath();c.fillStyle='#7a4a28';c.fill();c.strokeStyle='#5a321a';c.lineWidth=4;c.stroke();
   for(let i=0;i<16;i++){const x=-160+R(i+7)*320,y=lp(h+30,-50,R(i+31));el(x,y,8+R(i)*14,5+R(i+3)*6,i%2?'#946038':'#653a1e')}el(-40,-232,80*o.cam,12,'rgba(255,230,190,.25)')}});
 c.restore();
 bacak(-118,0,0);if(o.pati)yer(66,-78,1,-.75+Math.sin(f*.3)*.16,()=>yer(-66,78,1,0,()=>bacak(66,0,2)));else bacak(66,0,2);
 // baş
 yer(150,-190+by*1.3,o.kafa||1,o.br||0,()=>{
  // arka kulak
  sek('M28 -66C50 -112 84 -118 92 -100C94 -78 74 -56 56 -48Z',T2,INK,6);
  const h=sek('M-52 0C-54 -56 -8 -88 38 -82C78 -76 100 -46 100 -8C100 40 62 74 14 72C-28 70 -50 40 -52 0Z',gr(0,-86,0,74,T0,T0,T1),INK,7);
  if(o.cam>.1)kirpik(h,()=>{c.fillStyle='#7a4a28';c.beginPath();c.moveTo(-80,90);for(let x=-80;x<=120;x+=16)c.lineTo(x,lp(90,16,o.cam)+Math.sin(x*.09)*9);c.lineTo(130,90);c.fill();el(-14,-60,24*o.cam,14*o.cam,'#7a4a28',.4)});
  el(26,26,20,13,`rgba(240,90,110,${.35+(o.mut||0)*.3})`);
  // burun
  const b=o.burun??1,ez=o.ez||0,L=lp(1,.34,ez),ko=(o.kok||0)*Math.sin(f*.9)*4;
  c.save();c.translate(78,14+ko*.4);
  const uz=lp(108,62,b)*L,uy=lp(10,36,b)*(1+ez*.55);
  sek(`M-22 -40C6 -46 ${uz*.6} ${-uy-6} ${uz} ${-uy}L${uz} ${uy}C${uz*.6} ${uy+8} 4 48 -22 44Z`,gr(0,-44,0,48,T0,T0,T1),null);cz(`M-14 -41C10 -45 ${uz*.6} ${-uy-6} ${uz} ${-uy}`,INK,7);cz(`M${uz} ${uy}C${uz*.6} ${uy+8} 14 47 -6 45`,INK,7);
  c.fillStyle=T1;c.globalAlpha*=1;
  if(ez>.05)for(let i=1;i<4;i++)cz(`M${uz*i/4} ${-uy*.95}Q${uz*i/4+6} 0 ${uz*i/4} ${uy*.95}`,INK,4);
  else for(let i=0;i<2;i++)cz(`M${10+i*16} -36Q${20+i*16} -30 ${22+i*16} -18`,T2,4);
  el(uz,0,lp(9,19,b),uy,mix('#f79aa6','#ef7f92',b),0,INK,7);
  if(b>.3){el(uz+4,-uy*.36,4.5,9*b,'#5a2030');el(uz+4,uy*.36,4.5,9*b,'#5a2030')}else el(uz+2,0,4,4,'#5a2030');
  if(o.xr>.01){c.globalAlpha*=o.xr;c.fillStyle='rgba(20,50,90,.82)';c.beginPath();c.roundRect(-40,-62,uz+80,124,18);c.fill();c.strokeStyle='#9fe0ff';c.lineWidth=4;c.stroke();const q=o.kemik??1;cz(`M-22 -40C6 -46 ${uz*.6} ${-uy-6} ${uz} ${-uy}L${uz} ${uy}C${uz*.6} ${uy+8} 4 48 -22 44`,'#7fc4ee',3);
   yer(0,lp(-170,0,bk(q)),1,0,()=>sek(`M-26 -14C-10 -20 14 -14 30 -20L40 0L30 20C14 14 -10 20 -26 14Z`,'#fff4da','#d8c494',4));const k=o.kik??1;yer(uz-2+lp(190,0,bk(k)),0,1,0,()=>{el(0,0,15,uy-3,'#8fe6d2',0,'#3f9f90',4);el(2,-uy*.36,4,8,'#246');el(2,uy*.36,4,8,'#246')})}
  c.restore();
  // ağız
  const ag=o.ag||0;if(ag>.08){sek(`M34 56Q62 ${62+ag*10} 92 56Q84 ${70+ag*34} 60 ${70+ag*32}Q40 ${68+ag*26} 34 56Z`,'#7a2036',INK,5)}else cz(o.uz?'M38 66Q62 52 88 62':'M36 56Q62 76 94 58',INK,5);
  // göz
  const gz=o.goz??1;const E=(x,y,r)=>{if(o.mut>.6&&!(gz<.2)){cz(`M${x-r} ${y+4}Q${x} ${y-r*1.1} ${x+r} ${y+4}`,INK,6);return}if(gz<.15){cz(`M${x-r} ${y}Q${x} ${y+8} ${x+r} ${y}`,INK,6);return}el(x,y,r,r*1.12*gz,'#fff',0,INK,5);const dx=(o.gx||.3)*r*.4,dy=(o.gy||0)*r*.4;el(x+dx,y+dy,r*.6,r*.66*gz,'#3a1a1c');el(x+dx-r*.18,y+dy-r*.24,r*.2,r*.2,'#fff')};
  E(74,-32,15);E(32,-30,19);
  if(o.uz){cz('M12 -62L42 -54M62 -54L88 -60',INK,6)}
  // ön kulak
  yer(-6,-62,1,Math.sin(f*.13)*.06+(o.kulak||0),()=>{sek('M-26 12C-44 -34 -34 -66 -8 -72C22 -62 44 -26 34 12C16 26 -12 26 -26 12Z',gr(0,-70,0,20,T1,T0),INK,6);sek('M-8 4C-18 -22 -14 -44 -4 -52C12 -40 22 -18 18 4Z',T2,null)});
 })}
const ter=(f,n=6)=>{for(let i=0;i<n;i++){const q=(f*.03+i/n)%1;c.save();c.globalAlpha=(1-q)*.8;const x=-120+i*50;cz(`M${x} ${-280-q*90}q14 -16 0 -32q-14 -16 0 -32`,'#ff6a3a',7);c.restore()}};

// ---------------- MÜHENDİSLER (baş merkezi 0,0) ----------------
function el5(x,y,r,ten,tip,s=1){yer(x,y,s,r,()=>{if(tip==='isaret'){sek('M-20 -24C-24 10 -10 26 8 24C28 20 28 -8 22 -26Z',ten);sek('M-6 -20L-6 -74Q4 -86 13 -74L14 -18Z',ten);cz('M16 -14L22 -26',INK,4)}
 else if(tip==='kalem'){yer(8,-20,1,.5,()=>{sek('M-8 -90L8 -90L8 30L0 52L-8 30Z','#ffb52e',INK,5);sek('M-8 30L8 30L0 52Z','#f3d9b0',INK,4);sek('M-8 -90h16v-16h-16Z','#ff7f8f',INK,4)});sek('M-24 -14C-28 14 -10 28 10 24C30 18 30 -10 18 -26C4 -34 -18 -30 -24 -14Z',ten);cz('M-12 -10L6 -14M-10 4L10 0',INK,4)}
 else if(tip==='yumruk')sek('M-26 -14C-30 14 -10 28 10 24C32 18 32 -14 16 -26C0 -32 -22 -28 -26 -14Z',ten);
 else{for(const[a,l]of[[-.42,40],[-.13,50],[.14,49],[.42,40]])yer(0,-8,1,a,()=>sek(`M-9 0L-8 ${-l}Q0 ${-l-12} 8 ${-l}L9 0Z`,ten,INK,5));yer(-16,4,1,-1.2,()=>sek('M-9 0L-8 -30Q0 -40 8 -30L9 0Z',ten,INK,5));el(0,4,25,25,ten,0,INK,5);el(0,0,19,19,ten)}})}
function kol(sx,sy,hx,hy,renk,ten,tip,bk2=1,er=0){const d=Math.hypot(hx-sx,hy-sy),L=Math.max(d/2+6,150),a=Math.atan2(hy-sy,hx-sx),h=Math.sqrt(Math.max(0,L*L-d*d/4)),mx=(sx+hx)/2-Math.sin(a)*h*bk2,my=(sy+hy)/2+Math.cos(a)*h*bk2;const p=`M${sx} ${sy}Q${lp(sx,mx,.9)} ${lp(sy,my,.9)} ${mx} ${my}L${hx} ${hy}`;cz(p,INK,72);cz(p,renk,60);const u=Math.atan2(hy-my,hx-mx);yer(hx,hy,1,u,()=>{sek('M-24 -34L-4 -34L-4 34L-24 34Z',er||renk,INK,6)});el5(hx+Math.cos(u)*22,hy+Math.sin(u)*22,u+Math.PI/2,ten,tip,1.12)}
function agiz(x,y,w,ag,duy,dil='#e2607a'){if(ag>.1){const h=12+ag*46,ww=w*(1-.18*ag);const p=sek(`M${x-ww} ${y}Q${x} ${y-10-(duy<0?10:0)} ${x+ww} ${y}Q${x+ww*.8} ${y+h} ${x} ${y+h}Q${x-ww*.8} ${y+h} ${x-ww} ${y}Z`,'#6a1c2e',INK,6);kirpik(p,()=>{c.fillStyle='#fff';c.fillRect(x-ww,y-14,ww*2,17);el(x,y+h+2,ww*.62,h*.42,dil)})}else cz(`M${x-w*.8} ${y+4}Q${x} ${y+4+duy*20} ${x+w*.8} ${y+4}`,INK,7)}
function gozler(o,x1,x2,y,r,ir){const g=o.goz??1,gx=(o.gx||0)*r*.42,gy=(o.gy||0)*r*.45,b=o.iri||1;for(const x of[x1,x2]){if(o.mut){cz(`M${x-r} ${y+5}Q${x} ${y-r} ${x+r} ${y+5}`,INK,7);continue}if(g<.15){cz(`M${x-r} ${y+2}Q${x} ${y+10} ${x+r} ${y+2}`,INK,7);continue}el(x,y,r*b,r*1.15*g*b,'#fff',0,INK,5);el(x+gx,y+gy,r*.56,r*.6*g,ir);el(x+gx,y+gy,r*.32,r*.36*g,'#1c0f14');el(x+gx-r*.2,y+gy-r*.24,r*.17,r*.17,'#fff')}}
const lekeler=(n,q,sd,w,h,oy)=>{for(let i=0;i<n;i++){if(q<=i/n*.6)continue;const x=(R(i+sd)-.5)*w,y=oy+R(i+sd+40)*h,r=(12+R(i+sd+80)*24)*bk((q-i/n*.6)*4);el(x,y,r,r*.85,'#7a4a28',0,'#5a321a',4);el(x-r*.3,y-r*.3,r*.25,r*.18,'#a87446');if(i%3===0){const d=eo((q-.4)*1.4)*40;cz(`M${x} ${y+r*.5}v${d}`,'#7a4a28',11)}}};
// USTA — tıknaz, kır pos bıyık, kel tepe, deri önlük
function usta(o){const f=o.f||0,ten='#eab48c',ko='#cf8a66',nf=Math.sin(f*.06)*3,dx=(o.d||0)*24,dy=(o.u||0)*20;
 yer(o.x,o.y+nf,o.s||1,o.r||0,()=>{
 // gövde
 const g=sek('M-215 620C-222 330 -206 196 -110 160C-50 140 50 140 110 160C206 196 222 330 215 620Z',gr(-200,0,200,0,'#3b76a8','#5a9bd0','#3f7fb4'),INK,8);
 kirpik(g,()=>{for(let i=-5;i<6;i++)cz(`M${i*44} 130V640`,'rgba(255,255,255,.12)',7)});
 sek('M-46 120L-50 176Q0 214 50 176L46 120Z',ko);sek('M-52 160L-92 176L-40 236L0 196L40 236L92 176L52 160Q0 206 -52 160Z','#dcecf8');
 sek('M-116 262L116 262L150 640L-150 640Z',gr(0,260,0,620,'#a8673a','#84492a'),INK,7);cz('M-112 264L-88 168M112 264L88 168','#6b3a20',16);cz('M-102 284L102 284','#d99a62',4);sek('M-66 390H66V500Q0 520 -66 500Z','#96582f',INK,6);yer(-28,400,1,-.1,()=>sek('M-7 -56h14v66h-14Z','#e6483a',INK,4));yer(8,400,1,.08,()=>sek('M-9 -48h18v56h-18Z','#c9d4de',INK,4));
 if(o.kolL)kol(-178,250,...o.kolL.p,'#4c8cc2',ten,o.kolL.t,o.kolL.b??1,'#dcecf8');if(o.kolR&&!o.kolR.on)kol(178,250,...o.kolR.p,'#4c8cc2',ten,o.kolR.t,o.kolR.b??-1,'#dcecf8');
 // baş
 yer(0,120,1,o.br||0,()=>{c.translate(0,-120);
 for(const k of[-1,1]){el(k*122-dx*.5,10,25,34,ten,0,INK,7);el(k*124-dx*.5,12,11,18,ko)}
 const h=sek('M-122 -6C-126 -98 -70 -146 0 -146C70 -146 126 -98 122 -6C122 70 84 136 0 138C-84 136 -122 70 -122 -6Z',rg(-30+dx,-50,230,'#f8cfa8',ten,'#d89a72'),INK,8);
 // yan saç
 for(const k of[-1,1])sek(`M${k*122} -8C${k*138} -40 ${k*134} -80 ${k*104} -100C${k*94} -78 ${k*106} -50 ${k*100} -14Z`,'#d6d9de',INK,6);
 el(-34+dx*.6,-112+dy*.4,40,12,'rgba(255,255,255,.45)',-.15);cz(`M${-40+dx} ${-78+dy}Q${dx} ${-88+dy} ${40+dx} ${-78+dy}`,'rgba(150,80,50,.5)',5);
 el(-70+dx,44+dy,24,16,'rgba(232,104,90,.35)');el(70+dx,44+dy,24,16,'rgba(232,104,90,.35)');
 gozler(o,-42+dx,42+dx,-10+dy,21,'#5a7a4a');
 const k=(o.kas||0)*12;for(const s of[-1,1])cz(`M${s*20+dx} ${-44+dy-k+(o.cat||0)*12}Q${s*46+dx} ${-62+dy-k} ${s*72+dx} ${-42+dy-k}`,INK,24),cz(`M${s*20+dx} ${-44+dy-k+(o.cat||0)*12}Q${s*46+dx} ${-62+dy-k} ${s*72+dx} ${-42+dy-k}`,'#d6d9de',14);
 agiz(dx*1.2,84+dy,32,o.ag||0,o.duy??1);
 const by=70+dy-(o.ag||0)*5,bx=dx*1.25;sek(`M${bx} ${by-22}C${bx-30} ${by-36} ${bx-78} ${by-20} ${bx-92} ${by+18}C${bx-66} ${by+12} ${bx-34} ${by+22} ${bx} ${by+6}C${bx+34} ${by+22} ${bx+66} ${by+12} ${bx+92} ${by+18}C${bx+78} ${by-20} ${bx+30} ${by-36} ${bx} ${by-22}Z`,gr(0,by-30,0,by+20,'#f0f2f5','#c4c9d2'),INK,6);cz(`M${bx-60} ${by}L${bx-34} ${by-8}M${bx+60} ${by}L${bx+34} ${by-8}`,'#9aa2b0',4);
 sek(`M${bx-22} ${by-26}C${bx-34} ${by-50} ${bx-14} ${by-66} ${bx} ${by-68}C${bx+14} ${by-66} ${bx+34} ${by-50} ${bx+22} ${by-26}Q${bx} ${by-14} ${bx-22} ${by-26}Z`,'#e89a78',INK,6);el(bx-8,by-50,7,5,'rgba(255,255,255,.5)');
 // alında gözlük
 for(const s of[-1,1])el(s*38+dx*.7,-104+dy*.5,29,22,'rgba(190,230,250,.55)',0,'#5a3a2a',7);cz(`M${-9+dx*.7} ${-104+dy*.5}h18`,'#5a3a2a',7);
 if(o.leke)lekeler(9,o.leke,11,210,230,-120)});
 if(o.leke)lekeler(12,o.leke,31,380,380,190);
 if(o.kolR&&o.kolR.on)kol(178,250,...o.kolR.p,'#4c8cc2',ten,o.kolR.t,o.kolR.b??-1,'#dcecf8');
 })}
// ÇIRAK — ince, dağınık kıvırcık saç, kocaman yuvarlak gözlük, turuncu kazak
function cirak(o){const f=o.f||0,ten='#f6c8a0',ko='#dc9a74',nf=Math.sin(f*.11+1)*3.4,dx=(o.d||0)*24,dy=(o.u||0)*20;
 yer(o.x,o.y+nf,o.s||1,o.r||0,()=>{
 const g=sek('M-168 640C-176 360 -168 226 -88 186C-40 168 40 168 88 186C168 226 176 360 168 640Z',gr(-170,0,170,0,'#e0702a','#ff9d42','#ea7c30'),INK,8);
 kirpik(g,()=>{for(let i=0;i<9;i++)cz(`M-190 ${290+i*46}Q0 ${316+i*46} 190 ${290+i*46}`,i%3===1?'#fff0d0':'rgba(150,60,10,.28)',i%3===1?20:5)});
 sek('M-34 116L-38 190Q0 218 38 190L34 116Z',ko);sek('M-54 176Q0 226 54 176L62 204Q0 258 -62 204Z','#ffb867',INK,6);
 if(o.kolL)kol(-138,280,...o.kolL.p,'#f38a38',ten,o.kolL.t,o.kolL.b??1,'#fff0d0');if(o.kolR&&!o.kolR.on)kol(138,280,...o.kolR.p,'#f38a38',ten,o.kolR.t,o.kolR.b??-1,'#fff0d0');
 yer(0,120,1,o.br||0,()=>{c.translate(0,-120);const zip=Math.sin(f*.11)*3;
 // arka saç
 for(let i=0;i<13;i++){const a=Math.PI*(.96+i/12*1.08);el(Math.cos(a)*112,-26+Math.sin(a)*112+zip*(i%2),40,38,'#4a2c26',0,INK,7)}for(let i=0;i<13;i++){const a=Math.PI*(.96+i/12*1.08);el(Math.cos(a)*104,-26+Math.sin(a)*104,38,36,'#4a2c26')}
 for(const k of[-1,1]){el(k*106-dx*.5,16,22,30,ten,0,INK,7);el(k*108-dx*.5,18,9,15,ko)}
 sek('M-106 -10C-108 -84 -62 -122 0 -122C62 -122 108 -84 106 -10C106 58 66 132 0 134C-66 132 -106 58 -106 -10Z',rg(-24+dx,-40,220,'#ffdfc0',ten,'#e4a67e'),INK,8);
 // ön perçem
 for(const[x,y,r]of[[-74,-92,36],[-34,-112,40],[12,-116,40],[54,-104,38],[86,-78,30]])el(x+dx*.3,y+dy*.3+zip*.5,r,r*.86,'#4a2c26',0,INK,6);for(const[x,y,r]of[[-74,-96,33],[-34,-118,38],[12,-122,38],[54,-110,36],[84,-84,27]])el(x+dx*.3,y+dy*.3+zip*.5,r,r*.8,'#4a2c26');for(const[x,y]of[[-50,-124],[6,-132],[56,-118]])cz(`M${x+dx*.3} ${y}q14 -12 28 0`,'#7a5044',6);
 el(-62+dx,48+dy,20,13,'rgba(240,110,90,.4)');el(62+dx,48+dy,20,13,'rgba(240,110,90,.4)');for(const[x,y]of[[-70,38],[-54,42],[70,38],[54,42]])el(x+dx,y+dy,3,3,'#c97a54');
 const k=(o.kas||0)*16;for(const s of[-1,1])cz(`M${s*20+dx} ${-60+dy-k-(o.kay||0)*12}Q${s*44+dx} ${-74+dy-k} ${s*68+dx} ${-58+dy-k+(o.kay||0)*10}`,'#3a201c',12);
 gozler(o,-42+dx,42+dx,-4+dy,23,'#6a4022');
 for(const s of[-1,1]){el(s*43+dx,-4+dy,41,41,o.leke>.2?'#7a4a28':'rgba(200,235,255,.16)',0,'#c0392b',9);if(!(o.leke>.2)){cz(`M${s*43+dx-24} ${-16+dy}l14 -14`,'rgba(255,255,255,.8)',6)}}cz(`M${-3+dx} ${-8+dy}q3 -5 6 0`,'#c0392b',9);cz(`M${-84+dx} ${-8+dy}L-106 -14M${84+dx} ${-8+dy}L106 -14`,'#c0392b',7);
 if(o.leke>.2&&o.sil>0){for(const s of[-1,1]){el(s*43+dx,-4+dy,33*o.sil,33*o.sil,'#fff');el(s*43+dx,-4+dy,14*o.sil,15*o.sil,'#1c0f14');el(s*43+dx-5,-10+dy,5*o.sil,5*o.sil,'#fff')}}
 sek(`M${dx*1.3-9} ${26+dy}C${dx*1.3-22} ${42+dy} ${dx*1.3-10} ${54+dy} ${dx*1.3+2} ${53+dy}C${dx*1.3+16} ${52+dy} ${dx*1.3+17} ${40+dy} ${dx*1.3+9} ${28+dy}`,'#f0ae88',INK,6);
 agiz(dx*1.2,84+dy,30,o.ag||0,o.duy??.6);
 // kulak arkası kalem
 yer(106-dx*.5,-26,1,1.15,()=>sek('M-7 -50L7 -50L7 34L0 52L-7 34Z','#3fb6a0',INK,5));
 if(o.leke)lekeler(8,o.leke,5,190,230,-110)});
 if(o.leke)lekeler(10,o.leke,71,290,360,210);
 if(o.kolR&&o.kolR.on)kol(138,280,...o.kolR.p,'#f38a38',ten,o.kolR.t,o.kolR.b??-1,'#fff0d0');
 })}
