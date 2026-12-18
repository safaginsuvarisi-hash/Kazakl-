// Belagatli Köylü — çekimler
const T = [0, ...TIM.map(s => s.a)]; // T[1]..T[20]
function cam(g, cx, cy, z) { g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); }
const talkAt = (t, sp = 11) => clamp(0.35 + 0.65 * Math.sin(t * sp) * Math.sin(t * sp * 0.37 + 1), 0, 1);
const blinkAt = (t, seed = 0) => ((t + hash(seed) * 3) % 3.3) < 0.12;
let BLUR = {};
function blurred(key, src, px) { if (!BLUR[key]) { const c = mkC(src.width, src.height), x = c.getContext('2d'); x.filter = `blur(${px}px)`; x.drawImage(src, 0, 0); BLUR[key] = c; } return BLUR[key]; }

// ---- sahne parçaları ----
function nileScene(g, camX, t, o = {}) {
  const n = nileBG();
  g.drawImage(n.far, -camX * 0.35 - 200, 0);
  sunGlow(g, o.sunX ?? 860, o.sunY ?? 520, 700, o.sunA ?? 0.55);
  // kuşlar
  g.save(); g.strokeStyle = 'rgba(60,40,25,0.6)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const bx = (200 + i * 90 + t * 40 - camX * 0.2) % 1400, by = 380 + i * 22 + Math.sin(t + i) * 10, f = Math.sin(t * 8 + i) * 8; g.beginPath(); g.moveTo(bx - 14, by - f); g.quadraticCurveTo(bx - 5, by - 6, bx, by); g.quadraticCurveTo(bx + 5, by - 6, bx + 14, by - f); g.stroke(); } g.restore();
  g.drawImage(n.near, -camX - 200, 0);
  g.fillStyle = '#dcbf8e'; g.fillRect(-500, 1566, 3000, 1500);
}
function roll(len) { return (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.2); g.beginPath(); g.roundRect(-40, -len / 2, 80, len, 30); g.fillStyle = '#c23a2a'; g.fill(); g.stroke(); g.fillStyle = '#f0e4c8'; g.fillRect(-40, -len / 2 + 30, 80, 14); g.fillRect(-40, len / 2 - 44, 80, 14); g.restore(); }; }
const stick = ang => (g, x, y) => { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#5a3a1e'; g.beginPath(); g.roundRect(-10, -380, 20, 460, 8); g.fill(); g.stroke(); g.restore(); };
const crook = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.25); g.lineWidth *= 1; g.fillStyle = '#e3b437'; g.beginPath(); g.roundRect(-10, -260, 20, 360, 8); g.fill(); g.stroke(); g.beginPath(); g.arc(28, -260, 38, PI, 2 * PI); g.lineWidth = 26; g.strokeStyle = '#23336e'; g.stroke(); g.restore(); };
const basket = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 40, 110, 70, 0, 0, PI); g.lineTo(-110, 40); g.fillStyle = '#a77d42'; g.fill(); g.stroke(); g.fillStyle = '#d9a45a'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 38, 28 - Math.abs(i) * 4, 30, 24, 0, 0, PI * 2); g.fill(); g.stroke(); } g.restore(); };
const scroll = w => (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#e8d3a0'; g.fillRect(-20, -40, w, 80); g.strokeRect(-20, -40, w, 80); srand(4); for (let i = 0; i < w / 40; i++) glyph(g, (rnd() * 9) | 0, i * 40, 0, 26, 'rgba(60,35,15,0.7)'); g.restore(); };

function colScene(g, ox, t) { const c = colonnadeBG(); g.drawImage(c.c, -ox, 0); g.fillStyle = '#a8855a'; g.fillRect(-500, 1918, 3000, 1500); g.fillRect(-1000, -500, 1000 - ox, 3500); }
function throneScene(g, t, ox = 110) { g.drawImage(throneBG().c, -ox, 0); g.fillStyle = '#1a0e06'; g.fillRect(-500, 1918, 3000, 1500); }

function title(g, txt, t, a0, a1, y = 210, size = 62) {
  const a = clamp((t - a0) / 0.4) * clamp((a1 - t) / 0.4); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.font = `${size}px Anton`; g.letterSpacing = '6px';
  g.fillStyle = 'rgba(20,10,4,0.55)'; g.fillRect(W / 2 - 330, y - size * 0.95, 660, size * 1.4);
  g.fillStyle = '#f3d27a'; g.fillText(txt, W / 2, y); g.restore();
}

// ---- çekim listesi: [başlangıç, çizim(g, lt, d, t), geçiş] ----
const S = [];
const add = (t0, f, x = 0.22) => S.push([t0, f, x]);

// 0: kanca — avlu, Rensi susuyor
add(0, (g, lt, d, t) => {
  const p = ease(lt / d);
  g.save(); cam(g, lerp(560, 820, p), lerp(1250, 1120, p), lerp(1.05, 1.55, p));
  colScene(g, 250, t);
  fig(g, 300, 1520, 0.62, 'koylu', { armF: [1.1 + 0.35 * Math.sin(t * 3), -0.4 + 0.3 * Math.sin(t * 2.3)], armB: [0.5, 0.8], talk: talkAt(t), expr: 'det', blink: blinkAt(t, 1) });
  fig(g, 800, 1580, 0.62, 'rensi', { sit: 'chair', dir: -1, armF: [0.55, 1.0], armB: [0.45, 1.05], blink: blinkAt(t, 2), lookX: -1 });
  fig(g, 990, 1840, 0.5, 'katip', { sit: 'cross', dir: -1, armF: [0.75, 0.9], armB: [0.6, 1.0] });
  g.restore();
  motes(g, t, 30);
  title(g, 'MISIR · M.Ö. 2000', t, 0.3, d - 0.2);
}, 0);
// 1: Rensi yüz yakın
add(3.1, (g, lt, d, t) => {
  const p = ease(lt / d);
  g.drawImage(blurred('col', colonnadeBG().c, 14), -380, -200, 1700 * 1.2, H * 1.2);
  g.save(); cam(g, 540, 820, lerp(1.0, 1.08, p));
  fig(g, 700, 3420, 3.0, 'rensi', { dir: -1, noShadow: 1, blink: lt > 1.2 && lt < 1.32, lookX: -1 });
  g.restore();
  // ön planda köylünün eli (flu)
  g.save(); g.filter = 'blur(10px)'; g.fillStyle = KINDS.koylu.skin; const hx = 120 + Math.sin(t * 3) * 60, hy = 1500 + Math.cos(t * 2.2) * 80;
  g.beginPath(); g.ellipse(hx, hy, 120, 90, 0.4, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(hx - 200, hy + 220, 120, 260, -0.6, 0, PI * 2); g.fill(); g.filter = 'none'; g.restore();
  motes(g, t, 20);
});
// 2: Firavun tahtta
add(T[2], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.save(); cam(g, 560, lerp(1150, 1000, p), lerp(1.0, 1.32, p));
  throneScene(g, t);
  rays(g, 540, -200, t, 0.12, 7, 0.6);
  throne(g, 520, 1450, 0.75);
  fig(g, 560, 1450, 0.75, 'firavun', { sit: 'chair', armF: [0.7, 1.2], armB: [0.5, 1.2], hold: crook, blink: blinkAt(t, 3) });
  brazier(g, 150, 1460, 0.9, t, 1); brazier(g, 960, 1460, 0.9, t, 2);
  g.restore();
  motes(g, t, 30, '255,200,120', 3);
});
// 3: Nil kıyısında yürüyüş
add(T[3], (g, lt, d, t) => {
  const cx = 200 + lt * 95, wx = 620 + lt * 95;
  g.save(); cam(g, 540, 1240, 1.12);
  nileScene(g, cx, t);
  const ph = t * 6.2, px = 780;
  donkey(g, px - 860, 1478, 0.4, { load: 1, walk: ph + 2, t });
  donkey(g, px - 440, 1470, 0.42, { load: 1, walk: ph + 0.7, t, rope: 1 });
  g.save(); g.strokeStyle = '#6b4a2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(px - 255, 1220); g.quadraticCurveTo(px - 130, 1280, px - 20, 1190); g.stroke(); g.restore();
  fig(g, px, 1488, 0.6, 'koylu', { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], blink: blinkAt(t, 4) });
  dust(g, px - 40, 1480, t, 0.6, 1); dust(g, px - 460, 1470, t, 0.6, 2);
  g.restore();
  g.save(); g.translate(-(cx * 1.25) % 400, 0); barley(g, -200, 1600, 1560, t, 4); g.restore();
  motes(g, t, 30);
  title(g, 'KÖYLÜ HUNANUP', t, 0.4, d - 0.2, 260, 70);
});
// 4: Nemtinaht sinsi
add(T[4], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.save(); cam(g, 470, lerp(1000, 960, p), lerp(1.9, 2.1, p));
  nileScene(g, 800, t);
  fig(g, 430, 1490, 0.62, 'nemti', { expr: 'smirk', armF: [0.4, 1.6], armB: [0.2, 0.6], hold: roll(240), lookX: 1, blink: blinkAt(t, 5) });
  g.restore();
  barley(g, -100, 1200, 1660, t, 6);
  title(g, 'AÇGÖZLÜ NEMTİNAHT', t, 0.3, d + 0.6, 260, 70);
});
// 5: kumaş seriliyor
add(T[4] + 1.5, (g, lt, d, t) => {
  const p = ease(lt / (d - 0.3));
  g.save(); cam(g, 560, 1260, 1.12);
  nileScene(g, 900, t);
  const x1 = lerp(330, 1000, p);
  // kumaş şeridi
  g.save(); g.beginPath(); g.moveTo(300, 1440); g.lineTo(x1, 1440); g.lineTo(x1 + 30, 1510); g.lineTo(270, 1510); g.closePath();
  const cg = g.createLinearGradient(0, 1440, 0, 1510); cg.addColorStop(0, '#e9dcc0'); cg.addColorStop(1, '#cbb890'); g.fillStyle = cg; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.clip(); g.fillStyle = '#b8352a'; g.fillRect(0, 1450, 1400, 9); g.fillRect(0, 1494, 1400, 9); g.fillStyle = '#2c6fa8'; for (let x = 300; x < x1; x += 60) g.fillRect(x, 1468, 26, 14); g.restore();
  g.beginPath(); g.ellipse(x1 + 15, 1470, 26, 44, 0.2, 0, PI * 2); g.fillStyle = '#e1d2b0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  fig(g, 230, 1470, 0.6, 'nemti', { expr: 'smirk', lean: 0.25 * (1 - p), armF: [1.2 - p * 0.6, 0.2], armB: [0.8, 0.3], lookX: 1 });
  g.restore();
  barley(g, -100, 1200, 1600, t, 7);
  motes(g, t, 20);
});
// 6: köylü geliyor, tarlaya kayıyor
add(T[5], (g, lt, d, t) => {
  const p = clamp(lt / 1.4), q = ease((lt - 1.5) / 1.0);
  const wx = lerp(-150, 230, p), wy = 1488 + q * 70, wx2 = wx + q * 60;
  const walking = p < 1 || (q > 0 && q < 1), ph = walking ? t * 6.2 : 0.0;
  g.save(); cam(g, 560, 1270, 1.12);
  nileScene(g, 900, t);
  g.save(); g.beginPath(); g.moveTo(300, 1440); g.lineTo(1000, 1440); g.lineTo(1030, 1510); g.lineTo(270, 1510); g.closePath(); const cg = g.createLinearGradient(0, 1440, 0, 1510); cg.addColorStop(0, '#e9dcc0'); cg.addColorStop(1, '#cbb890'); g.fillStyle = cg; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.clip(); g.fillStyle = '#b8352a'; g.fillRect(0, 1450, 1400, 9); g.fillRect(0, 1494, 1400, 9); g.fillStyle = '#2c6fa8'; for (let x = 300; x < 1000; x += 60) g.fillRect(x, 1468, 26, 14); g.restore();
  fig(g, 980, 1440, 0.52, 'nemti', { dir: -1, expr: 'smirk', armF: [0.1, 1.9], armB: [0.1, 1.9] });
  donkey(g, wx2 - 560, wy - 8, 0.4, { load: 1, walk: walking ? ph + 2 : null, t });
  fig(g, wx2, wy, 0.6, 'koylu', { walk: walking ? ph : null, armB: [-0.3, 0.6], armF: [walking ? 0.2 : 0.6, walking ? 0.3 : 0.9], expr: q > 0 ? 'sad' : 'n', lookX: 1 });
  g.restore();
  barley(g, -100, 1200, 1620, t, 8);
  motes(g, t, 20);
});
// 7: eşek arpayı yiyor
add(T[5] + 2.6, (g, lt, d, t) => {
  const p = ease(lt / 1.0);
  g.save(); cam(g, 640, 1380, 2.4);
  nileScene(g, 950, t);
  donkey(g, 430, 1560, 0.5, { load: 1, headDown: p * 0.9, chew: lt > 1.0, t, stalk: lt > 1.0 ? clamp(1 - (lt - 1.0) / 1.2) : 0 });
  g.restore();
  g.save(); g.translate(-200, 0); barley(g, -100, 1500, 1480, t, 9, 0.8); g.restore();
  motes(g, t, 15);
}, 0.15);
// 8: "Bahane hazırdı" — Nemtinaht işaret ediyor
add(T[6], (g, lt, d, t) => {
  const p = eo(lt / 0.35);
  g.save(); cam(g, 520, 960, lerp(2.4, 2.7, p));
  nileScene(g, 600, t);
  fig(g, 540, 1500, 0.62, 'nemti', { dir: -1, expr: 'angry', talk: talkAt(t, 14), armF: [lerp(0.4, 1.7, p), -0.1], armB: [0.2, 0.5] });
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(200,60,40,${0.35 * (1 - lt / d) + 0.1})`; g.fillRect(0, 0, W, H); g.restore();
}, 0);
// 9: el koyma
add(T[7], (g, lt, d, t) => {
  const p = lt / d, ph = t * 6;
  g.save(); cam(g, 520, 1230, 1.3);
  nileScene(g, 700, t);
  const lead = 560 + p * 420;
  donkey(g, lead + 120, 1440, 0.34, { load: 1, walk: ph + 2, t, rope: 1 });
  fig(g, lead + 420, 1450, 0.5, 'adam', { walk: ph, armB: [-0.9, 0.3], armF: [0.3 * Math.sin(ph), 0.3] });
  donkey(g, lead - 260, 1440, 0.34, { load: 1, walk: ph + 0.7, t, rope: 1 });
  fig(g, lead + 40, 1450, 0.5, 'adam', { walk: ph + 1, armB: [-0.9, 0.3] });
  const hit = lt > 1.2 && lt < 1.7;
  fig(g, 90, 1530, 0.6, 'koylu', { sit: 'kneel', armF: [lt < 1.2 ? 1.6 : 2.6, lt < 1.2 ? -0.1 : 0.9], armB: [lt < 1.2 ? 1.2 : 2.4, 0.9], expr: 'sad', lean: lt < 1.2 ? 0.15 : -0.05, talk: talkAt(t) * 0.4 });
  fig(g, 560, 1540, 0.62, 'nemti', { dir: -1, expr: 'angry', armF: [lt < 1.2 ? 2.8 : lt < 1.45 ? 1.7 : 2.6, 0], hold: stick(0.2), armB: [0.3, 0.5] });
  dust(g, 160, 1530, t, hit ? 1.4 : 0.4, 9);
  g.restore();
  if (hit) { g.save(); g.fillStyle = `rgba(255,240,220,${0.6 * (1 - (lt - 1.2) / 0.5)})`; g.fillRect(0, 0, W, H); g.restore(); }
  barley(g, -100, 1200, 1660, t, 10);
});
// 10: Rensi'ye gidiş
add(T[8], (g, lt, d, t) => {
  const p = clamp(lt / 1.8), walking = p < 1, ph = t * 6;
  g.save(); cam(g, lerp(500, 620, ease(lt / d)), 1230, 1.08);
  colScene(g, 250, t);
  fig(g, 800, 1580, 0.62, 'rensi', { sit: 'chair', dir: -1, armF: [0.55, 1.0], armB: [0.45, 1.05], lookX: -1, blink: blinkAt(t, 2) });
  fig(g, 960, 1460, 0.56, 'memur', { dir: -1, armF: [0.15, 0.3], armB: [0.1, 0.3] });
  fig(g, 1110, 1450, 0.56, 'memur2', { dir: -1, armF: [0.15, 0.3], armB: [0.1, 0.3] });
  fig(g, 990, 1840, 0.5, 'katip', { sit: 'cross', dir: -1, armF: [0.75, 0.9], armB: [0.6, 1.0] });
  fig(g, lerp(-100, 330, ease(p)), 1530, 0.62, 'koylu', { walk: walking ? ph : null, armF: [walking ? 0.25 * Math.sin(ph) : 0.4, 0.4], armB: [-0.2, 0.4], expr: 'det' });
  g.restore();
  motes(g, t, 30);
  title(g, 'BÜYÜK KÂHYA RENSİ', t, 0.5, d + 1.0, 260, 70);
});
// 11: memurlar omuz silkiyor
add(T[9], (g, lt, d, t) => {
  const sh = lt < 1.5 ? ease(lt / 0.6) : 1 - 0.3 * ease((lt - 1.5) / 0.5), q = lt > 2.0;
  g.save(); cam(g, 960, 1090, 1.9 + lt * 0.03);
  colScene(g, 250, t);
  fig(g, 800, 1580, 0.62, 'rensi', { sit: 'chair', dir: -1, armF: [0.55, 1.0], armB: [0.45, 1.05], lookX: -1 });
  fig(g, 960, 1460, 0.56, 'memur', { dir: -1, expr: 'smirk', armF: [lerp(0.15, 0.6, sh), lerp(0.3, -2.0, sh)], armB: [lerp(0.1, 0.5, sh), lerp(0.3, -2.0, sh)], headTilt: 0.1 * sh, talk: q ? talkAt(t, 12) : 0 });
  fig(g, 1110, 1450, 0.56, 'memur2', { dir: -1, expr: 'smirk', armF: [q ? 0.9 + 0.3 * Math.sin(t * 5) : 0.2, q ? -0.6 : 0.3], armB: [0.1, 0.3], talk: q ? talkAt(t + 1, 10) * 0.6 : 0, headTilt: -0.05 });
  g.restore();
  motes(g, t, 20);
});
// 12: köylü coşkuyla konuşuyor
add(T[11], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.save(); cam(g, 330, lerp(1080, 1000, p), lerp(1.55, 1.75, p));
  colScene(g, 250, t);
  rays(g, 300, 300, t, 0.14, 9, 1.2);
  fig(g, 330, 1530, 0.62, 'koylu', { armF: [1.6 + 0.6 * Math.sin(t * 2.6), -0.6 + 0.5 * Math.sin(t * 3.1)], armB: [0.9 + 0.4 * Math.sin(t * 2.1 + 1), -0.4], talk: talkAt(t, 12), expr: 'det', headTilt: -0.06 });
  g.restore();
  sunGlow(g, 200, 600, 700, 0.3);
  motes(g, t, 40);
});
// 13: Rensi Firavun'un önünde
add(T[11] + 2.2, (g, lt, d, t) => {
  g.save(); cam(g, 560, 1180, 1.0 + lt * 0.02);
  throneScene(g, t);
  rays(g, 540, -200, t, 0.1, 7, 0.6);
  throne(g, 700, 1450, 0.7);
  fig(g, 740, 1450, 0.7, 'firavun', { sit: 'chair', dir: 1, armF: [0.7, 1.2], armB: [0.5, 1.2], hold: crook });
  fig(g, 300, 1700, 0.66, 'rensi', { lean: 0.32, armF: [0.6, 0.8], armB: [0.5, 0.8], talk: talkAt(t) * 0.7 });
  brazier(g, 120, 1480, 0.9, t, 1); brazier(g, 990, 1480, 0.9, t, 2);
  g.restore();
});
// 14: "Emir şaşırtıcıydı" — karanlıkta gözler
add(T[12], (g, lt, d, t) => {
  const p = lt / d;
  g.fillStyle = '#0a0503'; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = 0.25 + 0.75 * ease(p); cam(g, 560, 930, 1.0 + 0.06 * p);
  fig(g, 520, 4000, 3.6, 'firavun', { noShadow: 1 });
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; const rg = g.createLinearGradient(0, 0, W, 0); rg.addColorStop(0, 'rgba(0,0,0,0.95)'); rg.addColorStop(0.55 + Math.sin(t * 9) * 0.02, 'rgba(255,190,120,1)'); rg.addColorStop(1, 'rgba(0,0,0,0.9)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore();
}, 0);
// 15: Firavun konuşuyor
add(T[13], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.drawImage(blurred('thr', throneBG().c, 10), -110, -150, 1300 * 1.15, H * 1.15);
  brazier(g, 980, 1700, 1.4, t, 2);
  g.save(); cam(g, 540, lerp(1020, 980, p), lerp(1.0, 1.08, p));
  fig(g, 430, 2950, 2.2, 'firavun', { noShadow: 1, talk: talkAt(t, 9) * (lt % 2.3 < 1.9 ? 1 : 0), armF: [1.45, 1.35 + 0.08 * Math.sin(t * 3)], armB: [0.2, 0.4], expr: 'det' });
  g.restore();
  motes(g, t, 25, '255,190,110', 5);
});
// 16: kâtip yazıyor
add(T[13] + 3.3, (g, lt, d, t) => {
  const p = lt / d;
  g.fillStyle = '#3a2412'; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 900); g.rotate(-0.06); g.drawImage(papyrusTex(), -900, -1150, 1800, 2300);
  const n = Math.floor(clamp(p * 1.25) * 28);
  srand(12); for (let i = 0; i < 28; i++) { const c = i % 7, r = (i / 7) | 0, k = (rnd() * 9) | 0; if (i < n) glyph(g, k, -360 + r * 230 + 60, -420 + c * 120, 70, 'rgba(40,22,10,0.85)'); }
  // kalem tutan el
  const i = Math.min(n, 27), cx = -360 + ((i / 7) | 0) * 230 + 100, cy = -420 + (i % 7) * 120 + 40 + Math.sin(t * 20) * 6;
  g.lineWidth = 5; g.strokeStyle = INK;
  g.save(); g.translate(cx, cy); g.rotate(0.5); g.fillStyle = '#7a5a2a'; g.fillRect(-6, -240, 12, 260); g.restore();
  g.beginPath(); g.ellipse(cx + 90, cy + 20, 95, 60, 0.4, 0, PI * 2); g.fillStyle = KINDS.katip.skin; g.fill(); g.stroke();
  taper(g, cx + 140, cy + 40, cx + 700, cy + 500, 120, 160, KINDS.katip.skin);
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,190,120,0.35)'; g.fillRect(0, 0, W, H); g.restore();
  sunGlow(g, 900, 300, 800, 0.35);
}, 0.25);
// 17: gece — ailesine gizlice yiyecek
add(T[14], (g, lt, d, t) => {
  const p = lt / d, a = clamp(lt / 1.6), walking = lt < 1.6 || lt > 2.3, ph = t * 5;
  const x = lt < 1.6 ? lerp(-150, 430, a) : lt < 2.3 ? 430 : lerp(430, 1250, (lt - 2.3) / 1.5);
  g.save(); cam(g, 560, 1150, 1.05);
  g.drawImage(nightBG().c, -110, 0);
  if (lt > 1.8) basket(g, 560, 1330, 1);
  fig(g, x, 1380, 0.6, 'hizmetci', { dir: lt > 2.3 ? -1 : 1, walk: walking ? ph : null, armF: lt < 1.8 ? [1.2, 1.4] : [0.2, 0.3], armB: [0.3, 0.6], hold: lt < 1.8 ? (g2, hx, hy) => basket(g2, hx + 40, hy - 70) : null, lookX: lt > 1.6 && lt < 2.3 ? -2 : 0 });
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(90,110,170,0.5)'; g.fillRect(0, 0, W, H); g.restore();
  title(g, 'GİZLİCE…', t, 0.2, d, 260, 66);
});
// 18: dokuz kez — sayaç montajı
add(T[15], (g, lt, d, t) => {
  const dd = (T[17] - 0.15 - T[15]) / 9, k = Math.min(9, 1 + Math.floor(lt / dd)), lk = lt - (k - 1) * dd;
  const sky = ['#f4dcaa', '#f1c27a', '#e9a76a', '#f4dcaa', '#f6e4bc', '#eeb878', '#f4dcaa', '#e7a060', '#f6e4bc'][k - 1];
  g.save(); cam(g, 520 + (k % 2 ? -20 : 20), 1150, 1.12 + 0.025 * k + 0.04 * eo(lk / 0.2));
  colScene(g, 250, t);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = sky; g.fillRect(-500, -500, 3000, 3000); g.globalCompositeOperation = 'source-over';
  const poses = [[1.4, -0.4], [2.0, -0.9], [1.1, 0.2], [2.6, -0.3], [1.7, -1.2], [0.9, -0.2], [2.4, -0.7], [1.5, -0.1], [2.8, -0.2]];
  fig(g, 380, 1530, 0.62, 'koylu', { armF: poses[k - 1], armB: [0.6 + 0.1 * k, -0.2], talk: talkAt(t, 13), expr: k > 5 ? 'angry' : 'det', lean: 0.02 * k });
  fig(g, 860, 1580, 0.62, 'rensi', { sit: 'chair', dir: -1, armF: [0.55, 1.0], armB: [0.45, 1.05], lookX: -1 });
  g.restore();
  // sayaç
  const sc = 1 + 0.35 * (1 - eo(lk / 0.18));
  g.save(); g.translate(W / 2, 290); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '330px Anton';
  g.lineWidth = 22; g.strokeStyle = '#1a0c04'; g.strokeText(String(k), 0, 0); g.fillStyle = '#f3d27a'; g.fillText(String(k), 0, 0); g.restore();
  g.save(); g.strokeStyle = '#f3d27a'; g.lineWidth = 14; g.lineCap = 'round'; for (let i = 0; i < k; i++) { const x = W / 2 - 4 * 62 + i * 62; g.beginPath(); g.moveTo(x, 470); g.lineTo(x + 8, 530); g.stroke(); } g.restore();
}, 0.15);
// 19: sözler Firavun'a okunuyor
add(T[17], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.save(); cam(g, lerp(600, 680, p), 1150, lerp(1.05, 1.2, p));
  throneScene(g, t);
  rays(g, 540, -200, t, 0.16, 7, 0.6);
  throne(g, 760, 1450, 0.7);
  fig(g, 800, 1450, 0.7, 'firavun', { sit: 'chair', armF: [0.7, 1.2], armB: [0.5, 1.2], hold: crook, headTilt: 0.05 * Math.sin(t * 2.2), expr: 'det' });
  fig(g, 260, 1700, 0.64, 'katip', { armF: [1.5, 0.0], armB: [1.4, 0.1], hold: scroll(460), talk: talkAt(t, 10) });
  brazier(g, 100, 1480, 0.9, t, 1);
  g.restore();
});
// 20: adalet — mal köylüye
add(T[18], (g, lt, d, t) => {
  const ph = t * 5.8, cx = 300 + lt * 80, wx = 700 + lt * 80;
  g.save(); cam(g, 540, 1240, 1.12);
  nileScene(g, cx, t);
  const px = 900;
  donkey(g, px - 1220, 1474, 0.4, { load: 1, walk: ph + 1.4, t, col: '#7d7064' });
  donkey(g, px - 820, 1478, 0.4, { load: 1, walk: ph + 2, t });
  donkey(g, px - 420, 1470, 0.42, { load: 1, walk: ph + 0.7, t, rope: 1 });
  fig(g, px, 1488, 0.6, 'koylu', { walk: ph, armB: [-0.75, 0.6], armF: [0.25 * Math.sin(ph), 0.3], expr: 'det' });
  g.restore();
  // ön planda Nemtinaht gölgede
  g.save(); cam(g, 540, 1240, 1.12);
  fig(g, 60, 1760, 0.8, 'nemti', { expr: 'sad', armF: [0.0, 0.1], armB: [0.0, 0.1], headTilt: 0.18 });
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; const lg = g.createLinearGradient(0, 0, 600, 0); lg.addColorStop(0, 'rgba(40,30,40,0.85)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, H); g.restore();
  motes(g, t, 30);
});
// 21: gün batımı
add(T[19], (g, lt, d, t) => {
  const p = lt / d, ph = t * 5.4, wx = 380 + lt * 60;
  g.save(); cam(g, 560, lerp(1180, 1100, ease(p)), 1.0);
  nileScene(g, 600, t, { sunX: 760, sunY: 780, sunA: 0.9 });
  g.globalCompositeOperation = 'multiply'; const sg = g.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#9a5a7a'); sg.addColorStop(0.42, '#f08a4a'); sg.addColorStop(0.6, '#e07840'); sg.addColorStop(1, '#5a3040'); g.fillStyle = sg; g.fillRect(-200, -200, W + 400, H + 400); g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(255,200,120,0.9)'; g.beginPath(); g.arc(760, 800, 110, 0, PI * 2); g.fill();
  sunGlow(g, 760, 800, 600, 0.6, '255,170,90');
  g.globalAlpha = 0.92;
  const sil = { col: '#2a1610' };
  KINDS.sil = { skin: '#2a1610', cloth: '#2a1610', hair: 'curly', body: 'tunic' };
  donkey(g, wx - 520, 1480, 0.36, { load: 1, walk: ph + 2, t, col: '#2a1610' });
  donkey(g, wx - 160, 1475, 0.37, { load: 1, walk: ph + 0.7, t, col: '#2a1610' });
  fig(g, wx + 150, 1485, 0.54, 'sil', { walk: ph, armB: [-0.6, 0.9] });
  g.restore();
  g.save(); g.globalAlpha = 0.6; g.translate(0, 0); srand(3); for (let i = 0; i < 9; i++) glyph(g, (rnd() * 9) | 0, 140 + i * 100, 380, 60, `rgba(255,220,150,${0.5 * ease(p * 2)})`); g.restore();
  motes(g, t, 40, '255,190,120', 8);
});
// 22: soru — köylünün yüzü
add(T[20], (g, lt, d, t) => {
  const p = ease(lt / d);
  g.drawImage(blurred('col', colonnadeBG().c, 14), -380, -200, 1700 * 1.2, H * 1.2);
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(240,170,110,0.6)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); cam(g, 540, 980, lerp(1.0, 1.07, p));
  fig(g, 380, 3500, 2.9, 'koylu', { noShadow: 1, expr: 'det', lookX: lerp(0, 1.5, ease(lt / 0.8)), blink: lt > 2.2 && lt < 2.32 });
  g.restore();
  motes(g, t, 30);
  if (t > END - 2.4) { const a = ease((t - (END - 2.4)) / 0.6); g.save(); g.fillStyle = `rgba(8,4,2,${0.75 * a})`; g.fillRect(0, 0, W, H); g.globalAlpha = a; g.textAlign = 'center'; g.font = '120px Anton'; g.fillStyle = '#f3d27a'; g.fillText('BELAGATLİ', W / 2, 860); g.fillText('KÖYLÜ', W / 2, 1000); g.font = '44px Anton'; g.fillStyle = '#e9dcc0'; g.fillText('MISIR · YAKLAŞIK 4.000 YIL ÖNCE', W / 2, 1090); g.restore(); }
});

// ---- altyazı ----
const CH = [];
for (const s of TIM) { const w = s.w; const n = Math.ceil(w.length / 3), per = Math.ceil(w.length / n); for (let j = 0; j < w.length; j += per) { const part = w.slice(j, j + per); CH.push({ a: part[0][1], b: (j + per >= w.length ? s.b + 0.15 : w[j + per][1]), w: part, q: [10, 13, 14].includes(s.i) }); } }
function subs(g, t) {
  const c = CH.find(c => t >= c.a && t < c.b); if (!c) return;
  if (t >= T[15] && t < T[17]) return; // sayaç sırasında başka yerde
  const y = 1500, pop = 1 + 0.08 * (1 - eo((t - c.a) / 0.12));
  g.save(); g.translate(W / 2, y); g.scale(pop, pop); g.font = '96px Anton'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const words = c.w.map(x => x[0].replace(/[“”"]/g, '').toLocaleUpperCase('tr-TR'));
  const sp = 24, ws = words.map(w => g.measureText(w).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  if (tw > 980) { const f = 980 / tw; g.scale(f, f); }
  let x = -tw / 2;
  for (let i = 0; i < words.length; i++) {
    const on = t >= c.w[i][1] - 0.02;
    g.lineWidth = 18; g.strokeStyle = '#120804'; g.strokeText(words[i], x, 0);
    g.fillStyle = on ? (c.q ? '#ffe9a8' : '#ffd23f') : '#ffffff'; g.fillText(words[i], x, 0); x += ws[i] + sp;
  }
  g.restore();
}
function subs2(g, t) { // sayaç sırasında altyazı aşağıda
  if (!(t >= T[15] && t < T[17])) return;
  const c = CH.find(c => t >= c.a && t < c.b); if (!c) return;
  g.save(); g.translate(W / 2, 1560); g.font = '84px Anton'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
  const s = c.w.map(x => x[0]).join(' ').toLocaleUpperCase('tr-TR'); g.lineWidth = 16; g.strokeStyle = '#120804'; g.strokeText(s, 0, 0); g.fillStyle = '#fff'; g.fillText(s, 0, 0); g.restore();
}

// ---- ana çizim ----
const AUX = mkC(W, H), ax = AUX.getContext('2d');
function shotAt(t) { let i = 0; while (i + 1 < S.length && S[i + 1][0] <= t) i++; return i; }
function drawShot(g, i, t) { const [t0, f] = S[i], t1 = i + 1 < S.length ? S[i + 1][0] : END; g.save(); f(g, t - t0, t1 - t0, t); g.restore(); }
function renderAt(g, t) {
  const i = shotAt(t), [t0, , x] = S[i];
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  drawShot(g, i, t);
  if (i > 0 && x > 0 && t - t0 < x) { ax.save(); ax.fillStyle = '#000'; ax.fillRect(0, 0, W, H); drawShot(ax, i - 1, t); ax.restore(); g.globalAlpha = 1 - (t - t0) / x; g.drawImage(AUX, 0, 0); g.globalAlpha = 1; }
  const warm = (i === 17 || i === 14) ? 0.2 : 1;
  post(g, t, warm);
  subs(g, t); subs2(g, t);
  if (t < 0.35) { g.fillStyle = `rgba(0,0,0,${1 - t / 0.35})`; g.fillRect(0, 0, W, H); }
  g.restore();
}
