// Arpa Short — dikey 1080x1920
const S = [];
const add = (t0, f, x = 0.2) => S.push([t0, f, x]);
const P = (lt, d) => ease(lt / d);
const K = (g, x, y, s, o = {}) => fig(g, x, y, s, 'koylu', { blink: blinkAt(o.t || 0, 1), ...o });
const NM = (g, x, y, s, o = {}) => fig(g, x, y, s, 'nemti', { blink: blinkAt(o.t || 0, 5), ...o });
const walkK = t => t * 6.2;
function hookText(g, l1, l2, a, y = 330) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.fillStyle = '#b8231a'; g.save(); g.translate(W / 2, y - 95); g.rotate(-0.03); g.fillRect(-380, -58, 760, 116); g.restore();
  g.font = '92px Anton'; g.lineWidth = 12; g.strokeStyle = '#1a0c04'; g.strokeText(l1, W / 2, y - 95); g.fillStyle = '#fff5dc'; g.fillText(l1, W / 2, y - 95);
  g.font = '150px Anton'; g.lineWidth = 20; g.strokeText(l2, W / 2, y + 50); g.fillStyle = '#f3d27a'; g.fillText(l2, W / 2, y + 50); g.restore(); }
const barleyB = (g, t, y = 1560, seed = 7) => { g.save(); barley(g, -100, W + 100, y, t, seed); g.restore(); };
const pathScene = (g, t, camX, o = {}) => { nile(g, camX, t); if (o.estate) estate(g, o.ex ?? 900, 1250, 0.8); if (o.cloth != null) cloth(g, o.cx ?? 560, o.cloth); };

// 1 kanca: eşek arpayı koparır
add(0, (g, lt, d, t) => { const p = ease(lt / 0.8); g.save(); cam(g, 640, 1380, 2.5); nile(g, 900, t); donkey(g, 420, 1560, 0.5, { load: 1, headDown: 0.4 + p * 0.5, chew: lt > 0.8, t, stalk: lt > 0.8 ? clamp(1 - (lt - 0.8) / 1.4) : 0 }); g.restore(); barleyB(g, t, 1450, 9); hookText(g, 'BİR AĞIZ ARPA', 'HER ŞEYİ', ease(lt / 0.15)); }, 0);
// 2 yolculuk
add(T[2], (g, lt, d, t) => { const camX = lt * 95, ph = walkK(t); g.save(); cam(g, 540, 1260, 1.15); nile(g, camX, t); donkey(g, 330, 1478, 0.42, { load: 1, walk: ph + 2, t }); donkey(g, -60, 1478, 0.42, { load: 1, walk: ph + 0.7, t }); K(g, 760, 1492, 0.62, { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], t }); dust(g, 720, 1480, t, 0.5, 1); g.restore(); g.save(); g.translate(-((camX * 1.25) % 600), 0); barley(g, -200, W + 700, 1560, t, 4); g.restore(); title(g, 'MISIR · M.Ö. 2000', t, 0.2, d, W / 2, 230, 58); });
// 3 kumaş serilir
add(T[3], (g, lt, d, t) => { const p = clamp((lt - 0.4) / (d - 0.6)); g.save(); cam(g, 640, 1250, 1.15); pathScene(g, t, 900, { estate: 1, ex: 1100, cloth: ease(p), cx: 470 }); NM(g, 820, 1440, 0.6, { dir: -1, expr: 'smirk', armF: [1.3, 0.1], armB: [0.3, 0.5], lean: 0.2 * (1 - p), t }); g.restore(); barleyB(g, t, 1600); title(g, 'AÇGÖZLÜ NEMTİNAHT', t, 0.2, d, W / 2, 230, 58); });
// 4 "Elbiselerime basma!"
add(T[4], (g, lt, d, t) => { g.save(); cam(g, 800, 1000, 2.4); pathScene(g, t, 900, { estate: 1, ex: 1100, cloth: 1, cx: 470 }); NM(g, 820, 1440, 0.6, { dir: -1, expr: 'angry', talk: speaking(4, t) ? talkAt(t, 14) : 0, armF: [1.65, -0.1], handF: 'point', t }); g.restore(); }, 0);
// 5 tarlaya kayar, eşek arpa koparır
add(T[5], (g, lt, d, t) => { const half = d * 0.5; if (lt < half) { const q = ease(lt / half); g.save(); cam(g, 560, 1280, 1.15); pathScene(g, t, 900, { estate: 1, ex: 1100, cloth: 1, cx: 470 }); NM(g, 820, 1440, 0.6, { dir: -1, expr: 'smirk', armF: [0.1, 1.9], armB: [0.1, 1.9], t }); donkey(g, lerp(-100, 0, q), lerp(1484, 1550, q), 0.42, { load: 1, walk: walkK(t) + 2, t }); K(g, lerp(330, 400, q), lerp(1490, 1570, q), 0.62, { walk: walkK(t), armF: [0.6, 0.9], expr: 'sad', t }); g.restore(); barleyB(g, t, 1660); }
  else { const l2 = lt - half, p = ease(l2 / 0.6); g.save(); cam(g, 640, 1380, 2.5); nile(g, 900, t); donkey(g, 420, 1560, 0.5, { load: 1, headDown: p * 0.9, chew: l2 > 0.6, t, stalk: l2 > 0.6 ? clamp(1 - (l2 - 0.6) / 1.2) : 0 }); g.restore(); barleyB(g, t, 1450, 9); } });
// 6 "Eşeğin arpamı yedi!"
add(T[6], (g, lt, d, t) => { const p = eo(lt / 0.35); g.save(); cam(g, 760, 1020, lerp(2.2, 2.5, p)); pathScene(g, t, 900, { estate: 1, ex: 1100, cloth: 1, cx: 470 }); NM(g, 820, 1440, 0.6, { dir: -1, expr: 'angry', talk: speaking(6, t) ? talkAt(t, 14) : 0, armF: [1.6, -0.2], handF: 'point', t }); g.restore(); mult(g, 'rgba(220,110,90,1)', 0.3 * (1 - lt / d) + 0.12); }, 0);
// 7 dayak + el koyma
add(T[7], (g, lt, d, t) => { const hit = lt > 0.5 && lt < 1.0, drive = clamp((lt - 1.0) / (d - 1.0)), ph = t * 6; g.save(); cam(g, 640, 1260, 1.2); pathScene(g, t, 900, { estate: 1, ex: 1100 });
  donkey(g, lerp(560, 1250, drive), 1440, 0.36, { load: 1, walk: drive > 0 ? ph + 2 : null, t, rope: 1 }); fig(g, lerp(880, 1500, drive), 1450, 0.52, 'adam', { walk: drive > 0 ? ph : null, armB: [-0.9, 0.3] });
  K(g, 260, 1560, 0.62, { sit: lt > 0.7 ? 'kneel' : null, armF: lt < 0.5 ? [1.0, 0.6] : [2.6, 0.9], armB: [2.3, 0.9], expr: 'sad', t }); NM(g, 700, 1560, 0.62, { dir: -1, expr: 'angry', armF: [lt < 0.5 ? 2.8 : lt < 0.8 ? 1.6 : 2.6, 0], hold: stick(0.2), armB: [0.3, 0.5], t }); dust(g, 280, 1550, t, hit ? 1.4 : 0.3, 9); g.restore();
  if (hit) { g.save(); g.fillStyle = `rgba(255,240,220,${0.6 * (1 - (lt - 0.5) / 0.5)})`; g.fillRect(0, 0, W, H); g.restore(); } barleyB(g, t, 1640); });
// 8 hikâyenin başı
add(T[8], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -500, -200, 2800, WH * 1.1); mult(g, 'rgba(200,150,140,1)', 0.45); g.save(); cam(g, 540, 820, lerp(1.0, 1.08, p)); K(g, 500, 3420, 2.9, { noShadow: 1, expr: 'det', lookX: lerp(0, 1.5, ease(lt / 0.8)), t }); g.restore(); motes(g, t, 30);
  const a = ease((lt - 1.4) / 0.4); if (a > 0) { g.save(); g.fillStyle = `rgba(8,4,2,${0.7 * a})`; g.fillRect(0, 0, W, H); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '96px Anton'; g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = '#1a0c04'; g.strokeText('DOKUZ KEZ', W / 2, 820); g.fillStyle = '#f3d27a'; g.fillText('DOKUZ KEZ', W / 2, 820); g.strokeText('ADALET İSTEDİ…', W / 2, 940); g.fillText('ADALET İSTEDİ…', W / 2, 940); g.font = '54px Anton'; g.fillStyle = '#fff5dc'; g.fillText('TAMAMI ▼ İLGİLİ VİDEODA', W / 2, 1080); g.restore(); } });

// ---- altyazı (dikey) ----
const CH = [];
for (const s of TIM) { const w = s.w; const n = Math.ceil(w.length / 3), per = Math.ceil(w.length / n); for (let j = 0; j < w.length; j += per) { const part = w.slice(j, j + per); CH.push({ a: part[0][1], b: (j + per >= w.length ? s.b + 0.12 : w[j + per][1]), w: part, q: s.q }); } }
function subs(g, t) {
  const c = CH.find(c => t >= c.a && t < c.b); if (!c) return;
  const pop = 1 + 0.08 * (1 - eo((t - c.a) / 0.12));
  g.save(); g.translate(W / 2, 1480); g.scale(pop, pop); g.font = '96px Anton'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const words = c.w.map(x => x[0].replace(/[“”"]/g, '').toLocaleUpperCase('tr-TR'));
  const sp = 24, ws = words.map(w => g.measureText(w).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  if (tw > 980) { const f = 980 / tw; g.scale(f, f); }
  let x = -tw / 2;
  for (let i = 0; i < words.length; i++) { const on = t >= c.w[i][1] - 0.02; g.lineWidth = 18; g.strokeStyle = '#120804'; g.strokeText(words[i], x, 0); g.fillStyle = on ? (c.q ? '#ffe9a8' : '#ffd23f') : '#ffffff'; g.fillText(words[i], x, 0); x += ws[i] + sp; }
  g.restore();
}
const AUX = mkC(W, H), ax = AUX.getContext('2d');
S.sort((a, b) => a[0] - b[0]);
function shotAt(t) { let i = 0; while (i + 1 < S.length && S[i + 1][0] <= t) i++; return i; }
function drawShot(g, i, t) { const [t0, f] = S[i], t1 = i + 1 < S.length ? S[i + 1][0] : END; g.save(); f(g, t - t0, t1 - t0, t); g.restore(); }
function renderAt(g, t) {
  const i = shotAt(t), [t0, , x] = S[i];
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  drawShot(g, i, t);
  if (i > 0 && x > 0 && t - t0 < x) { ax.save(); ax.fillStyle = '#000'; ax.fillRect(0, 0, W, H); drawShot(ax, i - 1, t); ax.restore(); g.globalAlpha = 1 - (t - t0) / x; g.drawImage(AUX, 0, 0); g.globalAlpha = 1; }
  post(g, t, 1);
  if (t < T[8] + 1.4) subs(g, t);
  g.restore();
}
