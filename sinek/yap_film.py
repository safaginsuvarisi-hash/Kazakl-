s=open('../domuz2/film.js').read()
yard=s[:s.index("const SAHNE=[")];son=s[s.index("// iki kelimelik altyazı"):]
def r(x,a,b):
    assert a in x,a
    return x.replace(a,b)
i=yard.index("const AD=[");j=yard.index("const G={};");yard=yard[:i]+"""const AD='hayalet zirh kas1 kas2 tam hal_uc h_yok h_var0 h_var1 h_var2 y_kor y_goz y_ocel g_goz f_yok f_var p_yok p_ust p_em terlik parmak plakaA plakaTavan plakaY plakaP plakaF plakaH'.split(' ');for(let i=0;i<8;i++)AD.push('kas_uc'+i,'yarim_uc'+i,'tam_uc'+i,'tam_yur'+i);
"""+yard[j:]
i=yard.index("function hazirla");j=yard.index("Promise.all");yard=yard[:i]+"""function hazirla(a,m){if(!/^(hayalet|zirh|kas|tam|[hyfp]_)/.test(a))return m;const k=document.createElement('canvas');k.width=m.width;k.height=m.height;const q=k.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='destination-in';if(/^(hayalet|zirh|kas|tam)/.test(a)){let g=q.createLinearGradient(0,k.height*.88,0,k.height);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,k.width,k.height);g=q.createLinearGradient(0,0,k.width,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.022,'#000');g.addColorStop(.955,'#000');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,k.width,k.height)}return k}
"""+yard[j:]
i=yard.index("const YA=");j=yard.index("function par(");yard=yard[:i]+"""const YA=1215;const kutu=a=>/^([hyfpg]_|parmak)/.test(a)?[0,0,1080,1920]:a==='terlik'?[0,420,1080,1080]:[0,307.2,1080,1190.4];
"""+yard[j:]
i=yard.index("const pA=");j=yard.index("const F='\"Poppins");yard=yard[:i]+"""const pA=(x=0,a='plakaA')=>c.drawImage(G[a],-216+x,-384,1512,2688),pB=(a,x=0,y=0)=>c.drawImage(G[a],-162+x,-288+y,1404,2496);
"""+yard[j:]
i=yard.index("// toprağın altını");j=yard.index("// kamera");yard=yard[:i]+yard[j:]
i=yard.index("const yur=");yard=yard[:i]+"const tg=.1,bas=k=>T[k]-tg;\n"
sah=open('sahneler.js').read()
son=son.replace("k==='k16'","k==='k20'")
son=son.replace('t<1?0:Math.max','true?0:Math.max').replace('SAHNE.length-1][0])/.5','SAHNE.length-2][0])/.5').replace('t>=SAHNE[SAHNE.length-1][0]&&f2','t>=SAHNE[SAHNE.length-2][0]&&f2')
i=son.index("const VUR=");j=son.index("const ALT=");son=son[:i]+"const VUR=new Set('milimetrelik uçacak, tavanda kemik dışına zırh iki takım güçlü kas bağlamıyorsun! titretiyor, çırpıyor. yüz elli dengesi topuz jiroskop terlik dört bin mercek ağır çekimde üç küçük yapışkan tüylü yastıklar tat ayağına tadıyor! sünger sulandırıp emiyor. tırnağından sen'.split(' '));\n"+son[j:]
open('film.js','w').write(yard+sah+son)
