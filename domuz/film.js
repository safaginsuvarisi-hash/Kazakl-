// "Allah Yarattı: Domuz" — sahne çizimi. T: replik başı, DUR: süre, AG: karakter ağız zarfı, SON: toplam
const a_=(k,q=0)=>T[k]+DUR[k]*q, son=k=>T[k]+DUR[k], ar=(t,a,b)=>cl((t-a)/(b-a));
const PX=430,PY=760,PS=1.12, KX=70,KY=150,KW=940,KH=860;
const t_pat=son('u3')+.16, t_kaz=son('u4')+.08, t_cam=son('u5')+.1, t_zip=t_cam+.45, t_isik=T.u9-.1, t_atla=son('u9')+1.15, t_in=t_atla+.62, t_silk=t_in+.45, t_bit=t_silk+.95;
const agz=(w,t)=>{const A=AG[w],i=t*30;const j=Math.floor(i);return cl(lp(A[j]||0,A[j+1]||0,i-j))};
const kirp=(f,i)=>((f+30+i*41)%104)<5?0:1;
// ---- arka plan (atölye) ----
let ARK=null;
function arka(){if(!ARK){ARK=document.createElement('canvas');ARK.width=1500*1.3;ARK.height=2200*1.3;const e=c;c=ARK.getContext('2d');c.scale(1.3,1.3);c.translate(210,140);
 c.fillStyle=gr(0,-140,0,2060,'#2c4a5e','#3f6b78','#4c7a7c');c.fillRect(-210,-140,1500,2200);
 for(let x=-210;x<1300;x+=150){c.fillStyle='rgba(0,0,0,.07)';c.fillRect(x,-140,75,2200)}
 c.fillStyle=rg(540,560,1000,'rgba(255,225,150,.5)','rgba(255,205,120,.14)','rgba(255,200,120,0)');c.fillRect(-210,-140,1500,2200);
 // raf + asılı eskizler
 const esk=(x,y,r,fn)=>yer(x,y,1,r,()=>{c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-60,-72,136,160);sek('M-68 -80H68V80H-68Z','#f6ecd2',INK,5);el(0,-72,8,8,'#e6483a',0,INK,3);fn()});
 esk(-90,1180,-.07,()=>{cz('M-36 40Q-40 0 -10 0Q6 -44 20 0Q46 0 40 40',"#4a6a88",5);cz('M-26 40V62M30 40V62M40 4Q56 -20 48 -44',"#4a6a88",5)});
 esk(1170,1160,.06,()=>{el(-6,6,38,30,null,0,'#4a6a88',5);cz('M30 0Q58 6 50 52M-22 34V60M14 34V60',"#4a6a88",5)});
 for(const[x,y]of[[-70,420],[1150,480]]){sek(`M${x-110} ${y}H${x+110}V${y+22}H${x-110}Z`,'#8a5a34');for(let i=0;i<5;i++){const h=60+R(i+x)*80;sek(`M${x-96+i*40} ${y}V${y-h}h32V${y}Z`,['#d8573f','#e9b44c','#6fb3a0','#7a6fb0','#e88b5a'][i],INK,5)}}
 // tahta çerçeve
 c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.roundRect(48,150,1010,920,24);c.fill();c.fillStyle='#9b6438';c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.roundRect(28,108,1024,944,24);c.fill();c.stroke();c.fillStyle='#7d4d28';c.fillRect(56,136,968,888);
 for(const x of[300,780]){sek(`M${x-40} 84h80v52h-80Z`,'#c9ced6');cz(`M${x-26} 100h52`,'#8d95a3',5)}
 c=e}c.drawImage(ARK,-210,-140,1500,2200)}
function masa(){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-210,1640,1500,40);sek('M-230 1668H1310V2100H-230Z',gr(0,1668,0,2000,'#b9773f','#8a5228'),INK,9);for(let i=0;i<9;i++)cz(`M-210 ${1700+i*36}Q${300+R(i)*400} ${1690+i*36+R(i+4)*20} 1300 ${1702+i*36}`,'rgba(80,40,15,.25)',4)}
function masaUst(){yer(70,1700,1,-.05,()=>{sek('M-150 -26H100Q124 -26 124 0Q124 26 100 26H-150Z','#f6ecd2');el(100,0,20,26,'#d9caa2',0,INK,6);el(100,0,9,13,'#8a7a58')});
 yer(985,1712,1,0,()=>{cz('M48 -56Q92 -56 84 -24Q78 0 44 -4',INK,22);cz('M48 -56Q92 -56 84 -24Q78 0 44 -4','#e9f0f4',11);sek('M-52 -84H52L44 24Q0 36 -44 24Z','#e9f0f4');el(0,-84,52,13,'#6a3a20',0,INK,6)})}
// ---- kağıttaki dünya ----
const agac=(x,y,s,f,i,q)=>yer(x,y,s*bk(q),Math.sin(f*.03+i)*.012,()=>{sek('M-16 0L-10 -120H10L16 0Z','#9a6a44',INK,5);for(const[a,b,r]of[[0,-240,72],[-54,-180,62],[56,-176,60],[0,-150,60]])el(a,b,r,r*.92,i%2?'#7fb069':'#8fc177',0,INK,5);for(const[a,b,r]of[[0,-236,66],[-50,-180,54],[50,-176,54],[0,-160,60]])el(a,b,r,r*.9,i%2?'#7fb069':'#8fc177');for(let k=0;k<7;k++)cz(`M${-70+k*22} ${-190-R(k+i)*70}q8 10 18 2`,'rgba(255,255,255,.4)',4)});
const mantar=(x,y,s,f,isik)=>{if(isik>0){c.save();c.globalAlpha*=isik*(.6+.3*Math.sin(f*.15));el(x,y,95*s,95*s,rg(x,y,95*s,'rgba(255,230,130,.95)','rgba(255,220,110,0)'));c.restore()}yer(x,y,s,Math.sin(f*.1)*.05,()=>{sek('M-40 6C-48 -26 -20 -42 2 -36C30 -44 50 -14 40 12C34 38 -28 42 -40 6Z','#5a4038',INK,6);for(let i=0;i<9;i++)el(-28+R(i)*56,-22+R(i+9)*44,4,3,'#8a6a58')})};
function koku(f,q){for(let i=0;i<4;i++){const u=(f*.022+i/4)%1,x=lp(880,790,u),y=lp(850,700,u);c.save();c.globalAlpha*=Math.sin(u*Math.PI)*q;yer(x,y,1,-.5,()=>{cz('M-34 0Q-17 -20 0 0T34 0','#b5651d',13);cz('M-34 0Q-17 -20 0 0T34 0','#ffd76a',7)});c.restore()}}
function derece(x,y,q){yer(x,y,1,0,()=>{c.fillStyle='#fffaf0';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.roundRect(-19,-190,38,190,19);c.fill();c.stroke();el(0,16,36,36,'#e6382e',0,INK,6);const r=mix('#3f9bd8','#e6382e',q*1.3);el(0,16,30,30,r);c.fillStyle=r;c.beginPath();c.roundRect(-8,-20-150*q,16,40+150*q,8);c.fill();for(let i=0;i<6;i++)cz(`M19 ${-160+i*26}h13`,INK,4)})}
function popo(x,y,s,f,i,r=0){const w=Math.sin(f*.35+i*2)*.06;yer(x,y,s,r+w,()=>{for(const k of[-1,1]){sek(`M${k*30-14} -20h28l-3 34h-22Z`,'#e27a8c',INK,5);sek(`M${k*42} -92L${k*62} -132L${k*18} -116Z`,'#f79aa6',INK,5)}el(0,-60,58,56,gr(0,-116,0,0,'#ffc8ca','#f28f9e'),0,INK,6);el(-16,-84,20,11,'rgba(255,255,255,.4)',-.4);cz('M0 -48C-20 -56 -18 -78 0 -74C16 -70 8 -54 -4 -62C-14 -72 4 -92 18 -88',INK,13);cz('M0 -48C-20 -56 -18 -78 0 -74C16 -70 8 -54 -4 -62C-14 -72 4 -92 18 -88','#f79aa6',6)})}
const etiket=(t,x,y,q,z=44,bg='#fffaf0',fg='#3a1d2b')=>{if(q<=0)return;yer(x,y,bk(q),-.03,()=>{c.font=`800 ${z}px ${FONT}`;const w=c.measureText(t).width+46;c.beginPath();c.roundRect(-w/2,-z*.8,w,z*1.6,18);c.fillStyle='rgba(0,0,0,.2)';c.save();c.translate(5,8);c.fill();c.restore();c.fillStyle=bg;c.fill();c.strokeStyle=INK;c.lineWidth=6;c.stroke();yaz(t,0,3,z,fg,{k:0})})};
function toprakSac(f,t,x,y){for(let i=0;i<20;i++){const q=((t*1.7+R(i))%1),v=R(i+5);const px=x-q*(120+v*260),py=y-Math.sin(q*Math.PI)*(120+R(i+9)*190);yer(px,py,1,q*9+i,()=>sek('M-13 -9L9 -13L14 7L-6 12Z',i%3?'#7a4a28':'#9a6238',INK,3))}}
function durum(t){ // domuzun hâli
 const f=t*30,o={f,burun:t<t_pat?0:bk((t-t_pat)/.2),goz:kirp(f,3),gx:.3,gy:0,cam:0,sic:0};
 if(t>T.u2-.1&&t<T.c2){o.br=.42*sm((t-T.u2+.1)/.4);o.kok=1;o.gy=.6;o.gx=.6;o.kulak=-.1}
 else if(t>=T.c2&&t<T.u3-.1){const q=t-T.c2;o.br=.42*(1-sm(q/.3))+.12;o.mut=q<DUR.c2*.36?1:0;o.gy=q>.5?.8:0;o.gx=q>1?(Math.sin(q*5)>0?.8:-.6):.4}
 else if(t>=T.u3-.1&&t<T.c3-.08){if(t>t_pat){o.ez=.9*Math.exp(-(t-t_pat)*7)*Math.abs(Math.cos((t-t_pat)*22));o.iri=1;o.gx=1;o.gy=.4}}
 else if(t>=T.c3-.08&&t<T.u4-.08){const q=t-T.c3;o.br=.72*sm((q+.08)/.25);o.ez=.5+.5*Math.sin(q*11-1);o.uz=1;o.goz=.0+(Math.sin(q*11)<0?1:0)}
 else if(t>=T.u4-.08&&t<t_kaz){o.br=0;o.xr=ar(t,T.u4-.05,T.u4+.15)*(1-ar(t,a_('u4',.7),a_('u4',.8)));o.kik=ar(t,a_('u4',.13),a_('u4',.27));o.kemik=ar(t,a_('u4',.4),a_('u4',.56));o.gx=.9;o.gy=.5}
 else if(t>=t_kaz&&t<T.c4-.08){const q=t-t_kaz;if(q<.95){o.br=.86+.18*Math.sin(q*24);o.goz=1;o.uz=1}else{o.mut=1;o.ag=.5+.5*Math.sin(q*22);o.br=-.12}}
 o.sic=ar(t,T.c4-.1,T.c4+.7)*(1-ar(t,t_zip+.1,t_zip+1.5));
 if(t>=T.c4-.08&&t<t_zip){o.uz=1;o.ag=.45+.35*Math.sin(f*.5);o.br=.08;o.hiz=2.6;o.mut=0}
 o.cam=.62*sm(ar(t,t_zip+.12,t_zip+.9));
 if(t>=t_zip&&t<T.c6-.1){o.mut=1;o.br=Math.sin(f*.12)*.1;o.ag=0}
 if(t>=T.c6-.1&&t<son('c6')+.35){o.mut=0;o.uz=1;o.gy=.8;o.br=.15}
 if(t>=son('c6')+.35&&t<T.c7-.1){o.mut=1;o.br=.1}
 if(t>=T.c7-.1&&t<t_atla-.4){o.mut=t>T.u9-.2?1:0;o.br=-.08;o.gx=.2;o.kulak=Math.sin(f*.2)*.05}
 return o}
function kagit(t){const f=t*30;c.save();c.beginPath();c.rect(KX,KY,KW,KH);c.clip();
 const re=sm(ar(t,t_isik,t_isik+1.1));
 c.fillStyle=gr(0,KY,0,PY,mix('#f4ecd6','#8fd3f2',re),mix('#efe6cc','#e8f7e4',re));c.fillRect(KX,KY,KW,KH);
 if(re<1){c.save();c.globalAlpha=(1-re)*.35;c.strokeStyle='#8fb4c8';c.lineWidth=2;c.beginPath();for(let i=0;i<=16;i++){c.moveTo(KX+i*60,KY);c.lineTo(KX+i*60,PY)}for(let i=0;i<=10;i++){c.moveTo(KX,KY+i*60);c.lineTo(KX+KW,KY+i*60)}c.stroke();c.restore()}
 const gun=Math.max(re,ar(t,a_('u6',.45),a_('u6',.6))*(1-ar(t,T.c6-.15,T.c6)));
 if(re>0){c.save();c.globalAlpha=re*.55;yer(850,270,1,f*.004,()=>{for(let i=0;i<14;i++){c.rotate(TAU/14);c.fillStyle='rgba(255,244,180,.6)';c.beginPath();c.moveTo(0,0);c.lineTo(-60,-1300);c.lineTo(60,-1300);c.fill()}});c.restore()}
 if(gun>0)yer(850,270,bk(gun),f*.01,()=>{for(let i=0;i<12;i++){c.rotate(TAU/12);cz('M0 -92V-124','#f5a623',12)}el(0,0,74,74,'#ffd34e',0,INK,6);el(-18,-22,20,14,'rgba(255,255,255,.6)',-.5)});
 // orman
 el(260,PY+30,420,130,mix('#cfe0b4','#a8dc86',re));el(820,PY+40,400,150,mix('#c2d8a8','#8fcf72',re));
 [[140,.95,.02],[330,.72,.16],[930,.98,.1],[720,.7,.24],[520,.6,.3]].forEach(([x,s,d],i)=>agac(x,PY-10,s,f,i,ar(t,-.6+d*2,-.1+d*2)));
 // toprak
 const ac=ar(t,a_('u1',.5),a_('u1',.72));
 c.fillStyle=gr(0,PY,0,1010,'#b57c4a','#8f5a34');c.fillRect(KX,PY,KW,300);
 for(let i=0;i<44;i++){const x=KX+R(i)*KW,y=PY+36+R(i+50)*210;el(x,y,5+R(i+7)*13,4+R(i+9)*8,i%3?'rgba(70,36,16,.3)':'rgba(255,225,180,.28)')}
 for(const x of[140,330,930])cz(`M${x} ${PY+6}q-10 50 -44 84M${x} ${PY+6}q4 60 26 104M${x} ${PY+6}q22 36 62 52`,'#7a4a28',9);
 const cik=ar(t,t_kaz+.75,t_kaz+1.05),yok=t>t_kaz+1.05;
 if(ac>0&&!yok){c.save();c.globalAlpha=ac;const q=eo(cik);mantar(lp(860,790,q),lp(866,690,q)-Math.sin(q*3.14)*90,.95*bk(ac),f,1-cik);c.restore();mantar(610,930,.6*bk(ac),f+9,.4);mantar(230,920,.55*bk(ac),f+20,.4)}
 // kazılan çukur
 const cuk=ar(t,t_kaz,t_kaz+.8);if(cuk>0&&t<t_cam+.05){c.beginPath();c.ellipse(850,PY,96*eo(cuk),96*eo(cuk),0,0,Math.PI);c.fillStyle='#6a3e20';c.fill();cz(`M${850-96*eo(cuk)} ${PY}A${96*eo(cuk)} ${96*eo(cuk)} 0 0 0 ${850+96*eo(cuk)} ${PY}`,INK,5)}
 // çim
 c.fillStyle=mix('#a9cf86','#74c04e',re);c.beginPath();c.moveTo(KX,PY+22);for(let x=KX;x<=KX+KW;x+=20)c.lineTo(x,PY-8-(x/20%2)*8+Math.sin(x+f*.06)*2);c.lineTo(KX+KW,PY+22);for(let x=KX+KW;x>=KX;x-=26)c.lineTo(x,PY+18+(Math.round(x/26)%2)*9);if(cuk>.15&&t<t_cam+.05){}c.fill();
 if(cuk>.1&&t<t_cam+.05){c.fillStyle='#6a3e20';c.fillRect(850-84*eo(cuk),PY-20,168*eo(cuk),44)}
 const D=durum(t),cam=t>=t_cam&&t<T.c6-.12;
 if(t>=T.u2-.05&&t<T.c2+.3)koku(f,ar(t,T.u2,T.u2+.3)*(1-ar(t,T.c2,T.c2+.3)));
 let sx=0,dy=0,rr=0;
 if(t>=T.c4&&t<t_cam)sx=Math.sin(f*1.7)*3;
 if(cam){ // çamur birikintisi yukarıdan "şlap" iner
  const q=ar(t,t_cam,t_cam+.22),w=bk(ar(t,t_cam+.2,t_cam+.5));if(q<1)yer(PX+10,lp(KY-80,PY,q*q),1,0,()=>{el(0,0,120,90,'#7a4a28',0,INK,6);el(-40,-30,24,16,'#a87446')});
  else{el(PX+10,PY+16,330*w,58*w,'#7a4a28',0,INK,6);el(PX+10,PY+10,300*w,42*w,'#8a5832');for(let i=0;i<6;i++){const u=(f*.02+i*.17)%1;el(PX-220+i*88,PY+8+R(i)*22,14*u,7*u,null,0,`rgba(255,225,180,${.6*(1-u)})`,4)}}}
 const yat=t>=T.c6-.1&&t<T.c7-.1;
 if(cam){const z=ar(t,t_zip-.3,t_zip);dy=-Math.sin(z*Math.PI)*150+58*sm(ar(t,t_zip-.05,t_zip+.1));rr=t>t_zip+.2?Math.sin(f*.28)*.05:0}
 if(yat)dy=74;if(t>=T.c3-.08&&t<T.u4-.08)rr=.13*sm((t-T.c3+.08)/.25);if(t>=t_kaz&&t<t_kaz+.98){const w=sm((t-t_kaz)/.12)*(1-sm((t-t_kaz-.86)/.12));rr=.2*w+Math.sin(f*.8)*.015*w;sx=34*w}
 if(t<t_atla){
  const cizim=ar(t,-.5,1.1);
  c.save();if(dy>20){c.beginPath();c.rect(KX,KY,KW,PY-KY+34);c.clip()}
  if(cizim<1){const wx=lp(180,860,cizim);c.save();c.globalAlpha=.22;yer(PX,PY,PS,0,()=>domuz({...D,gizGolge:1}));c.restore();c.save();c.globalAlpha=.5;c.setLineDash([14,10]);el(PX,PY-180,215,125,null,0,'#3f7ea8',4);el(PX+178,PY-218,96,92,null,0,'#3f7ea8',4);cz(`M${PX-240} ${PY-180}H${PX+420}M${PX} ${PY-340}V${PY}`,'#3f7ea8',3);c.setLineDash([]);c.restore();c.save();c.beginPath();c.rect(KX,KY,wx-KX,KH);c.clip();yer(PX,PY,PS,0,()=>domuz(D));c.restore();
   yer(wx,PY-180+Math.sin(f*.9)*110,1.7,.6,()=>{sek('M-9 -8L0 -34L9 -8V110H-9Z','#ffb52e',INK,4);sek('M-9 -8L0 -34L9 -8Z','#f3d9b0',INK,3);sek('M-9 110h18v18h-18Z','#ff7f8f',INK,3)})}
  else yer(PX+sx,PY+dy,PS,rr,()=>{domuz({...D,gizGolge:cam||yat});if(D.sic>.4)ter(f)});
  c.restore()}
 if(cam&&t>t_zip-.05){el(PX+10,PY+40,300,26,'#8a5832');cz(`M${PX-280} ${PY+34}Q${PX} ${PY+60} ${PX+300} ${PY+34}`,'#5a321a',5);const w=t-t_zip;for(let i=0;i<26;i++){const u=w<.8?w/.8:((t*1.3+R(i))%1),k=w<.8?1:.42,an=-Math.PI*(.12+R(i+3)*.76),v=(220+R(i+8)*260)*k;if(w>.8&&i>12)break;const x=PX+(R(i)-.5)*340+Math.cos(an)*v*u,y=PY+10+Math.sin(an)*v*u*1.5+u*u*420*k;if(y<PY+40)el(x,y,(8+R(i+4)*14)*(1-u*.4),(7+R(i+4)*12)*(1-u*.4),'#7a4a28',0,'#5a321a',3)}}
 if(t>=t_kaz&&t<t_kaz+.95)toprakSac(f,t-t_kaz,830,PY-6);
 // yavrular
 if(yat){c.fillStyle='#a9cf86';for(let i=0;i<24;i++)sek(`M${KX+i*42} ${PY+34}l12 -34l12 34Z`,'#8fc06a',null);
  const s0=son('c6')+.38;if(t<s0+.1){const k=bk(ar(t,T.c6-.1,T.c6+.25))*(1-ar(t,s0-.1,s0+.1));for(let i=0;i<6;i++){const a=f*.21+i*1.05;popo(PX+30+Math.cos(a)*170*k,PY+30+Math.sin(a*1.3)*46-40*Math.abs(Math.sin(a*2)),.86,f*2,i,Math.sin(a*2)*.9)}for(let i=0;i<9;i++){const a=i*.7+f*.12;el(PX+30+Math.cos(a)*200*k,PY-24+Math.sin(a)*78*k,(54+14*Math.sin(f*.4+i))*k,48*k,'#efe2c8',0,'#a08a6a',5)}for(let i=0;i<9;i++){const a=i*.7+f*.12;el(PX+30+Math.cos(a)*186*k,PY-24+Math.sin(a)*66*k,50*k,42*k,'#f7eeda')}for(let i=0;i<4;i++){const a=f*.17+i*1.57;yer(PX+30+Math.cos(a)*240*k,PY-60+Math.sin(a)*120*k,k,a,()=>i%2?popo(0,40,.6,f*3,i):sek('M0 -30L9 -9L30 -8L13 6L19 28L0 15L-19 28L-13 6L-30 -8L-9 -9Z','#ffd34e',INK,5))}}
  else for(let i=0;i<6;i++){const q=ar(t,s0+.06+i*.13,s0+.26+i*.13);if(q<=0)continue;const x=PX-215+i*84;popo(x,PY+62-(1-eo(q))*150,.78*bk(q),f,i);el(x,PY+100,25*bk(q),25*bk(q),'#fffaf0',0,INK,5);if(q>.5)yaz(i+1+'',x,PY+102,32,INK,{k:0})}}
 if(t>=T.c7-.1&&t<t_atla)for(let i=0;i<2;i++)yer(760+i*120,PY+70+i*26,.42,0,()=>domuz({f:f+i*13,kafa:1.3,mut:1,burun:1}),-1);
 // üst etiketler
 if(t>=T.u2&&t<T.c2-.1){const n=Math.round(lp(0,1113,eo(ar(t,a_('u2',.42),a_('u2',.9)))));if(t>a_('u2',.42))etiket(n+' koku geni',500,250,ar(t,a_('u2',.42),a_('u2',.52)),62,'#ffe08a')}
 if(t>=T.c4-.1&&t<T.c6-.12)derece(160,520,lp(.25,1,ar(t,T.c4-.1,T.c4+.8))*(1-ar(t,t_zip+.1,t_zip+1.5)*.8));
 if(t>a_('u6',.1)&&t<a_('u6',.48))etiket('−2 °C',330,300,ar(t,a_('u6',.1),a_('u6',.2)),64,'#bfe6ff');
 if(t>a_('u6',.5)&&t<T.c6-.12){for(let i=0;i<4;i++){const u=(f*.045+i/4)%1,b=u<.5?u*2:1,s=u>.5?(u-.5)*2:0,x0=800-i*20,x1=500-i*70,y1=PY-292*PS*.72+Math.abs(i-1.5)*8;const p=u<.5?[lp(x0,x1,b),lp(310,y1,b)]:[lp(x1,x1-150,s),lp(y1,y1-230,s)],k=u<.5?Math.atan2(y1-310,x1-x0):Math.atan2(-230,-150);c.save();c.globalAlpha=u<.5?1:1-s;yer(p[0],p[1],1,k,()=>{cz('M-30 0H24',INK,16);cz('M-30 0H24M10 -12L26 0L10 12','#ffb52e',9)});c.restore()}etiket('Güneş kremi!',360,300,ar(t,a_('u6',.6),a_('u6',.72)),56,'#ffe08a')}
 c.restore();
 if(re<1){c.save();c.globalAlpha=.10*(1-re);c.fillStyle='#c9a86a';c.fillRect(KX,KY,KW,KH);c.restore()}
 cz(`M${KX} ${KY}H${KX+KW}V${KY+KH}H${KX}Z`,INK,6);if(!re){sek(`M${KX+KW} ${KY+KH}l-64 0l64 -58Z`,'#dccb9c',INK,5)}
 if(re>0){c.save();c.globalAlpha=re*.24;c.globalCompositeOperation='screen';c.fillStyle=rg(540,560,900,'rgba(255,236,170,.75)','rgba(255,220,130,0)');c.fillRect(-210,-140,1500,2200);c.restore()}}
function vur(t,x,y,q){if(q<=0||q>=1)return;for(let i=0;i<10;i++){const a=i*.628+.2,r=60+eo(q)*130;cz(`M${x+Math.cos(a)*r} ${y+Math.sin(a)*r}L${x+Math.cos(a)*(r+50*(1-q))} ${y+Math.sin(a)*(r+50*(1-q))}`,'#fff6c8',14*(1-q)+2)}}
// ---- mühendisler ----
function insanlar(t){const f=t*30,le=sm(ar(t,t_silk+.05,t_silk+.75));
 const uk=agz('u',t),ck=agz('c',t),kon=k=>t>=T[k]-.1&&t<son(k)+.1;
 const U={f,x:300,y:1268,s:1,ag:uk,goz:kirp(f,0),d:.35,u:-.25,gx:.5,gy:-.5,duy:1,br:.03+uk*.03,kolL:{p:[-40,470],t:'kalem',b:1},kolR:{p:[196,520],t:'yumruk',b:-1}};
 const C={f,x:800,y:1310,s:.95,ag:ck,goz:kirp(f,2),d:-.35,u:-.3,gx:-.5,gy:-.5,duy:.5,br:-.03,kolL:{p:[-60,470],t:'yumruk',b:1},kolR:{p:[80,486],t:'yumruk',b:-1}};
 if(kon('u1')||kon('u2')){U.kolR={p:[250,lp(60,30,Math.sin(f*.2)*.5+.5)],t:'isaret',b:-1};}
 if(kon('c1')){C.kas=1;C.d=0;C.u=.1;C.gx=-.7;C.gy=0;C.br=Math.sin(f*.2)*.06-.06;C.kolR={p:[150,-70+Math.sin(f*.8)*6],t:'acik',b:-1,on:1};C.kolL={p:[-190,250],t:'acik',b:1}}
 if(kon('c2')){const q=ar(t,a_('c2',.42),a_('c2',.52));C.d=0;C.u=0;C.gx=-.5;C.gy=.1;C.kas=1;C.kay=.4;C.iri=1.1;C.kolL={p:[-196,lp(400,60,bk(q))+Math.sin(f*.9)*8*q],t:'acik',b:1};C.kolR={p:[196,lp(400,60,bk(q))-Math.sin(f*.9)*8*q],t:'acik',b:-1}}
 if(kon('u3')||(t>son('u3')&&t<T.c3-.1)){U.d=.1;U.u=0;U.gx=.1;U.gy=0;U.duy=1}
 if(kon('c4')){C.d=0;C.u=.05;C.gx=-.6;C.gy=0;C.kas=1.2;C.kay=.8;C.iri=1.15;C.r=Math.sin(f*.9)*.015;C.kolL={p:[-128,20],t:'acik',b:1,};C.kolR={p:[128,20],t:'acik',b:-1};C.kolR.on=1}
 if(t>T.u5-.12&&t<T.c5-.1){U.d=.15;U.u=0;U.gx=.4;U.gy=0;U.cat=-.2;U.goz=Math.min(U.goz,.8);U.kolR={p:[236,150+Math.sin(ar(t,T.u5,son('u5'))*3.14)*-60],t:'acik',b:-1}}
 if(t>T.c5-.12&&t<T.u6-.1){C.d=0;C.u=.05;C.gx=-.7;C.gy=0;C.kay=-1;C.kas=.6;C.br=-.12;C.kolR={p:[60,150],t:'yumruk',b:-1,on:1}}
 if(kon('c6')){C.d=0;C.kas=1;C.iri=1.12;C.kay=.6;C.kolL={p:[-190,80],t:'acik',b:1};C.kolR={p:[190,80],t:'acik',b:-1}}
 if(t>T.c7-.15&&t<T.u8-.1){const q=sm(ar(t,T.c7-.15,T.c7+.3));C.d=lp(-.35,-.1,q);C.kas=.9;C.iri=1.08;C.duy=1;const b=ar(t,a_('c7',.45),a_('c7',.6));if(b>0){C.gx=lp(-.5,-.9,b);C.gy=lp(-.5,0,b);C.d=-.5;C.u=lp(-.3,0,b)}U.duy=1}
 if(t>=T.u8-.1&&t<T.u9-.12){U.d=Math.sin(ar(t,T.u8-.05,son('u8')+.2)*TAU)*.55;U.u=.05;U.gx=0;U.gy=0;U.br=Math.sin(ar(t,T.u8-.05,son('u8')+.2)*TAU)*.05;const q=sm(ar(t,son('u8')+.05,son('u8')+.5));U.kolL={p:[lp(-40,-90,q),lp(470,520,q)],t:q>.8?'yumruk':'kalem',b:1};C.kas=.8;C.gx=-.8;C.gy=0;C.u=0}
 if(t>=T.u9-.12&&t<t_atla+.1){U.d=.3;U.u=-.5;U.gx=.4;U.gy=-.8;U.kolL={p:[-90,520],t:'yumruk',b:1};U.kolR={p:[40,330],t:'yumruk',b:-1,on:1};C.u=-.5;C.gy=-.8;C.gx=-.4;C.kas=1;C.duy=1;C.ag=Math.max(C.ag,.0)}
 if(t>=t_atla+.1){const s=t>t_silk;U.d=.2;U.u=.2;U.gx=.6;U.gy=.6;C.d=-.2;C.u=.2;C.gx=-.6;C.gy=.6;U.kas=C.kas=1;C.iri=1.12;C.ag=s?.25:.5;U.ag=0;if(s&&t<t_bit){U.goz=C.goz=0;C.duy=U.duy=-.4;C.ag=0}if(t>=t_bit){U.mut=t>t_bit+.65?1:0;U.duy=1;U.ag=t>t_bit+.65?.35+.3*Math.sin(f*.9):0;U.br=t>t_bit+.65?Math.sin(f*.45)*.05:0;C.duy=-.3;C.gx=0;C.gy=0;C.d=0;C.u=0;C.ag=0;C.sil=bk(ar(t,t_bit+.1,t_bit+.35))*(kirp(f,2)?1:.15)}}
 U.leke=C.leke=le;usta(U);cirak(C)}
function atlayan(t){const f=t*30;if(t<t_atla)return;const q=ar(t,t_atla,t_in),x=lp(PX,500,q),y=lp(PY,1815,q*q*(.35+.65*q))-Math.sin(q*Math.PI)*330,s=lp(PS,1.16,q);let ez=q>=1?.22*Math.exp(-(t-t_in)*9)*Math.cos((t-t_in)*24):0,r=q<1?lp(-.18,.2,q):0,sl=t>t_silk&&t<t_bit?Math.sin((t-t_silk)*46)*Math.sin(ar(t,t_silk,t_bit)*Math.PI):0;
 c.save();c.translate(x+sl*20,y);c.rotate(r+sl*.09);c.scale(s*(1+ez),s*(1-ez));const m=1-ar(t,t_silk+.1,t_bit);domuz({f,burun:1,cam:.62*m,mut:t>t_silk-.1&&t<t_bit?1:(t>t_bit+.5?1:0),br:sl*.35+(t>t_bit?-.1:0),kulak:sl*1.2,ag:q<1?.8:(t>t_bit+.25&&t<t_bit+.6?.8:0),gizGolge:q<1,yur:q<1?.9:0,goz:1,gx:.3,gy:-.2});c.restore();
 if(sl!==0||(t>t_silk&&t<t_bit+.3)){const w=t-t_silk;for(let i=0;i<70;i++){const t0=R(i)*.75,u=(w-t0)/.6;if(u<0||u>1)continue;const a=R(i+20)*TAU,v=280+R(i+40)*560;const px=545+Math.cos(a)*v*u,py=1520+Math.sin(a)*v*u*1.15+u*u*300,z=9+R(i+60)*20;yer(px,py,1,a,()=>{el(0,0,z*1.5,z,'#7a4a28',0,'#5a321a',4);el(-z*.3,-z*.3,z*.4,z*.2,'#a87446')})}}}
function mercek(t){[[190,420,120,.25],[880,640,92,.42],[640,250,64,.5],[985,985,70,.33],[70,1010,54,.6]].forEach(([x,y,r,d],i)=>{const q=ar(t,t_silk+d,t_silk+d+.1);if(q<=0)return;const k=bk(q),a=(t-t_silk-d)*16;c.save();c.globalAlpha=.96;el(x,y+a,r*k,r*k*.9,'#7a4a28');for(let j=0;j<9;j++){const b=j*.7+i;el(x+Math.cos(b)*r*1.05*k,y+a+Math.sin(b)*r*k,r*(.16+R(j+i)*.2)*k,r*(.16+R(j+i)*.2)*k,'#7a4a28')}cz(`M${x} ${y+a}v${r*.8+a*3}`,'#7a4a28',r*.3);el(x-r*.3,y+a-r*.3,r*.26,r*.16,'#a87446',-.5);c.restore()})}
// ---- kamera: [başlangıç, x0,y0,z0, x1,y1,z1, süre] ----
const g=.12,KAM=[
 [-1,560,700,1.42, 540,960,1.0,3.6],
 [T.c1-g,790,1290,1.5, 790,1270,1.62],
 [T.u2-g,560,820,1.16, 600,830,1.28],
 [T.c2-g,580,690,1.4, 590,700,1.46],
 [a_('c2',.4),790,1270,1.42, 790,1260,1.5],
 [T.u3-g,310,1270,1.5, 310,1250,1.6],
 [t_pat-.3,650,640,2.0, 680,630,2.15],
 [T.c3-g,640,690,1.7, 650,700,1.8],
 [T.u4-g,690,610,2.25, 695,605,2.45],
 [t_kaz-.02,590,760,1.34, 600,750,1.28],
 [T.c4-g,480,680,1.42, 470,680,1.5],
 [a_('c4',.45),800,1270,1.5, 800,1255,1.62],
 [T.u5-g,320,1280,1.52, 320,1262,1.62],
 [t_cam-.05,470,720,1.35, 470,720,1.42],
 [T.c5-g,795,1270,1.72, 795,1255,1.85],
 [T.u6-g,470,690,1.38, 500,680,1.3],
 [T.c6-g,460,740,1.4, 460,745,1.5],
 [son('c6')+.3,430,750,1.42, 440,750,1.5],
 [T.c7-g,560,900,1.12, 540,940,1.03],
 [T.u8-g,310,1275,1.55, 310,1255,1.68],
 [T.u9-g,540,820,1.17, 540,900,1.07],
 [t_atla-.25,540,960,1, 540,960,1.0]];
function kam(t){let i=0;while(i+1<KAM.length&&t>=KAM[i+1][0])i++;const k=KAM[i],e=(i+1<KAM.length?KAM[i+1][0]:SON),q=k[7]?sm((t-Math.max(0,k[0]))/k[7]):(t-k[0])/(e-k[0]);let x=lp(k[1],k[4],q),y=lp(k[2],k[5],q),z=lp(k[3],k[6],q);const sar=(t0,g,d=.35)=>{const w=t-t0;if(w>0&&w<d){const a=g*(1-w/d);x+=Math.sin(w*95)*a;y+=Math.cos(w*113)*a}};sar(t_pat,16);sar(a_('u4',.25),9);sar(a_('u4',.54),11);sar(t_cam+.2,8);sar(t_zip,14);sar(t_in,30,.5);return[x,y,z]}
// ---- altyazı ----
const ALT={u1:['Ormanda yaşayacak.','Yemeğini toprağın altından bulacak.'],c1:['Toprağın altını nasıl görecek?'],u2:['Görmeyecek, koklayacak.','Bin küsur koku geni koy.'],c2:['Kokuyu aldı!','Neyle kazacak, elleri yok!'],u3:['Burnuyla kazacak.'],c3:['Burun yumuşak, ezilir!'],u4:['Ucuna kıkırdak, içine kemik koy.','Al sana kürek!'],c4:['Usta, bu ısındı!','Neredeyse hiç terlemiyor!'],u5:['Çamura yatır.'],c5:['Kirlenir ama?'],u6:['Kirlenmez, serinler.','Üstelik güneş kremi olur.'],c6:['Yavruları süt için birbirini ezer!'],u7:['Herkesin yeri belli olsun.'],c7:['Vay be…','Bunu biz mi tasarladık?'],u8:['Hayır.'],u9:['Allah yarattı.']};
function altyazi(t){for(const k in ALT){if(t<T[k]-.03||t>son(k)+.22)continue;const L=ALT[k];let s=L[0],b=T[k];if(L.length>1&&t>=BOL[k]-.04){s=L[1];b=BOL[k]}const buyuk=k==='u9',Y={u2:1700,c6:1425,c7:1590,u1:t>=BOL.u1-.04?1600:1440}[k]||1500,z=buyuk?104:62;c.font=`800 ${z}px ${FONT}`;const w=c.measureText(s).width;let S=[s];if(w>940){const p=s.split(' ');let m=1,best=1e9;for(let i=1;i<p.length;i++){const d=Math.abs(c.measureText(p.slice(0,i).join(' ')).width-c.measureText(p.slice(i).join(' ')).width);if(d<best){best=d;m=i}}S=[p.slice(0,m).join(' '),p.slice(m).join(' ')]}
 const q=.88+.12*bk((t-b+.03)/.16);yer(540,buyuk?1610:Y-(S.length-1)*36,q,0,()=>S.forEach((u,i)=>yaz(u,0,i*z*1.2,z,buyuk?'#ffe27a':(k[0]==='u'?'#ffffff':'#ffd98a'),{kw:.24})))}}
function ciz(fr){const t=fr/30;c.setTransform(KS,0,0,KS,0,0);c.save();const[x,y,z]=kam(t);c.translate(540,960);c.scale(z,z);c.translate(-x,-y);
 arka();kagit(t);
 if(t>t_pat-.3&&t<T.c3-g){const q=ar(t,t_pat-.28,t_pat),b=ar(t,t_pat+.12,t_pat+.4),hx=lp(1080,PX+PS*(150+78+92),q*q)+b*260;yer(hx,PY-PS*176,1.6,0,()=>{sek('M20 -30H420V34H20Z','#4c8cc2');sek('M14 -36h34v76h-34Z','#dcecf8');el5(0,2,-Math.PI/2+.0,'#eab48c','acik',1.25)});vur(t,PX+PS*300,PY-PS*176,ar(t,t_pat,t_pat+.35));if(t>t_pat&&t<t_pat+.65)yer(700,430,bk(ar(t,t_pat,t_pat+.15)),-.1,()=>yaz('PAT!',0,0,120,'#ffd34e',{kw:.22}))}
 if(t>a_('u4',.7)&&t<t_kaz){const q=ar(t,a_('u4',.72),a_('u4',.95));yer(PX+PS*(150+140),PY-PS*200,bk(q)*(1-ar(t,t_kaz-.1,t_kaz)),q*2,()=>sek('M0 -52L10 -10L52 0L10 10L0 52L-10 10L-52 0L-10 -10Z','#fffbe0',INK,4))}
 if(t<t_atla||1){insanlar(t)}
 if(t>T.c1&&t<T.u2-g){for(let i=0;i<3;i++)yer(620+i*150,1010-(i%2)*50+Math.sin(t*4+i)*10,bk(ar(t,T.c1+.1+i*.15,T.c1+.35+i*.15)),(i-1)*.2,()=>yaz('?',0,0,110,'#ffd34e',{kw:.2}))}
 masa();masaUst();atlayan(t);c.restore();
 const v=c.createRadialGradient(540,900,640,540,960,1250);v.addColorStop(0,'rgba(20,8,20,0)');v.addColorStop(1,'rgba(20,8,20,.5)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
 mercek(t);altyazi(t)}
let KS=1;const CV=document.getElementById('k');function boyut(k){KS=k;CV.width=1080*k;CV.height=1920*k;c=CV.getContext('2d')}boyut(1);
const FILM={N:Math.round(SON*30),ciz,boyut,KAM,jpg:q=>CV.toDataURL('image/jpeg',q)};
