// Rüstem-i Zal — seri çizim motoru (1920x1080)
const W=1920,H=1080,PI=Math.PI,TAU=PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t);return t*t*(3-2*t)},eo=t=>1-Math.pow(1-clamp(t),3),ei=t=>Math.pow(clamp(t),3);
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ns=x=>{const i=Math.floor(x),f=x-i;return lerp(hash(i),hash(i+1),f*f*(3-2*f))*2-1};
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const RGB=c=>{if(c[0]!=='#')return c.match(/[\d.]+/g).map(Number);if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};
const mix=(a,b,t)=>{a=RGB(a);b=RGB(b);return`rgb(${a.slice(0,3).map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')})`};
const al=(c,a)=>{c=RGB(c);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
const dk=(c,t)=>mix(c,'#0c0716',t),lt=(c,t)=>mix(c,'#fff2d8',t);
function sm(p,closed=true,k=1){const P=new Path2D(),n=p.length,q=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];P.moveTo(p[0][0],p[0][1]);
 for(let i=0;i<(closed?n:n-1);i++){const a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);P.bezierCurveTo(b[0]+(c[0]-a[0])/6*k,b[1]+(c[1]-a[1])/6*k,c[0]-(d[0]-b[0])/6*k,c[1]-(d[1]-b[1])/6*k,c[0],c[1])}if(closed)P.closePath();return P}
function poly(p){const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));P.closePath();return P}
const el=(x,y,a,b,r=0)=>{const P=new Path2D();P.ellipse(x,y,a,b,r,0,TAU);return P};
const lin=(g,x0,y0,x1,y1,...s)=>{const G=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>Array.isArray(c)?G.addColorStop(c[0],c[1]):G.addColorStop(i/(s.length-1),c));return G};
const rad=(g,x,y,r,...s)=>{const G=g.createRadialGradient(x,y,0,x,y,r);s.forEach((c,i)=>Array.isArray(c)?G.addColorStop(c[0],c[1]):G.addColorStop(i/(s.length-1),c));return G};
// Sahne ışığı: yön (-1 sol, 1 sağ), kenar ışığı ve gölge renkleri
let L={d:-1,rim:'#ffd9a0',ra:.75,sh:'#140a2c',sa:.38},FL=1;
function crescent(g,P,dx,dy,col){g.save();g.clip(P);const Q=new Path2D();Q.rect(-6000,-6000,12000,12000);Q.addPath(P,new DOMMatrix().translate(dx,dy));g.fillStyle=col;g.fill(Q,'evenodd');g.restore()}
function cel(g,P,col,w=14,r=5){g.fillStyle=col;g.fill(P);const d=L.d*FL;if(w)crescent(g,P,d*w,-w*.5,al(L.sh,L.sa));if(r&&L.ra)crescent(g,P,-d*r,r*.7,al(L.rim,L.ra))}
function line(g,p,w,col){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(sm(p,false))}
function lock(g,x0,y0,x1,y1,w,b,col){const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*w*.72,ny=Math.cos(a)*w*.72,qx=lerp(x0,x1,.3)+b*.8,qy=lerp(y0,y1,.3),rx=lerp(x0,x1,.72)+b,ry=lerp(y0,y1,.72);g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(qx+nx,qy+ny,rx+nx*.55,ry+ny*.55,x1,y1);g.bezierCurveTo(rx-nx*.55,ry-ny*.55,qx-nx,qy-ny,x0,y0);g.closePath();g.fillStyle=col;g.fill()}
function tp(x1,y1,x2,y2,w1,w2){const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a),P=new Path2D();P.moveTo(x1+nx*w1/2,y1+ny*w1/2);P.lineTo(x2+nx*w2/2,y2+ny*w2/2);P.arc(x2,y2,w2/2,a+PI/2,a-PI/2,true);P.lineTo(x1-nx*w1/2,y1-ny*w1/2);P.arc(x1,y1,w1/2,a-PI/2,a+PI/2,true);P.closePath();return P}
function at(g,x,y,s,r,fn,fl=1){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s*fl,s);const o=FL;FL*=fl;fn(g);FL=o;g.restore()}

/* ---------------- KARAKTERLER ---------------- */
const K={
 sam:{skin:'#c78a5c',hair:'#1d1310',beard:'long',bc:'#231713',brow:'#1b110d',hat:'helm',cloth:'#7d1f26',cape:'#8c1c22',armor:1,eye:'#2a1608'},
 samO:{skin:'#bd8660',hair:'#cfc6ba',beard:'long',bc:'#d6cec2',brow:'#a39a90',hat:'helm',cloth:'#5d2230',cape:'#6b1a24',armor:1,old:1,eye:'#2a1608'},
 samN:{skin:'#bd8660',hair:'#cfc6ba',beard:'long',bc:'#d6cec2',brow:'#a39a90',hat:'',cloth:'#d9cdb8',old:1,eye:'#2a1608'},
 zal:{skin:'#d39a6c',hair:'#f4f1ee',brow:'#a79c94',male:1,hat:'',long:1,cloth:'#6a4a34',fur:1,eye:'#170d08',young:1},
 cocuk:{skin:'#e2ae86',hair:'#f6f3f0',brow:'#ddd6cf',hat:'',long:1,cloth:'#7a563a',fur:1,eye:'#170d08',young:1,kid:1},
 dadi:{skin:'#c4926c',hair:'#8d857d',brow:'#7a7068',hat:'veil',vc:'#4d5f86',cloth:'#39466c',old:1,fem:1,eye:'#3a2412'},
 atli:{skin:'#d8b48c',hair:'#14202a',beard:'short',bc:'#1a2830',brow:'#16222a',hat:'turban',vc:'#e9e4d2',cloth:'#1f6a62',eye:'#ffd77a',glow:1},
 er:{skin:'#a8734c',hair:'#17100c',beard:'short',bc:'#1d1410',brow:'#17100c',hat:'helm',cloth:'#3c3a56',armor:1,eye:'#22120a'},
 rudabe:{skin:'#dda982',hair:'#120b0c',brow:'#140c0a',hat:'diadem',long:1,fem:1,young:1,cloth:'#8a2546',eye:'#1c0f0a'},
};
const FM=[[-6,-152],[60,-138],[94,-88],[98,-44],[89,-14],[97,20],[90,76],[66,130],[34,150],[-16,144],[-66,112],[-97,52],[-107,-36],[-82,-112]];
const FACE=[[-6,-152],[60,-138],[94,-88],[97,-44],[88,-14],[97,22],[86,72],[52,126],[18,143],[-22,130],[-72,84],[-99,28],[-107,-36],[-82,-112]];
const KID=[[-4,-150],[66,-134],[102,-84],[104,-30],[96,6],[98,40],[80,86],[44,118],[14,124],[-26,116],[-74,80],[-103,26],[-110,-36],[-82,-112]];
function eye(g,x,y,w,h,k,o,far){const b=o.blink||0,op=Math.max(.02,(1-b)*(o.eye??1)),gx=(o.gx||0)*w*.2,gy=(o.gy||0)*h*.3,up=h*op,lo=h*.55*(.35+.65*op);
 g.save();const P=new Path2D();P.moveTo(x-w/2,y+2);P.bezierCurveTo(x-w*.25,y-up*1.15,x+w*.2,y-up*1.15,x+w/2,y);P.bezierCurveTo(x+w*.2,y+lo,x-w*.25,y+lo,x-w/2,y+2);P.closePath();
 g.fillStyle='rgba(70,30,20,.20)';g.fill(el(x,y-h*.35,w*.66,h*1.15));
 g.fillStyle='#f3e9dc';g.fill(P);g.save();g.clip(P);const r=h*(k.young?.92:.8);
 g.fillStyle=k.glow?rad(g,x+gx,y+gy-1,r,'#fff6cf','#ffc64a'):rad(g,x+gx,y+gy+r*.3,r*1.1,lt(k.eye,.28),k.eye);g.fill(el(x+gx,y+gy-1,r,r));g.fillStyle=k.glow?'#fff':'#0a0504';g.fill(el(x+gx,y+gy-1,r*.5,r*.5));
 g.fillStyle='rgba(20,8,20,.28)';g.fillRect(x-w,y-up*1.3,w*2,up*.62);
 g.fillStyle='#fff';g.fill(el(x+gx-L.d*FL*-r*.32,y+gy-r*.42,r*.24,r*.24));if(o.tear){g.fillStyle='rgba(255,255,255,.55)';g.fill(el(x,y+lo*.7,w*.4,h*.18))}g.restore();
 g.strokeStyle='#170b0a';g.lineCap='round';g.lineWidth=far?5:6.5;g.beginPath();g.moveTo(x-w/2-2,y+3);g.bezierCurveTo(x-w*.25,y-up*1.2,x+w*.2,y-up*1.2,x+w/2+1,y+1);g.stroke();
 if((k.fem||k.kid)&&!far){g.lineWidth=5;g.beginPath();g.moveTo(x-w/2,y+2);g.lineTo(x-w/2-9,y-5);g.stroke()}
 g.lineWidth=2.4;g.strokeStyle='rgba(60,24,18,.5)';g.beginPath();g.moveTo(x-w*.42,y-up*1.0-7);g.quadraticCurveTo(x,y-up*1.25-12,x+w*.42,y-up*.9-7);g.stroke();
 if(k.old){g.lineWidth=2.5;g.beginPath();g.moveTo(x-w*.4,y+lo+7);g.quadraticCurveTo(x,y+lo+15,x+w*.4,y+lo+6);g.stroke()}g.restore()}
function face(g,k,o={}){const t=o.t||0,m=clamp(o.talk||0),w=o.wind??.3,br=o.brow||0,sad=o.sad||0,sk=k.skin,wv=i=>Math.sin(t*1.7+i*.7)*w*10;
 // arka saç
 if(k.long){for(let i=0;i<15;i++){const u=i/14,x=lerp(-98,60,u);lock(g,x*.8,-110+Math.abs(u-.4)*60,x*1.25-28*w-wv(i)*3-60*w,(k.kid?170:330)+wv(i*2)*2-hash(i)*70,64,-40-30*w,i%2?dk(k.hair,.16):dk(k.hair,.28))}}
 else if(k.hat!=='veil'&&k.hat!=='turban')cel(g,sm([[-70,-120],[-118,-60],[-122,30],[-108,110],[-50,120],[-20,20],[0,-120]]),dk(k.hair,.2),10,0);
 if(k.hat==='veil'){const V=sm([[0,-196],[92,-160],[126,-70],[112,30],[104,130],[150,250],[40,300],[-120,290],[-176,200],[-146,60],[-140,-60],[-100,-160]]);cel(g,V,dk(k.vc,.3),20,6)}
 // boyun
 cel(g,sm([[-62,40],[-64,150],[-86,206],[-40,250],[0,286],[36,250],[80,206],[60,150],[60,70]]),dk(sk,.24),22,0);
 // kulak
 if(k.hat!=='veil'&&!k.long)cel(g,sm([[-100,-22],[-122,-30],[-130,0],[-118,34],[-98,34]]),dk(sk,.12),6,3);
 const F=sm((k.kid?KID:k.male?FM:FACE).map(([x,y])=>[x,y>60?y+m*9:y]));cel(g,F,sk,0,0);
 g.save();g.clip(F);const d=L.d*FL;
 g.fillStyle=lin(g,d*110,-60,-d*115,60,al(lt(sk,.5),.35),al(sk,0),[.86,al(L.sh,.34)],al(L.sh,.44));g.fillRect(-140,-170,280,340);
 g.fillStyle=rad(g,-22,40,46,al('#c8452f',k.kid||k.fem?.28:.13),al('#c8452f',0));g.fillRect(-90,-20,130,120);g.fillStyle=rad(g,82,36,34,al('#c8452f',k.kid||k.fem?.24:.11),al('#c8452f',0));g.fillRect(30,-10,90,100);
 g.fillStyle=al(L.sh,.20);g.fill(sm([[-110,-160],[110,-160],[100,-92],[30,-104],[-60,-92],[-110,-50]]));g.restore();
 // göz çukuru + burun
 const ey=k.kid?2:-14,eh=k.kid?21:k.young?17:14.5;
 g.fillStyle=al(dk(sk,.5),.30);g.fill(sm([[34,ey-16],[50,ey-12],[66,34],[72,50],[58,60],[44,58],[46,30]]));
 g.fillStyle=al(lt(sk,.6),.55);g.fill(sm([[40,ey-10],[46,ey-8],[58,38],[62,48],[52,48],[45,24]]));
 g.fillStyle=al(dk(sk,.6),.75);g.fill(el(40,57,8,4,-.2));g.fill(el(63,58,5.5,3.4,.2));line(g,[[28,50],[30,60],[42,63]],3,al(dk(sk,.6),.45));
 eye(g,-2,ey,58,eh,k,o);eye(g,75,ey,38,eh*.96,k,o,1);
 // kaşlar
 const by=ey-(k.kid?42:36)-(o.wide||0)*10,bw=k.male?16:k.old||k.beard?15:k.fem?8:10;
 const B=(x0,x1,s)=>{const inn=s>0?x1:x0,y=(x)=>by+(x===inn?br*13-sad*13:-br*4+sad*6);g.fillStyle=k.brow;const xm=(x0+x1)/2;g.fill(sm([[x0,y(x0)+2],[xm,by-9],[x1,y(x1)],[x1-2,y(x1)+bw*.8],[xm,by+bw*.35],[x0+2,y(x0)+6]]))};
 B(-38,24,1);B(56,96,-1);
 if(br>.4){line(g,[[38,by+4],[40,by+20]],3,al(dk(sk,.6),.5));line(g,[[48,by+4],[47,by+18]],3,al(dk(sk,.6),.4))}
 if(k.old){for(const q of[[[-30,-92],[20,-99],[70,-92]],[[-20,-78],[25,-84],[66,-78]],[[16,56],[8,76],[12,92]],[[80,56],[84,70],[80,84]]])line(g,q,2.6,al(dk(sk,.6),.35))}
 // ağız
 const my=k.kid?80:90,mw=k.kid?20:27,sl=o.smile||0,mx=44;
 const C=[mx-mw,my-sl*9+sad*5],D=[mx+mw*.86,my-sl*8+sad*4];
 if(m>.06){const M=sm([C,[mx-8,my-5-m*2],[mx+8,my-5-m*2],D,[mx+10,my+5+m*19],[mx-8,my+5+m*19]]);g.fillStyle='#4a1515';g.fill(M);g.save();g.clip(M);g.fillStyle='#efe3d2';g.fillRect(mx-20,my-9,40,8+m*2);g.fillStyle='#a8443c';g.fill(el(mx,my+m*20+4,15,8));g.restore()}
 else line(g,[C,[mx,my+sl*6-sad*3],D],4,al(dk(sk,.72),.85));
 g.fillStyle=al(k.fem?'#a83a3a':dk(sk,.35),k.fem?.7:.35);g.fill(sm([[mx-mw*.8,my+3+m*19],[mx,my+7+m*20],[mx+mw*.7,my+3+m*19],[mx,my+16+m*21]]));
 if(o.tear)for(const[x,s]of[[-6,0],[76,.5]]){const q=((t*.45+s)%1);g.fillStyle=`rgba(235,248,255,${.85*(1-q)})`;g.fill(el(x+q*3,ey+20+q*88,4.6,8))}
 if(k.male){line(g,[[-84,58],[-52,96],[-20,122]],5,al(dk(sk,.6),.09));line(g,[[34,122],[44,128],[54,122]],4,al(dk(sk,.6),.3));line(g,[[-70,30],[-40,66],[-24,96]],4,al(dk(sk,.6),.07))}
 // sakal
 if(k.beard){const lg=k.beard==='long',Lb=lg?300:168,j=m*10,bc=k.bc;
  cel(g,sm([[-96,16],[-76,52],[-34,72],[8,68],[mx-mw-8,my-22],[mx,my-17],[mx+mw+6,my-22],[86,62],[97,26],[92,96+j],[70,152+j],[36,Lb*.72+j],[-10,Lb*.75+j],[-56,146+j],[-88,96]]),bc,12,0);
  const n=lg?17:11;for(let i=0;i<n;i++){const u=i/(n-1),x=lerp(-80,86,u),y0=lerp(70,86,Math.sin(u*PI))+j,c=1-Math.abs(u-.55)*1.5;lock(g,x,y0,lerp(x,26,.5)+wv(i)*1.2-w*16,y0+(Lb-90)*(.45+.6*clamp(c))+hash(i+3)*16,30,wv(i)*.5+(u-.5)*24,i%3===0?lt(bc,.13):i%2?bc:dk(bc,.25))}
  if(m>.06){const M=sm([[mx-mw+4,my],[mx,my-6],[mx+mw-6,my],[mx+6,my+6+m*18],[mx-8,my+6+m*18]]);g.fillStyle='#3c1010';g.fill(M);g.save();g.clip(M);g.fillStyle='#e9dcc8';g.fillRect(mx-20,my-9,40,8+m);g.restore()}
  else line(g,[[mx-18,my+2],[mx,my+3],[mx+16,my+1]],4.5,dk(bc,.6));
  for(const s of[-1,1])for(let i=0;i<4;i++)lock(g,mx+5+s*3,my-16+i*2,mx+4+s*(s>0?38:50)+s*wv(i)*.2,my+6+i*7+(lg?14:2),15,s*4,i%2?lt(bc,.12):bc)}
 // ön saç
 if(k.hat===''&&!k.long){cel(g,sm([[-112,10],[-120,-70],[-88,-142],[-20,-172],[44,-162],[92,-122],[104,-66],[90,-92],[44,-118],[-30,-112],[-80,-70],[-96,-10]]),k.hair,12,0);for(let i=0;i<13;i++){const u=i/12;lock(g,lerp(-60,70,u),-150+Math.abs(u-.5)*30,lerp(-116,92,u),lerp(-20,-92,u)+hash(i)*14,44,u<.4?-22:8,i%2?k.hair:dk(k.hair,.14))}}
 if(k.long){cel(g,sm([[-112,6],[-120,-70],[-88,-142],[-20,-172],[44,-162],[92,-122],[106,-66],[100,-40],[84,-92],[44,-128],[14,-140],[-30,-116],[-66,-70],[-92,-10]]),k.hair,12,0);for(let i=0;i<17;i++){const u=i/16,x1=u<.6?lerp(-134,-86,u/.6):lerp(60,114,(u-.6)/.4);lock(g,lerp(-20,36,u),-164+Math.abs(u-.5)*22,x1-wv(i)*(u<.6?1.6:.6)-(u<.6?30*w:8*w),u<.6?lerp(k.kid?90:190,-30,u/.6):lerp(-96,k.kid?-10:40,(u-.6)/.4),48,u<.6?-52:44,i%3===0?lt(k.hair,k.male||k.kid?.5:.13):i%2?k.hair:dk(k.hair,.13))}}
 if(k.hat==='helm'){const gold='#d9a441';cel(g,sm([[-122,-54],[-112,-130],[-62,-196],[0,-226],[64,-192],[104,-128],[110,-66],[40,-88],[-50,-84]]),'#8b93a4',22,7);
  cel(g,poly([[-10,-218],[0,-300],[12,-218]]),gold,3,2);for(let i=0;i<9;i++)lock(g,0,-292+i*3,-60-i*13-wv(i)*3-w*50,-318+i*20+wv(i)*2,24,-20,i%2?'#b3262b':'#86161e');
  g.save();g.strokeStyle=al(gold,.9);g.lineWidth=5;g.beginPath();g.moveTo(0,-222);g.quadraticCurveTo(-44,-150,-54,-90);g.moveTo(0,-222);g.quadraticCurveTo(50,-150,48,-92);g.stroke();g.restore();
  cel(g,sm([[-126,-50],[-50,-80],[42,-86],[112,-62],[114,-86],[44,-112],[-52,-106],[-124,-78]]),gold,6,4);cel(g,sm([[30,-104],[48,-134],[62,-102],[48,-80]]),'#1f8a80',5,3);
  g.save();const A=sm([[-122,-54],[-100,-60],[-92,30],[-84,120],[-130,150],[-158,96],[-138,10]]);cel(g,A,'#5f6677',12,5);g.clip(A);g.strokeStyle='rgba(220,226,240,.28)';g.lineWidth=2.5;for(let y=-60;y<160;y+=13)for(let x=-160;x<-80;x+=15){g.beginPath();g.arc(x+(y/13&1)*7,y,7,0,PI);g.stroke()}g.restore()}
 if(k.hat==='veil'){const V=sm([[-106,-18],[-84,-100],[-10,-142],[66,-128],[98,-76],[108,-40],[122,-80],[96,-162],[4,-200],[-100,-160],[-146,-60],[-150,70],[-130,180],[-40,220],[-84,110]]);cel(g,V,k.vc,16,6);g.save();g.clip(V);line(g,[[-100,0],[-90,-92],[-8,-152],[70,-138],[106,-80]],5,'#d9b768');for(let i=0;i<4;i++)line(g,[[-142+i*10,-60+i*8],[-130+i*10,60],[-104+i*14,180]],4,al(dk(k.vc,.5),.5));g.restore()}
 if(k.hat==='turban'){const c=k.vc;cel(g,sm([[-112,-46],[-128,-110],[-80,-196],[4,-226],[86,-190],[116,-112],[104,-62],[30,-92],[-50,-88]]),c,20,8);for(let i=0;i<5;i++)line(g,[[-116+i*8,-64-i*28],[0,-104-i*28],[104-i*6,-80-i*24]],5,al(dk(c,.5),.3));cel(g,sm([[26,-122],[42,-152],[58,-122],[42,-96]]),'#e8b23c',4,3)}
 if(k.hat==='diadem'){line(g,[[-96,-92],[-10,-124],[62,-112],[94,-84]],11,'#e0ae45');cel(g,sm([[38,-122],[50,-142],[62,-118],[50,-98]]),'#c0243a',4,3)}
}
// göğüs planı: baş merkezi (0,0)
function bust(g,k,o={}){const br=Math.sin((o.t||0)*1.5)*3,w=o.wind??.3,t=o.t||0;
 g.save();g.translate(0,br);
 const sh=k.kid?150:k.fem?190:k.armor?300:235,ty=k.kid?190:200;
 if(k.cape)cel(g,sm([[-sh*.7,ty-10],[-sh*1.25-30*w-Math.sin(t*1.3)*14*w,ty+240],[-sh*1.3-60*w,900],[sh*1.3,900],[sh*1.15,ty+200],[sh*.7,ty]]),dk(k.cape,.25),26,8);
 const S=sm([[-60,ty-22],[-sh*.62,ty+22],[-sh,ty+96],[-sh*1.08,ty+330],[-sh*1.02,960],[sh*1.02,960],[sh*1.06,ty+330],[sh*.96,ty+96],[sh*.6,ty+22],[60,ty-22],[44,ty+20],[0,ty+72],[-46,ty+20]]);
 cel(g,S,k.cloth,34,8);if(!k.armor&&!k.fur)line(g,[[-64,ty-20],[-46,ty+22],[0,ty+74],[44,ty+22],[62,ty-20]],13,'#d9ab52');g.save();g.clip(S);
 if(k.armor){for(let r=0;r<11;r++)for(let i=-7;i<8;i++){const x=i*44+(r&1?22:0),y=ty+120+r*38;const P=new Path2D();P.moveTo(x-21,y-24);P.lineTo(x+21,y-24);P.lineTo(x+21,y+6);P.quadraticCurveTo(x,y+26,x-21,y+6);P.closePath();g.fillStyle=lin(g,x,y-24,x,y+24,mix('#4d5468','#98a0b4',clamp(.5-L.d*FL*-x/500)),'#2c3042');g.fill(P);g.strokeStyle='rgba(8,8,20,.5)';g.lineWidth=2;g.stroke(P)}
  g.fillStyle=al(L.sh,.3);g.fillRect(L.d*FL<0?60:-500,0,440,1200)}
 else if(k.fur){for(let r=19;r>=0;r--)for(let i=-11;i<12;i++){const X=i*27+(r&1)*13+hash(i*3+r)*9;lock(g,X,ty-10+r*36,X-10+hash(r*5+i)*16+ns(t+i)*5*w,ty+92+r*36+hash(i+r)*22,34,4,mix(k.cloth,hash(i*7+r*3)>.5?'#c79a66':'#2e1c14',.1+.3*hash(i*5+r)))}}
 else{line(g,[[0,ty+30],[-6,ty+200],[4,900]],9,'#d9ab52');for(let i=0;i<6;i++)line(g,[[(-.7+i*.27)*sh,ty+130],[(-.8+i*.3)*sh,ty+420],[(-.84+i*.32)*sh,900]],6,al(dk(k.cloth,.5),.35))}
 g.restore();
 if(k.cape){for(const s of[-1,1])cel(g,sm([[s*70,ty-26],[s*sh*.7,ty+4],[s*sh*1.1,ty+104],[s*sh*1.12,ty+190],[s*sh*.78,ty+130],[s*120,ty+84]]),k.cape,14,7);cel(g,el(-4,ty+66,26,26),'#d9a441',7,4);cel(g,el(-4,ty+66,12,12),'#1f8a80',3,2)}
 if(k.fur)for(let i=0;i<15;i++){const u=i/14;lock(g,lerp(-110,110,u),ty-14+Math.sin(u*PI)*36,lerp(-160,160,u)+ns(t*.8+i)*6,ty+66+Math.sin(u*PI)*46,42,0,i%2?'#e8dccb':'#c9b69c')}
 g.save();g.rotate(o.tilt||0);face(g,k,o);g.restore();g.restore()}
// el: bilek (0,0), +y parmak yönü
function hand(g,x,y,r,s,col,kind='open',fl=1){at(g,x,y,s,r,g=>{const f=dk(col,.35);
 if(kind==='fist'){cel(g,sm([[-24,-6],[24,-6],[32,24],[28,56],[-2,64],[-28,54],[-32,22]]),col,8,3);for(let i=0;i<3;i++)line(g,[[-14+i*14,36],[-13+i*14,58]],3,al(f,.6));cel(g,sm([[24,8],[34,26],[20,42],[-4,40],[2,28],[14,24]]),lt(col,.05),4,2)}
 else{const a=kind==='relax'?.45:0,Lf=[54,66,62,48];for(let i=3;i>=0;i--){const bx=-20+i*14,an=(i-1.5)*-.11*(1-a)-a*.1,l=Lf[i];const mx=bx-Math.sin(an)*l*.5,my=48+Math.cos(an)*l*.5,ex=mx-Math.sin(an+a)*l*.55,ey=my+Math.cos(an+a)*l*.55;cel(g,tp(bx,44,mx,my,16,14.5),col,0,0);cel(g,tp(mx,my,ex,ey,14.5,11),col,3,1.5)}
 cel(g,sm([[-22,-8],[22,-8],[31,22],[28,56],[-26,56],[-29,20]]),col,7,0);cel(g,sm([[20,2],[36,20],[48,50],[44,62],[34,58],[24,40],[14,30]]),col,4,2);line(g,[[-14,30],[2,38],[14,28]],2.2,al(f,.35))}},fl)}
function armIK(g,sx,sy,hx,hy,l1,l2,bend,w,col,skin,kind,o={}){let d=Math.hypot(hx-sx,hy-sy);const m=l1+l2-2;if(d>m){hx=sx+(hx-sx)/d*m;hy=sy+(hy-sy)/d*m;d=m}const a=Math.atan2(hy-sy,hx-sx),b=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*bend,ex=sx+Math.cos(a+b)*l1,ey=sy+Math.sin(a+b)*l1,r=Math.atan2(hy-ey,hx-ex);
 hand(g,hx,hy,r-PI/2+(o.wr||0),o.hs||w/56,skin,kind,o.hf||1);const S=new Path2D();S.addPath(tp(sx,sy,ex,ey,w*1.25,w));cel(g,S,col,w*.22,w*.07);cel(g,tp(ex,ey,hx-Math.cos(r)*w*.1,hy-Math.sin(r)*w*.1,w,w*.92),col,w*.22,w*.07);
 const c=Math.cos(r),s=Math.sin(r);line(g,[[hx-s*w*.42,hy+c*w*.42],[hx+s*w*.42,hy-c*w*.42]],w*.2,o.cuff||'#d9a441');return[hx,hy]}
// tam boy figür: ayak (x,y), ~1000 birim
function fig(g,x,y,s,k,o={}){at(g,x,y,s,0,g=>{const t=o.t||0,ph=o.walk,w=o.wind??.3,kn=o.kneel||0,W0=ph!=null?Math.sin(ph):0,bob=ph!=null?-10*Math.abs(Math.cos(ph)):Math.sin(t*1.5)*2;
 g.fillStyle='rgba(8,4,20,.35)';g.fill(el(0,4,kn?260:170,22));
 const drop=kn*330,sh=k.armor?128:k.fem?92:k.kid?92:108;g.translate(0,bob+drop);const by=-760,hem=-60-drop;
 g.save();g.translate(0,-440);g.rotate(o.lean||0);g.translate(0,440);
 if(k.cape)cel(g,sm([[-sh*.8,by+30],[-sh*1.4-40*w-Math.sin(t*1.4)*20*w,by+320],[-sh*1.7-120*w-Math.sin(t*1.4+1)*30*w,hem+10],[sh*1.3,hem+10],[sh*1.1,by+240],[sh*.7,by+30]]),dk(k.cape,.3),16,5);
 // kollar arka
 const hb=o.hb||(kn>.5?[-sh*.8,by+372]:[-sh-4-W0*56*(ph!=null?1:0),by+412-Math.abs(W0)*14]),hf=o.hf||(kn>.5?[sh*.8,by+372]:[sh+4+W0*56*(ph!=null?1:0),by+412-Math.abs(W0)*14]);
 const sl=k.armor?'#4b1a22':k.fur?k.skin:dk(k.cloth,.1);
 if(!o.noArm)armIK(g,-sh*.82,by+66,hb[0],hb[1],180,176,o.bb??1,52,dk(sl,.22),dk(k.skin,.15),o.kb||'relax',{hf:-1});
 g.restore();
 // bacaklar
 if(!kn){for(const q of[-1,1]){const p=W0*q*62,yy=ph!=null?-Math.max(0,Math.cos(ph)*q)*34:0;if(k.fur)cel(g,tp(q*32,-330,q*34+p,-120,70,58),'#6b4a34',9,3);cel(g,sm([[q*34-34+p,-190],[q*34+30+p,-190],[q*34+34+p,-36+yy],[q*34+74+p,-6+yy],[q*34+66+p,4+yy],[q*34-34+p,4+yy],[q*34-36+p,-60]]),k.fur?'#4a3022':'#3a2018',9,3)}}
 g.save();g.translate(0,-440);g.rotate(o.lean||0);g.translate(0,440);
 const sw=W0*18+Math.sin(t*1.3)*6*w,B=kn?sm([[-sh*.6,by+20],[-sh,by+90],[-sh*.86,by+300],[-sh*1.5,hem-60],[-sh*1.9,hem+56],[sh*2,hem+56],[sh*1.7,hem-90],[sh*.86,by+300],[sh,by+90],[sh*.6,by+20]]):sm([[-sh*.6,by+20],[-sh*1.02,by+84],[-sh*.8,by+320],[-sh*1.0+sw,-260],[-sh*1.12+sw,k.fur?-250:-120],[sw,k.fur?-232:-104],[sh*1.12+sw,k.fur?-250:-120],[sh*1.0+sw,-260],[sh*.8,by+320],[sh*1.02,by+84],[sh*.6,by+20]]);
 cel(g,B,k.cloth,22,6);g.save();g.clip(B);
 if(k.armor){for(let r=0;r<9;r++)for(let i=-5;i<6;i++){const X=i*30+(r&1?15:0),Y=by+90+r*27;g.fillStyle=lin(g,X,Y-14,X,Y+16,i*L.d*FL>0?'#99a2b6':'#5b6277','#2b3043');g.beginPath();g.moveTo(X-14,Y-14);g.lineTo(X+14,Y-14);g.lineTo(X+14,Y+4);g.quadraticCurveTo(X,Y+18,X-14,Y+4);g.fill()}}
 if(k.fur)for(let r=22;r>=0;r--)for(let i=-8;i<9;i++){const X=i*19+(r&1)*9+hash(i*3+r)*6;lock(g,X,by+20+r*24,X-6+hash(r*5+i)*12+ns(t+i)*4,by+84+r*24,24,3,mix(k.cloth,hash(i*7+r*3)>.5?'#c79a66':'#2e1c14',.1+.3*hash(i*5+r)))}
 for(let i=0;i<5;i++)line(g,[[(-.5+i*.25)*sh,by+360],[(-.62+i*.31)*sh+sw*.5,-250],[(-.7+i*.35)*sh+sw,hem]],5,al(dk(k.cloth,.6),.4));
 if(!k.fur){line(g,[[0,by+340],[sw*.5,-260],[sw,hem]],8,al('#d9a441',.85));line(g,[[-sh*1.4+sw,hem-68],[sw,hem-54],[sh*1.4+sw,hem-68]],10,al('#d9a441',.7))}g.restore();
 cel(g,sm([[-sh*.86,by+298],[sh*.86,by+298],[sh*.88,by+338],[-sh*.88,by+338]],true,.2),k.fur?'#5a3420':'#d9a441',8,3);
 const fr=()=>armIK(g,sh*.82,by+66,hf[0],hf[1],180,176,o.bf??-1,52,sl,k.skin,o.kf||'relax'),top=hf[1]<by+190;if(!o.noArm&&!top)fr();
 if(k.fur)for(const q of[-1,1])for(let i=0;i<9;i++)lock(g,q*(sh*.5+i*7),by+22+i*3,q*(sh*.62+i*11),by+118+i*4-Math.abs(i-4)*7,34,0,mix(k.cloth,i&1?'#c79a66':'#2e1c14',.25));
 if(k.cape)for(const q of[-1,1])cel(g,sm([[q*30,by+4],[q*sh*.75,by+20],[q*sh*1.14,by+78],[q*sh*1.14,by+130],[q*sh*.8,by+94],[q*52,by+60]]),k.cape,8,4);
 if(k.fur)for(let i=0;i<11;i++){const u=i/10;lock(g,lerp(-56,56,u),by+4,lerp(-96,96,u),by+66+Math.sin(u*PI)*26,30,0,i%2?'#e8dccb':'#c9b69c')}
 at(g,2,by-88,k.kid?.66:.56,o.tilt||0,g=>face(g,k,o));
 if(!o.noArm){if(top)fr();if(o.hold)o.hold(g,hf[0],hf[1])}
 g.restore()},o.dir||1)}

// kundakta bebek: yüz merkezi (0,0)
function baby(g,o={}){const t=o.t||0,k={skin:'#eebb98',eye:'#160c08',young:1},c=o.cry||0,wr=o.cloth||'#e6d6bd';
 cel(g,sm([[-112,-70],[-60,-146],[30,-156],[112,-96],[128,10],[150,140],[136,330],[70,470],[0,500],[-70,470],[-138,330],[-150,130],[-130,10]]),wr,26,9);
 const kr=Math.sin(t*3)*4*(1-c)+Math.sin(t*11)*5*c;
 {const Bw=sm([[-112,-70],[-60,-146],[30,-156],[112,-96],[128,10],[150,140],[136,330],[70,470],[0,500],[-70,470],[-138,330],[-150,130],[-130,10]]);g.save();g.clip(Bw);for(let i=0;i<5;i++)cel(g,sm([[-200,96+i*74],[-60,150+i*72],[60,166+i*72],[200,90+i*76],[200,138+i*76],[60,220+i*72],[-60,206+i*72],[-200,150+i*74]]),i%2?dk(wr,.1):lt(wr,.06),9,4);
 for(let i=0;i<5;i++){line(g,[[-200,108+i*74],[-60,162+i*72],[60,178+i*72],[200,102+i*76]],3.5,'#b0523e')}crescent(g,Bw,L.d*FL*30,-12,al(L.sh,.32));crescent(g,Bw,-L.d*FL*8,6,al(L.rim,L.ra));g.restore()}
 at(g,0,kr*.3,1,kr*.004+(o.tilt||0),g=>{const F=sm([[0,-122],[70,-106],[104,-46],[108,20],[80,82],[20,106],[-24,106],[-82,82],[-108,20],[-104,-46],[-68,-106]]);cel(g,F,k.skin,16,0);
  g.fillStyle=rad(g,-62,38,40,al('#e2604a',.5),al('#e2604a',0));g.fillRect(-110,-10,100,100);g.fillStyle=rad(g,66,38,40,al('#e2604a',.5),al('#e2604a',0));g.fillRect(16,-10,100,100);
  const e={blink:c>.5?1:(o.blink||0),gx:o.gx||0,gy:o.gy||0,eye:o.eye??1};
  if(c>.5){for(const s of[-1,1]){line(g,[[s*66,4],[s*44,14],[s*20,6]],6,'#3a1a14');line(g,[[s*66,-34],[s*42,-32],[s*22,-22]],5,'#d8cfc6');const q=(t*.8+(s+1)*.25)%1;g.fillStyle=`rgba(235,248,255,${.9*(1-q)})`;g.fill(el(s*62,18+q*70,6,10))}}
  else{eye(g,-42,4,48,23,k,e);eye(g,44,4,48,23,k,e);for(const s of[-1,1])line(g,[[s*66,-32],[s*44,-41],[s*22,-34]],5,'#d8cfc6')}
  g.fillStyle=al('#b0624a',.5);g.fill(el(2,34,10,6));g.fillStyle=al('#fff',.5);g.fill(el(-1,28,5,4));
  if(c>.5){const h=15+Math.abs(Math.sin(t*9))*9;const M=sm([[-26,58],[0,50],[28,58],[16,58+h],[-14,58+h]]);g.fillStyle='#5a1a1c';g.fill(M);g.save();g.clip(M);g.fillStyle='#d8726a';g.fill(el(0,62+h,18,11));g.restore()}
  else{const s=o.smile||0;if(s>.3){const M=sm([[-20*s,56-3*s],[0,60],[22*s,56-3*s],[2,60+16*s]]);g.fillStyle='#8a2c2c';g.fill(M)}else line(g,[[-13,58],[2,61],[16,58]],4.5,'#a5503f')}
  for(let i=0;i<15;i++){const u=i/14;lock(g,lerp(-26,30,u),-128+Math.abs(u-.5)*12,lerp(-98,96,u)+Math.sin(t*2+i)*4,lerp(-50,-58,u)-Math.sin(u*PI)*26+hash(i)*16,34,(u-.5)*40,i%3?'#ffffff':'#dfe3ee')}
  lock(g,0,-116,30+Math.sin(t*2)*5,-176,26,-20,'#fff');lock(g,-6,-118,-26,-166,22,14,'#e6e9f2')});
 cel(g,sm([[-116,-30],[-120,-90],[-60,-150],[20,-162],[104,-106],[124,-10],[108,-14],[92,-86],[24,-134],[-50,-126],[-98,-76]]),lt(wr,.1),8,5)}

/* ---------------- SİMURG ---------------- */
const SC={gold:'#f2b443',cop:'#c9582a',crim:'#8f1f33',teal:'#157f86',deep:'#123a5c',cream:'#ffe6b0'};
function feather(g,x,y,a,len,w,c0,c1,tip){g.save();g.translate(x,y);g.rotate(a);const P=new Path2D();P.moveTo(0,-w*.18);P.bezierCurveTo(len*.3,-w*.62,len*.8,-w*.55,len,0);P.bezierCurveTo(len*.86,w*.5,len*.3,w*.5,0,w*.18);P.closePath();
 g.fillStyle=lin(g,0,0,len,0,c0,[.62,c1],[.74,tip||c1],[.8,c1],dk(c1,.25));g.fill(P);g.strokeStyle='rgba(20,6,24,.38)';g.lineWidth=Math.max(1.2,w*.045);g.stroke(P);
 g.strokeStyle='rgba(255,236,190,.55)';g.lineWidth=Math.max(1,w*.05);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,-w*.08,len*.95,0);g.stroke();
 if(len>150){g.strokeStyle='rgba(20,6,24,.16)';g.lineWidth=1.6;g.beginPath();for(let i=2;i<9;i++){const q=i/10*len;g.moveTo(q,0);g.lineTo(q+w*.5,-w*.34);g.moveTo(q,0);g.lineTo(q+w*.5,w*.32)}g.stroke()}g.restore()}
function plume(g,x,y,a,len,t,ph,col,w=26,amp=1){const n=22,p=[];let A=a,X=x,Y=y;for(let i=0;i<=n;i++){p.push([X,Y,A]);A+=Math.sin(t*1.6+ph-i*.32)*.05*amp;X+=Math.cos(A)*len/n;Y+=Math.sin(A)*len/n}
 const up=[],dn=[];p.forEach(([a,b,c],i)=>{const q=w*(.35+.5*Math.sin(i/n*PI*.75))*.5;up.push([a-Math.sin(c)*q,b+Math.cos(c)*q]);dn.unshift([a+Math.sin(c)*q,b-Math.cos(c)*q])});
 g.strokeStyle=al(col,.75);g.lineWidth=2.4;g.beginPath();for(let i=5;i<=n;i++){const[a,b,c]=p[i],q=w*(.5+i/n*1.0);for(const s of[-1,1]){g.moveTo(a,b);g.quadraticCurveTo(a+Math.cos(c+s*.9)*q*.6,b+Math.sin(c+s*.9)*q*.6,a+Math.cos(c+s*.55)*q*1.25,b+Math.sin(c+s*.55)*q*1.25)}}g.stroke();
 g.fillStyle=lin(g,x,y,X,Y,SC.gold,col);g.fill(sm([...up,...dn]));line(g,p.filter((_,i)=>i%3===0),2.5,'rgba(255,240,200,.7)');
 at(g,X,Y,w/26,p[n][2],g=>{g.fillStyle=SC.gold;g.fill(sm([[-34,0],[6,-32],[52,0],[6,32]]));g.fillStyle=SC.teal;g.fill(sm([[-20,0],[8,-23],[40,0],[8,23]]));g.fillStyle=SC.deep;g.fill(el(12,0,15,13));g.fillStyle='#ffe9a8';g.fill(el(16,-3,5,5))})}
function wing(g,f,t,ext=1){// omuz (0,0) sağ kanat; f:-1 aşağı..1 yukarı
 const a1=lerp(.42,-1.0,(f+1)/2),a2=lerp(.75,-.55,(Math.sin(Math.asin(clamp(f,-1,1))-.45)+1)/2),l1=250*ext,l2=300*ext;
 const E=[Math.cos(a1)*l1,Math.sin(a1)*l1],R=[E[0]+Math.cos(a2)*l2,E[1]+Math.sin(a2)*l2];
 const N=11;for(let i=0;i<N;i++){const u=i/(N-1),a=a2+lerp(1.45,-.12,Math.pow(u,.85))+Math.sin(t*4+i*.4)*.012;feather(g,lerp(R[0]-70,R[0],u),lerp(R[1]+8,R[1],u),a,lerp(360,540,Math.sin(u*2.1)),64,SC.cop,mix(SC.crim,SC.deep,.55*u),SC.gold)}
 const M=13;for(let i=0;i<M;i++){const u=i/(M-1),p=u<.45?[E[0]*u/.45,E[1]*u/.45]:[lerp(E[0],R[0]-40,(u-.45)/.55),lerp(E[1],R[1],(u-.45)/.55)];feather(g,p[0],p[1],lerp(1.75,a2+1.45,u),lerp(250,350,u),66,SC.cop,SC.crim,SC.gold)}
 for(let r=0;r<3;r++){const n=15-r;for(let i=0;i<n;i++){const u=i/(n-1),p=u<.45?[E[0]*u/.45,E[1]*u/.45]:[lerp(E[0],R[0],(u-.45)/.55),lerp(E[1],R[1],(u-.45)/.55)];feather(g,p[0],p[1]-4,lerp(1.7,a2+.75,u),[210,140,84][r]*lerp(.8,1.1,u),[52,46,38][r],[SC.teal,SC.gold,SC.cream][r],[SC.deep,SC.cop,SC.gold][r],[SC.gold,SC.cream,SC.cream][r])}}
 cel(g,sm([[-20,-24],[E[0]*.5,E[1]*.5-26],[E[0],E[1]-28],[lerp(E[0],R[0],.5),lerp(E[1],R[1],.5)-22],[R[0]+16,R[1]-8],[R[0]-6,R[1]+16],[lerp(E[0],R[0],.5),lerp(E[1],R[1],.5)+16],[E[0],E[1]+20],[E[0]*.5,E[1]*.5+26],[-20,34]]),SC.gold,9,6)}
function scales(g,P,x0,y0,x1,y1,sz,ca,cb){g.save();g.clip(P);const NR=Math.ceil((y1-y0)/(sz*.62));for(let r=NR;r>=0;r--){const y=y0+r*sz*.62;for(let x=x0+(r&1)*sz*.5;x<x1;x+=sz){const u=(y-y0)/(y1-y0),c=mix(ca,cb,u);g.beginPath();g.moveTo(x-sz*.52,y-sz*.5);g.quadraticCurveTo(x-sz*.5,y+sz*.35,x,y+sz*.62);g.quadraticCurveTo(x+sz*.5,y+sz*.35,x+sz*.52,y-sz*.5);g.closePath();g.fillStyle=lin(g,0,y-sz*.4,0,y+sz*.6,dk(c,.28),lt(c,.22));g.fill();g.strokeStyle=al(dk(c,.6),.45);g.lineWidth=Math.max(1,sz*.05);g.stroke()}}g.restore()}
// Simurg başı — gaga sağa, boyun aşağı
function sHead(g,o={}){const t=o.t||0,m=clamp(o.talk||0),b=o.blink||0;
 const cr=[SC.crim,SC.cop,SC.teal,SC.gold,SC.teal,SC.cop,SC.crim];
 for(let i=0;i<7;i++)plume(g,-40+i*5,-96+i*2,-2.75+i*.19,190+Math.sin(i/6*PI)*120,t,i*.8,cr[i],17,.7);
 const N=sm([[60,20],[34,110],[60,240],[130,420],[170,640],[-250,640],[-190,420],[-150,240],[-126,90],[-120,-30],[-60,-110],[30,-112],[86,-60]]);
 cel(g,N,SC.cop,0,0);scales(g,N,-260,-90,200,650,46,SC.gold,SC.crim);
 for(let i=0;i<9;i++)feather(g,-118+i*5,70+i*22,1.9+i*.05-Math.sin(t+i)*.02,130,34,SC.teal,SC.deep,SC.gold);
 crescent(g,N,L.d*FL*40,-16,al(L.sh,L.sa+.05));crescent(g,N,-L.d*FL*9,6,al(L.rim,L.ra));
 // yüz
 const F=sm([[88,-58],[104,-14],[84,34],[36,62],[-26,52],[-74,8],[-78,-52],[-36,-100],[34,-104]]);cel(g,F,SC.cream,14,6);scales(g,sm([[-20,52],[-74,8],[-78,-52],[-36,-100],[-6,-70],[-26,-20]]),-90,-100,0,60,24,SC.gold,SC.cop);
 // gaga
 g.fillStyle='#3a1420';if(m>.05)g.fill(sm([[86,2],[150,16+m*8],[130,34+m*20],[80,30+m*8]]));
 cel(g,sm([[70,14+m*6],[120,24+m*22],[146,32+m*26],[122,46+m*24],[74,42+m*6]]),dk('#d98b26',.2),6,2);
 cel(g,sm([[78,-46],[128,-44],[176,-14],[192,34],[180,58],[166,28],[120,16],[74,16],[70,-16]]),'#f0a52e',10,5);g.fillStyle='rgba(60,20,20,.6)';g.fill(el(112,-20,8,4,.3));g.fillStyle='rgba(255,250,220,.55)';g.fill(sm([[98,-38],[132,-34],[160,-14],[130,-26]]));
 // göz
 const ew=33,eh=25*(1-b)*(o.eye??1)+.8;g.fillStyle=al(SC.crim,.85);g.fill(sm([[-22,-30],[14,-70],[66,-44],[78,-20],[28,8]]));
 const E=sm([[-12,-28],[16,-28-eh*1.15],[52,-26-eh*.5],[62,-20],[34,-22+eh*.8],[4,-22+eh*.6]]);g.fillStyle='#fff4d2';g.fill(E);g.save();g.clip(E);const gx=26+(o.gx||0)*9,gy=-26+(o.gy||0)*7;g.fillStyle=rad(g,gx,gy+6,23,'#ffd65a','#e07a18','#6a2408');g.fill(el(gx,gy,22,22));g.fillStyle='#120406';g.fill(el(gx,gy,10,12));g.fillStyle='#fff';g.fill(el(gx+7,gy-8,5,5));if(o.tear){g.fillStyle='rgba(255,255,255,.6)';g.fill(el(26,-8,26,5))}g.restore();
 line(g,[[-24,-26],[14,-30-eh*1.15],[54,-28-eh*.5],[72,-14]],7,'#240a18');line(g,[[-24,-26],[-52,-14],[-78,-22]],5,'#240a18');line(g,[[-26,-58],[16,-84],[64,-66]],9,SC.gold);
 if(o.tear){const q=(t*.4)%1;g.fillStyle=`rgba(240,250,255,${.9*(1-q)})`;g.fill(el(24-q*5,0+q*90,6,11))}
 g.fillStyle=SC.teal;g.fill(el(-44,22,12,12));g.fillStyle='#ffe9a8';g.fill(el(-46,19,4.5,4.5))}
// önden uçuş
function sFly(g,x,y,s,o={}){const t=o.t||0,f=o.flap??Math.sin(t*3.2);at(g,x,y-f*30*s,s,o.rot||0,g=>{const tc=[SC.crim,SC.teal,SC.cop,SC.gold,SC.cop,SC.teal,SC.crim];
 for(let i=0;i<7;i++)plume(g,(i-3)*13,150,PI/2+(i-3)*-.15,(o.tail||620)-Math.abs(i-3)*46,t,i*.9,tc[i],34,1.1);
 at(g,46,-50,1,0,g=>wing(g,f,t));at(g,-46,-50,1,0,g=>wing(g,f,t),-1);
 for(let i=0;i<9;i++)feather(g,(i-4)*15,120,PI/2+(i-4)*-.12,190,46,SC.teal,SC.deep,SC.gold);
 for(const q of[-1,1])if(!o.carry){for(let i=0;i<3;i++)cel(g,tp(q*34,196,q*34+(i-1)*16,240,13,6),'#d98b26',3,1)}else cel(g,tp(q*34,190,q*24,262,24,14),'#d98b26',5,2);
 const B=sm([[0,-150],[62,-110],[92,0],[70,130],[0,214],[-70,130],[-92,0],[-62,-110]]);cel(g,B,SC.gold,0,0);scales(g,B,-100,-130,110,220,34,SC.cream,SC.cop);crescent(g,B,L.d*FL*26,-10,al(L.sh,.45));crescent(g,B,-L.d*FL*7,5,al(L.rim,L.ra));
 if(o.carry)at(g,0,330,.34,0,g=>{o.carry(g)});if(o.carry)for(const q of[-1,1])for(let i=0;i<3;i++)cel(g,sm([[q*(26+i*9),256],[q*(36+i*8),286+i*4],[q*(24+i*6),312],[q*(20+i*6),288]]),'#e8a23a',3,1);
 at(g,4,-206,.62,o.hr||0,g=>{g.save();g.beginPath();g.rect(-900,-900,1800,1100);g.clip();sHead(g,{...o,t});g.restore()},o.look||1);for(let r=0;r<2;r++)for(let i=0;i<11;i++){const u=i/10-.5;feather(g,-2+u*104,-112+r*-22-Math.abs(u)*30,PI/2-u*1.3,r?84:108,38,[SC.gold,SC.cop][r],[SC.cop,SC.crim][r],SC.cream)}})}
// tünemiş: ayak (x,y) ~ 900 yükseklik
function sPerch(g,x,y,s,o={}){const t=o.t||0,b=Math.sin(t*1.4)*4;at(g,x,y,s,0,g=>{
 for(let i=0;i<6;i++)plume(g,-190,-170+i*8,2.72-i*.17,760-i*50,t*.7,i,[SC.crim,SC.teal,SC.gold,SC.cop,SC.teal,SC.crim][i],34,.8);
 for(const q of[-20,70])for(let i=0;i<3;i++)cel(g,tp(q,-60,q+(i-1)*26+12,2,20,9),'#d98b26',4,2);
 g.translate(0,b);
 const B=sm([[150,-560],[206,-420],[196,-250],[110,-90],[-40,-50],[-200,-110],[-250,-210],[-150,-360],[-20,-470],[40,-600]]);cel(g,B,SC.gold,0,0);scales(g,B,-260,-600,230,-40,46,SC.cream,SC.cop);crescent(g,B,L.d*FL*40,-16,al(L.sh,.4));crescent(g,B,-L.d*FL*9,7,al(L.rim,L.ra));
 at(g,92,-660,.86,(o.hr||0),g=>{g.save();g.beginPath();g.rect(-1200,-1200,2400,1520);g.clip();sHead(g,{...o,t});g.restore()});for(let r=0;r<2;r++)for(let i=0;i<11;i++){const u=i/10-.5;feather(g,96+u*190,-428+r*-22-Math.abs(u)*30,PI/2-u*1.3,r?120:150,56,[SC.gold,SC.cop][r],[SC.cop,SC.crim][r],SC.cream)}
 if(!o.open){for(let i=0;i<9;i++)feather(g,-20-i*8,-360+i*26,2.42+i*.05,430-i*18,62,SC.cop,mix(SC.crim,SC.deep,i/9),SC.gold);for(let r=0;r<2;r++)for(let i=0;i<7;i++)feather(g,20-i*24+r*20,-440+i*34+r*10,2.3+i*.07,[190,120][r],50,[SC.teal,SC.gold][r],[SC.deep,SC.cop][r],SC.gold);for(let i=0;i<9;i++)feather(g,40-i*18,-470+i*20,2.1+i*.09,120,46,SC.cream,SC.gold,SC.cop)}
 else at(g,40,-450,.92,lerp(1.0,.12,o.open),g=>wing(g,lerp(-.9,.2,o.open),t))},o.dir||1)}
// yavru
function chick(g,x,y,s,o={}){const t=o.t||0,h=Math.sin(t*3+(o.p||0))*6;at(g,x,y+h,s,(o.r||0)+Math.sin(t*2+(o.p||0))*.05,g=>{cel(g,sm([[0,-80],[60,-40],[84,60],[60,170],[-60,170],[-84,60],[-60,-40]]),'#e9b765',18,6);for(let i=0;i<14;i++)lock(g,-60+hash(i)*120,20+hash(i+9)*90,-64+hash(i)*130,70+hash(i+9)*90,18,4,i%2?'#f6d79a':'#c98a44');
 cel(g,el(0,-90,72,66),'#f2cb82',16,6);for(let i=0;i<5;i++)lock(g,-8+i*4,-146,-46+i*22,-206+Math.abs(i-2)*14+Math.sin(t*4+i)*4,16,0,[SC.crim,SC.cop,SC.teal,SC.cop,SC.crim][i]);const m=o.open||0;
 if(m>.1){cel(g,sm([[26,-92],[70,-100-m*16],[104,-84-m*18],[60,-74]]),'#f0a52e',4,2);g.fillStyle='#a0303a';g.fill(sm([[34,-82],[92,-84-m*10],[88,-60+m*14],[36,-62]]));cel(g,sm([[30,-66],[60,-56+m*10],[94,-52+m*20],[54,-42+m*8]]),'#d98b26',4,2)}else cel(g,sm([[28,-94],[74,-92],[98,-70],[64,-62],[30,-60]]),'#f0a52e',5,3);
 const bl=o.blink||0;g.fillStyle='#1c0a10';g.fill(el(12,-104,17,18*(1-bl)+1));g.fillStyle='#fff';if(bl<.5){g.fill(el(18,-111,6,6));g.fill(el(7,-97,3,3))}},o.dir||1)}
