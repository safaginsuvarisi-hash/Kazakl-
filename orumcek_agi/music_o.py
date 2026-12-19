exec(open('mlib.py').read())
ST = d['sentences']; TE = [0] + [s['end'] for s in ST]
D = lambda i: (T[i + 1] if i + 1 < len(T) else END) - T[i]
BPM = 84; B = 60 / BPM
DOR = [0, 2, 3, 5, 7, 9, 10]; PHR = [0, 1, 3, 5, 7, 8, 10]
def md(deg, base=D4, mode=DOR): o, k = divmod(deg, 7); return base + 12 * o + mode[k]
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(1.5, (b - a) / 3), rel=0.6, bright=br), a, v, pan)
def pad(a, b, ch, v, vowel='a', sv=1.0):
    for j, m in enumerate(ch): put(choir(hz(m), b - a, a=min(1.2, (b - a) / 3), rel=0.8, vowel=vowel), a, v, j * 0.4 - 0.4); put(strings(hz(m - 12), b - a, a=min(1.2, (b - a) / 3), rel=0.8, bright=8), a, v * sv, 0.4 - j * 0.4)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12), g=True):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9)
    if g: put(gong(5, 82), t, 0.3 * k)
    for m in ch: put(brass(hz(m), 1.2), t, 0.16 * k)
def cut(a, b):
    i, j = int(a * sr), int(b * sr); f = int(0.03 * sr)
    for A in (L, R): A[max(0, i - f):i] *= np.linspace(1, 0, min(f, i)); A[i:j] = 0
def lyre(a, b, degs, v=0.14, step=B / 2, base=D4, mode=DOR, pan=0.3):
    t = a; i = 0
    while t < b - 0.05: put(pluck(hz(md(degs[i % len(degs)], base, mode)), 1.6, 1, 0.55), t, v, pan); t += step; i += 1
def aulos(notes, t0, amp=0.22, pan=-0.15):
    tot = max(s + dd for _, s, dd in notes) + 0.6; n = int(tot * sr); tt = np.arange(n) / sr
    f = np.full(n, hz(notes[0][0])); a = np.zeros(n)
    for m, s0, dd in notes:
        i0, i1 = int(s0 * sr), int((s0 + dd) * sr); f[i0:] = hz(m)
        a[i0:i1] = np.maximum(a[i0:i1], np.minimum(1, (tt[i0:i1] - s0) / 0.05) * np.clip((s0 + dd - tt[i0:i1]) / 0.12, 0, 1))
    f = lfilter([0.006], [1, -0.994], f) / (0.006 / 0.006)
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.6 * tt) * np.minimum(1, tt / 0.6)
    ph = 2 * np.pi * np.cumsum(f * vib) / sr
    tone = sum(np.sin(h * ph) * (1 / h if h % 2 else 0.55 / h) for h in range(1, 12))
    tone = bp(tone, 300, 4500) + bp(rng.standard_normal(n), 1500, 5000) * 0.08
    put(tone * a * amp, t0, 1, pan)
def fdrum(a, b, v=1.0, pat=((0, 'd'), (1, 't'), (1.5, 't'), (2, 'd'), (3, 't'))):
    t = a
    while t < b - 0.05:
        for bb, kd in pat:
            tt = t + bb * B
            if tt < b - 0.05: put(dum() if kd == 'd' else tek(0.7), tt, (0.4 if kd == 'd' else 0.18) * v, -0.2 if kd == 'd' else 0.25)
        t += 4 * B
def taikoP(a, b, v=0.4, patn=((0, 1), (1.5, 0.5), (2, 0.8), (3, 0.5), (3.5, 0.6)), big=0.9):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
def osti(a, b, v=0.15, base=D3, seq=(0, 2, 4, 2, 0, 2, 5, 4), mode=DOR):
    t = a; i = 0
    while t < b - 0.05: put(strings(hz(md(seq[i % len(seq)], base, mode)), 0.18, a=0.01, rel=0.06, bright=10), t, v, 0.4 * ((i % 2) * 2 - 1)); t += B / 4; i += 1
def heart(a, n, gap=0.75, v=0.6):
    for k in range(n):
        tb = a + k * gap; m = int(0.3 * sr); tt = np.arange(m) / sr; hb = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 18); put(hb, tb, v); put(hb, tb + 0.18, v * 0.7)
def glass(a, b, v=0.08):  # ağ motifi: cam gibi yüksek arpej
    t = a; i = 0; seq = [0, 4, 7, 11, 14, 11, 7, 4]
    while t < b - 0.05:
        f = hz(D4 + 12 + [0, 3, 7, 10, 14, 10, 7, 3][i % 8]); n = int(1.8 * sr); tt = np.arange(n) / sr
        put((np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.2), t, v, 0.5 * np.sin(i)); t += B / 2; i += 1
WEBTHEME = [(md(4), 0, 0.8), (md(3), 0.8, 0.4), (md(2), 1.2, 0.4), (md(1), 1.6, 0.6), (md(0), 2.2, 1.6)]
HERO = [(md(0, D3), 0, 0.6), (md(2, D3), 0.6, 0.6), (md(4, D3), 1.2, 1.2), (md(5, D3), 2.4, 0.6), (md(4, D3), 3.0, 0.6), (md(7, D3), 3.6, 1.8)]
def brassLine(notes, t0, v=0.18, tr=0):
    for m, s0, dd in notes: put(brass(hz(m + tr), dd), t0 + s0, v, -0.1); put(brass(hz(m + 12 + tr), dd), t0 + s0, v * 0.35, 0.1)

# 1 KANCA
drone(0.1, T[8], D2, 0.35, 0, 4); glass(0.3, T[4], 0.07); put(choir(hz(D3 + 7), T[4] - 0.5, a=2, rel=0.6, vowel='o'), 0.5, 0.12)
put(pluck(hz(D4 + 1), 2, 1, 0.5), T[1] + 2.0, 0.2)  # sinek takılır
put(riser(1.4), T[2] + 2.2, 0.18); hit(T[3] - 0.1, 0.6, (D3, D3 + 7))
taikoP(T[4], T[7], 0.3, ((0, 1), (2, 0.6)), 1.1); drone(T[4], T[7], D2 + 1, 0.3, 0.2, 6)
put(taiko(2.0), T[5] - 0.02, 0.7); put(taiko(2.2), T[6] - 0.02, 0.8); put(choir(hz(D3 + 1), T[7] - T[6], a=0.5, rel=0.3, vowel='o'), T[6], 0.14)
cut(T[6] + D(6) - 0.3 if False else TE[6] + 0.05, T[7] - 0.05)
glass(T[7], TE[7], 0.07); tc = TE[7] - 0.2 + 0.0
hit(tc, 1.3); pad(tc, T[8], (D3, D3 + 7, D3 + 12, D3 + 15), 0.15); brassLine(HERO, tc + 0.2, 0.16)
# 2 ATİNA
lyre(T[8], T[10], [0, 2, 4, 7, 4, 2], 0.13, B / 2, D4); aulos([(md(4), 0, 0.9), (md(5), 0.9, 0.45), (md(4), 1.35, 0.45), (md(2), 1.8, 0.9), (md(3), 2.7, 0.45), (md(2), 3.15, 0.45), (md(0), 3.6, 1.4)], T[8] + 0.5, 0.18)
drone(T[8], T[10], D2, 0.25); fdrum(T[8], T[10], 0.5)
put(taiko(1.4), T[10] + 1.6, 0.5); drone(T[10], T[16], D2, 0.35, 0, 5); drone(T[10], T[16], D2 + 1, 0.2, 0.3, 5)
lyre(T[10], T[14], [0, 1, 3, 1], 0.11, B, D3, PHR); pad(T[13], T[16], (D3, D3 + 3, D3 + 8), 0.1, 'o', 0.8)
put(impact(0.6), T[13] + 1.0, 0.6)  # taş dikilir
aulos([(md(4, D4, PHR), 0, 1.0), (md(3, D4, PHR), 1.0, 0.5), (md(1, D4, PHR), 1.5, 0.5), (md(0, D4, PHR), 2.0, 1.8)], T[14] + 0.3, 0.18)
taikoP(T[16], T[17], 0.42, ((0, 1), (0.5, 0.5), (1, 0.7), (1.5, 0.5), (2, 0.9), (2.5, 0.5), (3, 0.7), (3.5, 0.5)), 0.7); osti(T[16], T[17], 0.13, D3 - 12, (0, 1, 0, 1, 3, 1, 0, 1), PHR)
# 3 SOLON
hit(T[17], 0.7, (D3, D3 + 7, D3 + 12)); brassLine(HERO, T[17] + 0.3, 0.15)
fdrum(T[17], T[21], 0.7); lyre(T[17], T[21], [0, 4, 2, 4, 5, 4, 2, 4], 0.11, B / 2, D4); drone(T[17], T[21], D2, 0.3)
pad(T[19], T[21], (D3, D3 + 7, D3 + 12), 0.12)
hit(T[21], 0.9, (D3, D3 + 4, D3 + 7)); pad(T[21], T[25], (D3, D3 + 4, D3 + 7, D3 + 12), 0.15); taikoP(T[21], T[25], 0.35); osti(T[21], T[25], 0.13, D3, (0, 2, 4, 7, 4, 2, 4, 5))
brassLine(HERO, T[22] + 0.2, 0.16, 0); brassLine(HERO, T[24] + 0.3, 0.17, 5)
aulos([(md(7), 0, 0.6), (md(8), 0.6, 0.6), (md(9), 1.2, 1.6)], T[24] + 0.5, 0.16, 0.2)
drone(T[25], T[29], D2, 0.35, 0, 6); fdrum(T[25], T[29], 0.6, ((0, 'd'), (0.5, 't'), (1, 'd'), (2, 'd'), (2.5, 't'), (3, 't'), (3.5, 't')))
lyre(T[25], T[29], [0, 1, 4, 1], 0.1, B / 2, D3, PHR); put(taiko(1.5), T[28], 0.5)
drone(T[29], T[30], D2, 0.25, 0, 4); lyre(T[29], T[30], [0, 4, 7, 11, 7, 4], 0.09, B / 2, D4)
# 4 YABANCI
cut(T[30] - 0.03, T[30] + 0.9)
for k in range(3): put(dum(), T[30] + 0.2 + k * 0.22, 0.5, 0.4)
put(choir(hz(D3 + 7), TE[31] - T[31], a=1.0, rel=0.4, vowel='o'), T[31], 0.12); glass(T[31], T[32], 0.05)
drone(T[32], T[42], D2, 0.25, 0, 4)
t = T[32]; i = 0
while t < T[42] - 0.05:
    put(pluck(hz(md([0, 4, 3, 4, 7, 4, 3, 1][i % 8], D3)), 1.0, 1, 0.7), t, 0.12, 0.35); put(tek(0.5), t + B / 2, 0.08, 0.3); t += B; i += 1
aulos([(md(4), 0, 0.3), (md(6), 0.3, 0.3), (md(5), 0.6, 0.3), (md(4), 0.9, 0.6)], T[37] + 1.2, 0.18)  # espri
put(pluck(hz(D4 + 7), 1.2, 1, 0.6), TE[41] - 0.2, 0.18); put(pluck(hz(D4 + 12), 1.2, 1, 0.6), TE[41] - 0.05, 0.18)
# 5 AĞ
drone(T[42], T[46], D2, 0.3, 0, 4); lyre(T[42], T[45], [0, 2, 4, 2], 0.09, B, D3)
put(taiko(1.4), T[45], 0.45)
glass(T[46], T[48], 0.08); drone(T[46], T[48], D2 + 1, 0.3, 0.2); put(choir(hz(D3 + 1), T[48] - T[46], a=1.0, rel=0.3, vowel='o'), T[46], 0.12)
put(pluck(hz(D4 + 1), 2, 1, 0.5), T[47] + 1.4, 0.2); put(pluck(hz(D4 + 6), 2, 1, 0.5), T[47] + 2.2, 0.2); hit(T[47] + D(47) * 0.7, 0.7, (D3, D3 + 1, D3 + 6))
cut(T[48] - 0.03, T[49] - 0.05); heart(T[48] + 0.2, max(1, int(D(48) / 0.75)))
drone(T[49], T[51], D2, 0.3, 0, 4); aulos(WEBTHEME, T[49] + 0.2, 0.15)
pad(T[51], T[53], (D3, D3 + 7, D3 + 12), 0.13); put(riser(D(51)), T[51], 0.2); put(taiko(1.8), T[52] + 0.6 + 1.2, 0.6)
pad(T[53], T[54], (D3, D3 + 7), 0.1, 'o'); lyre(T[53], T[54], [0, 4, 7, 4], 0.1, B / 2, D4)
# 6 MECLİS
fdrum(T[54], T[57], 1.0, ((0, 'd'), (0.5, 't'), (1, 't'), (1.5, 'd'), (2, 't'), (2.75, 't'), (3, 'd'), (3.5, 't'))); drone(T[54], T[57], D2, 0.3); osti(T[55], T[57], 0.12)
cut(T[57] - 0.03, T[57] + 0.05); put(pluck(hz(D4), 1.2, 1, 0.6), TE[57] + 0.05, 0.2); put(pluck(hz(D3 + 1), 1.4, 1, 0.6), TE[57] + 0.3, 0.2)
# 7 KANUNLAR
hit(T[58] + 0.3, 0.6, (D3, D3 + 4, D3 + 7)); pad(T[58], T[61], (D3, D3 + 4, D3 + 7, D3 + 12), 0.14); taikoP(T[59], T[61], 0.35, ((0, 1), (2, 0.8), (3, 0.5))); brassLine(HERO, T[59] + 0.3, 0.16); put(taiko(2.0), T[60] + 0.6, 0.6)
fdrum(T[61], T[63], 0.6); lyre(T[61], T[63], [0, 2, 1, 3, 2, 4, 3, 5], 0.1, B / 4, D4)
drone(T[63], T[65], D2, 0.3); lyre(T[64], T[65], [0, 4, 7, 9, 7, 4], 0.11, B / 2, D4); aulos([(md(4), 0, 1.0), (md(3), 1.0, 0.5), (md(2), 1.5, 0.5), (md(4), 2.0, 0.5), (md(0), 2.5, 2.0)], T[64] + 0.4, 0.16)
# 8 PEİSİSTRATOS
drone(T[65], T[69], D2 + 1, 0.35, 0.2, 6); drone(T[65], T[69], D2, 0.3, -0.2, 6); lyre(T[65], T[69], [0, 1, 3, 1, 0, 6, 5, 6], 0.1, B / 2, D3, PHR)
put(taiko(1.4), T[67], 0.45); put(taiko(1.4), T[67] + 1.5, 0.45); hit(T[68], 0.6, (D3, D3 + 1, D3 + 6))
taikoP(T[69], T[71], 0.5, ((0, 1), (0.5, 0.5), (1, 0.7), (1.5, 0.5), (2, 0.9), (2.5, 0.5), (3, 0.7), (3.5, 0.5)), 0.6); osti(T[69], T[71], 0.15, D3 - 12, (0, 1, 0, 1, 3, 1, 0, 1), PHR)
cut(T[71] - 0.03, T[71] + 0.05); drone(T[71], T[72], D2 + 1, 0.4, 0, 7); put(choir(hz(D3 + 1), D(71), a=0.3, rel=0.3, vowel='o'), T[71], 0.15)
taikoP(T[72], T[74], 0.4, ((0, 1), (1, 0.6), (2, 0.9), (3, 0.6)), 1.0); pad(T[73], T[74], (D3, D3 + 1, D3 + 6), 0.13, 'o'); put(riser(1.2), T[74] - 1.2 + 0.8, 0.3)
hit(T[74] + 0.8, 1.4, (D3, D3 + 1, D3 + 6)); glass(T[74], T[75], 0.07); drone(T[74], T[75], D2 + 1, 0.4)
# 9 SOLON'UN ÇAĞRISI
drone(T[75], T[76], D2, 0.3, 0, 4); aulos(WEBTHEME, T[75] + 0.2, 0.14)
fdrum(T[76], T[77], 1.0, ((0, 'd'), (1, 'd'), (2, 'd'), (3, 'd'), (3.5, 't'))); brassLine(HERO, T[76] + 0.4, 0.16); drone(T[76], T[78], D2, 0.35)
hit(T[77], 1.0); taikoP(T[77], T[78], 0.45); pad(T[77], T[78], (D3, D3 + 7, D3 + 12), 0.14)
cut(T[78] - 0.03, T[78] + 0.05); lyre(T[78], T[81], [4, 3, 1, 0], 0.11, B, D3); drone(T[78], T[81], D2, 0.3, 0, 4)
aulos([(md(4), 0, 1.2), (md(3), 1.2, 0.6), (md(1), 1.8, 0.6), (md(0), 2.4, 2.4)], T[79] + 0.4, 0.17)
pad(T[81], T[83], (D3, D3 + 7, D3 + 10), 0.12, 'o'); put(gong(5, 73), T[82] + 0.8, 0.3)
# 10 ANAKHARSİS'İN SONU
drone(T[83], T[86], D2 - 2, 0.35, 0, 5); drone(T[83], T[86], D2 + 5, 0.2, 0.3, 5)
aulos([(md(4, D4, PHR), 0, 1.4), (md(3, D4, PHR), 1.4, 0.7), (md(1, D4, PHR), 2.1, 0.7), (md(0, D4, PHR), 2.8, 2.4)], T[83] + 0.3, 0.17)
t = T[86]
while t < T[87] - 0.05: put(tek(0.9), t, 0.18, 0.3); put(tek(0.6), t + B / 2, 0.12, 0.3); put(dum(), t, 0.25); t += B
put(taiko(1.8), T[87], 0.6); drone(T[87], T[89], D2 - 2, 0.4, 0, 7); put(choir(hz(D3 - 2), T[89] - T[87], a=0.5, rel=0.3, vowel='o'), T[87], 0.14)
heart(T[88] + 0.3, max(1, int(D(88) / 0.75)), 0.75, 0.5)
cut(T[89] + 1.3, T[89] + 1.6); put(whoosh(0.35), T[89] + 1.45, 0.5, 0, True); hit(T[89] + 1.6, 1.3, (D3 - 2, D3 - 1, D3 + 4))
put(whoosh(0.5), T[90] + 0.75, 0.5, -0.3, True); put(impact(0.8), T[90] + 1.2, 0.7); glass(T[90], T[91], 0.06)
drone(T[91], T[92], D2 - 2, 0.3, 0, 4); aulos([(md(4, D4, PHR), 0, 1.4), (md(1, D4, PHR), 1.4, 0.8), (md(0, D4, PHR), 2.2, 2.4)], T[91] + 0.3, 0.15)
# 11 KAPANIŞ
pad(T[92], T[94], (D3, D3 + 7, D3 + 12), 0.13); lyre(T[92], T[95], [0, 4, 7, 9, 7, 4], 0.11, B / 2, D4); drone(T[92], END, D2, 0.3, 0, 4)
brassLine(HERO, T[93] + 0.2, 0.15); glass(T[94], T[96], 0.07); put(pluck(hz(D4 + 1), 2, 1, 0.5), T[95] + 1.5, 0.2); aulos(WEBTHEME, T[96] + 0.3, 0.16)
hit(END - 3.6, 1.1); pad(END - 3.6, END - 0.3, (D3, D3 + 7, D3 + 12), 0.15)

# ---- EFEKTLER (kısık) ----
SH = [T[i] for i in range(8, 97) if i % 3 == 0]
for sh in SH: put(whoosh(0.4), sh - 0.22, 0.1, 0, True)
for k in range(int(D(14) / 0.5)): m = int(0.07 * sr); put(bp(rng.standard_normal(m), 300, 1500) * np.exp(-np.arange(m) / sr * 50), T[14] + k * 0.5, 0.12, 0.3, True)
for k in range(int(D(69) / 0.25)): m = int(0.07 * sr); put(bp(rng.standard_normal(m), 300, 1600) * np.exp(-np.arange(m) / sr * 50), T[69] + k * 0.25, 0.14, 0.3, True)
m = int(D(29) * sr); c = np.zeros(m)
for _ in range(int(30 * D(29))): p_ = rng.integers(0, max(1, m - 2000)); l = rng.integers(200, 1200); c[p_:p_ + l] += rng.standard_normal(l) * np.exp(-np.arange(l) / 200) * 0.2
put(c * 0.12, T[29], 0.5, 0.4, True)
for k in range(5): put(dum(), T[40] + D(40) * 0.45 + 0.2 + k * 0.18, 0.15, 0.2, True)
exec(open('mtail.py').read())
