// ================= Sanayi yardımcıları =================
const USTA = Object.assign({}, BABA, { topCol: '#34466a', botCol: '#34466a', hairCol: '#8a8a8a', cap: '#2e2e34', mustache: '#9a9a9a', browCol: '#7a7a7a' });
const KALFA = Object.assign({}, BABA, { skin: '#d8a274', hairCol: '#1a1410', mustache: '#1a1410', browCol: '#1a1410', topCol: '#55583e', botCol: '#4a4c36', brow: 11 });
const BEKIR = Object.assign({}, KEMAL, { hairCol: '#2a1a12', topCol: '#5a4a3a', botCol: '#3a3a42', cap: '#7a2a22' });
const HUSO = Object.assign({}, KID1, { skin: '#e8b48c', hair: 'neat', hairCol: '#3a2618', top: 'shirt', topCol: '#6a6a4a', bottom: 'trousers', botCol: '#3a3a40', shoes: '#222' });
const TUCCAR = Object.assign({}, OLDM, { hairCol: '#2a2a2a', mustache: '#2a2a2a', browCol: '#2a2a2a', topCol: '#2a2e3e', botCol: '#2a2e3e', glasses: true });
const LASTIKCI = Object.assign({}, BABA, { hairCol: '#2a2a2a', topCol: '#7a3a2a', mustache: '#2a2a2a', cap: '#3a3a3a' });
const OILK = '#2e2622'; // yağlı kazak
const CHROME = '#d8dde2', TIRE = '#18181a';
function wheel(ctx, x, y, r) { circ(ctx, x, y, r); fs(ctx, TIRE, 5); circ(ctx, x, y, r * 0.62); fs(ctx, '#2c2c30', 3); circ(ctx, x, y, r * 0.5); fs(ctx, CHROME, 3); circ(ctx, x, y, r * 0.18); fs(ctx, '#8a9096', 2); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; circ(ctx, x + Math.cos(a) * r * 0.32, y + Math.sin(a) * r * 0.32, r * 0.04); fs(ctx, '#6a7076', 0); } }
// Murat 124: yandan, ön sağda, alt-orta referans
function murat124(ctx, x, y, s, o = {}) { const col = o.col ?? '#eceae2', dk = o.shade ?? '#c8c4b8'; ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 600, 26, 0, 0, 7); ctx.fill();
  // gövde
  ctx.beginPath(); ctx.moveTo(-560, -95); ctx.lineTo(-566, -250); ctx.lineTo(-548, -272); ctx.lineTo(-330, -278); ctx.lineTo(-270, -405); ctx.quadraticCurveTo(-255, -420, -230, -420); ctx.lineTo(150, -420); ctx.quadraticCurveTo(170, -420, 180, -405); ctx.lineTo(290, -285); ctx.lineTo(548, -268); ctx.lineTo(566, -250); ctx.lineTo(560, -95); ctx.closePath(); fs(ctx, col, 6);
  ctx.beginPath(); ctx.moveTo(-560, -150); ctx.lineTo(560, -150); ctx.lineTo(560, -95); ctx.lineTo(-560, -95); ctx.closePath(); fs(ctx, dk, 0);
  // camlar
  ctx.beginPath(); ctx.moveTo(-300, -282); ctx.lineTo(-250, -392); ctx.lineTo(-30, -392); ctx.lineTo(-30, -282); ctx.closePath(); fs(ctx, o.glass ?? '#5a6a80', 4);
  ctx.beginPath(); ctx.moveTo(-10, -282); ctx.lineTo(-10, -392); ctx.lineTo(150, -392); ctx.lineTo(258, -284); ctx.closePath(); fs(ctx, o.glass ?? '#5a6a80', 4);
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(-220, -385); ctx.lineTo(-170, -385); ctx.lineTo(-215, -290); ctx.lineTo(-262, -290); ctx.fill(); ctx.beginPath(); ctx.moveTo(60, -385); ctx.lineTo(100, -385); ctx.lineTo(70, -290); ctx.lineTo(30, -290); ctx.fill();
  // kapı çizgileri, kollar, krom şerit
  ctx.strokeStyle = 'rgba(30,30,30,0.6)'; ctx.lineWidth = 3; for (const dx of [-300, -20, 270]) { ctx.beginPath(); ctx.moveTo(dx, -280); ctx.lineTo(dx + (dx > 0 ? 10 : 0), -105); ctx.stroke(); }
  rr(ctx, -560, -205, 1120, 9, 3); fs(ctx, CHROME, 2); for (const hx of [-90, 200]) { rr(ctx, hx, -248, 50, 10, 4); fs(ctx, CHROME, 2); }
  // tamponlar, farlar, stop
  rr(ctx, -585, -140, 60, 34, 10); fs(ctx, CHROME, 4); rr(ctx, 525, -140, 60, 34, 10); fs(ctx, CHROME, 4); rr(ctx, 548, -238, 22, 56, 6); fs(ctx, '#f2ecc8', 3); rr(ctx, -570, -248, 18, 60, 5); fs(ctx, '#c8281e', 3);
  // çamurluk boşlukları + tekerler
  for (const wx of [-330, 340]) { ctx.beginPath(); ctx.arc(wx, -95, 98, Math.PI, 0); ctx.lineTo(wx + 98, -90); ctx.lineTo(wx - 98, -90); ctx.closePath(); fs(ctx, '#141416', 0); wheel(ctx, wx, -80, 80); }
  if (o.dirt) { ctx.fillStyle = 'rgba(80,60,40,0.25)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(-500 + i * 90, -110 - (i % 3) * 14, 40, 16, 0, 0, 7); ctx.fill(); } }
  ctx.fillStyle = '#1e1e20'; ctx.font = 'bold 30px "DejaVu Sans"'; ctx.textAlign = 'center'; rr(ctx, -560, -190, 0, 0, 0); ctx.restore(); }
// Anadol: yandan, turuncu, fastback
function anadol(ctx, x, y, s, o = {}) { const col = o.col ?? '#d8732c'; ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 610, 26, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-575, -100); ctx.lineTo(-580, -240); ctx.lineTo(-540, -270); ctx.quadraticCurveTo(-380, -300, -230, -400); ctx.quadraticCurveTo(-200, -415, -160, -415); ctx.lineTo(120, -415); ctx.lineTo(270, -290); ctx.lineTo(560, -272); ctx.lineTo(580, -240); ctx.lineTo(575, -100); ctx.closePath(); fs(ctx, col, 6);
  ctx.beginPath(); ctx.moveTo(-205, -290); ctx.quadraticCurveTo(-190, -380, -150, -390); ctx.lineTo(0, -390); ctx.lineTo(0, -290); ctx.closePath(); fs(ctx, '#4e5e74', 4); ctx.beginPath(); ctx.moveTo(20, -290); ctx.lineTo(20, -390); ctx.lineTo(115, -390); ctx.lineTo(238, -292); ctx.closePath(); fs(ctx, '#4e5e74', 4);
  ctx.beginPath(); ctx.moveTo(-520, -272); ctx.quadraticCurveTo(-380, -300, -260, -360); ctx.lineTo(-230, -290); ctx.closePath(); fs(ctx, '#3e4c60', 3);
  rr(ctx, -575, -190, 1150, 8, 3); fs(ctx, CHROME, 2); ctx.strokeStyle = 'rgba(30,30,30,0.6)'; ctx.lineWidth = 3; for (const dx of [-240, 10, 260]) { ctx.beginPath(); ctx.moveTo(dx, -285); ctx.lineTo(dx, -110); ctx.stroke(); }
  rr(ctx, -600, -145, 60, 34, 10); fs(ctx, CHROME, 4); rr(ctx, 540, -145, 60, 34, 10); fs(ctx, CHROME, 4); circ(ctx, 566, -226, 20); fs(ctx, '#f2ecc8', 3); rr(ctx, -585, -250, 18, 50, 5); fs(ctx, '#c8281e', 3);
  ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 30px "DejaVu Sans"'; ctx.textAlign = 'center'; ctx.fillText('ANADOL', -380, -215);
  for (const wx of [-340, 350]) { ctx.beginPath(); ctx.arc(wx, -100, 98, Math.PI, 0); ctx.lineTo(wx + 98, -95); ctx.lineTo(wx - 98, -95); ctx.closePath(); fs(ctx, '#141416', 0); wheel(ctx, wx, -80, 80); }
  if (o.hood) { ctx.save(); ctx.translate(300, -280); ctx.rotate(-0.9); rr(ctx, 0, -10, 270, 20, 6); fs(ctx, col, 5); ctx.restore(); ctx.beginPath(); ctx.moveTo(300, -280); ctx.lineTo(330, -420); ctx.strokeStyle = '#555'; ctx.lineWidth = 5; ctx.stroke(); }
  ctx.restore(); }
// önden, kaput açık, motor bölmesi — yakın plan için
function engineBay(ctx, x, y, s, f, o = {}) { const col = o.col ?? '#d8732c'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // kaput kapağı yukarıda
  ctx.beginPath(); ctx.moveTo(-470, -560); ctx.lineTo(470, -560); ctx.lineTo(420, -900); ctx.lineTo(-420, -900); ctx.closePath(); fs(ctx, col, 6); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.moveTo(-430, -580); ctx.lineTo(430, -580); ctx.lineTo(390, -880); ctx.lineTo(-390, -880); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-380, -560); ctx.lineTo(-400, -250); ctx.strokeStyle = '#555'; ctx.lineWidth = 8; ctx.stroke();
  // gövde önü
  ctx.beginPath(); ctx.moveTo(-520, -560); ctx.lineTo(520, -560); ctx.lineTo(540, 0); ctx.lineTo(-540, 0); ctx.closePath(); fs(ctx, col, 6);
  // motor boşluğu
  rr(ctx, -460, -540, 920, 330, 18); fs(ctx, '#1c1a1a', 5);
  // radyatör
  rr(ctx, -330, -530, 660, 60, 6); fs(ctx, '#3a3a3c', 3); for (let i = 0; i < 30; i++) { ctx.fillStyle = '#2a2a2c'; ctx.fillRect(-320 + i * 22, -525, 6, 50); } rr(ctx, -40, -560, 80, 34, 10); fs(ctx, '#7a7a80', 3);
  // motor bloğu + supap kapağı
  rr(ctx, -260, -450, 520, 210, 14); fs(ctx, '#4a4a4e', 4); rr(ctx, -230, -470, 460, 70, 18); fs(ctx, '#a8281e', 4); for (let i = 0; i < 4; i++) { circ(ctx, -165 + i * 110, -435, 9); fs(ctx, '#e8e0d0', 2); }
  // hava filtresi (yuvarlak)
  ctx.beginPath(); ctx.ellipse(0, -400, 170, 60, 0, 0, 7); fs(ctx, '#1e1e22', 5); ctx.beginPath(); ctx.ellipse(0, -410, 140, 44, 0, 0, 7); fs(ctx, '#2e2e34', 3); circ(ctx, 0, -414, 18); fs(ctx, '#bdbdbd', 3);
  // distribütör + buji kabloları
  circ(ctx, 300, -330, 40); fs(ctx, '#2a2a2a', 4); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(300, -350); ctx.quadraticCurveTo(250 - i * 60, -520, -165 + i * 110, -440); ctx.strokeStyle = ['#c8281e', '#1e1e1e', '#c8281e', '#1e1e1e'][i]; ctx.lineWidth = 7; ctx.stroke(); }
  // akü
  rr(ctx, -440, -380, 150, 120, 8); fs(ctx, '#2a2a30', 4); circ(ctx, -410, -385, 12); fs(ctx, '#c8281e', 2); circ(ctx, -320, -385, 12); fs(ctx, '#2a2a2a', 2);
  // ızgara + 4 far + tampon
  rr(ctx, -300, -200, 600, 110, 8); fs(ctx, '#2a2a2c', 4); for (let i = 0; i < 12; i++) { ctx.fillStyle = CHROME; ctx.fillRect(-290 + i * 50, -195, 6, 100); }
  for (const fx of [-440, -350, 350, 440]) { circ(ctx, fx, -150, 40); fs(ctx, CHROME, 4); circ(ctx, fx, -150, 30); fs(ctx, '#f2ecc8', 2); }
  rr(ctx, -540, -60, 1080, 48, 14); fs(ctx, CHROME, 5);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, o.glow[0], o.glow[1], 300, 'rgba(255,200,110,A)', 0.22); ctx.restore(); }
  ctx.restore(); }
function wrench(ctx, x, y, L, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -6, 0, 12, L, 5); fs(ctx, '#aab0b6', 2); ctx.beginPath(); ctx.arc(0, 0, L * 0.12 + 6, 0.6, Math.PI * 2 - 0.6 + Math.PI); fs(ctx, '#aab0b6', 2); circ(ctx, 0, L, L * 0.1 + 5); fs(ctx, '#aab0b6', 2); circ(ctx, 0, L, L * 0.05 + 2); fs(ctx, '#3a3a3a', 0); ctx.restore(); }
function hammer(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -6, 0, 12, 120, 4); fs(ctx, '#8a5a30', 2); rr(ctx, -30, -12, 60, 24, 4); fs(ctx, '#5a5e64', 2); ctx.restore(); }
function pegboard(ctx, x, y, w, h) { rr(ctx, x, y, w, h, 6); fs(ctx, '#8a6a46', 5); ctx.fillStyle = 'rgba(40,24,10,0.35)'; for (let i = 0; i < w / 30; i++) for (let j = 0; j < h / 30; j++) { ctx.beginPath(); ctx.arc(x + 15 + i * 30, y + 15 + j * 30, 2.5, 0, 7); ctx.fill(); }
  for (let i = 0; i < 10; i++) { const L = 70 + i * 9; ctx.save(); ctx.globalAlpha = 0.3; rr(ctx, x + 30 + i * (w - 80) / 10 - 4, y + 34, 8, L, 4); fs(ctx, '#000', 0); ctx.restore(); wrench(ctx, x + 30 + i * (w - 80) / 10, y + 30, L, 0); }
  hammer(ctx, x + w - 40, y + h - 150, 0.9, 0); hammer(ctx, x + w - 90, y + h - 150, 0.8, 0); for (let i = 0; i < 5; i++) { rr(ctx, x + 40 + i * 50, y + h - 90, 14, 70, 5); fs(ctx, ['#c8281e', '#e8c23a', '#2f5a9a', '#3a8a5a', '#c8281e'][i], 2); rr(ctx, x + 44 + i * 50, y + h - 120, 6, 36, 2); fs(ctx, '#aab0b6', 0); } }
function mengene(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -80, -40, 160, 40, 6); fs(ctx, '#3a5a8a', 4); rr(ctx, -70, -100, 50, 62, 4); fs(ctx, '#3a5a8a', 4); rr(ctx, 20, -100, 50, 62, 4); fs(ctx, '#3a5a8a', 4); rr(ctx, 70, -76, 90, 12, 4); fs(ctx, '#aab0b6', 2); rr(ctx, 150, -96, 10, 52, 3); fs(ctx, '#aab0b6', 2); ctx.restore(); }
function varilOcak(ctx, x, y, s, f, lit = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -240, 180, 240, 12); fs(ctx, '#4a3a30', 6); for (const yy of [-180, -70]) { rr(ctx, -94, yy, 188, 12, 4); fs(ctx, '#3a2a22', 0); } rr(ctx, -50, -120, 100, 70, 10); fs(ctx, '#140a06', 4);
  if (lit) { const fl = 0.7 + 0.3 * Math.sin(f * 0.6); ctx.save(); ctx.globalAlpha = lit; rr(ctx, -42, -110, 84, 52, 8); ctx.fillStyle = `rgba(255,${130 + fl * 60},40,${0.9})`; ctx.fill(); ctx.restore(); }
  rr(ctx, 40, -560, 30, 330, 6); fs(ctx, '#3a3a3a', 4); ctx.restore(); if (lit) { screen(ctx); } }
function tireStack(ctx, x, y, n, s = 1) { for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(x, y - i * 46 * s, 112 * s, 30 * s, 0, 0, 7); fs(ctx, TIRE, 5); ctx.beginPath(); ctx.ellipse(x, y - i * 46 * s - 4 * s, 52 * s, 13 * s, 0, 0, 7); fs(ctx, '#38383a', 3); } }
function oilCan(ctx, x, y, s, col = '#c8281e') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -30, -80, 60, 80, 6); fs(ctx, col, 3); rr(ctx, -20, -60, 40, 30, 3); fs(ctx, '#f2e8c8', 0); rr(ctx, 14, -94, 10, 16, 3); fs(ctx, '#888', 2); ctx.restore(); }
function compressor(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -110, 300, 100, 50); fs(ctx, '#c8281e', 5); rr(ctx, -40, -200, 110, 90, 10); fs(ctx, '#3a3a3e', 4); circ(ctx, -90, -150, 28); fs(ctx, '#e8e8e0', 4); ctx.beginPath(); ctx.moveTo(-90, -150); ctx.lineTo(-76, -166); ctx.strokeStyle = '#c8281e'; ctx.lineWidth = 3; ctx.stroke(); for (const wx of [-100, 100]) { circ(ctx, wx, -10, 18); fs(ctx, '#222', 3); }
  ctx.beginPath(); ctx.moveTo(150, -60); ctx.bezierCurveTo(260, -60, 200, 10, 300, 0); ctx.strokeStyle = '#1e1e1e'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); }
function bucket(ctx, x, y, s, fill = null) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -110); ctx.lineTo(60, -110); ctx.lineTo(45, 0); ctx.lineTo(-45, 0); ctx.closePath(); fs(ctx, '#9aa0a6', 4); ctx.beginPath(); ctx.ellipse(0, -110, 60, 14, 0, 0, 7); fs(ctx, fill ?? '#5a5e62', 3); ctx.beginPath(); ctx.arc(0, -110, 62, Math.PI, 0); ctx.strokeStyle = '#555'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
function broom(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -6, -400, 12, 400, 4); fs(ctx, '#a07a4a', 2); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(40, -70); ctx.lineTo(-40, -70); ctx.closePath(); fs(ctx, '#c8a85a', 3); ctx.restore(); }
function sawdust(ctx, x, y, w, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#c8a46a'; for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.ellipse(x + (hsh(i) - 0.5) * w, y + (hsh(i + 9) - 0.5) * 30, 6 + hsh(i + 3) * 8, 3, hsh(i + 5) * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function oilPool(ctx, x, y, r, a = 0.8) { ctx.save(); ctx.fillStyle = `rgba(14,10,10,${a})`; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.24, 0, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(120,110,160,${a * 0.25})`; ctx.beginPath(); ctx.ellipse(x - r * 0.2, y - r * 0.04, r * 0.4, r * 0.06, 0, 0, 7); ctx.fill(); ctx.restore(); }
function seyyar(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -14, 0, 28, 110, 8); fs(ctx, '#2a2a2a', 3); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(28, -70); ctx.lineTo(-28, -70); ctx.closePath(); fs(ctx, '#6a6a6a', 3); circ(ctx, 0, -34, 22); fs(ctx, '#fff2c0', 2); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * 20, 0); ctx.lineTo(-22 + i * 15, -70); ctx.strokeStyle = '#444'; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); }
function simit(ctx2, x, y, s) { ctx2.save(); ctx2.translate(x, y); ctx2.scale(s, s); ctx2.beginPath(); ctx2.ellipse(0, 0, 60, 46, 0, 0, 7); ctx2.ellipse(0, 0, 26, 18, 0, 0, 7, true); fs(ctx2, '#b8702e', 4); ctx2.fillStyle = '#f2e2b0'; for (let i = 0; i < 14; i++) { const a = i * 0.45; ctx2.fillRect(Math.cos(a) * 42, Math.sin(a) * 32, 4, 2); } ctx2.restore(); }
function kilavuz(ctx, x, y, s, rot = 0, open = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (!open) { rr(ctx, -160, -220, 320, 440, 8); fs(ctx, '#2f4a7a', 6); ctx.fillStyle = 'rgba(20,14,10,0.45)'; for (const [a, b, r] of [[-60, 80, 70], [90, -120, 50], [40, 150, 40]]) { ctx.beginPath(); ctx.ellipse(a, b, r, r * 0.7, 0.3, 0, 7); ctx.fill(); } ctx.fillStyle = '#f2e8c8'; ctx.textAlign = 'center'; ctx.font = 'bold 44px "DejaVu Sans"'; ctx.fillText('MURAT', 0, -140); ctx.fillText('124', 0, -88); ctx.font = 'bold 22px "DejaVu Sans"'; ctx.fillText('KULLANMA', 0, -30); ctx.fillText('KILAVUZU', 0, 2); murat124(ctx, 0, 140, 0.22); }
  else { rr(ctx, -320, -220, 320, 440, 6); fs(ctx, '#efe4c4', 5); rr(ctx, 0, -220, 320, 440, 6); fs(ctx, '#efe4c4', 5); ctx.fillStyle = '#2a2a2a'; ctx.textAlign = 'center'; ctx.font = 'bold 30px "DejaVu Sans"'; ctx.fillText('MOTOR', -160, -170); ctx.fillText('ATEŞLEME', 160, -170); ctx.fillStyle = 'rgba(40,40,60,0.5)'; for (let i = 0; i < 9; i++) { ctx.fillRect(-290, -120 + i * 34, 260 - (i % 3) * 50, 8); ctx.fillRect(30, 40 + i * 18, 250 - (i % 2) * 60, 6); } ctx.save(); ctx.translate(160, -40); ctx.scale(0.18, 0.18); engineBay(ctx, 0, 300, 1, 0, { col: '#bdbdbd' }); ctx.restore(); if (open === 2) { rr(ctx, 60, 120, 200, 90, 4); fs(ctx, '#d8c890', 3); ctx.fillStyle = '#5a3a1a'; ctx.font = 'bold 24px "DejaVu Sans"'; ctx.fillText('ZARF', 160, 172); } } ctx.restore(); }
// ---- dükkân içi (dünya koordinatı) ----
function shopInt(ctx, f, o = {}) { const dark = o.dark ?? 0; screen(ctx); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540);
  ctx.fillStyle = '#6a5e52'; ctx.fillRect(-1200, -400, 4400, 1460); ctx.strokeStyle = 'rgba(40,30,24,0.25)'; ctx.lineWidth = 3; for (let j = 0; j < 22; j++) { const yy = -380 + j * 66; ctx.beginPath(); ctx.moveTo(-1200, yy); ctx.lineTo(3200, yy); ctx.stroke(); for (let i = 0; i < 40; i++) { const xx = -1200 + i * 120 + (j % 2) * 60; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 66); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(20,14,10,0.35)'; ctx.fillRect(-1200, 760, 4400, 300);
  // yüksek pencere
  rr(ctx, -200, 160, 320, 200, 6); fs(ctx, dark ? '#2a3048' : '#c8d8e6', 6); ctx.fillStyle = '#3a3026'; ctx.fillRect(-45, 160, 10, 200); ctx.fillRect(-200, 255, 320, 10);
  pegboard(ctx, 230, 260, 720, 400);
  // takvim
  rr(ctx, 1010, 300, 150, 200, 4); fs(ctx, '#f2ecdc', 4); rr(ctx, 1010, 300, 150, 70, 4); fs(ctx, '#c8281e', 0); ctx.fillStyle = '#fff'; ctx.font = 'bold 40px "DejaVu Sans"'; ctx.textAlign = 'center'; ctx.fillText('1987', 1085, 350); ctx.fillStyle = 'rgba(40,40,40,0.5)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) ctx.fillRect(1022 + j * 28, 390 + i * 26, 18, 14);
  // raf + yağ tenekeleri
  rr(ctx, 1240, 420, 520, 16, 4); fs(ctx, '#6a4a2a', 3); for (let i = 0; i < 6; i++) oilCan(ctx, 1290 + i * 82, 420, 0.8, ['#c8281e', '#e8c23a', '#2f6a3a', '#c8281e', '#2f4a8a', '#e8c23a'][i]);
  // tezgâh
  rr(ctx, 1220, 740, 640, 40, 6); fs(ctx, '#5a3e24', 5); for (const lx of [1240, 1820]) { rr(ctx, lx, 780, 24, 260, 4); fs(ctx, '#4a3220', 4); } mengene(ctx, 1320, 740, 1); hammer(ctx, 1560, 730, 0.9, Math.PI / 2 + 0.1); wrench(ctx, 1680, 728, 110, Math.PI / 2);
  // varil ocak
  varilOcak(ctx, -260, 1040, 1.1, f, o.fire ?? 0.8); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540);
  tireStack(ctx, -960, 1040, 6); compressor(ctx, -620, 1040, 0.9);
  // zemin
  ctx.fillStyle = '#5e5a54'; ctx.fillRect(-1200, 1030, 4400, 700); ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 10; i++) { ctx.fillRect(-1200 + i * 460, 1030, 6, 700); }
  for (const [x, y, r] of [[300, 1080, 140], [1500, 1110, 110], [-100, 1150, 90], [800, 1180, 160]]) oilPool(ctx, x, y, r, 0.45);
  if (o.pit) { ctx.fillStyle = '#100c0a'; ctx.fillRect(500, 1030, 920, 30); }
  if (o.pitCut) { ctx.fillStyle = '#0e0a08'; ctx.fillRect(520, 1032, 880, 520); ctx.strokeStyle = 'rgba(80,70,60,0.5)'; ctx.lineWidth = 3; for (let j = 0; j < 8; j++) { ctx.beginPath(); ctx.moveTo(520, 1060 + j * 60); ctx.lineTo(1400, 1060 + j * 60); ctx.stroke(); } for (let i = 0; i < 4; i++) { rr(ctx, 1330 - i * 50, 1100 + i * 90, 70, 20, 3); fs(ctx, '#3a342e', 2); } }
  if (o.sawdust) sawdust(ctx, o.sawdust[0], o.sawdust[1], o.sawdust[2], 1);
  if (o.car === 'both' || o.car === 'murat') murat124(ctx, 960, 1032, 0.85, { dirt: 1 });
  if (o.car === 'both') anadol(ctx, 2300, 1040, 0.85, { hood: 1 });
  // kapıdan gelen ışık
  if (!dark) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = grad(ctx, W, 0, W * 0.5, H, [[0, 'rgba(230,230,255,0.22)'], [1, 'rgba(230,230,255,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore(); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540); }
}
function shopDark(ctx, f, a = 0.72) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,64,100,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function fireGlow(ctx, x, y, r = 700, a = 0.5) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, x, y, r, 'rgba(255,150,60,A)', a); ctx.restore(); }
// kanaldan araba altı
function underCar(ctx, f, o = {}) { screen(ctx); ctx.fillStyle = '#0c0908'; ctx.fillRect(0, 0, W, H); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540);
  ctx.fillStyle = '#4a443e'; ctx.fillRect(-200, -100, 2320, 720); // alt taban
  ctx.fillStyle = 'rgba(120,70,30,0.35)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(hsh(i) * 1900, hsh(i + 4) * 600, 30 + hsh(i + 2) * 50, 12 + hsh(i + 3) * 18, 0, 0, 7); ctx.fill(); }
  for (const yy of [120, 500]) { rr(ctx, -200, yy, 2320, 46, 6); fs(ctx, '#3a3632', 4); } // şasi
  rr(ctx, -200, 290, 2320, 34, 14); fs(ctx, '#4a4640', 4); for (let i = 0; i < 6; i++) { rr(ctx, 100 + i * 320, 284, 16, 46, 4); fs(ctx, '#2a2620', 2); } // şaft
  ctx.beginPath(); ctx.moveTo(-200, 420); ctx.lineTo(500, 420); ctx.quadraticCurveTo(560, 420, 600, 450); ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 26; ctx.stroke(); rr(ctx, -120, 390, 340, 70, 30); fs(ctx, '#4a3e32', 4); // egzoz + susturucu
  rr(ctx, 1240, 170, 520, 300, 40); fs(ctx, '#3e3a36', 6); rr(ctx, 1270, 200, 460, 240, 30); fs(ctx, '#4a4640', 3); // karter
  const tap = o.tap ?? 0; ctx.save(); ctx.translate(1500, 470 + tap * 40); circ(ctx, 0, 0, 26); fs(ctx, '#9a9a9a', 4); ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 7 + tap * 3; ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); } ctx.closePath(); fs(ctx, '#6a6a6a', 2); ctx.restore();
  if (o.drip) { for (let i = 0; i < 3; i++) { const dy = ((f * 6 + i * 70) % 220); ctx.fillStyle = '#100c08'; ctx.beginPath(); ctx.ellipse(1500, 500 + dy, 7, 11, 0, 0, 7); ctx.fill(); } }
  if (o.gush) { const g = o.gush; ctx.fillStyle = '#0e0a08'; ctx.beginPath(); ctx.moveTo(1475, 490); ctx.quadraticCurveTo(1480 + Math.sin(f) * 10, 800, 1440, 1200 * g + 400); ctx.lineTo(1580, 1200 * g + 400); ctx.quadraticCurveTo(1530, 800, 1525, 490); ctx.closePath(); ctx.fill(); }
  // kanal duvarları
  ctx.fillStyle = '#1a1614'; ctx.fillRect(-200, 620, 2320, 600); ctx.strokeStyle = 'rgba(70,60,50,0.4)'; ctx.lineWidth = 3; for (let j = 0; j < 8; j++) { ctx.beginPath(); ctx.moveTo(-200, 640 + j * 60); ctx.lineTo(2200, 640 + j * 60); ctx.stroke(); }
  if (o.lamp) { seyyar(ctx, o.lamp[0], o.lamp[1], 1.6, -0.3); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, (o.lamp[0] - (o.cx ?? 960)) * (o.z ?? 1) + 960, (o.lamp[1] - 60 - (o.cy ?? 540)) * (o.z ?? 1) + 540, 1100, 'rgba(255,210,130,A)', 0.7); ctx.restore(); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; const gg = ctx.createRadialGradient(960, 500, 200, 960, 500, 1100); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(1, 'rgba(90,80,80,1)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
// sanayi sokağı
function sanayiStreet(ctx, f, o = {}) { sky(ctx, '#7e8aa2', '#d0d0d4'); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540);
  // arka sıradaki dükkânlar, bacalar, duman
  for (let i = 0; i < 9; i++) { const x = -1400 + i * 620; rr(ctx, x, 230, 560, 300, 4); fs(ctx, '#7a7268', 5); rr(ctx, x + 400, 90, 26, 160, 4); fs(ctx, '#3a3a3a', 3); for (let j = 0; j < 4; j++) { const t = ((f * 0.01 + j * 0.25 + i * 0.13) % 1); ctx.fillStyle = `rgba(90,90,96,${0.35 * (1 - t)})`; ctx.beginPath(); ctx.arc(x + 413 + t * 80, 80 - t * 160, 20 + t * 50, 0, 7); ctx.fill(); } }
  ctx.fillStyle = '#5c544c'; ctx.fillRect(-1600, 400, 5600, 680); for (let i = 0; i < 60; i++) { rr(ctx, -1600 + i * 95, 370, 90, 60, 4); fs(ctx, i % 2 ? '#7a7e84' : '#6a6e74', 3); } ctx.fillStyle = '#eef2f6'; ctx.fillRect(-1600, 360, 5600, 16);
  const shops = [[-1400, 'KAPORTA', '#e8c23a'], [-760, 'ELEKTRİK', '#e8e0d0'], [-120, 'LASTİKÇİ', '#c8281e'], [760, 'OTO TAMİR', '#e8c23a'], [1640, 'TORNACI', '#3a6aa8'], [2300, 'BOYA', '#3a8a5a']];
  for (const [bx, name, col] of shops) { rr(ctx, bx, 580, 580, 470, 4); fs(ctx, '#1e1a18', 6); rr(ctx, bx, 470, 580, 90, 6); fs(ctx, col, 6); ctx.fillStyle = col === '#c8281e' || col === '#3a6aa8' || col === '#3a8a5a' ? '#fff' : '#2a2420'; ctx.font = '900 52px "DejaVu Sans"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, bx + 290, 517); ctx.fillStyle = 'rgba(255,220,150,0.25)'; ctx.fillRect(bx + 40, 620, 500, 60); circ(ctx, bx + 290, 660, 14); fs(ctx, '#ffe6a0', 3); }
  // içerideki araçlar
  anadol(ctx, 1050, 1040, 0.42, { hood: 1 }); murat124(ctx, -1110, 1040, 0.42, { col: '#3a6a9a' });
  tireStack(ctx, 400, 1050, 7, 0.8); tireStack(ctx, 560, 1050, 4, 0.8); compressor(ctx, 150, 1050, 0.6); for (let i = 0; i < 3; i++) { rr(ctx, 1450 + i * 60, 940, 50, 110, 8); fs(ctx, ['#2f5a8a', '#c8281e', '#2f5a8a'][i], 4); }
  ctx.fillStyle = '#76706a'; ctx.fillRect(-1600, 1050, 5600, 700); ctx.fillStyle = 'rgba(230,234,240,0.85)'; for (let i = 0; i < 50; i++) { ctx.beginPath(); ctx.ellipse(-1500 + i * 120 + (i % 3) * 30, 1080 + (i % 4) * 34, 80, 12, 0, 0, 7); ctx.fill(); }
  for (const [x, y, r] of [[1000, 1130, 140], [300, 1190, 90], [-500, 1140, 110], [2000, 1160, 120]]) oilPool(ctx, x, y, r, 0.55);
  if (o.parked !== 0) murat124(ctx, o.parkX ?? 2000, 1240, 0.62, { col: '#eceae2', flip: true, dirt: 1 });
}
// yağ lekeli yüz (CU yüz merkezi ekran coord)
function oilFace(ctx, fx, fy, R, a = 1, f = 0) { screen(ctx); ctx.save(); ctx.globalAlpha = a; ctx.translate(fx, fy); const s = R / 165; ctx.scale(s, s); ctx.fillStyle = 'rgba(16,12,12,0.85)';
  ctx.beginPath(); ctx.ellipse(0, -150, 190, 80, 0, 0, 7); ctx.fill(); for (const [x, y, rx, ry, r] of [[-80, -40, 60, 90, 0.2], [70, -20, 50, 80, -0.3], [-10, 60, 70, 40, 0], [120, 70, 30, 60, 0.4], [-130, 50, 30, 70, -0.2]]) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, r, 0, 7); ctx.fill(); }
  for (let i = 0; i < 7; i++) { const x = -150 + i * 50, L = 60 + hsh(i) * 120 + (f % 60) * 0.5; ctx.beginPath(); ctx.moveTo(x - 9, -80); ctx.lineTo(x + 9, -80); ctx.lineTo(x + 6, -80 + L); ctx.arc(x, -80 + L, 6, 0, Math.PI); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; for (const [x, y] of [[-60, -170], [50, -140], [-90, -10]]) { ctx.beginPath(); ctx.ellipse(x, y, 22, 8, -0.3, 0, 7); ctx.fill(); } ctx.restore(); }
