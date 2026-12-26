// Bölüm 6: teyze (yazmalı), amca (bilmiş, gözlüklü), kurban (yerde yatan)
const cT={wing:['#4a9a7a','#1f4a3a'],belly:['#f0d0a8','#c09a70'],head:['#e0b488','#b08058'],pro:['#f4cca0','#c08e62','#6e4828'],limb:'#96683e',shine:'#fff0d0'};
const cB={wing:['#a88a5a','#54401f'],belly:['#ecd8b0','#b89c70'],head:['#d8b080','#a87c50'],pro:['#ecc898','#b88a58','#6a4824'],limb:'#8a6236',shine:'#fff0c8'};
const cK={wing:['#e8b030','#8a5a10'],belly:['#f0c898','#c08c5c'],head:['#dca070','#ac7044'],pro:['#f0ba88','#bc8050','#6c4020'],limb:'#905a30',shine:'#ffe8c0'};
const teyze=o=>{const f=o.f,m=o.m||0,r=o.ruh;return roach({c:cT,w:.94,...o,antB:antN(f,'#6e4828'),
 shoe:k=>P(`M${k*24} 6L${k*26} -26Q${k*62} -38 ${k*90} -22Q${k*120} -14 ${k*120} 6Z`,'#3a2a5a',7),
 cloth:()=>{let s=P('M-86 -428C-160 -396 -176 -230 -172 -74Q0 -30 172 -74C176 -230 160 -396 86 -428Z','#7a3a8a',8);for(let i=0;i<17;i++){const x=-130+(i*67)%262,y=-370+Math.floor(i/3.4)*62+(i%2)*14;s+=[0,1,2,3,4].map(q=>`<circle cx="${x+Math.cos(q*1.257)*9}" cy="${y+Math.sin(q*1.257)*9}" r="7" fill="${i%2?'#ffd23a':'#ff9ac0'}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`}return s+P('M-96 -430Q0 -330 96 -430L70 -352L0 -318L-70 -352Z','#f4f0e8',6)},
 face:u=>{const E={lx:o.lx||0,ly:o.ly||0,r:r==='ciglik'?12:22,iris:'#5a3a1a',lid:r?0:.15,lc:'#b08058'};return eye(u,-54,-552,44,r==='ciglik'?50:44,E)+eye(u,54,-552,44,r==='ciglik'?50:44,E)+`<circle cx="-100" cy="-492" r="22" fill="#ff7a6a" opacity=".55"/><circle cx="100" cy="-492" r="22" fill="#ff7a6a" opacity=".55"/>`+kas(r)+agiz(m,r)},
 hat:P('M-168 -470C-206 -690 -90 -752 0 -752C90 -752 206 -690 168 -470C160 -440 140 -424 120 -420C160 -500 150 -640 0 -652C-150 -640 -160 -500 -120 -420C-140 -424 -160 -440 -168 -470Z','#f4f0e8',8)+[...Array(13)].map((_,i)=>{const a=Math.PI*(1.12-i/12*1.24),x=Math.cos(a)*158,y=-562-Math.sin(a)*146;return `<circle cx="${x}" cy="${y}" r="13" fill="${['#e84a6a','#3a9ad0','#ffc83a'][i%3]}" stroke="${I}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`}).join(''),
 arms:kisiKol(o,'#7a3a8a','#d09ae0','#e0b488',25)})};
const amca=o=>{const f=o.f,m=o.m||0;return roach({c:cB,w:.92,...o,antB:antN(f+9,'#6a4824'),
 cloth:()=>P('M-86 -428C-152 -400 -158 -240 -128 -92Q0 -56 128 -92C158 -240 152 -400 86 -428Z','#f4f0e4',8)+P('M-78 -424C-128 -396 -136 -250 -114 -104Q0 -70 114 -104C136 -250 128 -396 78 -424L0 -286Z','#2f6a4a',7)+[0,1,2].map(i=>S(`M-110 ${-250+i*50}l28 20l28 -20l28 20l26 -20l26 20l28 -20l28 20l28 -20`,'#e8c84a',5)).join('')+P('M-14 -396H14L22 -300L0 -276L-22 -300Z','#a82a2a',5),
 face:u=>{const E={lx:o.lx||0,ly:o.ly||0,r:18,iris:'#4a4a2a',lid:.38,lc:'#a87c50'};return eye(u,-54,-552,38,38,E)+eye(u,54,-552,38,38,E)+`<g fill="rgba(200,235,255,.22)" stroke="${I}" stroke-width="8"><circle cx="-56" cy="-552" r="54"/><circle cx="56" cy="-552" r="54"/></g>`+S('M-6 -558q6 -8 12 0',I,8)+S('M-100 -622Q-60 -636 -24 -618M100 -650Q60 -664 24 -640',I,13)+agiz(m)+`<g transform="translate(0 ${-m*6})">${P('M0 -492C-22 -500 -54 -494 -70 -472C-44 -470 -20 -468 0 -474C20 -468 44 -470 70 -472C54 -494 22 -500 0 -492Z','#6a6258',5)}</g>`},
 hat:S('M-132 -640Q-150 -600 -148 -566M132 -640Q150 -600 148 -566','#8a8278',22)+S('M-60 -690Q0 -728 70 -684M-40 -700Q10 -742 84 -696','#8a8278',8),
 arms:kisiKol(o,'#f4f0e4','#fff','#d8b080',24)})};
const kurban=o=>{const f=o.f,m=o.m||0,r=o.ruh;return roach({c:cK,w:.86,...o,antB:antN(f+30,'#6c4020'),
 shoe:k=>P(`M${k*24} 6L${k*26} -34Q${k*62} -46 ${k*90} -30Q${k*130} -22 ${k*130} 6Z`,'#e84a3a',7)+S(`M${k*50} -26l${k*20} 10M${k*70} -30l${k*20} 10`,'#fff',6),
 cloth:()=>P('M-86 -428C-150 -402 -156 -240 -126 -90Q0 -54 126 -90C156 -240 150 -402 86 -428Z','#fff',8)+[0,1,2,3].map(i=>S(`M${-132+(i<1?14:0)} ${-370+i*62}Q0 ${-340+i*62} ${132-(i<1?14:0)} ${-370+i*62}`,'#2a6ad8',24)).join('')+S('M-126 -150Q0 -118 126 -150','#2a6ad8',20),
 face:u=>{const E={lx:o.lx||0,ly:o.ly||0,r:21,iris:'#3a6a2a',lc:'#ac7044',lid:.1};const kap=x=>S(`M${x-40} -548Q${x} -518 ${x+40} -548`,I,11),carp=x=>S(`M${x-26} -578l52 52M${x+26} -578l-52 52`,I,13);
  let s=r==='bayil'?carp(-54)+carp(54):r==='numara'?kap(-54)+(o.ac?eye(u,54,-552,44,44*Math.max(.12,o.ac),E):kap(54)):eye(u,-54,-552,44,46,{...E,lid:0})+eye(u,54,-552,44,46,{...E,lid:0});
  if(o.iz)s+=`<g transform="translate(-96 -486) rotate(-14)" fill="#d8402e" opacity=".9"><ellipse cy="10" rx="25" ry="21"/>${[-18,-6,6,18].map((x,i)=>`<rect x="${x-5}" y="${-36+Math.abs(i-1.5)*4}" width="10" height="40" rx="5"/>`).join('')}</g>`;
  if(r==='bayil'||(r==='numara'&&!o.ac))s+=P('M-30 -462Q0 -474 30 -462Q30 -442 0 -440Q-30 -442 -30 -462Z','#5a1018',6)+P('M2 -452Q-4 -404 20 -398Q42 -404 34 -454Z','#e85a6a',6)+S('M18 -448V-418','#a82a3a',4);
  else s+=agiz(m,r==='sirit'&&m<.1?'gul':'');
  return s+kas(r==='sok'?'korku':r==='sirit'?'korku':'')},
 hat:P('M-140 -628C-156 -720 -84 -752 0 -752C84 -752 156 -720 140 -628C100 -656 -100 -656 -140 -628Z','#e84a3a',8)+P('M-60 -652Q0 -704 60 -652Q0 -664 -60 -652Z','#dca070',6)+S('M-96 -702C-70 -724 -36 -732 -8 -732','#ff9a8a',8),
 arms:kisiKol(o,'#fff','#c8d8f8','#dca070',23)})};
// telefonla çeken seyirci
const cekenEl=(x,y,s,f,i)=>{const jy=Math.sin(f*.12+i)*4;return tel(x,y-392*s+jy,s*1.35,(i%2?5:-5))+el(x-52*s,y-372*s+jy,19*s,'#e0b890')+el(x+52*s,y-372*s+jy,19*s,'#e0b890',180)+(Math.floor(f/7+i*2.3)%9===0?yildiz(x-30*s,y-450*s+jy,54*s,4,'#fff',.4):'')};
