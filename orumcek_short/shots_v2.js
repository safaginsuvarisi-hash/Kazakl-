// Örümcek Ağı Short v2 — vurucu, dikey 1080x1920
const S = [];
const add = (t0, f, x = 0) => S.push([t0, f, x]);
const P = (lt, d) => ease(lt / d);
const F = (g, x, y, s, k, o = {}) => fig(g, x, y, s, k, { blink: blinkAt((o.t || 0) + x * 0.01, x), ...o });
const houseS = (g, ox, t, night) => { g.drawImage(houseBG().c, -ox, 0); g.fillStyle = '#5a4228'; g.fillRect(-3000, 1918, 9000, 2000); if (night) { g.save(); g.fillStyle = 'rgba(20,25,60,0.55)'; g.fillRect(-3000, -1000, 9000, 4000); g.restore(); } };
const agora = (g, ox) => { g.drawImage(agoraBG().c, -ox, 0); g.fillStyle = '#b09864'; g.fillRect(-3000, 1918, 9000, 2000); };
const steppe = (g, ox) => { g.drawImage(steppeBG().c, -ox, 0); g.fillStyle = '#5a4a2a'; g.fillRect(-3000, 1918, 9000, 2000); };
function closeV(g, bgc, key, kind, t, lt, d, o = {}) { g.drawImage(blurred(key, bgc, 14), o.ox ?? -900, -200, 2800, WH * 1.1); if (o.mul) mult(g, o.mul, o.mulA ?? 0.4); g.save(); cam(g, 540, 820, lerp(1.0, 1.1, P(lt, d))); F(g, o.x ?? 480, 3400, 2.85, kind, { noShadow: 1, t, ...o.f }); g.restore(); }
function bigText(g, l1, l2, a, y = 330, red = true) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (red) { g.fillStyle = '#b8231a'; g.save(); g.translate(W / 2, y - 100); g.rotate(-0.03); g.fillRect(-420, -62, 840, 124); g.restore(); }
  g.font = '112px Anton'; g.lineWidth = 14; g.strokeStyle = '#1a0c04'; g.strokeText(l1, W / 2, y - 100); g.fillStyle = red ? '#fff5dc' : '#f3d27a'; g.fillText(l1, W / 2, y - 100);
  if (l2) { g.font = '150px Anton'; g.lineWidth = 20; g.strokeText(l2, W / 2, y + 55); g.fillStyle = '#f3d27a'; g.fillText(l2, W / 2, y + 55); } g.restore(); }
const WEB = (g, lt, t, ev, o = {}) => webShot(g, lt, t, { cx: 540, cy: o.cy ?? 950, R: 1300, events: ev, ...o });

// 1 KANCA: böcek ağı yırtıp geçiyor, sinek takılı
add(0, (g, lt, d, t) => { WEB(g, lt, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [300, 760], to: [300, 760], s: 2.8, wheat: 1 }, { type: 'fly', t0: 0, dur: 0.01, from: [800, 1240], to: [800, 1240], s: 2.4 }, { type: 'beetle', t0: 0, dur: d + 0.4, from: [760, 1750], to: [480, 50], s: 3.2, hole: 340, crown: 1, c1: '#f6d36a', c2: '#6a2a6a', gem: '#2ac0e0' }]); bigText(g, 'ZENGİN GEÇER', 'FAKİR TAKILIR', 1, 330); });
// 2 Anakharsis Solon'un yüzüne
add(T[2], (g, lt, d, t) => { g.save(); cam(g, 1530, 1260, 2.0); houseS(g, 0, t, true); lamp(g, 1550, 1400, 0.8, t); F(g, 1350, 1640, 0.62, 'solonY', { armF: [0.3, 0.4], expr: 'sad', t }); F(g, 1720, 1640, 0.64, 'anak', { dir: -1, armF: [1.5, -0.1], handF: 'point', talk: 0.7 + 0.3 * Math.abs(Math.sin(t * 12)), expr: 'smirk', headTilt: -0.1, t }); g.restore(); bigText(g, 'SOLON', null, ease(lt / 0.1), 300, false); });
// 3 fakir takılır / zengin geçer
add(T[3], (g, lt, d, t) => { const h = d * 0.42; WEB(g, lt, t, [{ type: 'fly', t0: 0.05, dur: 0.5, from: [-120, 700], to: [320, 820], s: 2.8, wheat: 1 }, { type: 'beetle', t0: h - 0.2, dur: d - h + 0.3, from: [820, 1700], to: [380, -250], s: 3.0, hole: 300, c1: '#f6d36a', c2: '#2a8a5a' }]); bigText(g, lt < h ? 'FAKİR TAKILIR' : 'ZENGİN GEÇER', null, 1, 300, true); });
// 4 Solon inanmadı
add(T[4], (g, lt, d, t) => closeV(g, houseBG().c, 'house', 'solonY', t, lt, d, { x: 600, mul: 'rgba(120,100,160,1)', mulA: 0.35, f: { dir: -1, expr: 'det', headTilt: 0.05 * Math.sin(t * 7) } }));
// 5 zorba kendini yaralar
add(T[5], (g, lt, d, t) => { const half = lt < d * 0.45; if (half) { g.fillStyle = '#1a1008'; g.fillRect(0, 0, W, H); const lg = g.createRadialGradient(540, 700, 50, 540, 800, 1100); lg.addColorStop(0, '#c88a50'); lg.addColorStop(1, '#2a1408'); g.fillStyle = lg; g.fillRect(0, 0, W, H); KINDS.golgeP = { skin: '#140a05', cloth: '#140a05', hair: 'curly', beard: 'short', beardCol: '#140a05', hairCol: '#140a05', body: 'himation' }; g.save(); cam(g, 960, 1150, 1.6); F(g, 900, 1500, 0.62, 'golgeP', { armF: [1.0, 1.6], armB: [0.8, 0.9], noShadow: 1 }); g.restore(); bigText(g, 'KENDİ ELİYLE', null, 1, 300, true); }
  else { const x = lerp(600, 1180, ease((lt - d * 0.45) / (d * 0.55))); g.save(); cam(g, 1150, 1240, 1.35); agora(g, 300); crowd(g, 1450, 2100, 1560, 0.56, t, { n: 4, dir: -1, seed: 32, expr: 'sad' }); for (let m = 0; m < 2; m++) donkey(g, x + 560 + m * 40, 1520 + m * 20, 0.34, { walk: t * 9 + m, t, col: '#6a5a4a' }); cart(g, x, 1540, 0.8, t, { roll: t * 8 }); F(g, x - 40, 1400, 0.58, 'peis', { armF: [2.3, 0.3], talk: 0.8, expr: 'angry', t }); g.save(); g.fillStyle = 'rgba(150,20,20,0.75)'; g.beginPath(); g.ellipse(x - 10, 1180, 24, 11, 0.4, 0, PI * 2); g.fill(); g.restore(); dust(g, x - 200, 1530, t, 1, 7); g.restore(); mult(g, 'rgba(220,120,100,1)', 0.3); bigText(g, 'YALAN', null, 1, 300, true); } });
// 6 ağ açıldı
add(T[6], (g, lt, d, t) => { WEB(g, lt, t, [{ type: 'fly', t0: 0, dur: 0.01, from: [260, 700], to: [260, 700], s: 2.5 }, { type: 'fly', t0: 0, dur: 0.01, from: [820, 1250], to: [820, 1250], s: 2.3 }, { type: 'beetle', t0: 0, dur: d, from: [700, 1650], to: [420, -150], s: 3.6, crown: 1, c1: '#f0c860', c2: '#6a2a6a', gem: '#2ac0e0', hole: 460 }], { tint: '#2a1020', col: '#6a3a3a' }); });
// 7 yaşlı Solon tek başına
add(T[7], (g, lt, d, t) => { const p = clamp(lt / d); g.save(); cam(g, 1150, 1240, 1.4); agora(g, 300); F(g, lerp(950, 1150, p), 1540, 0.64, 'solonO', { walk: t * 4, armF: [1.2, 0.2], hold: spearG, armB: [0.6, 1.4], holdB: shield, expr: 'det', t }); armor(g, lerp(950, 1150, p), 1540 - 14 * Math.abs(Math.cos(t * 4)), 0.64); g.restore(); mult(g, 'rgba(130,120,160,1)', 0.4); bigText(g, 'TEK BAŞINA', null, 1, 300, true); });
// 8 kardeşi vurdu
add(T[8], (g, lt, d, t) => { const tw = TIM[7].w, tq = tw[Math.min(4, tw.length - 1)][1] - T[8], dr = ease(clamp((lt - tq) / 0.9)), shot = lt > tq + 1.05;
  if (lt < tq) { closeV(g, steppeBG().c, 'steppe', 'anak', t, lt, tq, { mul: 'rgba(150,100,130,1)', mulA: 0.4, f: { expr: 'n' } }); bigText(g, 'PEKİ YA O?', null, 1, 300, true); }
  else if (!shot) { g.save(); cam(g, 900, 1250, 1.5); steppe(g, 200); F(g, 900, 1500, 0.64, 'saulios', { expr: 'angry', armF: [1.55, 0.05], hold: bow(dr), armB: [1.4, -1.4 * dr], t }); g.restore(); mult(g, 'rgba(110,60,90,1)', 0.45); bigText(g, 'KENDİ KARDEŞİ', null, 1, 300, true); }
  else { const q = clamp((lt - tq - 1.05) / 1.0); g.save(); cam(g, 1300, 1400, 2.0); steppe(g, 200); g.save(); g.translate(lerp(1250, 1500, q), 1480 + q * 60 - Math.abs(Math.sin(q * 9)) * 40 * (1 - q)); g.rotate(q * 6); tambourine(g, 0, 0); g.restore(); g.restore(); mult(g, 'rgba(110,60,90,1)', 0.5); if (lt - tq - 1.05 < 0.12) { g.fillStyle = 'rgba(255,240,220,0.7)'; g.fillRect(0, 0, W, H); } } });
// 9 DEVAMI SAYFADA
add(T[9], (g, lt, d, t) => { const hs = []; for (let k = 0; k <= 20; k++) { const f = k / 20; hs.push({ x: lerp(-100, 1200, f), y: lerp(1400, 500, f), r: 80 }); } webShot(g, 10, t, { cx: 540, cy: 950, R: 1300, tint: '#120810', col: '#3a1a24', extraHoles: hs, events: [] }); g.fillStyle = 'rgba(8,4,2,0.55)'; g.fillRect(0, 0, W, H); const a = ease(lt / 0.2), sc = 1 + 0.25 * (1 - eo(lt / 0.3)); g.save(); g.translate(W / 2, 900); g.scale(sc, sc); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '170px Anton'; g.lineWidth = 22; g.strokeStyle = '#1a0c04'; g.strokeText('DEVAMI', 0, -90); g.fillStyle = '#f3d27a'; g.fillText('DEVAMI', 0, -90); g.strokeText('SAYFADA', 0, 90); g.fillText('SAYFADA', 0, 90); g.font = '60px Anton'; g.fillStyle = '#fff5dc'; g.lineWidth = 10; g.strokeText('▼ İLGİLİ VİDEO', 0, 240); g.fillText('▼ İLGİLİ VİDEO', 0, 240); g.restore(); });

// ---- altyazı ----
const CH = [];
for (const s of TIM) { const w = s.w; const n = Math.ceil(w.length / 3), per = Math.ceil(w.length / n); for (let j = 0; j < w.length; j += per) { const part = w.slice(j, j + per); CH.push({ a: part[0][1], b: (j + per >= w.length ? s.b + 0.12 : w[j + per][1]), w: part, q: s.q }); } }
function subs(g, t) {
  const c = CH.find(c => t >= c.a && t < c.b); if (!c) return;
  const pop = 1 + 0.1 * (1 - eo((t - c.a) / 0.1));
  g.save(); g.translate(W / 2, 1480); g.scale(pop, pop); g.font = '100px Anton'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const words = c.w.map(x => x[0].replace(/[“”"]/g, '').toLocaleUpperCase('tr-TR'));
  const sp = 24, ws = words.map(w => g.measureText(w).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  if (tw > 980) { const f = 980 / tw; g.scale(f, f); }
  let x = -tw / 2;
  for (let i = 0; i < words.length; i++) { const on = t >= c.w[i][1] - 0.02; g.lineWidth = 18; g.strokeStyle = '#120804'; g.strokeText(words[i], x, 0); g.fillStyle = on ? (c.q ? '#ffe9a8' : '#ffd23f') : '#ffffff'; g.fillText(words[i], x, 0); x += ws[i] + sp; }
  g.restore();
}
S.sort((a, b) => a[0] - b[0]);
function shotAt(t) { let i = 0; while (i + 1 < S.length && S[i + 1][0] <= t) i++; return i; }
function drawShot(g, i, t) { const [t0, f] = S[i], t1 = i + 1 < S.length ? S[i + 1][0] : END; g.save(); f(g, t - t0, t1 - t0, t); g.restore(); }
function renderAt(g, t) {
  const i = shotAt(t), t0 = S[i][0], t1 = i + 1 < S.length ? S[i + 1][0] : END, d = t1 - t0, lt = t - t0, sgn = i % 2 ? 1 : -1;
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  // vuruş: kesmede içeri zıplayan zoom + sarsıntı
  const punch = 0.14 * (1 - eo(lt / 0.28)), shake = i > 0 ? 14 * Math.exp(-lt * 14) : 0;
  const z = 1.03 + 0.05 * (lt / d) + punch, px = sgn * 20 * (lt / d - 0.5) + Math.sin(t * 90) * shake, py = Math.cos(t * 80) * shake;
  g.save(); g.translate(W / 2 + px, H / 2 + py); g.scale(z, z); g.translate(-W / 2, -H / 2); drawShot(g, i, t); g.restore();
  post(g, t, 0.7);
  if (i > 0 && lt < 0.06) { g.fillStyle = 'rgba(255,245,230,0.55)'; g.fillRect(0, 0, W, H); }
  if (t < T[9]) subs(g, t);
  g.restore();
}
