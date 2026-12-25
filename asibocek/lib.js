const I='#1c0f14';let uid=0;const R=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const lg=(id,a,b,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const P=(d,f,w=7,x='')=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const S=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
// incelen anten
function ant(p,w0,w1,col){const N=36,L=[],Q=[];const B=t=>{const u=1-t;return [0,1].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k])};for(let i=0;i<=N;i++){const t=i/N,a=B(t),b=B(Math.min(1,t+.01)),c=B(Math.max(0,t-.01));let dx=b[0]-c[0],dy=b[1]-c[1],m=Math.hypot(dx,dy);const w=w0+(w1-w0)*t;L.push([a[0]-dy/m*w,a[1]+dx/m*w]);Q.unshift([a[0]+dy/m*w,a[1]-dx/m*w]);}let s=P('M'+L.concat(Q).map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z',col,5);for(let i=3;i<N;i+=3){const a=L[i],b=Q[N-i];s+=S(`M${a}L${b}`,'rgba(0,0,0,.35)',2.5)}return s;}
// boğumlu kol: omuz, dirsek, el
function limb(a,b,c,w,col,hi,o={}){const seg=(p,q,w0,w1,f)=>{const an=Math.atan2(q[1]-p[1],q[0]-p[0]),nx=-Math.sin(an),ny=Math.cos(an);const mx=(p[0]+q[0])/2+nx*w0*.25,my=(p[1]+q[1])/2+ny*w0*.25;return P(`M${p[0]+nx*w0} ${p[1]+ny*w0}Q${mx+nx*w0} ${my+ny*w0} ${q[0]+nx*w1} ${q[1]+ny*w1}A${w1} ${w1} 0 0 0 ${q[0]-nx*w1} ${q[1]-ny*w1}Q${mx-nx*w0*1.3} ${my-ny*w0*1.3} ${p[0]-nx*w0} ${p[1]-ny*w0}A${w0} ${w0} 0 0 0 ${p[0]+nx*w0} ${p[1]+ny*w0}Z`,f)+S(`M${p[0]+(q[0]-p[0])*.15-nx*w0*.45} ${p[1]+(q[1]-p[1])*.15-ny*w0*.45}L${p[0]+(q[0]-p[0])*.75-nx*w1*.45} ${p[1]+(q[1]-p[1])*.75-ny*w1*.45}`,hi,w0*.28,'opacity=".6"')};
 let s='';if(!o.nospike)for(let i=1;i<4;i++){const t=i/4,x=b[0]+(c[0]-b[0])*t,y=b[1]+(c[1]-b[1])*t,an=Math.atan2(c[1]-b[1],c[0]-b[0])+ (o.sp||1)*1.9;s+=P(`M${x-6} ${y}L${x+Math.cos(an)*w*1.9} ${y+Math.sin(an)*w*1.9}L${x+8} ${y+4}Z`,col,4)}
 return s+seg(b,c,w*.8,w*.55,col)+seg(a,b,w,w*.85,col);}
function el(x,y,r,col,rot=0,fist=1){let s=`<g transform="translate(${x} ${y}) rotate(${rot})">`;s+=P(`M${-r} ${-r*.5}Q${-r*.9} ${-r*1.1} 0 ${-r}Q${r*1.1} ${-r} ${r} 0Q${r} ${r} 0 ${r*.95}Q${-r*1.1} ${r*.9} ${-r} ${-r*.5}Z`,col,6);if(fist)for(let i=0;i<3;i++)s+=P(`M${r*.1} ${-r*.75+i*r*.55}h${r*.75}a${r*.25} ${r*.25} 0 0 1 0 ${r*.5}h${-r*.75}Z`,col,4.5);return s+'</g>';}
function roach(o){const u='g'+(uid++);let d='',s='';const c=o.c;
 d+=lg(u+'w',c.wing[0],c.wing[1])+lg(u+'b',c.belly[0],c.belly[1])+lg(u+'h',c.head[0],c.head[1])+`<radialGradient id="${u}p" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="${c.pro[0]}"/><stop offset=".65" stop-color="${c.pro[1]}"/><stop offset="1" stop-color="${c.pro[2]}"/></radialGradient>`;
 const W=o.w||1;
 s+=`<ellipse cx="0" cy="4" rx="${190*W}" ry="24" fill="#000" opacity=".38"/>`;
 s+=o.back||'';
 // kanat kabukları (arkada)
 for(const k of [-1,1])s+=P(`M0 -430C${k*90*W} -450 ${k*188*W} -380 ${k*184*W} -240C${k*180*W} -120 ${k*120*W} -52 ${k*52*W} -38Q${k*10} -60 0 -120Z`,`url(#${u}w)`,8)+S(`M${k*128*W} -372C${k*164*W} -300 ${k*160*W} -190 ${k*116*W} -112`,c.shine,9,'opacity=".55"')+S(`M${k*104*W} -350C${k*134*W} -280 ${k*132*W} -200 ${k*98*W} -130`,'rgba(0,0,0,.3)',4);
 // bacaklar
 for(const k of [-1,1])s+=limb([k*52*W,-92],[k*72*W,-54],[k*62*W,-24],19,c.limb,c.shine,{sp:-k,nospike:1})+(o.shoe?o.shoe(k,W):P(`M${k*30} 6Q${k*28} -30 ${k*66} -32Q${k*122} -28 ${k*128} 6Z`,c.limb,7));
 // karın
 const bp=`M0 -440C${96*W} -440 ${138*W} -360 ${134*W} -240C${130*W} -130 ${76*W} -70 0 -66C${-76*W} -70 ${-130*W} -130 ${-134*W} -240C${-138*W} -360 ${-96*W} -440 0 -440Z`;
 d+=`<clipPath id="${u}c"><path d="${bp}"/></clipPath>`;
 s+=P(bp,`url(#${u}b)`,8)+`<g clip-path="url(#${u}c)">`;for(let i=0;i<6;i++){const y=-352+i*52;s+=S(`M${-150*W} ${y-14}Q0 ${y+34} ${150*W} ${y-14}`,'rgba(60,20,16,.55)',6)+S(`M${-150*W} ${y-4}Q0 ${y+44} ${150*W} ${y-4}`,'rgba(255,240,210,.28)',6)}
 s+=`<path d="M${40*W} -450C${190*W} -420 ${180*W} -60 0 -50L${200*W} -30L${200*W} -450Z" fill="#2a0c1c" opacity=".26"/></g>`;
 s+=o.cloth?o.cloth(u,W):'';
 // baş kalkanı
 const Y=o.hy||0;s+=`<g transform="translate(0 ${Y}) rotate(${o.tilt||0} 0 -470)">`;
 s+=o.antB||'';
 s+=P('M0 -706C118 -706 196 -640 200 -556C202 -478 122 -432 0 -430C-122 -432 -202 -478 -200 -556C-196 -640 -118 -706 0 -706Z',`url(#${u}p)`,9)+S('M-150 -628C-116 -668 -70 -684 -20 -686',c.shine,13,'opacity=".75"')+S('M-168 -598L-172 -584',c.shine,12,'opacity=".75"');
 // yüz
 s+=P('M0 -662C96 -662 146 -608 146 -548C146 -482 88 -420 0 -412C-88 -420 -146 -482 -146 -548C-146 -608 -96 -662 0 -662Z',`url(#${u}h)`,7);
 d+=`<clipPath id="${u}f"><path d="M0 -662C96 -662 146 -608 146 -548C146 -482 88 -420 0 -412C-88 -420 -146 -482 -146 -548C-146 -608 -96 -662 0 -662Z"/></clipPath>`;
 s+=`<g clip-path="url(#${u}f)"><path d="M60 -680C120 -600 110 -470 -30 -405L170 -400L170 -680Z" fill="#2a0c1c" opacity=".2"/></g>`;
 s+=o.face(u);s+=(o.hat||'')+'</g>';s+=o.arms||'';
 return `<g transform="translate(${o.x} ${o.y}) scale(${o.s*(o.flip?-1:1)} ${o.s})"><defs>${d}</defs>${s}</g>`;}
function eye(u,x,y,rx,ry,o){const id=u+'e'+Math.round(x+500);return `<defs><clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff6e2"/><g clip-path="url(#${id})"><circle cx="${x+(o.lx||0)}" cy="${y+(o.ly||0)}" r="${o.r||20}" fill="${o.iris||'#7a3a12'}"/><circle cx="${x+(o.lx||0)}" cy="${y+(o.ly||0)}" r="${(o.r||20)*.58}" fill="#120808"/><circle cx="${x+(o.lx||0)-7}" cy="${y+(o.ly||0)-8}" r="${(o.r||20)*.3}" fill="#fff"/>${o.lid!=null?`<path d="M${x-rx-9} ${y-ry-30}H${x+rx+9}V${y-ry+ry*2*o.lid+(o.la||0)}L${x-rx-9} ${y-ry+ry*2*o.lid-(o.la||0)}Z" fill="${o.lc}" stroke="${I}" stroke-width="7"/>`:''}${o.low?`<path d="M${x-rx-9} ${y+ry+20}H${x+rx+9}V${y+ry-ry*2*o.low}Q${x} ${y+ry-ry*2*o.low-9} ${x-rx-9} ${y+ry-ry*2*o.low}Z" fill="${o.lc}" stroke="${I}" stroke-width="5"/>`:''}</g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${I}" stroke-width="7"/>`;}
const yama=(x,y,w,h,col,rot,kare)=>{let s=`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" fill="${col}" stroke="${I}" stroke-width="4"/>`;if(kare)for(let i=1;i<4;i++)s+=S(`M${-w/2+i*w/4} ${-h/2+3}V${h/2-3}M${-w/2+3} ${-h/2+i*h/4}H${w/2-3}`,'rgba(255,240,210,.35)',4);for(let i=0;i<4;i++){const q=(i+.5)/4;s+=S(`M${-w/2+w*q} ${-h/2-7}v14M${-w/2+w*q+2} ${h/2-7}v14M${-w/2-7} ${-h/2+h*q}h14M${w/2-7} ${-h/2+h*q}h14`,'#f1e4c4',3)}return s+'</g>'};
const cay=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${P('M-34 40H34L44 52H-44Z','#f4efe6',5)}${P('M-27 -58C-30 -30 -13 -22 -14 -6C-15 14 -28 20 -24 40H24C28 20 15 14 14 -6C13 -22 30 -30 27 -58Z','rgba(235,245,250,.5)',5)}<path d="M-24 -42C-24 -26 -10 -20 -10 -5C-11 13 -23 20 -20 36H20C23 20 11 13 10 -5C10 -20 24 -26 24 -42Z" fill="#b3300e"/><path d="M-17 -38C-15 -24 -5 -18 -5 -4" stroke="#ff9a55" stroke-width="6" fill="none" stroke-linecap="round"/>${S('M-8 -78C-20 -96 6 -106 -6 -128M12 -78C2 -94 26 -108 14 -126','rgba(255,255,255,.55)',6)}</g>`;
