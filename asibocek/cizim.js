(()=>{
const B=n=>`<image href="bg.png" x="-420" y="-790" width="1920" height="3413"/>`;
const kar=(s,n=60)=>[...Array(n)].map((_,i)=>`<circle cx="${(R(i+s)*1700-310)}" cy="${R(i+s+70)*1900}" r="${4+R(i+3)*8}" fill="#fff" opacity=".92"/>`).join('');
const pan=(id,y,h,z,cx,cy,g,ust)=>`<clipPath id="${id}"><rect x="24" y="${y}" width="1032" height="${h}" rx="22"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${540-cx*z} ${y+h/2-cy*z}) scale(${z})">${g}</g>${ust||''}</g><rect x="24" y="${y}" width="1032" height="${h}" rx="22" fill="none" stroke="#0c0608" stroke-width="13"/>`;
const tit=(x,y,k)=>[0,1,2].map(i=>S(`M${x+k*i*26} ${y-60}q${k*22} 20 0 40t0 40t0 40`,'#bfe6ff',9,`opacity="${1-i*.25}"`)).join('');
const nefes=(x,y,s)=>`<g fill="#fff" opacity=".75"><ellipse cx="${x}" cy="${y}" rx="${40*s}" ry="${24*s}"/><ellipse cx="${x+50*s}" cy="${y-16*s}" rx="${32*s}" ry="${20*s}"/><ellipse cx="${x+92*s}" cy="${y-34*s}" rx="${20*s}" ry="${13*s}"/></g>`;
const p1=B()+kar(1)+fakir({x:540,y:1640,s:.95,f:7,tilt:-4,lx:0,ly:4,el:{l:[56,-262],r:[-56,-300]}})+tit(330,1270,-1)+tit(750,1270,1)+tit(385,1500,-1)+tit(700,1500,1)+nefes(640,1190,1)+kar(200,26);
const p2=B()+kar(9,40)+zorba({x:215,y:1650,s:.82,f:4,durum:'keyif',tilt:-14,lx:14,el:{l:[-120,-220],r:[210,-330]}})+zorba({x:865,y:1650,s:.82,flip:1,f:20,durum:'keyif',tilt:-14,lx:14,el:{l:[-120,-220],r:[210,-330]}})+pamuk(400,1330,9,16)+pamuk(690,1330,9,16)+fakir({x:540,y:1650,s:.86,f:7,yR:1,yL:1,lx:0,ly:-4,el:{l:[-190,-440],r:[190,-440]}})+pamuk(540,1300,16,16);
let c='';const X=540,Y=1330;
c+=yildiz(X,Y,520,17,'#ffcf3a',.15)+yildiz(X,Y,430,15,'#ff8a3a',.35);
c+=zorba({x:215,y:1400,s:.72,f:3,durum:'keyif',tilt:-18,lx:14})+zorba({x:865,y:1400,s:.72,flip:1,f:9,durum:'keyif',tilt:-18,lx:14});
c+=`<g transform="translate(560 1500) rotate(8)">${fakir({x:0,y:0,s:.74,f:9,yR:1,yL:1,lx:-10,ly:-6,tilt:0,el:{l:[-210,-520],r:[210,-500]}})}</g>`;
for(let i=0;i<26;i++){const a=i/26*6.283,q=1+R(i)*.14;c+=`<circle cx="${X+Math.cos(a)*350*q}" cy="${Y+120+Math.sin(a)*165*q}" r="${84+R(i+4)*36}" fill="#efe6d8" stroke="${I}" stroke-width="9"/>`}
c+=`<ellipse cx="${X}" cy="${Y+130}" rx="385" ry="185" fill="#efe6d8"/>`;for(let i=0;i<7;i++)c+=S(`M${X-300+i*92} ${Y+90+R(i)*110}q34 -44 68 -6`,'#c2b4a0',9);
const yum=(x,y,r,col)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-32 150L-26 30H26L32 150Z',col,9)}${P('M-46 30Q-60 -40 -30 -50H34Q60 -40 46 30Q0 50 -46 30Z','#7a4424',9)}${S('M-16 -48V-14M8 -50V-14M30 -46V-14','#3a1c0c',6)}</g>`;
c+=yum(205,1375,-38,'#2a2230')+yum(880,1370,36,'#2a2230')+yum(420,1390,-10,'#2a2230');
c+=`<g transform="translate(745 1440) rotate(48)">${P('M-24 120V0Q-30 -30 0 -34H70Q96 -30 88 0H24V120Z','#3a2a22',8)}</g>`;
c+=[[250,1130,34],[850,1120,40],[540,1010,30],[130,1290,26],[960,1270,28]].map(([x,y,r],i)=>yildiz(x,y,r,5,'#fff6b0',i)).join('')+pamuk(540,1300,14,18);
const p3=B()+c+kar(30,26);
const kut=(s,x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="70" rx="10" fill="#fff4cf" stroke="#0c0608" stroke-width="8"/><text x="${x+w/2}" y="${y+49}" text-anchor="middle" font-family="DejaVu Sans" font-weight="900" font-size="38" fill="#1a1014">${s}</text>`;
document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#f6efe0"/>
${pan('q1',24,608,.69,540,1255,p1,txt('TİR',205,190,120,'#aee4ff',-9)+txt('TİR',870,280,120,'#aee4ff',8)+txt('TİR…',215,440,104,'#aee4ff',6))}
${pan('q2',656,608,.72,540,1275,p2,txt('CAAART!',540,1180,118,'#ffd23a',-3))}
${pan('q3',1288,608,.74,540,1235,p3,txt('PAT!',185,1600,112,'#ff3b24',-12)+txt('KÜT!',890,1590,112,'#ff3b24',10)+txt('ÇAT!',540,1820,100,'#ffd23a',-3))}
</svg>`;
})()
