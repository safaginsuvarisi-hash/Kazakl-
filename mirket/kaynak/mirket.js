// Mirket çizim kütüphanesi (Canvas 2D)
let c; const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-(1-cl(x))**3;
const R=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const K={kur:'#4a2f1c',ust:'#c79a63',kenar:'#a87a46',acik:'#f0dcb6',karin:'#e6c795',koyu:'#8f6238',burun:'#2a1a14',leke:'#3a2418'};
const yol=d=>new Path2D(d);
function sek(d,f,s=K.kur,w=3){const p=typeof d==='string'?yol(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s&&w){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}return p}
function cz(d,s,w){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof d==='string'?yol(d):d)}
function el(x,y,rx,ry,f,r=0,s=null,w=3){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
const gr=(x0,y0,x1,y1,...k)=>{const g=c.createLinearGradient(x0,y0,x1,y1);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g};
const rg=(x,y,r,...k)=>{const g=c.createRadialGradient(x,y,0,x,y,r);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g};
function icin(o,fn){c.save();c.translate(o.x||0,o.y||0);c.rotate(o.r||0);const s=o.s||1;c.scale((o.sol?-1:1)*s,s);if(o.al!=null)c.globalAlpha*=o.al;fn();c.restore()}
const golge=(w,a=.28)=>el(0,2,w,w*.13,`rgba(60,25,8,${a})`);
// kürk tarama çizgileri
function kurkTel(p,n,x0,x1,y0,y1,dx,dy,renk,w=1.6,sd=0){c.save();c.clip(p);c.strokeStyle=renk;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let i=0;i<n;i++){const x=lp(x0,x1,R(i+sd)),y=lp(y0,y1,R(i+sd+99)),k=.6+R(i+sd+50)*.8;c.moveTo(x,y);c.lineTo(x+dx*k+(R(i+7)-.5)*3,y+dy*k)}c.stroke();c.restore()}
// ÖN YÜZ KAFA — merkez (0,0); d: bakış yönü -1..1, u: yukarı(-)/aşağı(+), goz 0..1 açık, ag ağız 0..1, kul kulak kapalı 0..1
function kafaOn(o={}){const d=(o.d||0)*13,u=(o.u||0)*8,g=o.goz??1,ag=o.ag||0,kk=o.kul||0;
 for(const k of[-1,1]){const x=k*43-d*.35,y=6-u*.3;c.save();c.translate(x,y);c.rotate(k*.25);el(0,0,10*(1-kk*.45),14*(1-kk*.35),K.koyu,0,K.kur,3);el(k*1.5,1,6*(1-kk),9*(1-kk),'#2a1a12');c.restore()}
 const h=sek('M0 -40C28 -41 45 -22 45 2C45 20 33 31 20 36C10 40 -10 40 -20 36C-33 31 -45 20 -45 2C-45 -22 -28 -41 0 -40Z',gr(0,-40,0,38,'#c99c66','#dcb884','#efdcb8'));
 kurkTel(h,60,-44,44,-40,4,0,9,'rgba(110,72,36,.35)');
 el(d*.6-2,-18+u,15,9,'rgba(255,240,210,.35)');
 // göz lekeleri
 for(const k of[-1,1]){c.save();c.translate(k*19+d*.8,-3+u);c.rotate(k*.38);el(0,0,13.5,11.5,K.leke);c.restore();
  const ex=k*18.5+d*.9,ey=-3+u;if(g>.12){el(ex,ey,8,8*g,'#1a0f0a');el(ex+d*.12,ey,6.4,6.4*g,'#7a4a1c');el(ex+d*.18,ey+.4,4.2,4.4*g,'#0c0705');el(ex-2.4+d*.1,ey-2.8*g,2.3,2.3*g,'#fff')}else cz(`M${ex-7} ${ey}Q${ex} ${ey+4.5} ${ex+7} ${ey}`,'#0c0705',2.6)}
 // burun kemeri + burun
 const mx=d*1.35,my=17+u*1.25;const m=sek(`M${mx-6} ${my-26}C${mx-13} ${my-10} ${mx-18} ${my-2} ${mx-16} ${my+7}C${mx-12} ${my+17+ag*4} ${mx+12} ${my+17+ag*4} ${mx+16} ${my+7}C${mx+18} ${my-2} ${mx+13} ${my-10} ${mx+6} ${my-26}Z`,gr(0,my-26,0,my+16,'#cfa36d','#e9d0a4','#fff3da'),null);
 if(ag>.05)el(mx,my+10+ag*3,6+ag*3,2+ag*8,'#5a1c18',0,K.kur,2);else cz(`M${mx} ${my+4}V${my+8}M${mx-8} ${my+10}Q${mx-3} ${my+12} ${mx} ${my+8}Q${mx+3} ${my+12} ${mx+8} ${my+10}`,K.kur,2);
 sek(`M${mx-7} ${my-4}Q${mx} ${my-9} ${mx+7} ${my-4}Q${mx+6} ${my+4} ${mx} ${my+5}Q${mx-6} ${my+4} ${mx-7} ${my-4}Z`,K.burun,null);el(mx-2,my-4,2,1.2,'rgba(255,255,255,.6)');
 cz(`M${mx-13} ${my+3}l-15 -3M${mx-13} ${my+6}l-14 3M${mx+13} ${my+3}l15 -3M${mx+13} ${my+6}l14 3`,'rgba(60,36,20,.45)',1.1)}
// AYAKTA (önden). f: kare, o.kol: 'karin'|'yana'|'yukari'
function ayakta(o){const f=o.f||0,nef=Math.sin(f*.07+(o.x||0))*1.5,sal=(o.sal||0);icin(o,()=>{golge(52);
 c.save();c.rotate(sal);
 // kuyruk (arkadan yana, dayanak)
 cz('M14 -34C46 -34 58 -10 88 -4',K.kur,15);cz('M14 -34C46 -34 58 -10 88 -4',K.ust,9.5);cz('M72 -8L89 -4',K.kur,10);
 // arka ayaklar
 for(const k of[-1,1]){sek(`M${k*10} -50C${k*44} -56 ${k*46} -20 ${k*36} -8H${k*12}Z`,K.ust);el(k*27,-5,17,7,K.karin,0,K.kur,3);cz(`M${k*20} -3v5M${k*27} -2v5M${k*34} -3v5`,K.kur,2)}
 // gövde
 const w=nef,b=sek(`M0 -212C24 -212 30 -196 33 -172C38 -140 ${50+w} -112 ${50+w} -74C${50+w} -44 34 -26 0 -26C-34 -26 ${-50-w} -44 ${-50-w} -74C${-50-w} -112 -38 -140 -33 -172C-30 -196 -24 -212 0 -212Z`,gr(-50,0,50,0,'#a87a46','#cfa36d','#cfa36d','#a57543'));
 kurkTel(b,130,-52,52,-205,-30,0,11,'rgba(96,60,28,.3)',1.6,5);
 const kr=sek(`M0 -186C16 -186 21 -168 23 -148C27 -120 ${33+w} -100 ${33+w} -76C${33+w} -52 22 -38 0 -38C-22 -38 ${-33-w} -52 ${-33-w} -76C${-33-w} -100 -27 -120 -23 -148C-21 -168 -16 -186 0 -186Z`,gr(0,-186,0,-38,'#f4e2be','#e2c290'),null);
 if(o.isin)el(0,-100,34,60,`rgba(255,205,110,${.35*o.isin})`);
 kurkTel(kr,70,-32,32,-180,-42,0,9,'rgba(120,78,40,.28)',1.5,40);
 if(o.gebe)el(0,-78,43,36,'#ecd0a0',0,null);
 // kollar
 const kol=(k)=>{let p;if(o.kol==='yana')p=[k*62,-128+Math.sin(f*.2+k)*4,k*52,-160];else if(o.kol==='yukari')p=[k*30,-206,k*54,-178];else if(o.kol==='tut')p=[k*14,-138,k*46,-126];else p=[k*13,-112+nef,k*47,-128];
  const q=`M${k*29} -174Q${p[2]} ${p[3]} ${p[0]} ${p[1]}`;cz(q,K.kur,19);cz(q,'#c2935c',13);el(p[0],p[1],8.5,8,K.karin,0,K.kur,2.6);cz(`M${p[0]-4} ${p[1]+5}l-1 6M${p[0]} ${p[1]+6}v6M${p[0]+4} ${p[1]+5}l1 6`,K.kur,2)};kol(-1);kol(1);
 c.save();c.translate((o.d||0)*5,-228+nef*.6);c.rotate((o.eg||0));if(o.yavru)c.scale(1.28,1.28);kafaOn(o);c.restore();
 c.restore()})}
// YANDAN KAFA (sağa bakar), merkez (0,0)
function kafaYan(o={}){const g=o.goz??1,ag=o.ag||0,kk=o.kul||0;
 const h=sek(`M-34 -8C-32 -32 -8 -38 12 -32C30 -27 40 -12 60 -4C68 0 68 9 60 11C48 ${14+ag*2} 36 18 22 24C2 32 -34 26 -34 -8Z`,gr(0,-36,0,28,'#c08e58','#d8b27c','#f2e0bc'));kurkTel(h,50,-34,30,-36,10,-8,3,'rgba(110,72,36,.35)');
 if(ag>.05){sek(`M58 10Q44 ${14+ag*18} 26 20L30 15Q46 12 58 8Z`,'#5a1c18',K.kur,2)}else cz('M60 9Q46 13 32 14',K.kur,2);
 c.save();c.translate(-19,-2);c.rotate(-.2);el(0,0,9*(1-kk*.5),13*(1-kk*.45),K.koyu,0,K.kur,3);if(kk<.9)el(1,1,5.5*(1-kk),9*(1-kk),'#2a1a12');else cz('M-3 -7Q3 0 -2 7',K.kur,2.4);c.restore();
 c.save();c.translate(17,-9);c.rotate(.35);el(0,0,13,10,K.leke);c.restore();
 if(g>.12){el(18,-9,7,7*g,'#1a0f0a');el(19,-9,5.4,5.6*g,'#7a4a1c');el(20,-9,3.5,3.8*g,'#0c0705');el(17,-11.5*g,2,2*g,'#fff')}else cz('M11 -9Q18 -4 25 -8','#0c0705',2.6);
 el(63,1,6.5,5.5,K.burun);el(62,-1,2,1.2,'rgba(255,255,255,.55)');cz('M48 7l-12 9M44 5l-14 6','rgba(60,36,20,.4)',1.1)}
const sirt=(x0,x1,y,n)=>{for(let i=0;i<n;i++){const x=lp(x0,x1,i/(n-1));cz(`M${x} ${y+Math.abs(i-n/2)*1.1}q-5 10 -3 20`,'rgba(92,58,28,.42)',4.5)}};
// DÖRT AYAK (yandan, sağa). yur: yürüme fazı hızı, kuy: kuyruk dik 0..1, alcak: sinme 0..1
function dort(o){const f=o.f||0,v=o.yur?f*o.yur:0,al=o.alcak||0,ku=o.kuy||0;icin(o,()=>{golge(110);const hy=al*26,zip=o.yur?Math.abs(Math.sin(v))*3:0;c.translate(0,hy-zip);
 const ks=Math.sin(f*.09)*8,kq=`M-84 -78C${lp(-120,-104,ku)} ${lp(-84,-110,ku)} ${lp(-150,-112,ku)} ${lp(-70+ks,-150,ku)} ${lp(-186,-106+ks,ku)} ${lp(-62+ks,-198,ku)}`;cz(kq,K.kur,15);cz(kq,K.ust,9.5);
 const ux=lp(-186,-106+ks,ku),uy=lp(-62+ks,-198,ku);cz(`M${lp(-170,-105,ku)} ${lp(-63+ks*.8,-182,ku)}L${ux} ${uy}`,K.kur,10);
 const bac=(x,y,p,ar,on)=>{const a=o.yur?Math.sin(v+p)*22:0,l=o.yur?Math.max(0,Math.cos(v+p))*9:0,yy=-hy;const d=on?`M${x} ${y}Q${x+4+a*.3} ${y+30} ${x+a} ${-6+yy-l}`:`M${x} ${y}Q${x-16+a*.2} ${y+30} ${x-2+a} ${-6+yy-l}`;cz(d,K.kur,ar?17:20);cz(d,ar?'#9c7040':K.ust,ar?11:14);el(x+a+(on?6:5),-5+yy-l,11,6,ar?'#c0986a':K.karin,0,K.kur,2.6)};
 bac(-50,-52,1.6,1,0);bac(48,-52,4.7,1,1);
 const b=sek('M-88 -74C-90 -108 -52 -114 -18 -112C22 -110 56 -120 76 -106C92 -92 78 -58 50 -50C16 -42 -36 -38 -62 -44C-82 -50 -88 -60 -88 -74Z',gr(0,-116,0,-40,'#a87a46','#cfa36d','#ecd2a2'));
 kurkTel(b,120,-88,80,-114,-60,-10,3,'rgba(96,60,28,.3)');c.save();c.clip(b);sirt(-66,40,-114,8);c.restore();
 bac(-60,-56,4.7,0,0);bac(58,-56,1.6,0,1);
 c.save();c.translate(92,-112+(o.kaf||0));c.rotate(o.ke||0);if(o.yavru)c.scale(1.35,1.35);kafaYan(o);c.restore()})}
// KAZAN (yandan, sağa)
function kazan(o){const f=o.f||0,v=f*.9;icin(o,()=>{golge(110);const ks=Math.sin(f*.2)*10;
 const kq=`M-70 -96C-100 -130 -120 -150 ${-150+ks} -160`;cz(kq,K.kur,15);cz(kq,K.ust,9.5);cz(`M-136 -156L${-150+ks} -160`,K.kur,10);
 const ark=(x,al)=>{cz(`M${x} -66Q${x-20} -36 ${x-2} -8`,K.kur,20);cz(`M${x} -66Q${x-20} -36 ${x-2} -8`,al?'#9c7040':K.ust,14);el(x+5,-5,13,6.5,K.karin,0,K.kur,2.6)};ark(-38,1);
 const on=(p,al)=>{const a=Math.sin(v+p),x=74+a*16,y=-6+Math.cos(v+p)*9;cz(`M44 -56Q62 -34 ${x} ${y}`,K.kur,18);cz(`M44 -56Q62 -34 ${x} ${y}`,al?'#9c7040':'#c2935c',12);el(x+3,y,9,6,K.karin,0,K.kur,2.4);cz(`M${x+8} ${y}l8 3M${x+7} ${y+3}l6 5`,K.kur,2)};on(3.1,1);
 const b=sek('M-78 -76C-84 -112 -52 -124 -20 -116C16 -106 52 -94 66 -70C74 -50 54 -38 34 -40C0 -40 -30 -34 -52 -42C-70 -48 -76 -60 -78 -76Z',gr(0,-120,0,-36,'#a87a46','#cfa36d','#ecd2a2'));kurkTel(b,110,-80,70,-118,-60,-10,-1,'rgba(96,60,28,.3)');c.save();c.clip(b);sirt(-58,36,-118,7);c.restore();
 ark(-50,0);c.save();c.translate(82,-50+Math.sin(v)*3);c.rotate(.55);kafaYan({kul:1,goz:.55,...o});c.restore();on(0,0);
 if(o.kum!==0)for(let i=0;i<16;i++){const q=((f*.045+i/16)%1),a=2.5+R(i)*.7;el(66+Math.cos(a)*q*150,-10-Math.sin(a)*q*150+q*q*130,2+R(i+5)*4*(1-q*.4),2+R(i+5)*3.4,`rgba(206,132,70,${1-q})`)}})}
// UYUYAN (kıvrılmış)
function uyuyan(o){const n=Math.sin((o.f||0)*.045+(o.x||0)*.7)*2.4;icin(o,()=>{golge(88,.2);
 const b=sek(`M-78 -24C-80 ${-62-n} -36 ${-82-n} 6 ${-78-n}C54 ${-76-n} 84 -50 80 -24C78 -4 50 0 0 0C-50 0 -76 -4 -78 -24Z`,gr(0,-80,0,0,'#b48450','#d2a770','#e6c999'));kurkTel(b,100,-78,78,-80,-8,-9,3,'rgba(96,60,28,.3)');c.save();c.clip(b);sirt(-40,40,-80-n,7);c.restore();
 cz('M-72 -14C-40 6 20 8 58 -4',K.kur,15);cz('M-72 -14C-40 6 20 8 58 -4',K.ust,9.5);cz('M44 -1L60 -5',K.kur,10);
 c.save();c.translate(46,-26-n*.4);c.rotate(.28);c.scale(.86,.86);if(o.yavru)c.scale(1.25,1.25);kafaYan({goz:0});c.restore()})}
// DELİKTEN BAKAN: gör 0..1 (ne kadar çıktı). Delik ağzı (0,0)
function delik(o={}){const w=o.w||74;c.save();c.translate(o.x||0,o.y||0);c.scale(o.s||1,o.s||1);el(0,-4,w*1.75,w*.5,o.t1||'#d98c4c');el(-w*.2,-12,w*1.45,w*.38,o.t2||'#e8a562');el(0,0,w,w*.3,gr(0,-24,0,22,'#1c0d08','#3a1c10'));c.restore()}
function bakan(o){const g=o.gor??1;c.save();c.translate(o.x||0,o.y||0);const s=o.s||1;c.scale(s,s);c.beginPath();c.rect(-120,-320,240,320+6);c.ellipse(0,0,70,20,0,0,Math.PI);c.clip();
 c.translate(0,lp(110,0,g));const b=sek('M-34 60C-40 0 -34 -46 0 -48C34 -46 40 0 34 60Z',gr(-36,0,36,0,'#a87a46','#d8b27c','#a57543'));kurkTel(b,50,-36,36,-44,50,0,10,'rgba(96,60,28,.3)');sek('M-19 60C-22 10 -16 -26 0 -28C16 -26 22 10 19 60Z','#f0dcb6',null);
 c.translate((o.d||0)*4,-68);if(o.yavru)c.scale(1.2,1.2);kafaOn(o);c.restore()}
