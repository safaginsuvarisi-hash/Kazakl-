// Little Lantern Stories – 2D engine
const INK='#3b2433';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const back=(a,b,x)=>{x=clamp((x-a)/(b-a));const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const sin=Math.sin,cos=Math.cos,PI=Math.PI;
let c; // aktif ctx
const P=(d)=>{const p=new Path2D();d(p);return p};
function shp(p,fill,o={}){const lw=o.lw??7;c.fillStyle=fill;c.fill(p);
  if(o.shade!==0){c.save();c.clip(p);c.translate(-(o.sx??12),-(o.sy??14));c.strokeStyle=`rgba(70,20,70,${o.shade??.14})`;c.lineWidth=o.sw??34;c.lineJoin='round';c.stroke(p);c.restore();}
  if(lw){c.strokeStyle=o.ink||INK;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p);}}
const ell=(x,y,rx,ry,r=0)=>P(p=>p.ellipse(x,y,rx,ry,r,0,7));
const circ=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const line=(pts,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...pts[0]);
  if(pts.length==3)c.quadraticCurveTo(...pts[1],...pts[2]);else for(const q of pts.slice(1))c.lineTo(...q);c.stroke()};
function limb(a,b,bend,w,col,ink=INK){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;
  const m=[mx-dy/L*bend*2,my+dx/L*bend*2];line([a,m,b],w+13,ink);line([a,m,b],w,col);
  c.save();c.globalAlpha=.13;line([[a[0]+w*.22,a[1]+w*.12],[m[0]+w*.22,m[1]+w*.12],[b[0]+w*.22,b[1]+w*.12]],w*.45,'#46144a');c.restore()}
function grad(y0,y1,...st){const g=c.createLinearGradient(0,y0,0,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g}
function glow(x,y,r,col,a=1){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));c.save();c.globalAlpha*=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function at(x,y,s,r,f,sx=1){c.save();c.translate(x,y);c.rotate(r||0);c.scale(s*sx,s);f();c.restore()}
function cam(x,y,z,f,r=0){c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
function heart(x,y,s,col='#ff6f7d',a=1){c.save();c.globalAlpha*=a;at(x,y,s,0,()=>shp(P(p=>{p.moveTo(0,32);p.bezierCurveTo(-60,-8,-34,-52,0,-22);p.bezierCurveTo(34,-52,60,-8,0,32)}),col,{lw:6,sw:16,sx:5,sy:6}));c.restore()}
function sparkle(x,y,s,a=1,col='#fff6cf'){c.save();c.globalAlpha*=a;c.fillStyle=col;at(x,y,s,0,()=>{c.beginPath();for(let i=0;i<8;i++){const r=i%2?7:30,q=i*PI/4;c.lineTo(cos(q)*r,sin(q)*r)}c.fill()});c.restore()}
function drop(x,y,s,r=0,col='#7fd3f2'){at(x,y,s,r,()=>shp(P(p=>{p.moveTo(0,-26);p.bezierCurveTo(8,-8,18,2,18,12);p.arc(0,12,18,0,PI);p.bezierCurveTo(-18,2,-8,-8,0,-26)}),col,{lw:5,sw:10,sx:4,sy:5,shade:.1}))}

// ---- ayakkabı ----
function shoe(water=0,t=0){
  if(water>0){c.save();c.beginPath();c.ellipse(-46,-86,58,17,0,0,7);c.clip();c.fillStyle='#5b3327';c.fillRect(-120,-120,170,60);c.fillStyle='#57c1ea';c.beginPath();c.ellipse(-46,-86+(1-water)*22,58,15+sin(t*7)*1.5,0,0,7);c.fill();c.restore()}
  const b=P(p=>{p.moveTo(-108,-84);p.bezierCurveTo(-116,-40,-112,-6,-84,-2);p.lineTo(104,-2);p.bezierCurveTo(140,-4,142,-44,104,-58);p.bezierCurveTo(60,-66,30,-74,14,-86);p.bezierCurveTo(-6,-68,-86,-66,-108,-84)});
  shp(b,'#c8743c',{sw:26,shade:.2});
  c.save();c.clip(b);c.fillStyle='#8a4a2b';c.fillRect(-130,-16,290,20);c.restore();
  line([[-100,-17],[120,-17]],4,INK);
  c.save();c.setLineDash([11,9]);line([[24,-72],[58,-46],[60,-22]],4,'#f3c98b');c.restore();
  at(-60,-42,1,.12,()=>{shp(P(p=>p.roundRect(-21,-17,42,34,6)),'#e9a552',{lw:5,sw:8,sx:3,sy:3});c.save();c.setLineDash([6,6]);c.strokeStyle='#8a4a2b';c.lineWidth=3;c.strokeRect(-14,-10,28,20);c.restore()});
  c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.ellipse(-46,-86,61,18,0,0,7);if(!water){c.fillStyle='#5b3327';c.fill()}c.stroke();
}

// ---- adam (hikâyedeki yolcu) ----  ayaklar y=0
function eyes(x,y,sp,r,o){const lx=(o.look?.[0]||0)*r*.35,ly=(o.look?.[1]||0)*r*.35,bl=o.blink||0;
  for(const k of[-1,1]){const ex=x+k*sp;c.save();
    if(o.happy){line([[ex-r*.8,y+4],[ex,y-r*1.0],[ex+r*.8,y+4]],8,INK);c.restore();continue}
    const e=ell(ex,y,r*.86,r*1.1);c.fillStyle='#fff';c.fill(e);c.save();c.clip(e);circ(ex+lx,y+ly,r*.58*(o.pup||1),'#2c1a28');circ(ex+lx-r*.2,y+ly-r*.25,r*.2,'#fff');circ(ex+lx+r*.2,y+ly+r*.2,r*.1,'#fff');
    const lid=Math.max(bl,o.lid||0);if(lid>0){c.fillStyle=o.skin||'#e2a06d';c.fillRect(ex-r*1.2,y-r*1.4,r*2.4,r*2.6*lid)}c.restore();
    c.strokeStyle=INK;c.lineWidth=6;c.stroke(e);if(lid>.05&&lid<1){const yy=y-r*1.4+r*2.6*lid;line([[ex-r*.8,yy],[ex+r*.8,yy]],6,INK)}
    c.restore()}
  if(o.brow!=null)for(const k of[-1,1]){const ex=x+k*sp;line([[ex-r*.9,y-r*1.75-(o.brow*k*-1)*9-(o.up||0)],[ex,y-r*2.05-(o.up||0)],[ex+r*.9,y-r*1.75-(o.brow*k)*9-(o.up||0)]],10,o.bc||'#4a2b20')}}
const SK='#e6a873',SK2='#d18d5c',TU='#f08a3c',TU2='#ffd27a';
function headMan(o,t){ // merkez 0,0 r≈100
  const d=(o.dir??1)*16;
  shp(ell(-92+d*.2,8,20,26),SK,{sw:10,sx:4,sy:4});shp(ell(92+d*.2,8,20,26),SK,{sw:10,sx:4,sy:4});
  shp(P(p=>{p.moveTo(-94,-20);p.bezierCurveTo(-104,70,-62,112,0,112);p.bezierCurveTo(62,112,104,70,94,-20);p.bezierCurveTo(80,-110,-80,-110,-94,-20)}),SK,{sw:30});
  c.globalAlpha=.35;circ(-52+d,42,19,'#ef6f5a');circ(56+d,42,19,'#ef6f5a');c.globalAlpha=1;
  eyes(d,-2,36,21,{skin:SK,brow:0,...o});
  // ağız
  const m=o.mouth||'smile',mo=o.mo??1;
  if(m=='open'||m=='pant'||m=='drink'){const h=(m=='drink'?12:22+16*mo);shp(P(p=>{p.moveTo(d-30,62);p.quadraticCurveTo(d,54,d+30,62);p.quadraticCurveTo(d+26,62+h*1.3,d,64+h*1.3);p.quadraticCurveTo(d-26,62+h*1.3,d-30,62)}),'#7a2436',{lw:5,shade:0});
    if(m=='pant')shp(P(p=>{p.roundRect(d-15,68,30,46+mo*8,15)}),'#f58a94',{lw:5,sw:8,sx:3,sy:3})}
  else if(m=='dry'){line([[d-26,76],[d-12,70+sin(t*20)*2],[d+2,77],[d+16,70],[d+28,76]],6,INK)}
  else if(m=='o')shp(ell(d,76,13,16),'#7a2436',{lw:5,shade:0});
  else if(m=='flat')line([[d-20,76],[d+20,74]],7,INK);
  else if(m=='grin'){shp(P(p=>{p.moveTo(d-40,58);p.quadraticCurveTo(d,68,d+40,58);p.quadraticCurveTo(d+30,100,d,100);p.quadraticCurveTo(d-30,100,d-40,58)}),'#7a2436',{lw:5,shade:0});c.fillStyle='#fff';c.fill(P(p=>{p.moveTo(d-34,62);p.quadraticCurveTo(d,71,d+34,62);p.lineTo(d+30,74);p.quadraticCurveTo(d,81,d-30,74)}))}
  else if(m=='teeth'){at(d+18,96,.78,.05+sin(t*5)*.04,()=>{at(46,34,1,0,()=>shoe(1,t))});c.fillStyle='#fff';shp(P(p=>p.roundRect(d-34,58,68,24,9)),'#fff',{lw:5,shade:0});for(let i=-1;i<2;i++)line([[d+i*17,60],[d+i*17,80]],3,INK)}
  else line([[d-26,66],[d,86],[d+26,66]],7,INK);
  // bıyık + burun
  shp(P(p=>{p.moveTo(d,42);p.bezierCurveTo(d+22,34,d+44,44,d+62,34);p.bezierCurveTo(d+54,64,d+18,68,d,56);p.bezierCurveTo(d-18,68,d-54,64,d-62,34);p.bezierCurveTo(d-44,44,d-22,34,d,42)}),'#4a2b20',{lw:5,shade:0});
  shp(ell(d+3,28,19,15),SK2,{lw:5,sw:8,sx:3,sy:4});
  // takke/külah + saç
  shp(P(p=>{p.moveTo(-98,-28);p.bezierCurveTo(-96,-60,-70,-66,-60,-62);p.lineTo(60,-62);p.bezierCurveTo(78,-64,96,-56,98,-28);p.lineTo(86,-34);p.lineTo(-86,-34)}),'#4a2b20',{lw:5,shade:0});
  shp(P(p=>{p.moveTo(-96,-48);p.bezierCurveTo(-92,-128,-46,-150,4,-150);p.bezierCurveTo(54,-150,92,-124,96,-48);p.quadraticCurveTo(0,-72,-96,-48)}),'#2f9c95',{sw:30});
  shp(P(p=>{p.moveTo(-104,-42);p.quadraticCurveTo(0,-72,104,-42);p.lineTo(102,-68);p.quadraticCurveTo(0,-100,-102,-68);p.closePath()}),TU2,{lw:6,sw:12,sx:3,sy:5});
  for(let i=-3;i<=3;i++){const x=i*28;at(x,-70+Math.abs(i)*2.6,1,PI/4,()=>{c.fillStyle='#d9503f';c.fillRect(-6,-6,12,12)})}
  if(o.sweat)for(let i=0;i<3;i++){const q=(t*.8+i*.37)%1;c.globalAlpha=1-q;drop((i%2?-1:1)*(100+q*30),-30+q*110,.62);c.globalAlpha=1}
}
function man(x,y,s,o,t){at(x,y,s,o.rot||0,()=>{const w=o.walk;let fl=o.fl||[-38,0],fr=o.fr||[40,0],bob=o.bob||0;
  if(w!=null){const st=q=>{q=((q%1)+1)%1;return q<.5?[lerp(58,-58,q*2),0]:[lerp(-58,58,(q-.5)*2),-sin((q-.5)*2*PI)*34]};fl=st(w+.5);fr=st(w);bob+=-Math.abs(sin(w*2*PI))*9}
  const hipY=-128+bob,shY=-318+bob+(o.sq||0),bel=o.belly||0;
  const hl=o.hl||[-104,-170+bob],hr=o.hr||[104,-170+bob];
  const foot=(f,bare,hx)=>{limb([hx,hipY],[f[0],f[1]-34],0,34,bare?SK:'#efe3c8');at(f[0]-4,f[1],.62,(o.frot||0),()=>bare?bareFoot(o.toe||0):shoe());};
  if(o.armBehind!==0&&!o.lfront)arm(-1);
  foot(fl,o.bare=='l'||o.bare=='both',-34);foot(fr,o.bare===true||o.bare=='r'||o.bare=='both',36);
  function arm(k){const a=[k*70,shY+26],h=k<0?hl:hr;limb(a,h,(o.bend??16)*k*(k<0?(o.bl??1):(o.br??1)),42,TU);circ(h[0],h[1],27,INK);circ(h[0],h[1],21,SK)}
  const body=P(p=>{p.moveTo(-72,shY);p.bezierCurveTo(-112,shY+90,-118-bel,hipY-20,-104-bel*.4,hipY+34);p.quadraticCurveTo(0,hipY+58,104+bel*.4,hipY+34);p.bezierCurveTo(118+bel,hipY-20,112,shY+90,72,shY);p.quadraticCurveTo(0,shY-34,-72,shY)});
  shp(body,TU,{sw:40});c.save();c.clip(body);c.fillStyle=TU2;c.fill(P(p=>{p.moveTo(-160,hipY+12);p.quadraticCurveTo(0,hipY+38,160,hipY+12);p.lineTo(160,hipY+30);p.quadraticCurveTo(0,hipY+56,-160,hipY+30)}));
  c.fillStyle='#d9503f';c.fill(P(p=>{p.moveTo(-160,hipY-66);p.quadraticCurveTo(0,hipY-42,160,hipY-66);p.lineTo(160,hipY-34);p.quadraticCurveTo(0,hipY-10,-160,hipY-34)}));
  line([[-160,hipY-66],[0,hipY-42],[160,hipY-66]],5,INK);line([[-160,hipY-34],[0,hipY-10],[160,hipY-34]],5,INK);
  line([[0,shY-20],[0,shY+66]],5,'#a9541f');c.restore();
  if(o.arms!==0){if(o.lfront)arm(-1);if(!o.headFront)arm(1)}
  at(o.hx||0,shY-92+(o.hy||0),1,o.hrot||0,()=>headMan(o,t));
  if(o.headFront&&o.arms!==0)arm(1);
  if(o.after)o.after(hl,hr);
})}
function bareFoot(toe){shp(P(p=>{p.moveTo(-72,-70);p.bezierCurveTo(-90,-30,-84,0,-60,0);p.lineTo(92,0);p.bezierCurveTo(124,-4,118,-40,86,-42);p.bezierCurveTo(40,-46,20,-60,4,-78)}),SK,{lw:9,sw:22});for(let i=0;i<3;i++)shp(ell(76+i*20,-22-(i==2?toe*26:toe*10*i),15,17),SK,{lw:7,sw:8,sx:3,sy:3})}

// ---- köpek ---- ayaklar y=0, sağa bakar
const DG='#d9a066',DG2='#8f5a3c',DW='#fbe9cf';
function dogHead(o,t){const fl=o.ear||0;
  shp(P(p=>{p.moveTo(-84,-6);p.bezierCurveTo(-92,-92,92,-92,84,-6);p.bezierCurveTo(88,58,46,86,0,86);p.bezierCurveTo(-46,86,-88,58,-84,-6)}),DG,{sw:28});
  c.save();c.clip(ell(0,0,82,82));c.fillStyle=DG2;c.fill(ell(42,-14,40,48,.3));c.restore();
  at(0,24,1,0,()=>shp(P(p=>{p.moveTo(-10,-84);p.quadraticCurveTo(-22,-112,-4,-122);p.quadraticCurveTo(2,-106,8,-120);p.quadraticCurveTo(24,-108,12,-84)}),DG,{lw:6,sw:8,sx:3,sy:3}));
  for(const k of[-1,1])at(k*66,-54,1,-k*(.42+fl*.35)+sin(t*3+k)*.03,()=>shp(P(p=>{p.moveTo(-24,-4);p.bezierCurveTo(-40,50,-30,104,0,108);p.bezierCurveTo(30,104,40,50,24,-4);p.quadraticCurveTo(0,-24,-24,-4)}),DG2,{sw:20,sx:7,sy:8}));
  const d=(o.dir??1)*10;
  if(o.tongue)at(d+4,58,1,sin(t*2)*.05,()=>shp(P(p=>p.roundRect(-20,-6,40,34+o.tongue*52,20)),'#f58a94',{lw:6,sw:12,sx:4,sy:5}));
  if(o.open&&!o.tongue)shp(ell(d,58,24,18),'#7a2436',{lw:5,shade:0});
  shp(ell(d,34,48,34),DW,{lw:6,sw:16,sx:5,sy:8});
  line([[d-26,44],[d-12,56],[d,42]],6,INK);line([[d,42],[d+12,56],[d+26,44]],6,INK);
  shp(ell(d,16,19,14),'#3b2433',{lw:4,shade:0});circ(d-6,11,4,'#fff');
  eyes(d*.6,-22,38,20,{skin:DG,bc:'#7b4a30',...o});
}
function dog(x,y,s,o,t){at(x,y,s,0,()=>{const sit=o.sit,b=o.bob||0;
  at(-104,sit?-46:-104+b,1,-.7+(o.tail||0),()=>{limb([0,0],[-24,-84],14,24,DG);circ(-24,-88,13,DW)});
  const L=(x0,ph,col)=>{const w=o.walk!=null?sin((o.walk+ph)*2*PI):0;limb([x0,-70+b],[x0+w*32,-14-Math.max(0,cos((o.walk||0)*2*PI+ph*6.28))*(o.walk!=null?16:0)],0,28,col);shp(ell(x0+8+w*32,-12-Math.max(0,cos((o.walk||0)*2*PI+ph*6.28))*(o.walk!=null?16:0),24,14),DW,{lw:6,sw:8,sx:3,sy:3})};
  if(sit){shp(P(p=>{p.moveTo(-10,-190);p.bezierCurveTo(-90,-150,-138,-40,-100,-6);p.lineTo(60,-6);p.bezierCurveTo(84,-60,76,-160,40,-190)}),DG,{sw:32});shp(ell(-62,-40,46,40),DG,{lw:6,sw:16});shp(ell(-36,-12,36,15),DW,{lw:6,sw:8,sx:3,sy:3});limb([30,-120],[36,-16],0,30,DG);shp(ell(44,-12,26,15),DW,{lw:6,sw:8,sx:3,sy:3})}
  else{L(-74,.5,DG2);L(52,0,DG2);const by=b;shp(P(p=>{p.moveTo(-100,-140+by);p.bezierCurveTo(-60,-172+by,60,-176+by,96,-150+by);p.bezierCurveTo(116,-110+by,90,-64+by,60,-62+by);p.bezierCurveTo(20,-74+by,-40,-74+by,-76,-58+by);p.bezierCurveTo(-120,-70+by,-122,-120+by,-100,-140+by)}),DG,{sw:28});
    c.save();c.globalAlpha=.9;shp(ell(-34,-140+by,36,20),DG2,{lw:0,shade:0});c.restore();L(-54,0,DG);L(74,.5,DG)}
  at((sit?34:108)+(o.hx||0),(sit?-236:-190)+b+(o.hy||0),.92,o.hrot||0,()=>dogHead(o,t));
})}

// ---- çevre ----
function dune(y,amp,ph,col,o={}){const p=P(p=>{p.moveTo(-800,3200);p.lineTo(-800,y);for(let x=-800;x<=2200;x+=40)p.lineTo(x,y+sin(x*.0032+ph)*amp+sin(x*.0071+ph*2.3)*amp*.35);p.lineTo(2200,3200)});c.fillStyle=col;c.fill(p);
  c.save();c.clip(p);c.strokeStyle=o.rip||'rgba(150,70,40,.13)';c.lineWidth=6;c.lineCap='round';for(let i=0;i<(o.n??46);i++){const x=-700+rnd(i+ph*9)*2700,yy=y+30+rnd(i*3.1+ph)*(o.h??520),w=50+rnd(i*7)*110;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+w/2,yy-14,x+w,yy);c.stroke()}
  c.restore();c.strokeStyle=o.edge||'rgba(255,240,200,.55)';c.lineWidth=7;c.stroke(p)}
function sun(x,y,r,t){glow(x,y,r*4.2,'rgba(255,236,150,.75)');c.save();c.translate(x,y);c.rotate(t*.12);c.fillStyle='rgba(255,214,90,.55)';for(let i=0;i<14;i++){c.rotate(PI/7);c.beginPath();c.moveTo(-r*.17,-r*1.18);c.lineTo(0,-r*(1.62+.1*sin(t*4+i*2)));c.lineTo(r*.17,-r*1.18);c.fill()}c.restore();circ(x,y,r,'#ffd85a');circ(x-r*.12,y-r*.12,r*.82,'#ffe88c')}
function cloud(x,y,s,a=.8){c.save();c.globalAlpha=a;at(x,y,s,0,()=>{c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,120,34,0,0,7);c.ellipse(-40,-26,56,44,0,0,7);c.ellipse(36,-36,68,56,0,0,7);c.fill()});c.restore()}
function palm(x,y,s,t,night){at(x,y,s,sin(t*.8+x)*.012,()=>{limb([0,0],[34,-330],-16,34,night?'#4a3c66':'#a9713f',night?'#1d1a3d':INK);for(let i=0;i<8;i++){const lay=i<4?0:1,a=-2.95+i%4*.93+lay*.4+sin(t*1.3+i)*.04;at(34,-330,1,a,()=>shp(P(p=>{p.moveTo(0,0);p.quadraticCurveTo(100,-54,196,34);p.quadraticCurveTo(96,6,0,18)}),night?(lay?'#35598a':'#2b4675'):(lay?'#5fae57':'#3f8f55'),{lw:6,ink:night?'#1d1a3d':INK,sw:12,sx:0,sy:9}))}
  for(const q of[-12,14])shp(ell(34+q,-312,13,15),night?'#7a5a6a':'#b0532d',{lw:5,ink:night?'#1d1a3d':INK,sw:6,sx:2,sy:3})})}
function rock(x,y,s){at(x,y,s,0,()=>shp(P(p=>{p.moveTo(-80,0);p.lineTo(-62,-48);p.lineTo(-10,-76);p.lineTo(50,-52);p.lineTo(82,0);p.closePath()}),'#c98a63',{sw:26}))}
function shadow(x,y,rx,a=.2){c.fillStyle=`rgba(90,35,60,${a})`;c.beginPath();c.ellipse(x,y,rx,rx*.17,0,0,7);c.fill()}
function wellTop(x,y,s,back){at(x,y,s,0,()=>{if(back){shp(ell(0,-120,210,50),'#4b3350',{shade:0});return}
  const f=P(p=>{p.moveTo(-210,-120);p.bezierCurveTo(-206,-52,206,-52,210,-120);p.lineTo(222,0);p.bezierCurveTo(200,62,-200,62,-222,0);p.closePath()});shp(f,'#d9b08c',{sw:30});c.save();c.clip(f);
  for(let r=0;r<3;r++)for(let i=-4;i<5;i++){const xx=i*84+(r%2)*42,cy=-58+r*46+(1-(xx*xx)/50000)*18;at(xx,cy,1,-xx*.0005,()=>shp(P(p=>p.roundRect(-39,-20,78,40,11)),['#e2bd98','#cfa07c','#d9ab86','#c6936f'][Math.floor(rnd(i*3+r*17)*4)],{lw:5,sw:12,sx:4,sy:5}))}c.restore();c.strokeStyle=INK;c.lineWidth=8;c.stroke(f)})}
function stars(n,h,t){for(let i=0;i<n;i++){const a=.45+.5*sin(t*2+i*1.7);c.globalAlpha=clamp(a,.15,1);circ(rnd(i)*1300-110,rnd(i+99)*h,1.6+rnd(i+5)*3.2,'#fff7d8')}c.globalAlpha=1}
function lantern(x,y,s,t,on=1){at(x,y,s,sin(t*1.3)*.035,()=>{if(on)glow(0,30,430,'rgba(255,190,80,.75)',on*(.9+.08*sin(t*9)));
  c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(0,-150,34,0,7);c.stroke();c.strokeStyle='#e8b04a';c.lineWidth=0;
  shp(P(p=>{p.moveTo(-22,-122);p.quadraticCurveTo(0,-150,22,-122);p.lineTo(74,-52);p.lineTo(-74,-52)}),'#e0a23e',{sw:20});
  const g=P(p=>{p.moveTo(-70,-52);p.lineTo(70,-52);p.lineTo(92,40);p.lineTo(62,118);p.lineTo(-62,118);p.lineTo(-92,40)});shp(g,on>.5?'#ffe08a':'#5b6aa0',{shade:.05});
  if(on>.02){glow(0,50,90,'rgba(255,255,230,.95)',on);at(0,74,on*(1+.06*sin(t*11)),sin(t*7)*.05,()=>{shp(P(p=>{p.moveTo(0,-62);p.bezierCurveTo(14,-28,30,-14,24,14);p.quadraticCurveTo(0,40,-24,14);p.bezierCurveTo(-30,-14,-12,-26,0,-62)}),'#ff9a3c',{lw:0,shade:0});c.fillStyle='#fff3b0';c.fill(ell(0,8,11,18))})}
  for(const q of[-30,30])line([[q,-50],[q*1.35,40],[q,116]],7,'#b9772c');line([[-90,40],[90,40]],7,'#b9772c');c.strokeStyle=INK;c.lineWidth=7;c.stroke(g);
  shp(P(p=>p.roundRect(-78,114,156,30,8)),'#e0a23e',{sw:12,sx:4,sy:6})})}
// küçük hayvanlar
function cat(x,y,s,o,t){at(x,y,s,0,()=>{limb([-52,-40],[-108,-120+sin(t*2.2)*16],-22,20,'#8b8fa8');shp(P(p=>{p.moveTo(-34,-120);p.bezierCurveTo(-90,-60,-76,0,-50,0);p.lineTo(52,0);p.bezierCurveTo(76,-10,72,-80,34,-120)}),'#9a9eb8',{sw:24});shp(ell(-20,-6,22,13),'#fff',{lw:5,shade:0});shp(ell(24,-6,22,13),'#fff',{lw:5,shade:0});
  at(0,-158,1,o.hrot||0,()=>{for(const k of[-1,1])shp(P(p=>{p.moveTo(k*62,-20);p.lineTo(k*56,-88);p.lineTo(k*14,-52)}),'#9a9eb8',{sw:12,sx:4,sy:5});shp(ell(0,0,68,56),'#9a9eb8',{sw:22});eyes(0,-6,28,16,{skin:'#9a9eb8',...o});shp(ell(0,18,8,6),'#f58a94',{lw:4,shade:0});line([[-14,28],[-7,34],[0,26]],5,INK);line([[0,26],[7,34],[14,28]],5,INK);for(const k of[-1,1])for(const q of[0,12])line([[k*40,18+q*.6],[k*82,12+q]],3.5,INK)})})}
function bird(x,y,s,o,t){at(x,y,s,o.rot||0,()=>{shp(P(p=>{p.moveTo(-50,-40);p.lineTo(-104,-58);p.lineTo(-90,-24)}),'#c94f45',{lw:6,sw:8,sx:2,sy:3});line([[-6,-8],[-8,14]],6,INK);line([[16,-8],[16,14]],6,INK);shp(P(p=>{p.moveTo(-58,-36);p.bezierCurveTo(-50,-104,56,-120,60,-52);p.bezierCurveTo(58,8,-44,12,-58,-36)}),'#e8685a',{sw:20});c.save();c.clip(ell(8,-46,56,46));c.fillStyle='#ffdcb8';c.fill(ell(26,-22,34,26));c.restore();
  at(-16,-46,1,(o.flap||0),()=>shp(P(p=>{p.moveTo(14,-14);p.bezierCurveTo(-20,-24,-56,-6,-58,16);p.bezierCurveTo(-24,26,16,20,14,-14)}),'#c94f45',{lw:6,sw:10,sx:3,sy:4}));shp(P(p=>{p.moveTo(56,-66);p.lineTo(88,-54);p.lineTo(56,-44)}),'#ffc14a',{lw:6,shade:0});eyes(32,-68,0.01,13,{skin:'#e8685a',...o})})}
function camel(x,y,s,o,t){at(x,y,s,0,()=>{const K='#e0b274';for(const q of[-120,-70,60,110])limb([q,-190],[q+4,-14],0,30,q==-70||q==60?'#c08f58':K);for(const q of[-116,-66,64,114])shp(ell(q+4,-10,26,14),'#8f6238',{lw:6,sw:6,sx:2,sy:2});
  limb([-160,-250],[-196,-150],10,14,K);shp(P(p=>{p.moveTo(-160,-230);p.bezierCurveTo(-150,-330,-70,-300,-40,-330);p.bezierCurveTo(-10,-440,60,-420,80,-310);p.bezierCurveTo(150,-300,170,-220,140,-180);p.bezierCurveTo(60,-150,-110,-150,-160,-230)}),K,{sw:44});limb([140,-240],[214,-440],-46,62,K);
  at(236,-476,1,o.hrot||0,()=>{shp(ell(-34,-42,14,24,-.5),K,{lw:6,sw:8,sx:3,sy:3});shp(P(p=>{p.moveTo(-52,-20);p.bezierCurveTo(-46,-70,20,-66,46,-34);p.bezierCurveTo(96,-34,112,-4,96,22);p.bezierCurveTo(70,46,-30,48,-52,-20)}),K,{sw:24});eyes(2,-24,0.01,18,{skin:K,...o});line([[56,18],[80,24],[100,8]],6,INK);circ(88,-8,5,INK);shp(P(p=>{p.moveTo(-44,-44);p.quadraticCurveTo(-30,-84,-6,-66);p.quadraticCurveTo(10,-84,14,-56)}),'#a9713f',{lw:6,sw:6,sx:2,sy:2})})})}
function turtle(x,y,s,o,t){at(x,y,s,0,()=>{for(const q of[-44,40])shp(ell(q,-8,22,14),'#8fbf6a',{lw:6,sw:6,sx:2,sy:2});limb([50,-30],[92,-58+sin(t*2)*4],8,28,'#8fbf6a');shp(ell(100,-66+sin(t*2)*4,30,26),'#8fbf6a',{lw:6,sw:10,sx:4,sy:4});eyes(106,-72+sin(t*2)*4,.01,11,{skin:'#8fbf6a',...o});shp(P(p=>{p.moveTo(-78,-18);p.bezierCurveTo(-70,-104,58,-104,68,-18);p.closePath()}),'#4f9a6c',{sw:22});for(const q of[-34,6,42])at(q,-50+Math.abs(q-4)*.2,1,0,()=>shp(P(p=>{for(let i=0;i<6;i++)p.lineTo(cos(i*PI/3)*17,sin(i*PI/3)*15);p.closePath()}),'#7cc08a',{lw:4,shade:0}))})}
