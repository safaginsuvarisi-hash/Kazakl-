const cv=document.getElementById('c');let g=cv.getContext('2d');const W=1080,H=1920,S=TM.S,T=TM.T;
const INK='#22304A',RED='#D8452A',BLU='#3050C0',MUT='#8B8472',PAPER='#F5EEDF';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3),lerp=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let t=0;const on=(a,d=.5)=>ez((t-a)/d),win=(a,b,d=.4)=>on(a,d)*(1-on(b-d,d));
const at=(i,k,f=0)=>{const s=S[i-1][k-1];return lerp(s[0],s[1],f)};
const f=x=>x*x-2*x-4,R1=1-Math.sqrt(5),R2=1+Math.sqrt(5);
const U=92,Y0=1000,PX=x=>540+(x-1)*U,PY=y=>Y0-y*U;
const fnt=(k,s)=>k=='i'?`italic ${s}px "LM Roman 10"`:k=='m'?`${s}px "Latin Modern Math"`:k=='s'?`${s*.66}px "LM Roman 10"`:`${s}px "LM Roman 10"`;
// denklem: "x^ - 2x" ; belirteç: [metin, tür, boşlukÖnce, boşlukSonra]
function tok(s){const o=[];for(const w of s.split(' ')){let m;
 if(w=='x'||w=='y')o.push([w,'i',0,0]);else if(w=='x2')o.push([w,'x2',0,0]);else if('−+=≈'.includes(w))o.push([w,'m',.24,.24]);else if(w[0]=='~')o.push([w.slice(1).replace('-','−'),'m',0,.06]);else if(w=='f(x)')o.push(['f(x)','fx',0,0]);else if(w=='f(')o.push([w,'fo',0,.02]);else if(w[0]=='√')o.push([w.slice(1),'sq',0,0]);else if(w==')2')o.push([w,'p2',0,0]);else if(w=='2x')o.push([w,'2x',0,0]);else o.push([w,'r',0,0])}return o}
const parts={x2:[['x','i'],['2','s']],p2:[[')','r'],['2','s']],'2x':[['2','r'],['x','i']],fo:[['f','i'],['(','r']],fx:[['f','i'],['(','r'],['x','i'],[')','r']]};
function tw(k,s){if(parts[k[1]])return parts[k[1]].reduce((a,p)=>(g.font=fnt(p[1],s),a+g.measureText(p[0]).width+(p[0]=='f'?s*.08:0)),0);if(k[1]=='sq'){g.font=fnt('r',s);return g.measureText(k[0]).width+s*.62}g.font=fnt(k[1],s);return g.measureText(k[0]).width}
function dt(k,x,y,s){if(parts[k[1]]){for(const p of parts[k[1]]){g.font=fnt(p[1],s);g.fillText(p[0],x,p[1]=='s'?y-s*.38:y);x+=g.measureText(p[0]).width+(p[0]=='f'?s*.08:0)}return}
 if(k[1]=='sq'){g.font=fnt('r',s);const w=g.measureText(k[0]).width;g.strokeStyle=g.fillStyle;g.lineWidth=s*.045;g.lineJoin='miter';g.beginPath();g.moveTo(x+s*.04,y-s*.26);g.lineTo(x+s*.14,y-s*.32);g.lineTo(x+s*.28,y+s*.08);g.lineTo(x+s*.47,y-s*.82);g.lineTo(x+s*.6+w,y-s*.82);g.stroke();g.fillText(k[0],x+s*.52,y);return}
 g.font=fnt(k[1],s);g.fillText(k[0],x,y)}
function lay(str,s){const K=tok(str);let x=0;const P=K.map(k=>{x+=k[2]*s;const o={k,x,w:tw(k,s)};x+=o.w+k[3]*s;return o});return{P,w:x}}
// st(i) -> {a,c,dx,dy,z}
function eq(str,cx,y,s,a=1,st=()=>({}),x0=null){if(a<=.003)return null;const L=lay(str,s);const X=x0??cx-L.w/2;L.P.forEach((p,i)=>{const q=st(i,p.k[0])||{};const al=a*(q.a??1);if(al<=0)return;g.save();g.globalAlpha*=al;g.fillStyle=q.c||INK;const z=q.z||1,mx=X+p.x+p.w/2+(q.dx||0),my=y-s*.3+(q.dy||0);g.translate(mx,my);g.scale(z,z);dt(p.k,-p.w/2,s*.3,s);g.restore()});L.X=X;return L}
function morph(A,B,map,k,cx,y,s,a,cb=()=>INK,hide=[],zf=null){if(a<=.003)return;const L=lay(A,s),M=lay(B,s),e=ez(k),X=cx-L.w/2,Z=cx-M.w/2,one=(p,x,al,c,z=1)=>{if(al<=.003)return;g.save();g.globalAlpha*=al*a;g.fillStyle=c;g.translate(x+p.w/2,y-s*.3);g.scale(z,z);dt(p.k,-p.w/2,s*.3,s);g.restore()};
 const mA=map.map(m=>m[0]),mB=map.map(m=>m[1]);for(const[i,j]of map)one(M.P[j],lerp(X+L.P[i].x,Z+M.P[j].x,e),1,cb(j));
 L.P.forEach((p,i)=>{if(!mA.includes(i)&&!hide.includes(i))one(p,X+p.x,1-cl(k*2.5),i>=5&&A==DEN?RED:cb(-1))});
 M.P.forEach((p,j)=>{if(!mB.includes(j)){const q=zf?zf(j):cl(k*2-1);one(p,Z+p.x,Math.min(1,q*3),cb(j),zf?(back(q)||.01):1)}})}
const txt=(s,x,y,z,c=INK,a=1,al='center',fam='500 # "Lora"')=>{if(a<=.003)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.textAlign=al;g.font=fam.replace('#',z+'px');g.fillText(s,x,y);g.restore()};
const line=(x1,y1,x2,y2,c,w,a=1,d)=>{if(a<=.003)return;g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';if(d)g.setLineDash(d);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()};
const dot=(x,y,r,c,a=1)=>{if(a<=.003||r<=0)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()};
const ring=(x,y,r,c,w,a)=>{if(a<=.003)return;g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore()};
const rdot=(x,y,t0,a=1)=>{const k=back((t-t0)/.5);if(t<t0)return;ring(x,y,20+80*eo((t-t0)/.9),RED,5,a*(1-cl((t-t0)/.9)));dot(x,y,20*k,PAPER,a);dot(x,y,16*k,RED,a)};
function curve(a,b,c,w,al=1,F=f,X=PX,Y=PY){if(b<=a||al<=.003)return;g.save();g.globalAlpha*=al;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();const n=Math.max(2,Math.ceil((b-a)*40));for(let i=0;i<=n;i++){const x=lerp(a,b,i/n);i?g.lineTo(X(x),Y(F(x))):g.moveTo(X(x),Y(F(x)))}g.stroke();g.restore()}
const tr=(v,d=2)=>{const s=Math.abs(v).toFixed(d).replace('.',',');return(v<0&&+Math.abs(v).toFixed(d)>0?'−':'')+s};
// kâğıt
const bg=document.createElement('canvas');bg.width=W;bg.height=H;{const b=bg.getContext('2d');b.fillStyle=PAPER;b.fillRect(0,0,W,H);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9000;i++){b.fillStyle=r()<.5?'rgba(120,95,50,.05)':'rgba(255,255,255,.35)';b.fillRect(r()*W,r()*H,1+r()*2.5,1+r()*2.5)}}
function grid(k){if(k<=0)return;g.save();g.lineWidth=2;for(let n=-4;n<=6;n++){const l=eo(k*1.6-Math.abs(n-1)*.09);line(PX(n),lerp(Y0,PY(4.6),l),PX(n),lerp(Y0,PY(-5.6),l),'#E0D6BF',2,l)}for(let n=-5;n<=4;n++){const l=eo(k*1.6-Math.abs(n)*.09);line(540-490*l,PY(n),540+490*l,PY(n),'#E0D6BF',2,l)}g.restore()}
function head(x,y,an,c,a){g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(an);g.fillStyle=c;g.beginPath();g.moveTo(16,0);g.lineTo(-10,-12);g.lineTo(-10,12);g.fill();g.restore()}
const CK=()=>on(at(13,1,.6),.5);
function xaxis(k,a=1,lab=1){if(k<=0||a<=0)return;const r=lerp(60,1022,k);line(60,Y0,r,Y0,INK,5,a);head(r,Y0,0,INK,a);for(let n=-4;n<=5;n++){const q=cl((r-PX(n))/60)*a;line(PX(n),Y0-11,PX(n),Y0+11,INK,4,q);if(!(lab<1&&n==0))txt(String(n).replace('-','−'),PX(n)+(n==-1?30*CK():n==3?-30*CK():0),Y0+54,36,MUT,q,'center','# "LM Roman 10"')}}
// ---- altyazı
const CAP=[[1,1,'İki yazı.'],[1,2,'Aralarındaki tek fark: “= 0”.'],[2,1,'Biri iki nokta çizer, öteki koca bir eğri.'],[3,1,'Önce denklem.'],[3,2,'x² − 2x − 4 = 0'],[4,1,'Bu bir sorudur.'],[4,2,'Hangi x, sonucu sıfır yapar?'],[5,1,'Eksi dördü karşıya atalım.'],[5,2,'Sonra iki tarafa da bir ekleyelim.'],[6,1,'x eksi birin karesi, beş eder.'],[7,1,'Demek ki x, bir artı kök beş ya da bir eksi kök beş.'],[8,1,'Yani yaklaşık 3,24 ve −1,24.'],[9,1,'Denklemin bütün cevabı, sayı doğrusundaki bu iki nokta.'],[10,1,'Şimdi “= 0”ı silelim, başına f(x) yazalım.'],[11,1,'Artık soru yok.'],[11,2,'Her x için bir sonuç var.'],[12,1,'Sıfır koy, eksi dört çıkar.'],[12,2,'Bir koy, eksi beş.'],[12,3,'Üç koy, eksi bir.'],[13,1,'Noktalar çoğalır, birleşir ve bir parabol olur.'],[14,1,'Peki, o iki nokta nereye gitti?'],[15,1,'Hiçbir yere.'],[15,2,'Parabolün, x eksenini kestiği yerdeler.'],[16,1,'Denklem, iki noktayı sorar.'],[16,2,'Fonksiyon, bütün yolu çizer.']];
function caps(){for(let i=0;i<CAP.length;i++){const[a,b,s]=CAP[i],t0=at(a,b)-.1,n=CAP[i+1],t1=n?Math.min(at(n[0],n[1])-.1,at(a,b,1)+.5):at(a,b,1)+.6;if(t<t0||t>t1)continue;const al=Math.min(1,(t-t0)/.15,(t1-t)/.12);g.font='500 52px "Lora"';const ws=s.split(' ');let L=[s];if(g.measureText(s).width>880){let best=1e9;for(let k=1;k<ws.length;k++){const p=ws.slice(0,k).join(' '),q=ws.slice(k).join(' '),m=Math.max(g.measureText(p).width,g.measureText(q).width);if(m<best){best=m;L=[p,q]}}}L.forEach((l,j)=>txt(l,540,1660+j*70-(L.length-1)*35,52,INK,al))}}
// ---- zamanlar
const c10=at(10,1),E=x=>x;
const DEN='x2 − 2x − 4 = 0',XS=[];for(let x=-1.75;x<=3.76;x+=.25)XS.push(x);XS.push(-2,4);XS.sort((a,b)=>Math.abs(a-1)-Math.abs(b-1));
function draw(){g.setTransform(cv.width/W,0,0,cv.width/W,0,0);g.globalAlpha=1;g.drawImage(bg,0,0);
 const h1=at(3,1)-.55;
 // 1. giriş
 {const a=1-on(h1,.5);if(a>0){const e0=on(-.4,.6);const hi=on(at(1,2,.62),.3);
  eq(DEN,540,560,122,a*e0,(i)=>i>=5?{c:hi>.5?RED:INK,z:1+.16*Math.sin(Math.PI*cl((t-at(1,2,.62))/.6))}:{});
  const b=on(.25,.5);eq('f(x) = x2 − 2x − 4',540,1060,122,a*b);
  line(330,850,750,850,'#CFC4AA',3,a*b);
  g.save();g.globalAlpha=a;const k=on(at(2,1)-.1,.5);line(540-230*k,690,540+230*k,690,INK,5,k);
  const d0=at(2,1,.16);rdot(540-103,690,d0);rdot(540+103,690,d0+.18);
  const q=on(at(2,1,.55),1);line(540-230*k,1290,540+230*k,1290,INK,5,k);
  curve(1-2.75,1-2.75+5.5*q,BLU,9,1,f,x=>540+(x-1)*46,y=>1290-y*34);g.restore()}}
 // 2. denklem
 const x0=at(3,1)-.1, kx=on(x0,1), endE=c10-.35, yk=on(c10+1.1,1.1);
 grid(on(c10+1.4,1.6));
 const final=at(16,1)-.1;
 if(t>h1){xaxis(kx,1,1-yk);if(yk>0){line(PX(0),lerp(Y0,PY(-5.7),yk),PX(0),lerp(Y0,PY(4.75),yk),INK,5);head(PX(0),lerp(Y0,PY(4.75),yk),-Math.PI/2,INK,yk);txt('y',PX(0)-34,PY(4.6),46,INK,yk,'center','italic # "LM Roman 10"');for(const n of[-5,-4,-3,-2,-1,1,2,3,4]){const q=cl(yk*1.6-Math.abs(n)*.12);line(PX(0)-10,PY(n),PX(0)+10,PY(n),INK,4,q);txt(String(n).replace('-','−'),PX(0)+22,PY(n)+(n==-5?26:12),34,MUT,q,'left','# "LM Roman 10"')}}
  txt('x',1030,Y0-28,46,INK,on(x0+.8),'center','italic # "LM Roman 10"')}
 const EY=330,Z=112;
 {const s5=at(5,1),w=(p)=>at(3,2,p),st=[.0,.24,.3,.5,.56,.72,.86].map(p=>w(p));
  const a=(t>h1&&t<s5+.35?1:0);
  eq(DEN,540,EY,Z,a,i=>{const k=t-st[i],q=on(h1+.35,.5);const pop=Math.sin(Math.PI*cl(k/.45));return{a:q*(k>-.05?1:.22),z:1+.13*pop,c:i>=5&&t>at(4,1)?RED:INK}});
  // soru: işaretçi gezer
  const m0=at(4,1)-.1,m1=s5-.1;const am=win(m0,m1+.3,.35);if(am>0){const p=(t-m0)/(m1-m0);const x=1+3.3*Math.sin(p*Math.PI*2.1-1.2),v=f(x),near=Math.abs(v)<.55;line(PX(x),Y0-70,PX(x),Y0-20,near?RED:MUT,6,am);head(PX(x),Y0-24,Math.PI/2,near?RED:MUT,am);
   eq('x = ~'+tr(x,1).replace('−','-'),540,EY+200,72,am,i=>({c:MUT}));eq('x2 − 2x − 4 = ~'+tr(v,1).replace('−','-'),540,EY+310,72,am,i=>({c:near?RED:MUT}));txt(near?'sıfıra çok yakın!':'sıfır değil',540,EY+390,44,near?RED:MUT,am)}
  // -4 karşıya
  const B2='x2 − 2x = 4',C3='x2 − 2x + 1 = 4 + 1',s52=at(5,2)+.25,s6b=at(6,1)+.05;
  if(t>=s5+.35&&t<s52)morph(DEN,B2,[[0,0],[1,1],[2,2],[5,3]],(t-s5-.35)/.85,540,EY,Z,1,j=>j==4?RED:INK,[4],j=>t>=s5+1.2?1:0);
  if(t>=s5+.35&&t<s5+1.2){const e=ez((t-s5-.35)/.85),L1=lay(DEN,Z),L2=lay(B2,Z),xa=540-L1.w/2+L1.P[4].x,xb=540-L2.w/2+L2.P[4].x;g.save();g.fillStyle=RED;const y=EY-Math.sin(e*Math.PI)*130;g.font=fnt('r',Z);g.fillText('4',lerp(xa,xb,e),y);g.restore()}
  if(t>=s52&&t<s6b+.2)morph(B2,C3,[[0,0],[1,1],[2,2],[3,5],[4,6]],(t-s52)/.5,540,EY,Z,1-on(s6b,.2),j=>[3,4,7,8].includes(j)?RED:INK,[],j=>cl((t-s52-(j<5?.4:.9))/.45));
  const s6=s6b+.2,d=on(s6,.35)*(1-on(at(7,1)+.05,.3)*0);const up=on(at(7,1)-.05,.6),dE=d*(1-on(c10-.4,.28));
  eq('~( x − 1 )2 = 5',540,EY-60*up,lerp(Z,84,up),dE,(i)=>i==6?{c:RED}:{});
  const r2=at(7,1,.2),r1=at(7,1,.62),dA=1-on(at(9,1)-.1,.5)*.0-on(c10-.4,.28);
  eq('x = 1 + √5',PX(R2)+20,EY+150,78,on(r2,.4)*dA);eq('x = 1 − √5',PX(R1),EY+150,78,on(r1,.4)*dA);
  const n2=at(8,1,.2),n1=at(8,1,.68);eq('≈ 3,24',PX(R2)+20,EY+270,78,on(n2,.35)*dA,()=>({c:RED}));eq('≈ ~-1,24',PX(R1),EY+270,78,on(n1,.35)*dA,()=>({c:RED}));
  // düşen noktalar
  const fade=1-on(c10+1.2,.7);for(const[x,n]of[[R2,n2],[R1,n1]]){const k=cl((t-n-.35)/.45);if(k>0&&fade>0){const y=lerp(EY+320,Y0,k*k);line(PX(x),EY+310,PX(x),Math.min(y,Y0-20),RED,3,.45*fade*(1-on(at(9,1),.5)),[4,14]);k<1?dot(PX(x),y,16,RED,fade):rdot(PX(x),Y0,n+.8-.0,fade)}
   const p9=at(9,1);if(t>p9){for(let j=0;j<3;j++){const u=(t-p9-.2-j*1.1);if(u>0&&u<1.1)ring(PX(x),Y0,20+100*eo(u/1.1),RED,5,(1-u/1.1)*fade)}}}
  txt('denklemin grafiği: iki nokta',540,Y0+190,54,RED,win(at(9,1,.1),c10+.2))}
 // 3. fonksiyon
 const toF=c10+1.55;{const q=on(c10-.1,.35);if(q>0){const er=on(at(10,1,.22),.5),fx=on(toF,.5);const finA=1-on(final-.1,.4);
   const L=lay(DEN,Z),LF=lay('f(x) = x2 − 2x − 4',Z);const xa=540-L.w/2,xb=540-LF.w/2+LF.P[2].x,X=lerp(xa,xb,ez((t-at(10,1,.4))/.6));
   eq(DEN,0,EY,Z,q*finA,i=>i>=5?{a:1-er,c:RED,dy:er*60,z:1-er*.4}:{},X);
   if(er>0&&er<1)for(let j=0;j<14;j++){const u=er,an=j*2.4;dot(X+L.w-90+Math.cos(an)*u*110,EY-35+Math.sin(an)*u*80+u*u*90,7*(1-u),RED,1-u)}
   eq('f(x) = ',0,EY,Z,fx*finA,i=>({c:BLU}),540-LF.w/2-(1-fx)*50)}}
 const s13=at(13,1),cs=at(13,1,.45),ce=at(13,1,1)+.1,ck=ez((t-cs)/(ce-cs));
 {// her x için bir sonuç: gezen dikme
  const a0=at(11,1),a1=at(12,1)-.05,al=win(a0,a1,.3);if(al>0){const p=(t-a0)/(a1-a0),x=1-2.85*Math.cos(p*Math.PI),y=f(x);line(PX(x),Y0,PX(x),PY(y),BLU,5,al*.7,[3,13]);dot(PX(x),Y0,11,INK,al);dot(PX(x),PY(y),17,BLU,al);
   eq('f( ~'+tr(x,1).replace('−','-')+' ) = ~'+tr(y,1).replace('−','-'),540,EY+130,70,al,i=>({c:BLU}))}
  [[0,-4,1],[1,-5,2],[3,-1,3]].forEach(([x,y,k])=>{const a=at(12,k),b=at(12,k,k==1?.5:.35);if(t<a)return;const ho=1-on(s13+.2,.5);rg(x,y,a,b,ho);const next=k<3?at(12,k+1)-.05:s13+.1;eq(`f( ${x} ) = ~${y}`,540,EY+130,78,win(a,next,.25),i=>({c:BLU}))});
  function rg(x,y,a,b,ho){dot(PX(x),Y0,12*back((t-a)/.4),INK,ho);const k=ez((t-b)/.45);if(k>0)line(PX(x),Y0,PX(x),PY(y*k),BLU,5,.6*ho,[3,13]);if(k>=1||t>b+.4)pd(x,b+.4)}
  function pd(x,t0){const k=back((t-t0)/.4);if(t<t0)return;const a=1-.999*on(ce,.5);ring(PX(x),PY(f(x)),16+50*eo((t-t0)/.6),BLU,4,(1-cl((t-t0)/.6))*a);dot(PX(x),PY(f(x)),15*k,BLU,a)}
  XS.forEach((x,i)=>{if([0,1,3].includes(x))return;const t0=s13+.05+i*.05;if(t<t0)return;dot(PX(x),PY(f(x)),11*back((t-t0)/.3),BLU,1-on(ce,.5))})}
 const f1=at(16,1),f2=at(16,2);const dim=1-.78*win(f1-.1,f2+.35,.4);
 const XA=1-3.06,XB=1+3.06;
 if(ck>0){g.save();g.globalAlpha=dim;curve(1-3.06*ck,1+3.06*ck,BLU,11);g.restore()}
 // iki nokta geri gelir
 {const q=at(14,1),h=at(15,1);const wa=win(q+.3,h+.1,.35);[R1,R2].forEach((x,i)=>{if(wa>0)txt('?',PX(x)+(i?92:-92),Y0-60-8*Math.sin(t*5+i),120,RED,wa,'center','700 # "Lora"');rdot(PX(x),Y0,h+.08+i*.16);
   const c=at(15,2,.45);for(let j=0;j<3;j++){const u=t-c-j*.7;if(u>0&&u<.9)ring(PX(x),Y0,22+80*eo(u/.9),RED,5,1-u/.9)}
   const l=on(c-.3,.4);if(l>0){g.save();g.globalAlpha=l;g.fillStyle=PAPER;const X=PX(x)+(i?112:-112);g.beginPath();g.roundRect(X-82,Y0-88,164,66,14);g.fill();g.restore();eq(i?'3,24':'~-1,24',X,Y0-38,60,l,()=>({c:RED}))}
   for(let j=0;j<3;j++){const u=t-f1-.3-j*.6;if(u>0&&u<.9)ring(PX(x),Y0,22+90*eo(u/.9),RED,6,1-u/.9)}})}
 // kapanış
 {const a=on(f1-.05,.4);eq(DEN,540,260,96,a,()=>({c:RED}));txt('iki nokta',540,325,42,RED,on(f1+.5));const b=on(f2-.05,.4);eq('f(x) = x2 − 2x − 4',540,440,96,b,()=>({c:BLU}));txt('bütün parabol',540,505,42,BLU,on(f2+.5));
  const u=(t-f2-.2)/2;if(u>0&&u<1){const x=lerp(XA,XB,ez(u));curve(Math.max(XA,x-.9),x,'#8FA6F2',15);dot(PX(x),PY(f(x)),20,BLU);[R1,R2].forEach((x,i)=>{dot(PX(x),Y0,20,PAPER);dot(PX(x),Y0,16,RED)})}}
 caps();
 const o=cl((T-t)/.5);if(o<1){g.globalAlpha=1-o;g.fillStyle=PAPER;g.fillRect(0,0,W,H);g.globalAlpha=1}}
window.go=async()=>{await Promise.all(['40px "LM Roman 10"','italic 40px "LM Roman 10"','40px "Latin Modern Math"','500 40px Lora'].map(x=>document.fonts.load(x)));return T};
window.fr=x=>{t=x;draw();return cv.toDataURL('image/jpeg',.92)};window.size=w=>{cv.width=w;cv.height=w*16/9;g=cv.getContext('2d')};
