// ek sahneler ve aksesuarlar
function boat(g, x, y, s, t, o = {}) {
  g.save(); g.translate(x, y + Math.sin(t * 1.4 + x * 0.01) * 4 * s); g.scale(s * (o.dir || 1), s); g.strokeStyle = INK; g.lineWidth = 4 / Math.max(0.4, s);
  g.beginPath(); g.moveTo(-260, -70); g.quadraticCurveTo(-180, 10, 0, 10); g.quadraticCurveTo(180, 10, 270, -80); g.quadraticCurveTo(170, -30, 0, -30); g.quadraticCurveTo(-170, -30, -260, -70); g.closePath();
  g.fillStyle = o.col || '#9a7a3e'; g.fill(); g.stroke();
  g.save(); g.strokeStyle = 'rgba(60,40,15,0.5)'; g.lineWidth = 3; for (let i = -200; i < 220; i += 30) { g.beginPath(); g.moveTo(i, -26); g.lineTo(i + 6, 6); g.stroke(); } g.restore();
  if (o.sail !== false) { g.fillStyle = '#5a3e22'; g.fillRect(-6, -380, 12, 360); g.beginPath(); g.moveTo(-150, -360); g.lineTo(150, -360); g.lineTo(130, -90); g.lineTo(-130, -90); g.closePath(); g.fillStyle = '#ece2c8'; g.fill(); g.stroke(); g.fillStyle = 'rgba(150,120,80,0.25)'; g.fillRect(-140, -260, 280, 16); }
  if (o.rower !== false) { g.fillStyle = '#3a2416'; g.beginPath(); g.arc(-150, -120, 24, 0, PI * 2); g.fill(); g.fillRect(-170, -100, 40, 70); g.strokeStyle = '#3a2416'; g.lineWidth = 8; const a = Math.sin(t * 2.5) * 0.4; g.beginPath(); g.moveTo(-150, -80); g.lineTo(-150 - Math.cos(0.9 + a) * 220, -80 + Math.sin(0.9 + a) * 220); g.stroke(); }
  g.restore();
}
function barge(g, x, y, s, t) { // Rensi'nin kayığı
  g.save(); g.translate(x, y + Math.sin(t * 1.2) * 4 * s); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4;
  g.beginPath(); g.moveTo(-620, -150); g.quadraticCurveTo(-450, 20, 0, 20); g.quadraticCurveTo(450, 20, 640, -170); g.quadraticCurveTo(430, -60, 0, -60); g.quadraticCurveTo(-430, -60, -620, -150); g.closePath();
  const hg = g.createLinearGradient(0, -150, 0, 20); hg.addColorStop(0, '#c98e3e'); hg.addColorStop(1, '#7a4e22'); g.fillStyle = hg; g.fill(); g.stroke();
  g.fillStyle = '#2c6fa8'; g.fillRect(-500, -60, 1000, 12); g.fillStyle = '#d9a72e'; g.fillRect(-500, -44, 1000, 8);
  // lotus uçlar
  for (const sx of [-1, 1]) { g.save(); g.translate(sx * 640, -170); g.beginPath(); g.ellipse(0, -30, 26, 50, sx * 0.3, 0, PI * 2); g.fillStyle = '#d9a72e'; g.fill(); g.stroke(); g.restore(); }
  // kabin
  g.fillStyle = '#e9dcc0'; g.fillRect(-200, -300, 400, 240); g.strokeRect(-200, -300, 400, 240);
  g.fillStyle = '#b8352a'; for (let i = -200; i < 200; i += 40) g.fillRect(i, -300, 20, 240);
  g.fillStyle = '#5a3a1e'; g.fillRect(-230, -320, 460, 26);
  // kürekler
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 10; for (let i = 0; i < 6; i++) { const a = 0.8 + Math.sin(t * 2 + i * 0.3) * 0.15; const bx = -420 + i * 90 + (i > 2 ? 420 : 0); g.beginPath(); g.moveTo(bx, -70); g.lineTo(bx - Math.cos(a) * 260, -70 + Math.sin(a) * 260); g.stroke(); }
  g.restore();
}
function quadruped(g, x, y, s, o = {}) { // keçi / koyun
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s); g.strokeStyle = INK; g.lineWidth = 5; const c = o.col || '#d8cdb8';
  const ph = o.walk;
  for (const [lx, off] of [[-110, 0], [120, PI], [-80, PI], [150, 0]]) { const a = ph != null ? 0.3 * Math.sin(ph + off) : 0; taper(g, lx, -200, lx + Math.sin(a) * 200, -10, 34, 22, shade(c, lx < 0 ? 0.8 : 0.9)); }
  g.beginPath(); g.ellipse(20, -250, 190, 100, 0, 0, PI * 2); g.fillStyle = c; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(220, -330, 80, 50, 0.5, 0, PI * 2); g.fill(); g.stroke();
  if (o.horn) { g.lineWidth = 12; g.strokeStyle = '#6a5a44'; g.beginPath(); g.moveTo(200, -370); g.quadraticCurveTo(160, -470, 110, -420); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5; }
  g.beginPath(); g.ellipse(190, -350, 18, 34, -0.8, 0, PI * 2); g.fillStyle = shade(c, 0.75); g.fill();
  g.beginPath(); g.arc(250, -345, 7, 0, PI * 2); g.fillStyle = INK; g.fill();
  g.restore();
}
function pig(g, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s); g.strokeStyle = INK; g.lineWidth = 5; const c = '#a8705a';
  for (const lx of [-100, -60, 90, 130]) taper(g, lx, -120, lx, -5, 34, 28, shade(c, 0.85));
  g.beginPath(); g.ellipse(10, -170, 180, 95, 0, 0, PI * 2); g.fillStyle = c; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(200, -170, 26, 32, 0, 0, PI * 2); g.fillStyle = shade(c, 1.1); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(130, -250); g.lineTo(160, -300); g.lineTo(175, -240); g.fillStyle = shade(c, 0.8); g.fill(); g.stroke();
  g.beginPath(); g.arc(150, -200, 7, 0, PI * 2); g.fillStyle = INK; g.fill();
  g.restore();
}
function sack(g, x, y, s, col = '#b08a4e') { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-90, -110, -40, -150); g.lineTo(40, -150); g.quadraticCurveTo(90, -110, 70, 0); g.closePath(); g.fillStyle = col; g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -160, 34, 16, 0, 0, PI * 2); g.fillStyle = shade(col, 0.85); g.fill(); g.stroke(); g.restore(); }
function bread(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(0, -90, 40, 0); g.closePath(); g.fillStyle = '#c9893e'; g.fill(); g.stroke(); g.restore(); }
function beerJar(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -120); g.lineTo(20, -120); g.quadraticCurveTo(50, -60, 30, 0); g.lineTo(-30, 0); g.quadraticCurveTo(-50, -60, -20, -120); g.fillStyle = '#a8603a'; g.fill(); g.stroke(); g.fillStyle = '#5a3420'; g.beginPath(); g.ellipse(0, -124, 24, 10, 0, 0, PI * 2); g.fill(); g.restore(); }
function anubis(g, x, y, s, glow = 0) { // yatan çakal heykeli
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#d9a72e'; g.lineWidth = 6;
  g.fillStyle = '#d9a72e'; g.fillRect(-380, -120, 760, 120); g.fillStyle = '#1a1410'; g.fillRect(-370, -110, 740, 100);
  g.beginPath(); g.moveTo(-320, -120); g.quadraticCurveTo(-330, -300, -150, -300); g.lineTo(120, -300); g.quadraticCurveTo(200, -300, 220, -380); g.lineTo(240, -520); g.lineTo(270, -420); g.lineTo(300, -530); g.lineTo(320, -400);
  g.quadraticCurveTo(360, -360, 430, -330); g.lineTo(420, -300); g.quadraticCurveTo(320, -300, 300, -240); g.lineTo(330, -140); g.lineTo(380, -120); g.closePath(); g.fillStyle = '#14100c'; g.fill(); g.stroke();
  g.beginPath(); g.arc(300, -390, 9, 0, PI * 2); g.fillStyle = glow ? `rgba(255,200,90,${glow})` : '#d9a72e'; g.fill();
  g.restore();
}
function scale(g, x, y, s, tilt) { // adalet terazisi
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 6; const gold = '#d9a72e';
  g.fillStyle = gold; g.fillRect(-12, -420, 24, 420); g.fillRect(-90, -10, 180, 20);
  g.save(); g.translate(0, -420); g.rotate(tilt); g.fillRect(-300, -10, 600, 20); g.strokeRect(-300, -10, 600, 20);
  for (const sx of [-1, 1]) { g.save(); g.translate(sx * 290, 0); g.rotate(-tilt); g.beginPath(); g.moveTo(0, 0); g.lineTo(-70, 180); g.moveTo(0, 0); g.lineTo(70, 180); g.stroke(); g.beginPath(); g.ellipse(0, 190, 90, 22, 0, 0, PI); g.fillStyle = gold; g.fill(); g.stroke(); g.restore(); }
  g.restore();
  g.beginPath(); g.arc(0, -440, 30, 0, PI * 2); g.fillStyle = gold; g.fill(); g.stroke();
  g.restore();
}
const whip = (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#5a3a1e'; g.fillRect(-8, -120, 16, 140); g.strokeStyle = '#3a2410'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -120); g.quadraticCurveTo(-80, -260, 40, -320); g.stroke(); g.restore(); };
const spear = (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#6a4a2a'; g.fillRect(-8, -620, 16, 780); g.beginPath(); g.moveTo(-22, -620); g.lineTo(0, -720); g.lineTo(22, -620); g.closePath(); g.fillStyle = '#b8b0a0'; g.fill(); g.stroke(); g.restore(); };

// Tuz Tarlası (vaha)
let OASIS = null;
function oasisBG() {
  if (OASIS) return OASIS;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, '#e6c590'); gr.addColorStop(1, '#f8e8c4'); g.fillStyle = gr; g.fillRect(0, 0, WW, 1000);
  srand(71); for (let k = 0; k < 3; k++) { g.fillStyle = ['#e2c08a', '#d9b27a', '#cfa46a'][k]; g.beginPath(); g.moveTo(0, 1000); for (let x = 0; x <= WW; x += 40) g.lineTo(x, 780 + k * 70 + Math.sin(x * (0.002 + k * 0.001) + k) * (60 - k * 15) + rnd() * 6); g.lineTo(WW, 1100); g.lineTo(0, 1100); g.fill(); }
  gr = g.createLinearGradient(0, 960, 0, WH); gr.addColorStop(0, '#dcc39a'); gr.addColorStop(1, '#c9a978'); g.fillStyle = gr; g.fillRect(0, 960, WW, WH);
  // tuz düzlükleri
  srand(72); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(250,248,240,${0.35 + rnd() * 0.4})`; g.beginPath(); g.ellipse(rnd() * WW, 1000 + rnd() * 260, 60 + rnd() * 240, 8 + rnd() * 20, 0, 0, PI * 2); g.fill(); }
  // gölet
  g.fillStyle = '#7f9a92'; g.beginPath(); g.ellipse(2500, 1250, 360, 50, 0, 0, PI * 2); g.fill(); reeds(g, 2160, 2840, 1255, 90, '#6d7a3a', 3);
  for (const [x, h] of [[300, 620], [520, 520], [2260, 700], [2700, 560], [2950, 640], [1850, 480]]) palm(g, x, 1250, h, '#556a32', (x % 7 - 3) * 0.04);
  // kulübe + silo
  g.fillStyle = '#b88a58'; g.fillRect(900, 820, 620, 460); g.fillStyle = '#9c7448'; g.fillRect(1360, 820, 160, 460); g.fillStyle = '#caa070'; g.fillRect(880, 800, 660, 30);
  g.fillStyle = '#1e120a'; g.beginPath(); g.moveTo(1060, 1280); g.lineTo(1060, 1050); g.quadraticCurveTo(1140, 990, 1220, 1050); g.lineTo(1220, 1280); g.fill();
  g.fillStyle = 'rgba(30,18,10,0.6)'; g.fillRect(1290, 950, 60, 60);
  for (const [x, w, h] of [[1620, 160, 300], [1800, 130, 240]]) { g.fillStyle = '#c49464'; g.beginPath(); g.moveTo(x - w / 2, 1280); g.lineTo(x - w / 2, 1280 - h * 0.6); g.quadraticCurveTo(x, 1280 - h * 1.3, x + w / 2, 1280 - h * 0.6); g.lineTo(x + w / 2, 1280); g.fill(); g.fillStyle = 'rgba(40,20,10,0.5)'; g.fillRect(x - 15, 1280 - h * 0.75, 30, 30); }
  // avlu duvarı
  g.fillStyle = '#c29a6a'; g.fillRect(560, 1180, 300, 110); g.fillRect(1900, 1180, 300, 110);
  OASIS = { c, WW };
  return OASIS;
}
// başkent rıhtımı
let QUAY = null;
function quayBG() {
  if (QUAY) return QUAY;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d'), n = nileBG();
  g.drawImage(n.far, 0, 0);
  // köşk
  g.fillStyle = '#e2c896'; g.fillRect(200, 560, 1100, 640); g.fillStyle = '#c9aa76'; g.fillRect(180, 520, 1140, 60);
  for (let x = 280; x < 1260; x += 190) column(g, x, 620, 1200, 90);
  g.fillStyle = '#1e120a'; g.fillRect(660, 900, 180, 300);
  // pilon bayrakları
  for (const x of [190, 1310]) { g.fillStyle = '#6a4a2a'; g.fillRect(x - 6, 300, 12, 900); g.fillStyle = '#b8352a'; g.beginPath(); g.moveTo(x, 310); g.lineTo(x + 90, 330); g.lineTo(x, 370); g.fill(); }
  // taş rıhtım
  g.fillStyle = '#4e6b66'; g.fillRect(2100, 1180, 1100, WH); g.fillStyle = 'rgba(255,238,200,0.12)'; for (let i = 0; i < 60; i++) g.fillRect(2100 + (i * 397) % 1100, 1240 + (i * 131) % 600, 80, 3);
  let gr = g.createLinearGradient(0, 1200, 0, WH); gr.addColorStop(0, '#d4b688'); gr.addColorStop(1, '#a8885e'); g.fillStyle = gr; g.fillRect(0, 1200, 2120, WH);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(90,60,30,0.3)'; g.fillRect(2000 - i * 30, 1210 + i * 50, 140, 6); }
  g.strokeStyle = 'rgba(90,60,30,0.25)'; g.lineWidth = 3; for (let y = 1250; y < WH; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(2120, y); g.stroke(); }
  QUAY = { c, WW };
  return QUAY;
}
// Nemtinaht'ın çiftlik evi (yol kenarı)
function estate(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#c9a070'; g.fillRect(-500, -360, 1000, 360); g.fillStyle = '#b08658'; g.fillRect(250, -360, 250, 360); g.fillStyle = '#ddb886'; g.fillRect(-520, -380, 1040, 30);
  g.fillStyle = '#1e120a'; g.fillRect(-80, -240, 160, 240); g.fillStyle = '#d9a72e'; g.fillRect(-100, -260, 200, 22);
  g.fillStyle = 'rgba(30,18,10,0.6)'; for (const wx of [-380, -260, 200, 340]) g.fillRect(wx, -260, 50, 50);
  g.fillStyle = '#b89062'; g.fillRect(-900, -160, 400, 160); g.fillRect(500, -160, 400, 160);
  g.restore();
}
