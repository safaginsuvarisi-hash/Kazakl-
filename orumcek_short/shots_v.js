// Örümcek Ağı Short — dikey 1080x1920
const S = [];
const add = (t0, f, x = 0.15) => S.push([t0, f, x]);
const P = (lt, d) => ease(lt / d);
const F = (g, x, y, s, k, o = {}) => fig(g, x, y, s, k, { blink: blinkAt((o.t || 0) + x * 0.01, x), ...o });
const houseS = (g, ox, t, night) => { g.drawImage(houseBG().c, -ox, 0); g.fillStyle = '#5a4228'; g.fillRect(-3000, 1918, 9000, 2000); if (night) { g.save(); g.fillStyle = 'rgba(20,25,60,0.55)'; g.fillRect(-3000, -1000, 9000, 4000); g.restore(); } };
const agora = (g, ox) => { g.drawImage(agoraBG().c, -ox, 0); g.fillStyle = '#b09864'; g.fillRect(-3000, 1918, 9000, 2000); };
function closeV(g, bgc, key, kind, t, lt, d, o = {}) { g.drawImage(blurred(key, bgc, 14), o.ox ?? -900, -200, 2800, WH * 1.1); if (o.mul) mult(g, o.mul, o.mulA ?? 0.4); g.save(); cam(g, 540, 820, lerp(1.0, 1.08, P(lt, d))); F(g, o.x ?? 480, 3400, 2.85, kind, { noShadow: 1, t, ...o.f }); g.restore(); }
function hookText(g, l1, l2, a, y = 330) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.fillStyle = '#b8231a'; g.save(); g.translate(W / 2, y - 95); g.rotate(-0.03); g.fillRect(-400, -58, 800, 116); g.restore();
  g.font = '86px Anton'; g.lineWidth = 12; g.strokeStyle = '#1a0c04'; g.strokeText(l1, W / 2, y - 95); g.fillStyle = '#fff5dc'; g.fillText(l1, W / 2, y - 95);
  g.font = '140px Anton'; g.lineWidth = 20; g.strokeText(l2, W / 2, y + 50); g.fillStyle = '#f3d27a'; g.fillText(l2, W / 2, y + 50); g.restore(); }
const WEB = (g, lt, t, ev, o = {}) => webShot(g, lt, t, { cx: 540, cy: o.cy ?? 900, R: 1300, events: ev, ...o });

// 1 kanca: sinek takılır
add(0, (g, lt, d, t) => { WEB(g, lt, t, [{ type: 'fly', t0: 0.15, dur: 0.9, from: [-80, 560], to: [380, 820], s: 2.6, wheat: 1 }]); hookText(g, '2.600 YILLIK SÖZ', 'KANUN = AĞ', ease(lt / 0.12), 330); }, 0);
// 2 küçük sinekler
add(T[2], (g, lt, d, t) => { WEB(g, lt + 2, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [380, 820], to: [380, 820], s: 2.6, wheat: 1 }, { type: 'fly', t0: 2.0, dur: 0.6, from: [1160, 700], to: [720, 1050], s: 2.3 }, { type: 'fly', t0: 2.3, dur: 0.6, from: [-80, 1300], to: [300, 1180], s: 2.2 }]); });
// 3 böcek geçer
add(T[3], (g, lt, d, t) => { WEB(g, lt, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [380, 820], to: [380, 820], s: 2.6 }, { type: 'fly', t0: 0, dur: 0.01, from: [720, 1050], to: [720, 1050], s: 2.3 }, { type: 'beetle', t0: 0.2, dur: d - 0.1, from: [900, 2150], to: [400, -300], s: 2.3, hole: 260, c1: '#f6d36a', c2: '#2a8a5a' }]); });
// 4 Anakharsis -> Solon
add(T[4], (g, lt, d, t) => { if (lt < d * 0.55) closeV(g, agoraBG().c, 'agora', 'anak', t, lt, d * 0.55, { f: { expr: 'smirk', talk: 0.5 + 0.5 * Math.abs(Math.sin(t * 11)), headTilt: -0.1 } }); else closeV(g, houseBG().c, 'house', 'solonY', t, lt - d * 0.55, d * 0.45, { x: 600, f: { dir: -1, expr: 'det' } }); title(g, '2.600 YIL ÖNCE · ATİNA', t, 0.15, d, W / 2, 230, 56); });
// 5 Solon inanmadı: kanun yazıyor
add(T[5], (g, lt, d, t) => { g.save(); cam(g, 1150, 1320, 1.55); houseS(g, 0, t, true); table(g, 1100, 1640, 0.9); tablets(g, 1100, 1370, 0.9, 6); lamp(g, 900, 1365, 0.8, t); F(g, 1300, 1640, 0.62, 'solonY', { dir: -1, armF: [0.9, 1.0], expr: 'det', headTilt: 0.06 * Math.sin(t * 5), t }); g.restore(); });
// 6 zorba: Peisistratos ve sopalılar
add(T[6], (g, lt, d, t) => { const p = clamp((lt - 0.5) / 1.5); g.save(); cam(g, 1250, 1240, 1.25); agora(g, 300); F(g, 1200, 1530, 0.64, 'peis', { armF: [2.2, 0.3], talk: talkAt(t, 12), expr: 'smirk', t }); for (let i = 0; i < 3; i++) F(g, lerp(1800 + i * 120, 1380 + i * 110, ease(p)), 1530 + (i % 2) * 20, 0.6, 'sopali', { dir: -1, walk: p < 1 ? t * 6 + i : null, hold: club, t }); g.restore(); mult(g, 'rgba(200,110,100,1)', 0.3); title(g, 'PEİSİSTRATOS', t, 0.2, d, W / 2, 230, 64); });
// 7 ağ açılır: taçlı böcek
add(T[7], (g, lt, d, t) => { WEB(g, lt, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [300, 700], to: [300, 700], s: 2.3 }, { type: 'fly', t0: 0, dur: 0.01, from: [780, 1200], to: [780, 1200], s: 2.1 }, { type: 'beetle', t0: 0.0, dur: d * 0.95, from: [800, 2000], to: [300, -300], s: 3.3, crown: 1, c1: '#f0c860', c2: '#6a2a6a', gem: '#2ac0e0', hole: 420 }], { tint: '#2a1020', col: '#6a3a3a' }); });
// 8 soru + kapanış
add(T[8], (g, lt, d, t) => { WEB(g, 10, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [380, 820], to: [380, 820], s: 2.6 }]); for (const x of [40, 1040]) { const gr = g.createLinearGradient(x - 110, 0, x + 110, 0); gr.addColorStop(0, '#8a7a5a'); gr.addColorStop(0.5, '#efe4cc'); gr.addColorStop(1, '#7a6a4a'); g.fillStyle = gr; g.fillRect(x - 110, 0, 220, H); }
  const a = ease((lt - 1.0) / 0.4); if (a > 0) { g.save(); g.fillStyle = `rgba(8,4,2,${0.7 * a})`; g.fillRect(0, 0, W, H); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '104px Anton'; g.lineWidth = 14; g.strokeStyle = '#1a0c04'; g.strokeText('ZORBAYI KİM', W / 2, 800); g.fillStyle = '#f3d27a'; g.fillText('ZORBAYI KİM', W / 2, 800); g.strokeText('DURDURMAYA ÇALIŞTI?', W / 2, 930); g.fillText('DURDURMAYA ÇALIŞTI?', W / 2, 930); g.font = '54px Anton'; g.fillStyle = '#fff5dc'; g.fillText('TAMAMI ▼ İLGİLİ VİDEODA', W / 2, 1070); g.restore(); } });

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
function moving(g, i, t, draw) { const t0 = S[i][0], t1 = i + 1 < S.length ? S[i + 1][0] : END, d = t1 - t0, lt = t - t0, sgn = i % 2 ? 1 : -1; const z = 1.03 + 0.06 * (lt / d), px = sgn * 20 * (lt / d - 0.5); g.save(); g.translate(W / 2 + px, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); draw(); g.restore(); }
function renderAt(g, t) {
  const i = shotAt(t), [t0, , x] = S[i];
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  moving(g, i, t, () => drawShot(g, i, t));
  if (i > 0 && x > 0 && t - t0 < x) { ax.save(); ax.fillStyle = '#000'; ax.fillRect(0, 0, W, H); moving(ax, i - 1, t, () => drawShot(ax, i - 1, t)); ax.restore(); g.globalAlpha = 1 - (t - t0) / x; g.drawImage(AUX, 0, 0); g.globalAlpha = 1; }
  post(g, t, 0.7);
  if (t < T[8] + 1.0) subs(g, t);
  g.restore();
}
