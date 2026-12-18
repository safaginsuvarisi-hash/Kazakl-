// Belagatli Köylü — yatay (1920x1080) çekimler
const T = [0, ...TIM.map(s => s.a)];
const TE = [0, ...TIM.map(s => s.b)];
function cam(g, cx, cy, z) { g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); }
const talkAt = (t, sp = 11) => clamp(0.35 + 0.65 * Math.sin(t * sp) * Math.sin(t * sp * 0.37 + 1), 0, 1);
const speaking = (i, t) => t >= T[i] && t <= TE[i];
const blinkAt = (t, seed = 0) => ((t + hash(seed) * 3) % 3.3) < 0.12;
let BLUR = {};
function blurred(key, src, px) { if (!BLUR[key]) { const c = mkC(src.width / 2, src.height / 2), x = c.getContext('2d'); x.filter = `blur(${px / 2}px)`; x.drawImage(src, 0, 0, c.width, c.height); BLUR[key] = c; } return BLUR[key]; }

// ---- sahne zeminleri ----
function nile(g, camX, t, o = {}) {
  const n = nileBG(), WW = n.WW;
  const fx = -((camX * 0.35) % (WW - 2200)) - 100; g.drawImage(n.far, fx, 0);
  sunGlow(g, camX * 0.35 + (o.sunX ?? 1300), o.sunY ?? 560, 900, o.sunA ?? 0.5);
  // tekneler
  for (let i = 0; i < 4; i++) { const bx = ((hash(i + 3) * 4000 + t * (25 + i * 8) * (i % 2 ? -1 : 1)) % 4000 + 4000) % 4000 - 600 + camX * 0.55; boat(g, bx, 1060 + i * 38, 0.22 + i * 0.05, t, { dir: i % 2 ? -1 : 1 }); }
  // kuşlar
  g.save(); g.strokeStyle = 'rgba(60,40,25,0.6)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const bx = ((camX * 0.3 + 200 + i * 140 + t * 45) % 2600) + camX * 0.0, by = 420 + i * 26 + Math.sin(t + i) * 12, f = Math.sin(t * 8 + i) * 9; g.beginPath(); g.moveTo(bx - 15, by - f); g.quadraticCurveTo(bx - 5, by - 6, bx, by); g.quadraticCurveTo(bx + 5, by - 6, bx + 15, by - f); g.stroke(); } g.restore();
  const nx = -(camX % WW); g.drawImage(n.near, nx, 0); g.drawImage(n.near, nx + WW, 0);
  g.fillStyle = '#dcbf8e'; g.fillRect(camX - 3000, 1566, 9000, 1500);
  // ibisler
  for (let i = 0; i < 3; i++) { const ix = ((hash(i * 7) * 3000) - camX % 3000 + 3000) % 3000; ibis(g, ix + camX - 200 + 0 * i, 1232, 0.5, t + i); }
}
function ibis(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f2ede0'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -60, 40, 24, -0.2, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#1a1410'; g.beginPath(); g.ellipse(-34, -56, 16, 10, 0, 0, PI * 2); g.fill(); g.strokeStyle = '#1a1410'; g.lineWidth = 4; const nd = Math.sin(t * 1.3) * 10; g.beginPath(); g.moveTo(30, -70); g.quadraticCurveTo(50, -110 + nd, 60, -95 + nd); g.quadraticCurveTo(80, -70 + nd, 70, -40 + nd); g.stroke(); g.beginPath(); g.moveTo(-6, -40); g.lineTo(-6, 0); g.moveTo(8, -40); g.lineTo(10, 0); g.stroke(); g.restore(); }
function cloth(g, x, p, wob = 0) { // yolun karşısına serilen kumaş: sudan (üst) tarlaya (alt)
  const y0 = 1236, y1 = lerp(y0, 1572, p);
  g.save(); g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 170, y0); g.lineTo(x + 170 + 90 * (y1 - y0) / 336, y1); g.lineTo(x + 90 * (y1 - y0) / 336, y1); g.closePath();
  const cg = g.createLinearGradient(x, 0, x + 260, 0); cg.addColorStop(0, '#e9dcc0'); cg.addColorStop(1, '#cbb890'); g.fillStyle = cg; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.clip(); g.fillStyle = '#b8352a'; g.fillRect(x + 14, y0 - 10, 12, 400); g.fillRect(x + 150, y0 - 10, 12, 400); g.save(); g.translate(x, 0); g.transform(1, 0, 0.27, 1, -0.27 * y0, 0); g.fillStyle = '#2c6fa8'; for (let y = y0; y < y1; y += 50) g.fillRect(70, y, 30, 18); g.restore(); g.restore();
  if (p < 1) { g.beginPath(); g.ellipse(x + 90 + 90 * (y1 - y0) / 336, y1, 110, 26, 0.05, 0, PI * 2); g.fillStyle = '#e1d2b0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
}
function oasis(g, ox) { g.drawImage(oasisBG().c, -ox, 0); g.fillStyle = '#c9a978'; g.fillRect(-3000, 1918, 9000, 2000); }
function col(g, ox) { g.drawImage(colonnadeBG().c, -ox, 0); g.fillStyle = '#a8855a'; g.fillRect(-3000, 1918, 9000, 2000); }
function thr(g, ox) { g.drawImage(throneBG().c, -ox, 0); g.fillStyle = '#1a0e06'; g.fillRect(-3000, 1918, 9000, 2000); }
function quay(g, ox, t) { g.drawImage(quayBG().c, -ox, 0); barge(g, 2300 - ox, 1180, 0.9, t); g.fillStyle = '#a8885e'; g.fillRect(-3000, 1918, 9000, 2000); }
function night(g, ox) { g.drawImage(nightBG().c, -ox, 0); g.fillStyle = '#18213a'; g.fillRect(-3000, 1918, 9000, 2000); }
function mult(g, col, a = 1) { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); }

// ---- aksesuarlar ----
const roll = len => (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.2); g.beginPath(); g.roundRect(-40, -len / 2, 80, len, 30); g.fillStyle = '#e1d2b0'; g.fill(); g.stroke(); g.fillStyle = '#b8352a'; g.fillRect(-40, -len / 2 + 30, 80, 14); g.fillRect(-40, len / 2 - 44, 80, 14); g.restore(); };
const stick = ang => (g, x, y) => { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = '#4a5a22'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(10, -150, -20, -380); g.stroke(); g.fillStyle = '#6a8a3a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-20 + (i % 2 ? 26 : -26), -200 - i * 34, 26, 10, i % 2 ? 0.6 : -0.6, 0, PI * 2); g.fill(); } g.restore(); };
const crook = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.25); g.fillStyle = '#e3b437'; g.beginPath(); g.roundRect(-10, -260, 20, 360, 8); g.fill(); g.stroke(); g.beginPath(); g.arc(28, -260, 38, PI, 2 * PI); g.lineWidth = 26; g.strokeStyle = '#23336e'; g.stroke(); g.restore(); };
const basket = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 40, 110, 70, 0, 0, PI); g.lineTo(-110, 40); g.fillStyle = '#a77d42'; g.fill(); g.stroke(); g.fillStyle = '#d9a45a'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 38, 28 - Math.abs(i) * 4, 30, 24, 0, 0, PI * 2); g.fill(); g.stroke(); } g.restore(); };
const scroll = w => (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#e8d3a0'; g.fillRect(-20, -40, w, 80); g.strokeRect(-20, -40, w, 80); srand(4); for (let i = 0; i < w / 40; i++) glyph(g, (rnd() * 9) | 0, i * 40, 0, 26, 'rgba(60,35,15,0.7)'); g.restore(); };
const scoop = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(30, 10, 50, 28, 0.2, 0, PI); g.closePath(); g.fillStyle = '#8a6a3a'; g.fill(); g.stroke(); g.fillStyle = '#e0bb4a'; g.beginPath(); g.ellipse(30, 6, 44, 10, 0.2, 0, PI * 2); g.fill(); g.restore(); };
const bag = (g, x, y) => sack(g, x + 10, y + 120, 0.7);

function title(g, txt, t, a0, a1, x = W / 2, y = 150, size = 64) {
  const a = clamp((t - a0) / 0.4) * clamp((a1 - t) / 0.4); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.letterSpacing = '6px';
  const w = g.measureText(txt).width + 70; g.fillStyle = 'rgba(20,10,4,0.6)'; g.fillRect(x - w / 2, y - size * 0.72, w, size * 1.44);
  g.strokeStyle = 'rgba(243,210,122,0.7)'; g.lineWidth = 3; g.strokeRect(x - w / 2 + 8, y - size * 0.72 + 8, w - 16, size * 1.44 - 16);
  g.fillStyle = '#f3d27a'; g.fillText(txt, x, y); g.restore();
}
function tag(g, txt, x, y, a, size = 46) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#1a0c04'; g.strokeText(txt, x, y); g.fillStyle = '#f3d27a'; g.fillText(txt, x, y); g.restore(); }
function bigNum(g, txt, lk, x = W / 2, y = 260, size = 260) { const sc = 1 + 0.35 * (1 - eo(lk / 0.18)); g.save(); g.translate(x, y); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.lineWidth = 20; g.lineJoin = 'round'; g.strokeStyle = '#1a0c04'; g.strokeText(txt, 0, 0); g.fillStyle = '#f3d27a'; g.fillText(txt, 0, 0); g.restore(); }

// ---- çekim listesi ----
const S = [];
const add = (t0, f, x = 0.25) => S.push([t0, f, x]);
const P = (lt, d) => ease(lt / d);

// figür kısayolları
const K = (g, x, y, s, o = {}) => fig(g, x, y, s, 'koylu', { blink: blinkAt(o.t || 0, 1), ...o });
const NM = (g, x, y, s, o = {}) => fig(g, x, y, s, 'nemti', { blink: blinkAt(o.t || 0, 5), ...o });
const RS = (g, x, y, s, o = {}) => fig(g, x, y, s, 'rensi', { blink: blinkAt(o.t || 0, 2), ...o });
const FR = (g, x, y, s, o = {}) => fig(g, x, y, s, 'firavun', { blink: blinkAt(o.t || 0, 3), ...o });
const walkK = (t) => t * 6.2;
const pharaohScene = (g, t, o = {}) => { thr(g, 240); rays(g, 960, -200, t, 0.1, 9, 0.7); throne(g, 1120, 1450, 0.75); FR(g, 1160, 1450, 0.75, { sit: 'chair', dir: -1, armF: [0.7, 1.2], armB: [0.5, 1.2], hold: crook, t, ...o }); brazier(g, 620, 1460, 0.9, t, 1); brazier(g, 1640, 1460, 0.9, t, 2); };
const courtBase = (g, t, o = {}) => { col(g, 300); RS(g, 1300, 1580, 0.62, { sit: 'chair', dir: -1, armF: [0.55, 1.0], armB: [0.45, 1.05], lookX: -1, t, ...o }); fig(g, 1500, 1840, 0.5, 'katip', { sit: 'cross', dir: -1, armF: [0.75, 0.9 + 0.04 * Math.sin(t * 4.95)], armB: [0.6, 1.0] }); };

// 1 kanca
add(0, (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, lerp(980, 1180, p), lerp(1230, 1150, p), lerp(1.0, 1.35, p)); courtBase(g, t); K(g, 760, 1530, 0.62, { armF: [1.1 + 0.14 * Math.sin(t * 1.65), -0.4 + 0.12 * Math.sin(t * 1.26)], armB: [0.5, 0.8], talk: talkAt(t), expr: 'det', t }); g.restore(); motes(g, t, 40); title(g, 'MISIR · M.Ö. 2000', t, 0.3, d - 0.2); }, 0);
// 2 Firavun
add(T[2], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 1100, lerp(1200, 1080, p), lerp(1.0, 1.4, p)); pharaohScene(g, t); g.restore(); motes(g, t, 30, '255,200,120', 3); });
// 3 Firavun konuşur
add(T[3], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('thr', throneBG().c, 12), -300, -500, 2400 * 1.1, WH * 1.1); brazier(g, 300, 1250, 1.6, t, 2); g.save(); cam(g, 1100, lerp(560, 540, p), lerp(1.0, 1.05, p)); FR(g, 1000, 2600, 2.1, { noShadow: 1, dir: -1, talk: talkAt(t, 9), armF: [1.45, 1.3], armB: [0.2, 0.4], expr: 'det', t }); g.restore(); motes(g, t, 30, '255,190,110', 5); }, 0.15);
// 4 başlık kartı
add(T[4], (g, lt, d, t) => { const p = P(lt, d); g.save(); g.translate(W / 2, H / 2); g.scale(1 + 0.05 * p, 1 + 0.05 * p); g.drawImage(papyrusTex(), -1100, -700, 2200, 1400); g.restore(); mult(g, 'rgba(255,190,120,1)', 0.35); srand(9); for (let i = 0; i < 18; i++) { glyph(g, (rnd() * 9) | 0, 200 + i * 90, 170, 56, 'rgba(60,35,15,0.55)'); glyph(g, (rnd() * 9) | 0, 200 + i * 90, 910, 56, 'rgba(60,35,15,0.55)'); }
  const a = ease((lt - 1.2) / 0.8); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '190px Anton'; g.fillStyle = '#3a1e0c'; g.fillText('BELAGATLİ KÖYLÜ', W / 2, H / 2 - 30); g.font = '50px Anton'; g.fillStyle = '#7a3a1a'; g.fillText('DÜNYANIN EN ESKİ ADALET HİKÂYELERİNDEN BİRİ', W / 2, H / 2 + 110); g.restore(); sunGlow(g, W / 2, H / 2, 900, 0.25); });
// 5 Tuz Tarlası
add(T[5], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, lerp(800, 1500, p), 1150, 1.0); oasis(g, 0); sunGlow(g, 1600, 500, 1000, 0.6); g.restore(); motes(g, t, 50, '255,240,200'); title(g, 'TUZ TARLASI', t, 0.6, d + 0.2); tag(g, 'NİL VADİSİ\'NİN BATISI', W / 2, 250, clamp((lt - 1) / 0.4) * clamp((d - lt) / 0.3), 40); });
// 6 Hunanup
add(T[6], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, lerp(1250, 1180, p), lerp(1180, 1100, p), lerp(1.0, 1.25, p)); oasis(g, 0); donkey(g, 700, 1470, 0.42, { t }); donkey(g, 480, 1490, 0.4, { t: t + 2, headDown: 0.6 + 0.2 * Math.sin(t), chew: 1 }); fig(g, 1500, 1450, 0.36, 'cocuk', { walk: t * 8, armF: [0.24 * Math.sin(t * 4.40), 0.3] }); fig(g, 1660, 1470, 0.33, 'cocuk2', { dir: -1, walk: t * 8 + 1 }); K(g, 1150, 1500, 0.62, { armF: [0.1, 0.3], armB: [-0.1, 0.3], lookX: 1, t }); g.restore(); motes(g, t, 30); title(g, 'HUNANUP', t, 0.5, d); });
// 7 ambar
add(T[7], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 1640, 1240, 1.9); oasis(g, 0); const k = Math.floor(lt * 1.6) % 2; jar(g, 1750, 1480, 1.6); g.fillStyle = '#e0bb4a'; g.beginPath(); g.ellipse(1600, 1480, 70 - lt * 5, 18, 0, 0, PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); K(g, 1460, 1500, 0.62, { sit: 'kneel', armF: [k ? 0.9 : 1.3, 0.3], armB: [0.8, 0.5], hold: scoop, expr: 'sad', lean: 0.2, t }); g.restore(); mult(g, 'rgba(220,170,120,1)', 0.25); });
// 8 karısına döner
add(T[8], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 1180, 1180, 1.25); oasis(g, 0); fig(g, 1300, 1290, 0.6, 'kari', { dir: -1, armF: [0.3, 0.6], armB: [0.2, 0.4], blink: blinkAt(t, 9) }); fig(g, 1420, 1300, 0.36, 'cocuk', { dir: -1 }); fig(g, 1500, 1310, 0.3, 'cocuk2', { dir: -1, armF: [0.4, 0.8] }); K(g, 950, 1500, 0.62, { dir: lt < 0.6 ? -1 : 1, armF: [0.2, 0.4], t }); g.restore(); motes(g, t, 30); });
// 9 "Ben şehre iniyorum"
add(T[9], (g, lt, d, t) => { g.save(); cam(g, 1150, 1000, 1.9); oasis(g, 0); fig(g, 1320, 1500, 0.62, 'kari', { dir: -1, expr: 'sad', armF: [0.35, 1.6], armB: [0.3, 0.6], blink: blinkAt(t, 9) }); K(g, 1000, 1500, 0.62, { talk: speaking(9, t) ? talkAt(t) : 0, armF: [0.75, 0.7 + 0.08 * Math.sin(t * 1.10)], expr: 'det', t }); g.restore(); motes(g, t, 20); });
// 10 arpayı bırakır
add(T[10], (g, lt, d, t) => { const p = clamp(lt / 1.4); g.save(); cam(g, 1180, 1200, 1.3); oasis(g, 0); sack(g, 1250, 1500, 1.0); sack(g, 1330, 1510, 0.9); fig(g, 1450, 1500, 0.6, 'kari', { dir: -1, armF: [0.9, 0.6], armB: [0.6, 0.6] }); fig(g, 1560, 1510, 0.36, 'cocuk', { dir: -1, armF: [1.2, 0.4] }); K(g, lerp(1050, 1000, p), 1500, 0.62, { armF: [1.0, 0.4], armB: [0.5, 0.6], hold: lt > 2 ? bag : null, t }); bread(g, 960, 1300, 0.6 * clamp((lt - 1.5) / 0.5)); g.restore(); tag(g, 'ARPANIN ÇOĞU AİLESİNE', W / 2, 160, clamp((lt - 0.3) / 0.4) * clamp((d - lt) / 0.3), 44); });
// 11 yükleme
add(T[11], (g, lt, d, t) => { g.save(); cam(g, 900, 1230, 1.25); oasis(g, 0); donkey(g, 600, 1480, 0.44, { load: 1, t }); donkey(g, 1150, 1490, 0.44, { load: 1, t: t + 1 }); K(g, 1450, 1500, 0.62, { armF: [1.6 + 0.12 * Math.sin(t * 2.20), -0.3], armB: [1.4, -0.2], lean: 0.1, dir: -1, t }); g.restore();
  const items = ['SAZ', 'TUZ', 'NATRON', 'ODUN', 'KURT VE LEOPAR POSTU', 'GÜVERCİN']; const tw = TIM[10].w; const starts = [5, 6, 7, 8, 10, 13].map(k => tw[Math.min(k, tw.length - 1)][1] - T[11]);
  items.forEach((s, i) => { const a = clamp((lt - starts[i]) / 0.25); tag(g, s, 260 + (i % 3) * 700 + (i > 2 ? 350 : 0) - (i > 2 ? 350 : 0), 140 + Math.floor(i / 3) * 90, a * clamp((d - lt) / 0.3), 52); }); });
// 12 yola çıkış
add(T[12], (g, lt, d, t) => { const p = P(lt, d), ph = walkK(t), x = lerp(1500, 2600, clamp(lt / d)); g.save(); cam(g, lerp(1500, 1900, p), 1200, 1.1); oasis(g, 0); fig(g, 1450, 1420, 0.6, 'kari', { dir: 1, armF: [2.6 + 0.12 * Math.sin(t * 3.30), 0.2] }); fig(g, 1330, 1430, 0.36, 'cocuk', { armF: [2.7 + 0.12 * Math.sin(t * 3.85), 0.2] }); donkey(g, x - 820, 1480, 0.42, { load: 1, walk: ph + 2, t }); donkey(g, x - 400, 1475, 0.42, { load: 1, walk: ph + 0.7, t, rope: 1 }); K(g, x, 1495, 0.62, { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], t }); dust(g, x - 450, 1480, t, 0.6, 3); g.restore(); motes(g, t, 30); tag(g, 'GÜNEYE · BAŞKENT NEN-NESUT\'A', W / 2, 160, clamp((lt - 1.2) / 0.4) * clamp((d - lt) / 0.3), 44); });
// 13 Nil patikası
const walkPath = (g, lt, d, t, camX0, o = {}) => { const camX = camX0 + lt * 95, ph = walkK(t), px = o.px ?? 1200; g.save(); cam(g, 960, 1250, o.z ?? 1.05); g.translate(960 - 960, 0); nile(g, camX, t); g.translate(0, 0); if (!o.alone) { donkey(g, px - 860, 1478, 0.42, { load: 1, walk: ph + 2, t }); donkey(g, px - 430, 1470, 0.43, { load: 1, walk: ph + 0.7, t, rope: 1 }); } K(g, px, 1492, 0.62, { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], t, ...(o.k || {}) }); dust(g, px - 40, 1480, t, 0.5, 1); if (!o.alone) dust(g, px - 470, 1470, t, 0.5, 2); g.restore(); g.save(); g.translate(-((camX * 1.25) % 600), 0); barley(g, -200, W + 700, 890, t, 4); g.restore(); };
add(T[13], (g, lt, d, t) => { walkPath(g, lt, d, t, 0); motes(g, t, 30); });
// 14 su / arpa
add(T[14], (g, lt, d, t) => { walkPath(g, lt, d, t, 400, { px: 900, z: 1.0 }); const a = clamp((lt - 0.2) / 0.3) * clamp((d - lt) / 0.3); tag(g, '▲ SU', 1650, 330, a, 54); tag(g, '▼ ARPA TARLASI', 1560, 860, clamp((lt - 1.0) / 0.3) * clamp((d - lt) / 0.3), 54); });
// 15 Nemtinaht'ın tarlası
add(T[15], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, lerp(1100, 1300, p), 1200, 1.05); nile(g, 900, t); estate(g, 1550, 1250, 0.8); NM(g, 1300, 1470, 0.6, { dir: -1, armF: [0.1, 1.9], armB: [0.1, 1.9], expr: 'smirk', t }); g.restore(); g.save(); g.translate(-200, 0); barley(g, -200, W + 400, 870, t, 5); g.restore(); title(g, 'NEMTİNAHT', t, 0.5, d + 0.3); });
// 16 Rensi'nin adamı
add(T[16], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 1300, 980, lerp(1.9, 2.1, p)); nile(g, 900, t); estate(g, 1550, 1250, 0.8); NM(g, 1300, 1490, 0.62, { dir: -1, armF: [0.1, 1.9], armB: [0.1, 1.9], expr: 'smirk', t, lookX: -1 }); g.restore(); tag(g, 'BÜYÜK KÂHYA RENSİ\'NİN ADAMI', W / 2, 140, clamp((lt - 1.2) / 0.4) * clamp((d - lt) / 0.3), 44); });
// 17 eşekleri görür
add(T[17], (g, lt, d, t) => { const ph = walkK(t), x = lerp(-300, 400, lt / d); g.save(); cam(g, 960, 1250, 1.05); nile(g, 1400, t); donkey(g, x - 700, 1450, 0.36, { load: 1, walk: ph + 2, t }); donkey(g, x - 340, 1445, 0.37, { load: 1, walk: ph + 0.7, t, rope: 1 }); K(g, x, 1455, 0.54, { walk: ph, armB: [-0.75, 0.6], t }); NM(g, 1560, 1700, 0.9, { dir: -1, expr: 'smirk', lookX: -2, armF: [0.3, 1.4], armB: [0.3, 1.4], t }); g.restore(); g.save(); g.translate(-500, 0); barley(g, -200, W + 600, 920, t, 6); g.restore(); });
// 18 plan
add(T[18], (g, lt, d, t) => { g.save(); cam(g, 1300, 980, 2.2); nile(g, 900, t); estate(g, 1550, 1250, 0.8); NM(g, 1300, 1490, 0.62, { dir: -1, armF: [1.0, 1.3 + 0.08 * Math.sin(t * 3.30)], armB: [1.0, 1.4 - 0.08 * Math.sin(t * 3.30)], expr: 'smirk', talk: speaking(18, t) ? talkAt(t, 9) * 0.7 : 0, t }); g.restore(); mult(g, 'rgba(230,160,140,1)', 0.25); });
// 19 kumaşı getirir ve serer
add(T[19], (g, lt, d, t) => { const p = clamp((lt - 1.6) / (d - 1.8)), run = lt < 1.6; g.save(); cam(g, 1150, 1260, 1.1); nile(g, 900, t); estate(g, 1550, 1250, 0.8); cloth(g, 950, ease(p)); fig(g, run ? lerp(1550, 1150, lt / 1.6) : 1130, 1420, 0.56, 'adam', { dir: -1, walk: run ? t * 9 : null, hold: run ? roll(200) : null, armF: run ? [1.2, 1.2] : [1.2, 0.2], lean: run ? 0 : 0.3 }); NM(g, 1350, 1440, 0.6, { dir: -1, expr: 'smirk', armF: [1.4, 0], armB: [0.2, 0.4], t }); g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, 900, t, 7); g.restore(); });
// 20 kumaşın uçları
add(T[20], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 1060, lerp(1260, 1440, p), 2.0); nile(g, 900, t); cloth(g, 950, 1); g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, lerp(1300, 940, p), t, 7); g.restore(); tag(g, 'BİR UCU SUYA', 520, 260, clamp((lt - 0.2) / 0.3) * clamp((d - lt) / 0.3), 52); tag(g, 'ÖBÜR UCU ARPAYA', 1400, 760, clamp((lt - 1.6) / 0.3) * clamp((d - lt) / 0.3), 52); });
// cloth scene helper
const clothScene = (g, t, o = {}) => { g.save(); cam(g, o.cx ?? 1050, o.cy ?? 1250, o.z ?? 1.1); nile(g, 900, t); estate(g, 1550, 1250, 0.8); cloth(g, 950, 1); NM(g, o.nx ?? 1250, 1430, 0.6, { dir: -1, t, ...(o.n || {}) }); if (o.peasant !== false) { const kx = o.kx ?? 760, ky = o.ky ?? 1490; donkey(g, kx - 760, ky - 6, 0.42, { load: 1, t, walk: o.walk ? walkK(t) + 2 : null, ...(o.d || {}) }); donkey(g, kx - 360, ky - 10, 0.43, { load: 1, t: t + 1, walk: o.walk ? walkK(t) + 0.7 : null, rope: 1, ...(o.d2 || {}) }); K(g, kx, ky, 0.62, { t, walk: o.walk ? walkK(t) : null, ...(o.k || {}) }); } g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, o.by ?? 990, t, 7); g.restore(); };
// 21 yaklaşınca
add(T[21], (g, lt, d, t) => { const p = clamp(lt / (d - 0.2)); clothScene(g, t, { kx: lerp(400, 760, p), walk: p < 1, n: { armF: [1.6, -0.1], expr: 'angry', talk: 0.3 } }); });
// 22 "Dikkat et!"
add(T[22], (g, lt, d, t) => { g.save(); cam(g, 1250, 990, 2.3); nile(g, 900, t); estate(g, 1550, 1250, 0.8); cloth(g, 950, 1); NM(g, 1250, 1430, 0.6, { dir: -1, expr: 'angry', talk: speaking(22, t) ? talkAt(t, 14) : 0, armF: [1.65, -0.1], handF: 'point', t }); g.restore(); }, 0);
// 23 "Peki efendim"
add(T[23], (g, lt, d, t) => { g.save(); cam(g, 760, 1000, 2.3); clothSceneNoBarley(g, t); K(g, 760, 1490, 0.62, { talk: speaking(23, t) ? talkAt(t) : 0, armF: [0.9, 1.2], armB: [0.3, 0.6], expr: 'n', t }); g.restore(); }, 0);
function clothSceneNoBarley(g, t) { nile(g, 900, t); estate(g, 1550, 1250, 0.8); cloth(g, 950, 1); }
// 24 tarlanın kenarına çıkar
add(T[24], (g, lt, d, t) => { const q = ease(clamp(lt / 1.6)); clothScene(g, t, { kx: lerp(760, 820, q), ky: lerp(1490, 1560, q), walk: q < 1, by: 1060, n: { expr: 'smirk', armF: [0.1, 1.9], armB: [0.1, 1.9] } }); });
// 25 "arpamı yol mu yapacaksın"
add(T[25], (g, lt, d, t) => { g.save(); cam(g, 1250, 1000, 2.2); clothSceneNoBarley(g, t); NM(g, 1250, 1430, 0.6, { dir: -1, expr: 'angry', talk: speaking(25, t) ? talkAt(t, 13) : 0, armF: [0.9, 0.6 + 0.08 * Math.sin(t * 2.75)], t }); g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, 910, t, 7); g.restore(); }, 0);
// 26 köylünün cevabı (uzun)
add(T[26], (g, lt, d, t) => { const wide = lt > d * 0.55; if (!wide) { g.save(); cam(g, 820, 1060, 2.1); clothSceneNoBarley(g, t); K(g, 820, 1560, 0.62, { talk: talkAt(t), armF: [1.3 + 0.12 * Math.sin(t * 1.38), -0.3 + 0.12 * Math.sin(t * 1.65)], armB: [0.6, 0.3], expr: 'det', t }); g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, 920, t, 7); g.restore(); } else clothScene(g, t, { kx: 820, ky: 1560, by: 1060, k: { talk: talkAt(t), armF: [1.5, -0.6 + 0.16 * Math.sin(t * 1.65)], expr: 'det' }, n: { expr: 'smirk', armF: [0.1, 1.9], armB: [0.1, 1.9] } }); });
// 27 eşek arpa yer
add(T[27], (g, lt, d, t) => { const p = ease(lt / 1.0); g.save(); cam(g, 620, 1380, 2.3); nile(g, 900, t); donkey(g, 400, 1560, 0.5, { load: 1, headDown: p * 0.9, chew: lt > 1.0, t, stalk: lt > 1.0 ? clamp(1 - (lt - 1.0) / 1.2) : 0 }); g.restore(); g.save(); g.translate(-200, 0); barley(g, -100, W + 300, 860, t, 9, 0.8); g.restore(); }, 0.15);
// 28 beklediği an
add(T[28], (g, lt, d, t) => { const p = eo(lt / 0.4); g.save(); cam(g, 1250, 980, lerp(2.3, 2.7, p)); clothSceneNoBarley(g, t); NM(g, 1250, 1430, 0.6, { dir: -1, expr: 'smirk', lookX: -1, armF: [1.0, 1.3], armB: [1.0, 1.4], t }); g.restore(); mult(g, 'rgba(220,120,90,1)', 0.3 * (1 - lt / d) + 0.1); }, 0);
// 29 "İşte! alıyorum"
add(T[29], (g, lt, d, t) => { clothScene(g, t, { cx: 1000, z: 1.25, kx: 820, ky: 1560, by: 1060, nx: 1150, n: { expr: 'angry', talk: talkAt(t, 14), armF: [1.6, -0.2] }, k: { expr: 'sad', armF: [0.9, 0.6] } }); });
// 30 köylünün itirazı
add(T[30], (g, lt, d, t) => { const r = lt > d * 0.6; g.save(); cam(g, 820, 1060, 2.1); clothSceneNoBarley(g, t); K(g, 820, 1560, 0.62, { talk: talkAt(t), armF: r ? [2.4, 0.3] : [1.2, 0.9], armB: [0.6, 0.4], expr: 'det', t }); g.restore(); g.save(); g.translate(-300, 0); barley(g, -200, W + 500, 920, t, 7); g.restore(); if (r) tag(g, 'BÜYÜK KÂHYA RENSİ', 1500, 200, clamp((lt - d * 0.6) / 0.3) * clamp((d - lt) / 0.3), 50); });
// 31 alayla güler
add(T[31], (g, lt, d, t) => { g.save(); cam(g, 1150, 990, 2.3); clothSceneNoBarley(g, t); NM(g, 1150, 1430, 0.6, { dir: -1, expr: 'smirk', talk: 0.6 + 0.4 * Math.abs(Math.sin(t * 12)), headTilt: -0.15, armF: [0.6, 1.6], armB: [0.6, 1.7], t }); g.restore(); }, 0.15);
// 32 "Seninle konuşan benim"
add(T[32], (g, lt, d, t) => { g.save(); cam(g, 1150, 990, 2.4); clothSceneNoBarley(g, t); NM(g, 1150, 1430, 0.6, { dir: -1, expr: 'angry', talk: talkAt(t, 12), armF: [1.1, -0.3 + 0.12 * Math.sin(t * 2.20)], headTilt: 0.05, t }); g.restore(); mult(g, 'rgba(230,150,120,1)', 0.2); });
// 33 dayak + el koyma
add(T[33], (g, lt, d, t) => { const hit = lt > 1.4 && lt < 2.0, ph = t * 6; g.save(); cam(g, 1100, 1260, 1.2); nile(g, 900, t); estate(g, 1550, 1250, 0.8);
  const drive = clamp((lt - 2.4) / (d - 2.4)); donkey(g, lerp(700, 1500, drive), 1440, 0.36, { load: 1, walk: drive > 0 ? ph + 2 : null, t, rope: 1 }); donkey(g, lerp(320, 1150, drive), 1440, 0.36, { load: 1, walk: drive > 0 ? ph : null, t, rope: 1 }); if (drive > 0) fig(g, lerp(1000, 1750, drive), 1450, 0.52, 'adam', { walk: ph, armB: [-0.9, 0.3] });
  K(g, 820, 1560, 0.62, { sit: lt > 1.6 ? 'kneel' : null, armF: lt < 1.4 ? [1.0, 0.6] : [2.6, 0.9], armB: [2.3, 0.9], expr: 'sad', t }); NM(g, 1080, 1560, 0.62, { dir: -1, expr: 'angry', armF: [lt < 1.4 ? 2.8 : lt < 1.7 ? 1.6 : 2.6, 0], hold: stick(0.2), armB: [0.3, 0.5], t }); dust(g, 850, 1550, t, hit ? 1.4 : 0.3, 9); g.restore();
  if (hit) { g.save(); g.fillStyle = `rgba(255,240,220,${0.6 * (1 - (lt - 1.4) / 0.6)})`; g.fillRect(0, 0, W, H); g.restore(); } g.save(); g.translate(-300, 0); barley(g, -200, W + 500, 940, t, 7); g.restore(); tag(g, 'YEŞİL ILGIN DALI', 1500, 170, clamp((lt - 0.4) / 0.3) * clamp((1.6 - lt) / 0.3), 46); });
// 34 feryat
add(T[34], (g, lt, d, t) => { g.save(); cam(g, 900, 1150, 1.8); nile(g, 900, t); estate(g, 1550, 1250, 0.8); K(g, 820, 1560, 0.62, { sit: 'kneel', armF: [2.2, 1.0], armB: [2.0, 1.1], expr: 'sad', talk: 0.8, headTilt: -0.15, t }); g.restore(); mult(g, 'rgba(160,150,190,1)', 0.25); });
// 35 "Sesini kes"
add(T[35], (g, lt, d, t) => { g.save(); cam(g, 1000, 1150, 1.6); nile(g, 900, t); estate(g, 1550, 1250, 0.8); K(g, 820, 1560, 0.62, { sit: 'kneel', armF: [1.0, 1.0], armB: [0.8, 1.0], expr: 'sad', lean: 0.2, t }); NM(g, 1120, 1560, 0.7, { dir: -1, expr: 'angry', talk: speaking(35, t) ? talkAt(t, 12) : 0, armF: [1.5, -0.6], armB: [0.2, 0.3], t }); g.restore(); mult(g, 'rgba(180,120,110,1)', 0.3); });
// 36 "ölürsün" — Sessizlik Efendisi
add(T[36], (g, lt, d, t) => { const p = P(lt, d); g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = 0.25 + 0.75 * p; cam(g, 960, 1250, 1.0 + 0.05 * p); g.drawImage(nightBG().c, -100, 0); anubis(g, 960, 1420, 1.1, 0.4 + 0.6 * Math.abs(Math.sin(t * 3))); g.restore(); mult(g, 'rgba(60,70,120,1)', 0.6); }, 0);
// 37 on gün kapıda
add(T[37], (g, lt, d, t) => { const dd = d / 10, k = Math.min(10, 1 + Math.floor(lt / dd)), lk = lt - (k - 1) * dd, nightK = k % 2 === 0; g.save(); cam(g, 1200, 1230, 1.15); nile(g, 900, t); estate(g, 1550, 1250, 0.8); K(g, 1370, 1520, 0.62, { sit: k % 3 === 0 ? 'kneel' : null, armF: [k % 2 ? 1.5 : 1.0, 0.2], expr: 'sad', talk: talkAt(t) * 0.6, t }); g.restore(); if (nightK) mult(g, 'rgba(70,90,150,1)', 0.6); bigNum(g, k + '. GÜN', lk, W / 2, 190, 150); });
// 38 kimse dinlemedi
add(T[38], (g, lt, d, t) => { g.save(); cam(g, 1450, 1150, 1.4); nile(g, 900, t); estate(g, 1550, 1250, 0.8); K(g, 1250, 1520, 0.62, { expr: 'sad', armF: [0.1, 0.2], armB: [0.0, 0.2], headTilt: 0.15, t }); g.restore(); mult(g, 'rgba(170,160,190,1)', 0.3); });
// 39 başkente yolculuk
add(T[39], (g, lt, d, t) => { walkPath(g, lt, d, t, 1200, { px: 900, alone: 1, k: { expr: 'sad', armB: [0.0, 0.3] } }); const n = nileBG(); tag(g, 'BAŞKENT NEN-NESUT', W / 2, 150, clamp((lt - 0.3) / 0.3) * clamp((d - lt) / 0.3), 52); }); // eşeksiz yürüyüş istenir ama yolculuk duygusu için tek başına
// 40 rıhtım: Rensi kayığa
add(T[40], (g, lt, d, t) => { const p = clamp(lt / 2.2), q = clamp((lt - 2.2) / 1.0); g.save(); cam(g, lerp(1300, 1500, P(lt, d)), 1200, 1.1); quay(g, 0, t); RS(g, lerp(900, 1250, p), 1500, 0.64, { walk: p < 1 ? t * 5 : null, t }); fig(g, lerp(760, 1110, p), 1500, 0.56, 'memur', { walk: p < 1 ? t * 5 + 1 : null }); fig(g, lerp(620, 970, p), 1500, 0.56, 'memur2', { walk: p < 1 ? t * 5 + 2 : null }); K(g, lerp(2000, 1560, q), 1560, 0.62, { dir: -1, sit: q >= 1 ? 'kneel' : null, walk: q > 0 && q < 1 ? t * 8 : null, armF: q >= 1 ? [1.5 + 0.08 * Math.sin(t * 1.65), 0.2] : [0.3, 0.3], talk: q >= 1 ? talkAt(t) : 0, expr: 'sad', t }); g.restore(); motes(g, t, 30); });
// 41 memurlara danışır
add(T[41], (g, lt, d, t) => { g.save(); cam(g, 1150, 1100, 1.5); quay(g, 0, t); fig(g, 900, 1500, 0.56, 'memur2', { armF: [0.2, 0.4] }); fig(g, 1050, 1500, 0.56, 'memur', { armF: [0.2, 0.4] }); RS(g, 1300, 1500, 0.64, { dir: -1, armF: [1.3, 0.5], talk: talkAt(t) * 0.6, t }); g.restore(); });
// 42 omuz silker
const shrug = (lt) => lt < 1.5 ? ease(lt / 0.6) : 1 - 0.3 * ease((lt - 1.5) / 0.5);
add(T[42], (g, lt, d, t) => { const sh = shrug(lt); g.save(); cam(g, 1000, 1050, 2.0); quay(g, 0, t); fig(g, 900, 1500, 0.56, 'memur2', { expr: 'smirk', armF: [lerp(0.2, 0.6, sh), lerp(0.3, -2.0, sh)], armB: [lerp(0.1, 0.5, sh), lerp(0.3, -2.0, sh)], headTilt: -0.1 * sh }); fig(g, 1060, 1500, 0.56, 'memur', { expr: 'smirk', armF: [lerp(0.2, 0.6, sh), lerp(0.3, -2.0, sh)], armB: [lerp(0.1, 0.5, sh), lerp(0.3, -2.0, sh)], headTilt: 0.1 * sh }); g.restore(); });
// 43 memurların sözü
add(T[43], (g, lt, d, t) => { const a = lt < d / 2; g.save(); cam(g, a ? 1060 : 980, 1050, 2.0); quay(g, 0, t); fig(g, 900, 1500, 0.56, 'memur2', { expr: 'smirk', talk: !a ? talkAt(t, 11) : 0, armF: !a ? [0.9 + 0.12 * Math.sin(t * 2.75), -0.6] : [0.2, 0.3] }); fig(g, 1060, 1500, 0.56, 'memur', { expr: 'smirk', talk: a ? talkAt(t, 11) : 0, armF: a ? [1.0, -0.5 + 0.12 * Math.sin(t * 2.20)] : [0.2, 0.3], dir: a ? 1 : -1 }); g.restore(); const s = lt / d; tag(g, 'BİRAZ TUZ, BİRAZ NATRON…', W / 2, 150, clamp((s - 0.35) / 0.08) * clamp((0.8 - s) / 0.08), 46); });
// 44 Rensi susar
add(T[44], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('quay', quayBG().c, 14), -200, -700, 3200 * 1.0, WH * 1.0); g.save(); cam(g, 960, lerp(560, 540, p), lerp(1.0, 1.06, p)); RS(g, 1050, 3120, 2.7, { noShadow: 1, dir: -1, lookX: -1, t }); g.restore(); motes(g, t, 20); });
// 45 köylü konuşmaya başlar (avlu)
add(T[45], (g, lt, d, t) => { const p = clamp(lt / 1.6); g.save(); cam(g, 1100, 1200, 1.1); courtBase(g, t); fig(g, 1480, 1460, 0.56, 'memur', { dir: -1, armF: [0.15, 0.3] }); fig(g, 1640, 1450, 0.56, 'memur2', { dir: -1, armF: [0.15, 0.3] }); K(g, lerp(500, 820, ease(p)), 1530, 0.62, { walk: p < 1 ? walkK(t) : null, armF: p < 1 ? [0.25 * Math.sin(walkK(t)), 0.4] : [1.2, -0.2], talk: p >= 1 ? talkAt(t) : 0, expr: 'det', t }); g.restore(); motes(g, t, 30); });
// 46 büyük konuşma
add(T[46], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 820, lerp(1080, 1000, p), lerp(1.55, 1.85, p)); col(g, 300); rays(g, 700, 300, t, 0.15, 11, 1.3); K(g, 820, 1530, 0.62, { armF: [1.6 + 0.24 * Math.sin(t * 1.43), -0.6 + 0.20 * Math.sin(t * 1.71)], armB: [0.9 + 0.16 * Math.sin(t * 1.16 + 1), -0.4], talk: talkAt(t, 12), expr: 'det', headTilt: -0.06, t }); g.restore(); sunGlow(g, 500, 300, 900, 0.3); motes(g, t, 50);
  const tw = TIM[45].w, ln = [['YETİMİN BABASI', 2], ['DULUN KOCASI', 5], ['KİMSESİZİN KARDEŞİ', 7]]; ln.forEach(([s, k], i) => tag(g, s, 1450, 300 + i * 90, clamp((t - tw[k][1]) / 0.25) * clamp((T[46] + 7.2 - t) / 0.3), 50)); });
// 47 Rensi donakalır
add(T[47], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); g.save(); cam(g, 960, 560, lerp(1.0, 1.12, p)); RS(g, 1050, 3120, 2.7, { noShadow: 1, dir: -1, lookX: -1.5, blink: false, expr: 'sad', t }); g.restore(); sunGlow(g, 400, 300, 800, 0.3); });
// 48 Firavun'un huzuru
add(T[48], (g, lt, d, t) => { const p = clamp(lt / 1.6); g.save(); cam(g, 1050, 1180, 1.05); pharaohScene(g, t); RS(g, lerp(300, 640, p), 1700, 0.66, { walk: p < 1 ? t * 5 : null, lean: p >= 1 ? 0.32 * ease((lt - 1.6) / 0.5) : 0, armF: [0.5, 0.6], t }); g.restore(); title(g, 'FİRAVUN NEBKAURE', t, 0.4, d + 0.4); });
// 49 Rensi konuşur
add(T[49], (g, lt, d, t) => { g.save(); cam(g, 820, 1180, 1.6); pharaohScene(g, t); RS(g, 640, 1700, 0.66, { lean: 0.28, armF: [0.9, 0.5], armB: [0.5, 0.6], talk: talkAt(t), t }); g.restore(); });
// 50 şaşırtıcı emir — karanlık
add(T[50], (g, lt, d, t) => { const p = lt / d; g.fillStyle = '#0a0503'; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = 0.25 + 0.75 * ease(p); cam(g, 960, 540, 1.0 + 0.06 * p); FR(g, 960, 3900, 3.6, { noShadow: 1, dir: -1, t }); g.restore(); g.save(); g.globalCompositeOperation = 'multiply'; const rg = g.createLinearGradient(0, 0, W, 0); rg.addColorStop(0, 'rgba(0,0,0,0.95)'); rg.addColorStop(0.5 + Math.sin(t * 9) * 0.02, 'rgba(255,190,120,1)'); rg.addColorStop(1, 'rgba(0,0,0,0.95)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); }, 0);
// 51 Firavun emir verir
add(T[51], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('thr', throneBG().c, 12), -300, -500, 2400 * 1.1, WH * 1.1); brazier(g, 300, 1250, 1.6, t, 2); g.save(); cam(g, 1100, lerp(560, 530, p), lerp(1.0, 1.06, p)); FR(g, 1000, 2600, 2.1, { noShadow: 1, dir: -1, talk: talkAt(t, 9) * (lt % 2.4 < 2.0 ? 1 : 0), armF: [1.45, 1.35 + 0.03 * Math.sin(t * 1.65)], armB: [0.2, 0.4], expr: 'det', t }); g.restore(); motes(g, t, 25, '255,190,110', 5); const s = lt / d; tag(g, 'CEVAP VERME', 480, 300, clamp((s - 0.08) / 0.05) * clamp((1 - s) / 0.05), 54); tag(g, 'KONUŞSUN', 480, 400, clamp((s - 0.35) / 0.05) * clamp((1 - s) / 0.05), 54); tag(g, 'HER SÖZÜNÜ YAZIN', 480, 500, clamp((s - 0.6) / 0.05) * clamp((1 - s) / 0.05), 54); });
// 52 "Ailesine yiyecek"
add(T[52], (g, lt, d, t) => { g.save(); cam(g, 1000, 1150, 1.25); pharaohScene(g, t, { talk: talkAt(t, 9), armF: [1.4, 0.6] }); RS(g, 640, 1700, 0.66, { lean: 0.3, armF: [0.5, 0.6], t }); g.restore(); });
// 53 on ekmek iki testi bira
add(T[53], (g, lt, d, t) => { g.save(); cam(g, 960, 1300, 1.6); col(g, 300); g.fillStyle = '#7a5a34'; g.fillRect(560, 1380, 800, 30); g.fillRect(600, 1410, 30, 140); g.fillRect(1290, 1410, 30, 140); const tw = TIM[52].w; const tb = tw[Math.min(4, tw.length - 1)][1] - T[53];
  for (let i = 0; i < 10; i++) { const a = clamp((lt - tb - i * 0.12) / 0.15); if (a > 0) bread(g, 620 + (i % 5) * 110, 1380 - Math.floor(i / 5) * 60, 0.9 * a); } for (let j = 0; j < 2; j++) { const a = clamp((lt - tb - 1.4 - j * 0.2) / 0.15); if (a > 0) beerJar(g, 1200 + j * 80, 1380, 1.2 * a); } g.restore(); tag(g, '10 EKMEK · 2 TESTİ BİRA', W / 2, 150, clamp((lt - tb - 0.3) / 0.3) * clamp((d - lt) / 0.3), 56); tag(g, 'HER GÜN', W / 2, 240, clamp((lt - tb - 1.8) / 0.3) * clamp((d - lt) / 0.3), 44); });
// 54 dostunun eliyle (gece)
add(T[54], (g, lt, d, t) => { const a = clamp(lt / 1.6), walking = lt < 1.6 || lt > 2.4, ph = t * 5; const x = lt < 1.6 ? lerp(-150, 1000, a) : lt < 2.4 ? 1000 : lerp(1000, 2200, (lt - 2.4) / 1.8); g.save(); cam(g, 1050, 1150, 1.05); night(g, -300); if (lt > 1.8) basket(g, 1130, 1330, 1); fig(g, x, 1380, 0.6, 'hizmetci', { dir: lt > 2.4 ? -1 : 1, walk: walking ? ph : null, armF: lt < 1.8 ? [1.2, 1.4] : [0.2, 0.3], armB: [0.3, 0.6], hold: lt < 1.8 ? (g2, hx, hy) => basket(g2, hx + 40, hy - 70) : null, lookX: lt > 1.6 && lt < 2.4 ? -2 : 0 }); g.restore(); mult(g, 'rgba(90,110,170,1)', 0.5); });
// 55 ailesine tahıl
add(T[55], (g, lt, d, t) => { const p = clamp(lt / 2.0); g.save(); cam(g, 1250, 1180, 1.2); oasis(g, 0); donkey(g, lerp(400, 860, p), 1480, 0.4, { load: 1, walk: p < 1 ? t * 6 : null, t }); fig(g, lerp(700, 1100, p), 1490, 0.58, 'adam', { walk: p < 1 ? t * 6 : null, armF: p >= 1 ? [1.3, 0.3] : [0.3, 0.3] }); if (p >= 1) { sack(g, 1200, 1500, 0.9); sack(g, 1270, 1505, 0.85); sack(g, 1340, 1500, 0.9); } fig(g, 1480, 1500, 0.6, 'kari', { dir: -1, armF: p >= 1 ? [2.0, 0.6] : [0.4, 0.6], armB: [0.3, 0.5] }); fig(g, 1600, 1510, 0.36, 'cocuk', { dir: -1, walk: p >= 1 ? t * 9 : null }); fig(g, 1690, 1510, 0.32, 'cocuk2', { dir: -1, armF: [2.6, 0.2] }); g.restore(); mult(g, 'rgba(255,190,140,1)', 0.25); tag(g, 'HER GÜN 3 ÖLÇEK TAHIL', W / 2, 150, clamp((lt - 1.5) / 0.3) * clamp((d - lt) / 0.3), 52); });
// 56 tekrar tekrar
add(T[56], (g, lt, d, t) => { const p = clamp(lt / 1.6); g.save(); cam(g, 1100, 1200, 1.15); courtBase(g, t); K(g, lerp(400, 820, ease(p)), 1530, 0.62, { walk: p < 1 ? walkK(t) : null, armF: p < 1 ? [0.25 * Math.sin(walkK(t)), 0.4] : [1.2, -0.2], expr: 'det', talk: p >= 1 ? talkAt(t) : 0, t }); g.restore(); bigNum(g, '1', lt, W / 2, 200, 200); });
// 57 terazi
add(T[57], (g, lt, d, t) => { const tilt = 0.3 * Math.sin(lt * 2) * Math.exp(-lt * 0.6); g.save(); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); scale(g, 1240, 900, 1.2, tilt); g.save(); cam(g, 900, 1000, 1.5); K(g, 560, 1530, 0.62, { talk: talkAt(t), armF: [1.6, -0.2 + 0.08 * Math.sin(t * 1.65)], expr: 'det', t }); g.restore(); g.restore(); sunGlow(g, 1240, 400, 600, 0.35); bigNum(g, '2', lt, 300, 200, 200); tag(g, 'ADALET BİR TERAZİDİR', 1240, 150, clamp((lt - 0.8) / 0.3) * clamp((d - lt) / 0.3), 50); });
// 58 kırbaç (gölge oyunu)
add(T[58], (g, lt, d, t) => { g.fillStyle = '#2a1408'; g.fillRect(0, 0, W, H); const lg = g.createRadialGradient(960, 420, 50, 960, 500, 900); lg.addColorStop(0, '#e0a060'); lg.addColorStop(1, '#3a1a0a'); g.fillStyle = lg; g.fillRect(0, 0, W, H);
  g.save(); KINDS.golge = { skin: '#140a05', cloth: '#140a05', hair: 'short', body: 'kilt' }; KINDS.golgeK = { skin: '#140a05', cloth: '#140a05', hair: 'curly', body: 'tunic' };
  const sw = lt > 1.6 ? Math.sin((lt - 1.6) * 7) : -1; cam(g, 960, 1200, 1.4); fig(g, 960, 1500, 0.62, 'golgeK', { sit: lt > 1.8 ? 'kneel' : null, armF: [2.4, 0.9], armB: [2.2, 1.0], noShadow: 1 }); fig(g, 650, 1500, 0.62, 'golge', { armF: [1.5 + 1.2 * sw, 0], hold: whip, noShadow: 1 }); fig(g, 1270, 1500, 0.62, 'golge', { dir: -1, armF: [1.5 - 1.2 * sw, 0], hold: whip, noShadow: 1 }); g.restore();
  if (lt > 1.6 && Math.sin((lt - 1.6) * 7) > 0.92) { g.fillStyle = 'rgba(255,230,200,0.35)'; g.fillRect(0, 0, W, H); } bigNum(g, '3', lt, 260, 200, 200); });
// 59 ertesi gün yine kapıda
add(T[59], (g, lt, d, t) => { const p = clamp(lt / 1.5); g.save(); cam(g, 1100, 1200, 1.2); courtBase(g, t); K(g, lerp(450, 820, ease(p)), 1530, 0.62, { walk: p < 1 ? walkK(t) * 0.8 : null, armF: [0.3, 0.4], expr: 'det', t }); g.save(); g.strokeStyle = 'rgba(240,235,220,0.9)'; g.lineWidth = 10; g.restore(); g.restore(); mult(g, 'rgba(255,210,160,1)', 0.25); tag(g, 'ERTESİ GÜN…', W / 2, 150, clamp((lt - 0.2) / 0.3) * clamp((d - lt) / 0.3), 52); });
// 60 "Doğruyu söyle"
add(T[60], (g, lt, d, t) => { const p = P(lt, d); g.save(); cam(g, 820, lerp(1060, 980, p), lerp(1.6, 1.9, p)); col(g, 300); rays(g, 600, 300, t, 0.16, 11, 1.3); K(g, 820, 1530, 0.62, { armF: [2.2 + 0.12 * Math.sin(t * 1.10), 0.4], armB: [0.8, -0.3], talk: talkAt(t, 12), expr: 'angry', t }); g.restore(); sunGlow(g, 500, 300, 900, 0.35); motes(g, t, 50); tag(g, 'ADALET SONSUZA KADAR KALIR', 1380, 200, clamp((lt - 2.0) / 0.3) * clamp((d - lt) / 0.3), 48); });
// 61 4-5-6 montaj
add(T[61], (g, lt, d, t) => { const dd = d / 3, k = Math.min(3, 1 + Math.floor(lt / dd)), lk = lt - (k - 1) * dd; const poses = [[2.0, -0.9], [1.1, 0.2], [2.6, -0.3]]; const sky = ['#f1c27a', '#e9a76a', '#f6e4bc'][k - 1]; g.save(); cam(g, 1050 + (k % 2 ? -40 : 40), 1150, 1.25 + 0.05 * k + 0.04 * eo(lk / 0.2)); courtBase(g, t); g.globalCompositeOperation = 'multiply'; g.fillStyle = sky; g.fillRect(-3000, -3000, 9000, 9000); g.globalCompositeOperation = 'source-over'; K(g, 820, 1530, 0.62, { armF: poses[k - 1], armB: [0.7, -0.2], talk: talkAt(t, 13), expr: 'angry', lean: 0.05 * k, t }); g.restore(); bigNum(g, String(3 + k), lk, W / 2, 200, 200); });
// 62 kâtip yazar
add(T[62], (g, lt, d, t) => { const p = lt / d; g.fillStyle = '#3a2412'; g.fillRect(0, 0, W, H); g.save(); g.translate(960, 560); g.rotate(-0.05); g.drawImage(papyrusTex(), -1100, -800, 2200, 1600); const n = Math.floor(clamp(p * 1.2) * 48); srand(12); for (let i = 0; i < 48; i++) { const c = i % 6, r = (i / 6) | 0, k = (rnd() * 9) | 0; if (i < n) glyph(g, k, -760 + r * 200, -330 + c * 120, 70, 'rgba(40,22,10,0.85)'); }
  const i = Math.min(n, 47), cx = -760 + ((i / 6) | 0) * 200 + 40, cy = -330 + (i % 6) * 120 + 40 + Math.sin(t * 20) * 6; g.lineWidth = 5; g.strokeStyle = INK; g.save(); g.translate(cx, cy); g.rotate(0.5); g.fillStyle = 'rgba(40,20,8,0.18)'; g.fillRect(14, -230, 14, 250); g.fillStyle = '#6a4a26'; g.beginPath(); g.moveTo(-6, -260); g.lineTo(6, -260); g.lineTo(3, 0); g.lineTo(0, 10); g.lineTo(-3, 0); g.closePath(); g.fill(); g.stroke(); g.restore();  g.restore(); mult(g, 'rgba(255,190,120,1)', 0.3); sunGlow(g, 1500, 200, 900, 0.3); }, 0.25);
// 63 dokuzuncu: umut tükenir
add(T[63], (g, lt, d, t) => { g.save(); cam(g, 1000, 1200, 1.3); courtBase(g, t); K(g, 820, 1530, 0.62, { sit: 'kneel', expr: 'sad', armF: [0.6, 0.6], armB: [0.4, 0.6], lean: 0.25, headTilt: 0.15, t }); g.restore(); mult(g, 'rgba(190,150,170,1)', 0.35); bigNum(g, '9', lt, W / 2, 200, 200); });
// 64 Anubis'e şikâyet
add(T[64], (g, lt, d, t) => { const ins = lt > d * 0.6; if (!ins) { g.save(); cam(g, 820, 1020, 2.0); col(g, 300); K(g, 820, 1530, 0.62, { armF: [1.7, -0.1], armB: [0.4, 0.4], talk: talkAt(t, 12), expr: 'angry', t }); g.restore(); mult(g, 'rgba(200,140,120,1)', 0.3); } else { g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H); g.save(); cam(g, 1050, 1150, 1.5 + (lt - d * 0.6) * 0.08); anubis(g, 960, 1420, 1.1, 0.6 + 0.4 * Math.abs(Math.sin(t * 4))); g.restore(); mult(g, 'rgba(120,110,160,1)', 0.5); tag(g, 'ANUBİS', W / 2, 160, clamp((lt - d * 0.6) / 0.3), 60); } });
// 65 arkasını döner
add(T[65], (g, lt, d, t) => { const p = clamp(lt / d); g.save(); cam(g, 1000, 1200, 1.15); courtBase(g, t); K(g, lerp(820, 200, p), 1530, 0.62, { dir: -1, walk: walkK(t) * 0.8, armF: [0.2 * Math.sin(walkK(t)), 0.3], expr: 'sad', t }); g.restore(); });
// 66 muhafızlar geri getirir
add(T[66], (g, lt, d, t) => { const p = lt / d, ph = t * 8; g.save(); cam(g, 1100, 1250, 1.05); nile(g, 1800, t); const back = p > 0.5, q = back ? (p - 0.5) * 2 : p * 2; const kx = back ? lerp(500, 1300, q) : 500; K(g, kx, 1490, 0.62, { dir: back ? 1 : -1, walk: back || q < 1 ? walkK(t) : null, armF: back ? [0.9, 0.3] : [0.3, 0.3], expr: 'sad', t }); for (let j = 0; j < 2; j++) fig(g, back ? kx + (j ? 160 : -160) : lerp(1900 + j * 160, 700 + j * 160, q), 1490 + j * 10, 0.62, 'muhafiz', { dir: back ? 1 : -1, walk: ph + j, hold: spear, armF: [0.6, 0.6], armB: [-0.4, 0.4] }); g.restore(); g.save(); g.translate(-((1800 * 1.25) % 600), 0); barley(g, -200, W + 700, 900, t, 4); g.restore(); });
// 67 korku
add(T[67], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); g.save(); cam(g, 960, 560, lerp(1.0, 1.08, p)); K(g, 850, 3120, 2.7, { noShadow: 1, expr: 'sad', lookX: -1 + Math.sin(t * 6) * 0.8, t }); g.restore(); g.save(); g.fillStyle = 'rgba(200,230,255,0.85)'; g.beginPath(); g.ellipse(1100, 330 + lt * 30, 12, 20, 0, 0, PI * 2); g.fill(); g.restore(); mult(g, 'rgba(170,170,200,1)', 0.35); });
// 68 "Korkma köylü"
add(T[68], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); g.save(); cam(g, 960, 560, lerp(1.0, 1.06, p)); RS(g, 1050, 3120, 2.7, { noShadow: 1, dir: -1, talk: speaking(68, t) ? talkAt(t) : 0, expr: 'n', t }); g.restore(); sunGlow(g, 400, 300, 900, 0.4); motes(g, t, 30); });
// 69 papirüs rulo + mühür
add(T[69], (g, lt, d, t) => { const p = clamp(lt / (d * 0.7)); g.fillStyle = '#2a1608'; g.fillRect(0, 0, W, H); g.save(); g.translate(960, 560); const w = lerp(1500, 160, ease(p)); g.drawImage(papyrusTex(), -w / 2, -320, w, 640); srand(5); for (let i = 0; i < Math.floor(w / 90); i++) for (let r = 0; r < 4; r++) glyph(g, (rnd() * 9) | 0, -w / 2 + 50 + i * 90, -200 + r * 130, 60, 'rgba(40,22,10,0.8)'); g.fillStyle = '#c9a86a'; g.fillRect(-w / 2 - 30, -340, 60, 680); g.fillRect(w / 2 - 30, -340, 60, 680); if (p >= 1) { const a = eo((lt - d * 0.7) / 0.3); g.beginPath(); g.arc(0, 0, 90 * a, 0, PI * 2); g.fillStyle = '#9a2a1e'; g.fill(); g.strokeStyle = '#5a1008'; g.lineWidth = 6; g.stroke(); glyph(g, 1, 0, 0, 80 * a, '#f0c0a0'); } g.restore(); mult(g, 'rgba(255,180,110,1)', 0.3); tag(g, 'DOKUZ KONUŞMA', W / 2, 140, clamp((lt - 0.3) / 0.3), 56); });
// 70 Firavun okur, beğenir
add(T[70], (g, lt, d, t) => { g.save(); cam(g, 1050, 1150, 1.3); pharaohScene(g, t, { expr: 'smirk', headTilt: 0.02 * Math.sin(t * 1.21), armF: [1.5, 0.3], hold: scroll(360) }); RS(g, 640, 1700, 0.66, { lean: 0.25, armF: [0.5, 0.6], t }); g.restore(); sunGlow(g, 1100, 700, 700, 0.3); });
// 71 "Hükmü sen ver"
add(T[71], (g, lt, d, t) => { g.save(); cam(g, 1100, 1100, 1.7); pharaohScene(g, t, { talk: speaking(71, t) ? talkAt(t, 9) : 0, armF: [1.6, -0.2], expr: 'det' }); g.restore(); });
// 72 Nemtinaht getirilir
add(T[72], (g, lt, d, t) => { const p = clamp(lt / d), ph = t * 6; g.save(); cam(g, 1050, 1180, 1.1); pharaohScene(g, t); const x = lerp(-200, 650, p); fig(g, x - 180, 1700, 0.64, 'muhafiz', { walk: p < 1 ? ph : null, hold: spear, armF: [0.6, 0.6] }); NM(g, x, 1700, 0.62, { walk: p < 1 ? ph + 1 : null, expr: 'sad', armF: [0.2, 0.2], headTilt: 0.15, t }); fig(g, x + 180, 1700, 0.64, 'muhafiz', { walk: p < 1 ? ph + 2 : null, hold: spear, armF: [0.6, 0.6] }); g.restore(); });
// 73 envanter
add(T[73], (g, lt, d, t) => { g.save(); cam(g, 1150, 1230, 1.1); nile(g, 900, t); estate(g, 1550, 1250, 0.8); const tw = TIM[72].w, at = k => tw[Math.min(k, tw.length - 1)][1] - T[73]; const items = [['ARPA', 6, (g2) => { sack(g2, 500, 1500, 1); sack(g2, 600, 1510, 0.9); sack(g2, 700, 1500, 1); }], ['BUĞDAY', 7, (g2) => { sack(g2, 860, 1500, 1, '#e0c890'); sack(g2, 960, 1505, 0.9, '#e0c890'); }], ['EŞEKLER', 8, (g2) => { donkey(g2, 1250, 1470, 0.36, { t }); donkey(g2, 1550, 1465, 0.34, { t: t + 2, col: '#7d7064' }); }], ['DOMUZLAR', 9, (g2) => { pig(g2, 1800, 1520, 0.5); pig(g2, 1950, 1530, 0.45, { dir: -1 }); }], ['DAVARLAR', 10, (g2) => { quadruped(g2, 2150, 1510, 0.5, { horn: 1 }); quadruped(g2, 2300, 1520, 0.45, { col: '#f0ece0', dir: -1 }); }]];
  for (const [, k, f] of items) { const a = clamp((lt - at(k)) / 0.25); if (a > 0) { g.save(); g.globalAlpha = a; f(g); g.restore(); } } fig(g, 480, 1520, 0.56, 'katip', { armF: [1.5, 0.0], armB: [1.4, 0.1], hold: scroll(300), talk: talkAt(t, 10) }); g.restore(); items.forEach(([s, k], i) => tag(g, s, 260 + i * 350, 150, clamp((lt - at(k)) / 0.25) * clamp((d - lt) / 0.3), 52)); });
// 74 hepsi köylüye
add(T[74], (g, lt, d, t) => { const ph = t * 5.8; g.save(); cam(g, 960, 1250, 1.05); nile(g, 2000 + lt * 80, t); const px = 1500; quadruped(g, px - 1700, 1480, 0.4, { walk: ph, horn: 1 }); pig(g, px - 1480, 1490, 0.4, {}); donkey(g, px - 1220, 1474, 0.4, { load: 1, walk: ph + 1.4, t, col: '#7d7064' }); donkey(g, px - 820, 1478, 0.4, { load: 1, walk: ph + 2, t }); donkey(g, px - 420, 1470, 0.42, { load: 1, walk: ph + 0.7, t, rope: 1 }); K(g, px, 1490, 0.62, { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], expr: 'det', t }); g.restore(); g.save(); cam(g, 960, 1250, 1.05); NM(g, 120, 1760, 0.85, { expr: 'sad', armF: [0, 0.1], armB: [0, 0.1], headTilt: 0.18 }); g.restore(); g.save(); g.globalCompositeOperation = 'multiply'; const lg = g.createLinearGradient(0, 0, 700, 0); lg.addColorStop(0, 'rgba(40,30,40,0.85)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, H); g.restore(); motes(g, t, 40); });
// 75 gün batımı
add(T[75], (g, lt, d, t) => { const p = lt / d, ph = t * 5.4, wx = 900 + lt * 50; g.save(); cam(g, 960, lerp(1180, 1120, ease(p)), 1.0); nile(g, 600, t, { sunX: 1060, sunY: 820, sunA: 0.9 }); g.globalCompositeOperation = 'multiply'; const sg = g.createLinearGradient(0, 600, 0, 1800); sg.addColorStop(0, '#9a5a7a'); sg.addColorStop(0.3, '#f08a4a'); sg.addColorStop(0.5, '#e07840'); sg.addColorStop(1, '#5a3040'); g.fillStyle = sg; g.fillRect(-1000, 0, 5000, 3000); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(255,200,120,0.9)'; g.beginPath(); g.arc(1270, 820, 110, 0, PI * 2); g.fill(); sunGlow(g, 1270, 820, 700, 0.6, '255,170,90'); KINDS.sil = { skin: '#2a1610', cloth: '#2a1610', hair: 'curly', body: 'tunic' }; donkey(g, wx - 520, 1480, 0.36, { load: 1, walk: ph + 2, t, col: '#2a1610' }); donkey(g, wx - 160, 1475, 0.37, { load: 1, walk: ph + 0.7, t, col: '#2a1610' }); fig(g, wx + 150, 1485, 0.54, 'sil', { walk: ph, armB: [-0.6, 0.9] }); g.restore(); srand(3); for (let i = 0; i < 14; i++) glyph(g, (rnd() * 9) | 0, 320 + i * 100, 200, 60, `rgba(255,220,150,${0.5 * ease(p * 2)})`); motes(g, t, 50, '255,190,120', 8); });
// 76 köylünün yüzü
add(T[76], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); mult(g, 'rgba(240,170,110,1)', 0.6); g.save(); cam(g, 960, 560, lerp(1.0, 1.08, p)); K(g, 850, 3120, 2.7, { noShadow: 1, expr: 'det', t }); g.restore(); motes(g, t, 40); });
// 77 soru + kapanış
add(T[77], (g, lt, d, t) => { const p = P(lt, d); g.drawImage(blurred('col', colonnadeBG().c, 14), -300, -700, 2800, WH); mult(g, 'rgba(240,170,110,1)', 0.6); g.save(); cam(g, 960, 560, 1.08 + 0.04 * p); K(g, 850, 3120, 2.7, { noShadow: 1, expr: 'det', lookX: lerp(0, 1.5, ease(lt / 0.8)), t }); g.restore(); motes(g, t, 40);
  if (t > END - 3.2) { const a = ease((t - (END - 3.2)) / 0.6); g.save(); g.fillStyle = `rgba(8,4,2,${0.8 * a})`; g.fillRect(0, 0, W, H); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '150px Anton'; g.fillStyle = '#f3d27a'; g.fillText('BELAGATLİ KÖYLÜ', W / 2, H / 2 - 40); g.font = '46px Anton'; g.fillStyle = '#e9dcc0'; g.fillText('MISIR · YAKLAŞIK 4.000 YIL ÖNCE', W / 2, H / 2 + 80); g.restore(); } });

// ---- altyazı ----
const CH = [];
for (const s of TIM) { const w = s.w; const n = Math.ceil(w.length / 5), per = Math.ceil(w.length / n); for (let j = 0; j < w.length; j += per) { const part = w.slice(j, j + per); CH.push({ a: part[0][1], b: (j + per >= w.length ? s.b + 0.15 : w[j + per][1]), w: part, q: s.q }); } }
function subs(g, t) {
  const c = CH.find(c => t >= c.a && t < c.b); if (!c) return;
  const pop = 1 + 0.05 * (1 - eo((t - c.a) / 0.12));
  g.save(); g.translate(W / 2, 975); g.scale(pop, pop); g.font = '66px Anton'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const words = c.w.map(x => x[0].replace(/[“”"]/g, '').toLocaleUpperCase('tr-TR'));
  const sp = 18, ws = words.map(w => g.measureText(w).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  if (tw > 1700) { const f = 1700 / tw; g.scale(f, f); }
  let x = -tw / 2;
  for (let i = 0; i < words.length; i++) { const on = t >= c.w[i][1] - 0.02; g.lineWidth = 14; g.strokeStyle = '#120804'; g.strokeText(words[i], x, 0); g.fillStyle = on ? (c.q ? '#ffe9a8' : '#ffd23f') : '#ffffff'; g.fillText(words[i], x, 0); x += ws[i] + sp; }
  g.restore();
}

// ---- ana çizim ----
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
  subs(g, t);
  if (t < 0.35) { g.fillStyle = `rgba(0,0,0,${1 - t / 0.35})`; g.fillRect(0, 0, W, H); }
  g.restore();
}
