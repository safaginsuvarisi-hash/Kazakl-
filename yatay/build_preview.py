import base64
js=open('core.js').read()+'\n'+open('props.js').read()+'\n'+open('tim.js').read()+'\n'+open('shots.js').read()
font=base64.b64encode(open('Anton.ttf','rb').read()).decode()
aud=base64.b64encode(open('mix.m4a','rb').read()).decode()
html=f'''<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Önizleme — Belagatli Köylü (yatay)</title>
<style>@font-face{{font-family:Anton;src:url(data:font/ttf;base64,{font})}}
html,body{{margin:0;height:100%;background:#111;color:#eee;font-family:system-ui,sans-serif;overflow:hidden}}
#wrap{{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:10px}}
canvas{{width:min(96vw,calc((100vh - 80px)*16/9));aspect-ratio:16/9;background:#000;border-radius:10px;box-shadow:0 0 40px #000}}
#bar{{display:flex;align-items:center;gap:10px;width:min(92vw,900px)}}
button{{background:#f3d27a;color:#1a0c04;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:15px}}
input[type=range]{{flex:1;accent-color:#f3d27a}} #tm{{font-variant-numeric:tabular-nums;font-size:13px;min-width:84px;text-align:right}}
#ov{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}}
#ov span{{background:rgba(0,0,0,.6);padding:18px 26px;border-radius:50px;font-size:22px}}</style></head><body>
<div id="wrap"><canvas id="c" width="1920" height="1080"></canvas>
<div id="bar"><button id="pl">▶ Oynat</button><input id="sk" type="range" min="0" max="1000" value="0"><span id="tm">0:00 / 5:30</span><button id="q" title="Takılırsa hızlı moda geç">HD</button></div></div>
<div id="ov"><span id="ovt">▶ Oynatmak için dokun</span></div>
<audio id="au" preload="auto" src="data:audio/mp4;base64,{aud}"></audio>
<script>{js}
const cv=document.getElementById('c'),G=cv.getContext('2d'),au=document.getElementById('au'),pl=document.getElementById('pl'),sk=document.getElementById('sk'),tm=document.getElementById('tm'),qb=document.getElementById('q'),ov=document.getElementById('ov');
let hd=true,dts=[],last=0,drag=false;
function setQ(h){{hd=h;cv.width=h?1920:960;cv.height=h?1080:540;qb.textContent=h?'HD':'Hızlı';draw(au.currentTime);}}
qb.onclick=()=>setQ(!hd);
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function draw(t){{G.setTransform(hd?1:0.5,0,0,hd?1:0.5,0,0);renderAt(G,Math.min(t,END-0.01));tm.textContent=fmt(t)+' / '+fmt(END);if(!drag)sk.value=t/END*1000;}}
function loop(now){{if(!au.paused){{const a=performance.now();draw(au.currentTime);const d=performance.now()-a;dts.push(d);if(dts.length>40)dts.shift();if(hd&&dts.length==40&&dts.reduce((x,y)=>x+y)/40>45){{setQ(false);dts=[];}}}}requestAnimationFrame(loop);}}
function toggle(){{if(au.paused){{if(au.currentTime>=END-0.05)au.currentTime=0;au.play();}}else au.pause();}}
au.onplay=()=>{{pl.textContent='❚❚ Durdur';ov.style.display='none';}};au.onpause=()=>{{pl.textContent='▶ Oynat';}};au.onended=()=>{{pl.textContent='↺ Tekrar';}};
pl.onclick=toggle;cv.onclick=toggle;document.body.addEventListener('keydown',e=>{{if(e.code==='Space'){{e.preventDefault();toggle();}}}});
sk.oninput=()=>{{drag=true;au.currentTime=sk.value/1000*END;draw(au.currentTime);}};sk.onchange=()=>{{drag=false;}};
document.fonts.load('96px Anton').then(()=>{{draw(0.6);requestAnimationFrame(loop);}});
</script></body></html>'''
open('Belagatli_Koylu_yatay_onizleme.html','w').write(html)
print(len(html)//1024,'KB')
