exec(open('mlib.py').read())
ST = d['sentences']; TE = [0] + [s['end'] for s in ST]
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(1.5, (b - a) / 3), rel=0.6, bright=br), a, v, pan)
def pad(a, b, ch, v, vowel='a', sv=1.0):
    for j, m in enumerate(ch): put(choir(hz(m), b - a, a=min(1.2, (b - a) / 3), rel=0.8, vowel=vowel), a, v, j * 0.4 - 0.4); put(strings(hz(m - 12), b - a, a=min(1.2, (b - a) / 3), rel=0.8, bright=8), a, v * sv, 0.4 - j * 0.4)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12), g=True):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9)
    if g: put(gong(5, 82), t, 0.3 * k)
    for m in ch: put(brass(hz(m), 1.2), t, 0.18 * k)
def cut(a, b):
    i, j = int(a * sr), int(b * sr); f = int(0.03 * sr)
    for A in (L, R): A[i - f:i] *= np.linspace(1, 0, f); A[i:j] = 0
def groove(a, b, v=1.0):
    t = a; k = 0
    while t < b - 0.05:
        for j in range(8):
            tt = t + j * B / 2
            if tt < b - 0.05: put(pluck(hz(pat[(j + k * 3) % 8] + 12), 1.0, 1.0, 0.6), tt, 0.18 * v, 0.35)
        for bb, kind in ((0, 'd'), (0.5, 't'), (1, 't'), (1.5, 'd'), (2, 't'), (2.75, 't'), (3, 'd'), (3.5, 't')):
            tt = t + bb * B
            if tt < b - 0.05: put(dum() if kind == 'd' else tek(0.8), tt, (0.45 if kind == 'd' else 0.25) * v, -0.25 if kind == 'd' else 0.25)
        for bb in range(8):
            tt = t + bb * B / 2 + 0.01
            if tt < b - 0.05: put(shaker(), tt, (0.05 + 0.03 * (bb % 2)) * v, 0.5)
        t += 4 * B; k += 1
pat = [hj(0, D3), hj(1, D3), hj(2, D3), hj(1, D3), hj(0, D3), hj(4, D3 - 12), hj(5, D3 - 12), hj(4, D3 - 12)]
def taikoP(a, b, v=0.5, patn=((0, 1), (1.5, 0.5), (2, 0.8), (3, 0.5), (3.5, 0.6)), big=0.9):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
def osti(a, b, v=0.2, base=D3, seq=(0, 1, 2, 1, 0, 1, 2, 3)):
    t = a; i = 0
    while t < b - 0.05: put(strings(hz(hj(seq[i % len(seq)], base)), 0.16, a=0.01, rel=0.06, bright=10), t, v, 0.4 * ((i % 2) * 2 - 1)); t += B / 4; i += 1
def plucks(a, b, degs, v=0.13, step=B, base=D3, pan=-0.3):
    t = a; i = 0
    while t < b - 0.05: put(pluck(hz(hj(degs[i % len(degs)], base)), 1.4, 1, 0.4), t, v, pan); t += step; i += 1
def heart(a, n, gap=0.75, v=0.7):
    for k in range(n):
        tb = a + k * gap; m = int(0.3 * sr); tt = np.arange(m) / sr; hb = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 18); put(hb, tb, v); put(hb, tb + 0.18, v * 0.7)
mel1 = [(hj(4), 0, 0.9), (hj(5), 0.9, 0.35), (hj(4), 1.25, 0.35), (hj(2), 1.6, 0.4), (hj(1), 2.0, 0.4), (hj(0), 2.4, 1.6)]
theme = [(hj(4, D3), 0, 0.9), (hj(5, D3), 0.9, 0.45), (hj(4, D3), 1.35, 0.45), (hj(2, D3), 1.8, 0.9), (hj(1, D3), 2.7, 0.45), (hj(2, D3), 3.15, 0.45), (hj(0, D3), 3.6, 1.6)]
def brassTheme(t0, v=0.2, tr=0):
    for m, s0, dd in theme: put(brass(hz(m + tr), dd), t0 + s0, v, -0.1); put(brass(hz(m + 12 + tr), dd), t0 + s0, v * 0.4, 0.1)
win = [(66, 0, 0.6), (69, 0.6, 0.6), (74, 1.2, 1.2), (72, 2.4, 0.6), (71, 3.0, 0.6), (69, 3.6, 1.2), (67, 4.8, 0.6), (66, 5.4, 0.6), (64, 6.0, 0.6), (62, 6.6, 2.0)]

# A kanca
put(impact(0.8), 0.25, 0.9); drone(0.2, T[5], D2, 0.5, -0.2, 6); drone(0.4, T[4], D2 + 7, 0.3, 0.2, 6)
put(choir(hz(D3), T[2] - 0.6, a=2.2, rel=0.8, vowel='o'), 0.6, 0.2, -0.3)
ney(mel1, 1.0, 0.3)
hit(T[2]); put(choir(hz(D3 + 12), 2.0, a=0.15, rel=1.0), T[2], 0.18)
pad(T[3], T[4], (D3, D3 + 1, D3 + 7), 0.12, 'o')
hit(T[4], 1.1); pad(T[4], T[5], (D3, D3 + 7, D3 + 12, D3 + 16), 0.16); taikoP(T[4], T[5], 0.45); osti(T[4], T[5], 0.16); brassTheme(T[4] + 0.6, 0.2)
put(whoosh(0.7, True), T[5] - 0.7, 0.35, 0, True)
# B vaha (pastoral)
drone(T[5], T[13], D2, 0.3, 0, 4); drone(T[5], T[13], D2 + 7, 0.18, 0.2, 4)
plucks(T[5], T[7], [0, 4, 7, 4, 2, 4, 1, 0], 0.13, B / 2, D4, 0.3)
ney([(hj(2), 0, 0.6), (hj(3), 0.6, 0.3), (hj(4), 0.9, 1.0), (hj(5), 1.9, 0.3), (hj(4), 2.2, 0.3), (hj(3), 2.5, 0.3), (hj(2), 2.8, 1.2)], T[5] + 0.5, 0.2, -0.2)
pad(T[7], T[10], (D3, D3 + 3, D3 + 7), 0.11, 'o')  # hüzün
ney([(hj(4), 0, 0.8), (hj(3), 0.8, 0.4), (hj(2), 1.2, 0.4), (hj(1), 1.6, 0.4), (hj(0), 2.0, 2.0)], T[7] + 0.3, 0.2)
plucks(T[10], T[12], [0, 2, 4, 2], 0.12, B / 2, D4, 0.3)
t0 = T[12]; groove(t0, T[13], 0.7); put(riser(1.0), T[13] - 1.0, 0.2)
# C yolculuk
groove(T[13], T[15], 1.0); ney([(hj(2), 0, 0.5), (hj(3), 0.5, 0.25), (hj(4), 0.75, 0.9), (hj(5), 1.65, 0.3), (hj(4), 1.95, 0.3), (hj(3), 2.25, 0.3), (hj(2), 2.55, 0.8)], T[13] + 0.4, 0.17, -0.2)
drone(T[13], T[15], D2, 0.3)
# D Nemtinaht (sinsi)
put(taiko(1.2), T[15] - 0.02, 0.6); drone(T[15], T[21], D2 + 1, 0.3, 0.2, 5); drone(T[15], T[21], D2, 0.25, -0.2, 5)
plucks(T[15], T[21], [7, 6, 5, 4, 5, 6, 4, 1], 0.12, B / 2, D3, 0.3)
t = T[15]
while t < T[21]: put(tek(0.6), t, 0.15, 0.4); put(tek(0.4), t + B * 1.5, 0.1, 0.4); t += 2 * B
put(choir(hz(D3 + 1), T[21] - T[17], a=2, rel=0.5, vowel='o'), T[17], 0.1)
put(whoosh(0.5), T[19] + 1.4, 0.4, -0.3, True)
# E yüzleşme
drone(T[21], T[27], D2, 0.35); taikoP(T[21], T[27], 0.28, ((0, 1), (2, 0.6)), 0.7)
for k in range(int((T[27] - T[21]) / (B / 2))): put(strings(hz(D3 + 1 if k % 2 else D3), B / 2 * 0.9, a=0.01, rel=0.05, bright=9), T[21] + k * B / 2, 0.08 + 0.1 * k / ((T[27] - T[21]) / (B / 2)), 0.3)
put(riser(1.2), T[27] - 1.2, 0.3)
# F arpa + tuzak
cut(T[27] - 0.03, T[27] + 0.9); put(pluck(hz(D4 + 1), 2, 1, 0.5), T[27] + 0.95, 0.2)
hit(T[28], 1.0, (D3, D3 + 1, D3 + 6))
taikoP(T[28] + 0.4, T[33], 0.4, ((0, 1), (0.5, 0.5), (1, 0.7), (1.5, 0.5), (2, 0.9), (2.5, 0.5), (3, 0.7), (3.5, 0.5)), 0.6)
osti(T[28] + 0.4, T[33], 0.14, D3 - 12, (0, 1, 0, 1, 4, 1, 0, -1 + 7))
drone(T[28], T[33], D2, 0.4)
# G dayak
hit(T[33] + 1.4, 1.3, (D3, D3 + 1, D3 + 6))
pad(T[34], T[36], (D3, D3 + 3, D3 + 8), 0.12, 'o', 0.8)
ney([(hj(5), 0, 1.0), (hj(4), 1.0, 0.5), (hj(1), 1.5, 1.5)], T[34] + 0.2, 0.2)
cut(T[36] - 0.03, T[36] + 0.02); put(impact(0.7), T[36], 0.7); put(lp(rng.standard_normal(int((T[37] - T[36]) * sr)), 90) * 0.8, T[36], 0.6); put(choir(hz(D2 + 12), T[37] - T[36], a=0.5, rel=0.5, vowel='o'), T[36], 0.15)
# H on gün
dd = (T[38] - T[37]) / 10
for k in range(10): put(dum(), T[37] + k * dd, 0.4, 0); 
drone(T[37], T[40], D2, 0.3); ney([(hj(4), 0, 1.2), (hj(3), 1.2, 0.5), (hj(2), 1.7, 0.5), (hj(1), 2.2, 0.6), (hj(0), 2.8, 2.4)], T[37] + 0.5, 0.2)
groove(T[39], T[40], 0.5)
# I başkent
hit(T[40], 0.7, (D3, D3 + 4, D3 + 7)); brassTheme(T[40] + 0.4, 0.14, 0)
drone(T[40], T[45], D2, 0.32); drone(T[40], T[45], D2 + 7, 0.2)
t = T[41]
while t < T[45] - 0.1: put(dum(), t, 0.3, -0.2); put(tek(0.5), t + 1.5 * B, 0.12, 0.3); put(tek(0.5), t + 2.5 * B, 0.12, 0.3); t += 4 * B
plucks(T[41], T[45], [0, 4, 7, 4], 0.12, B, D3)
put(choir(hz(D3 + 1), T[44] - T[43], a=1.0, rel=0.5, vowel='o'), T[43], 0.11)
# J ilk konuşma
pad(T[45], T[46], (D3, D3 + 7), 0.12); put(riser(T[46] - T[45]), T[45], 0.3)
hit(T[46], 0.9); pad(T[46], T[48], (D3, D3 + 4, D3 + 7, D3 + 12), 0.16); osti(T[46], T[47], 0.15); taikoP(T[46], T[47], 0.35)
# K Firavun
hit(T[48], 0.8); brassTheme(T[48] + 0.3, 0.16); drone(T[48], T[50], D2, 0.4); taikoP(T[48], T[50], 0.3, ((0, 1), (2, 0.7)), 1.2)
cut(T[50] - 0.04, T[51] - 0.05); heart(T[50] + 0.2, int((T[51] - T[50] - 0.3) / 0.75) + 1)
put(lp(rng.standard_normal(int((T[51] - T[50]) * sr)), 80) * np.linspace(0, 1, int((T[51] - T[50]) * sr)), T[50], 0.6)
hit(T[51], 1.5); pad(T[51], T[53], (D3, D3 + 7, D3 + 12, D3 + 16), 0.17); osti(T[51], T[53], 0.18); taikoP(T[51], T[53], 0.5); brassTheme(T[51] + 0.6, 0.2); brassTheme(T[51] + 6.0, 0.18, 5)
# L yiyecek
pad(T[53], T[54], (D3, D3 + 4, D3 + 7), 0.1, 'o'); plucks(T[53], T[54], [0, 4, 7, 9, 7, 4], 0.12, B / 2, D4, 0.3)
drone(T[54], T[55], D2, 0.3, 0, 4); put(choir(hz(D3 + 7), T[55] - T[54], a=1, rel=0.4, vowel='o'), T[54], 0.12); plucks(T[54], T[55], [0, 4, 7, 9, 7, 4], 0.1, B / 2, D4, 0.4)
pad(T[55], T[56], (D3, D3 + 4, D3 + 7), 0.12); ney([(66, 0, 0.8), (69, 0.8, 0.8), (74, 1.6, 1.6)], T[55] + 0.5, 0.18)
# M dokuz konuşma
for tk, k in ((T[56], 0.8), (T[57], 0.9), (T[58], 1.1)): put(taiko(1.6), tk - 0.01, 0.7 * k); put(tek(1), tk, 0.2)
drone(T[56], T[63], D2, 0.35, 0, 7); osti(T[56], T[58], 0.12); taikoP(T[56], T[58], 0.3)
for k in range(5): put(lp(rng.standard_normal(int(0.08 * sr)), 4000), T[58] + 1.6 + k * 0.45, 0.5, 0.3, True)  # kırbaç şaklaması
pad(T[58], T[59], (D3, D3 + 1, D3 + 6), 0.13, 'o')
plucks(T[59], T[60], [0, 2, 4, 2], 0.12, B / 2, D3)
hit(T[60], 1.0); pad(T[60], T[61], (D3, D3 + 4, D3 + 7, D3 + 12), 0.15); osti(T[60], T[61], 0.16); taikoP(T[60], T[61], 0.45)
d3 = (T[62] - T[61]) / 3
for k in range(3): put(taiko(1.8), T[61] + k * d3, 0.7); put(brass(hz(hj(k + 2, D3)), d3 * 0.8), T[61] + k * d3, 0.16)
osti(T[61], T[62], 0.16, D3 + 2); plucks(T[62], T[63], [0, 1, 4, 5], 0.12, B / 4, D4, 0.3)
# N dokuzuncu + Anubis
put(taiko(1.6), T[63], 0.6); pad(T[63], T[64], (D3, D3 + 3, D3 + 7), 0.12, 'o')
pad(T[64], T[65], (D2 + 12, D3 + 1, D3 + 6), 0.15, 'o'); hit(T[64] + (TE[64] - T[64]) * 0.6, 0.9, (D3, D3 + 1, D3 + 6))
taikoP(T[65], T[67], 0.4, ((0, 1), (0.5, 0.6), (1, 0.8), (1.5, 0.6), (2, 1), (2.5, 0.6), (3, 0.8), (3.5, 0.6)), 0.6); osti(T[65], T[67], 0.14, D3 - 12)
cut(T[67] - 0.03, T[68] - 0.05); heart(T[67] + 0.1, int((T[68] - T[67]) / 0.75))
pad(T[68], T[69], (D3, D3 + 4, D3 + 7), 0.13)
# O hüküm
put(riser(T[70] - T[69]), T[69], 0.3); pad(T[69], T[70], (D3, D3 + 7), 0.12); plucks(T[69], T[70], [0, 4, 7, 12 - 5], 0.12, B / 2, D4)
hit(T[70], 0.8); brassTheme(T[70] + 0.3, 0.15); drone(T[70], T[72], D2, 0.4)
hit(T[71], 1.0); taikoP(T[72], T[74], 0.45); osti(T[72], T[74], 0.16)
tw = ST[72]['words']
for k in (6, 7, 8, 9, 10):
    if k < len(tw): put(taiko(1.4), tw[k]['f0'] / 30, 0.55); put(tek(1), tw[k]['f0'] / 30, 0.2)
hit(T[74], 1.3, (D3, D3 + 4, D3 + 7))
prog = [(T[74], [D3, D3 + 4, D3 + 7]), (T[74] + 2.2, [D3 - 2, D3 + 2, D3 + 5]), (T[75], [D3 - 5, D3 - 1, D3 + 2]), (T[75] + 2.6, [D3 - 7, D3 - 3, D3]), (T[76], [D3, D3 + 4, D3 + 7])]
for i, (t0, ch) in enumerate(prog):
    t1 = prog[i + 1][0] if i + 1 < len(prog) else T[77]
    pad(t0, t1, ch, 0.14)
    put(strings(hz(ch[0] - 24), t1 - t0, a=0.1, rel=0.5, bright=6), t0, 0.3)
taikoP(T[74], T[76], 0.45)
for m, s0, dd2 in win: put(brass(hz(m - 12), dd2), T[74] + 0.3 + s0, 0.2, -0.1); put(brass(hz(m), dd2), T[74] + 0.3 + s0, 0.07, 0.15)
ney([(74, 0, 1.0), (76, 1.0, 0.5), (74, 1.5, 0.5), (73, 2.0, 1.4)], T[75] + 0.8, 0.16, 0.3)
# P son
drone(T[77], END, D2, 0.3, 0, 4); put(choir(hz(D3 + 7), END - T[77], a=1, rel=0.3, vowel='o'), T[77], 0.13)
ney([(hj(4), 0, 0.8), (hj(5), 0.8, 0.3), (hj(4), 1.1, 0.3), (hj(1), 1.4, 0.5), (hj(0), 1.9, 2.0)], T[77] + 0.2, 0.22)
hit(END - 3.2, 1.1); pad(END - 3.2, END - 0.5, (D3, D3 + 7, D3 + 12), 0.15)

# ---- efektler ----
SH = [T[i] for i in (5, 6, 12, 13, 15, 19, 21, 33, 37, 39, 40, 45, 48, 53, 54, 55, 56, 57, 59, 62, 65, 66, 69, 72, 73, 74, 75)]
for sh in SH: put(whoosh(0.45), sh - 0.25, 0.25, 0, True)
for k in range(6): m = int(0.12 * sr); put(bp(rng.standard_normal(m), 800, 3000) * np.exp(-np.arange(m) / sr * 30), T[27] + 1.1 + k * 0.33, 0.5, 0.1, True)
for k in range(3): m = int(0.4 * sr); tt = np.arange(m) / sr; put((np.sin(2 * np.pi * 75 * tt) + lp(rng.standard_normal(m), 600)) * np.exp(-tt * 16), T[33] + 1.4 + k * 0.3, 0.8, -0.2, True)
for a_, b_ in ((T[12], T[15]), (T[33] + 2.4, T[34]), (T[39], T[40]), (T[74], T[75])):
    for k in range(int((b_ - a_) / 0.31)): m = int(0.07 * sr); put(bp(rng.standard_normal(m), 300, 1600) * np.exp(-np.arange(m) / sr * 50), a_ + k * 0.31, 0.22, 0.3, True)
for a_, b_ in ((T[54], T[55]), (T[36], T[37])):
    m = int((b_ - a_) * sr); tt = np.arange(m) / sr; cr = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0.6) * (np.sin(2 * np.pi * 1.3 * tt) > 0); put(cr * 0.1, a_, 0.5, 0.5, True)
for a_, b_ in ((T[62], T[63]), (T[69], T[69] + 2.5)):
    m = int((b_ - a_) * sr); tt = np.arange(m) / sr; put(bp(rng.standard_normal(m), 2000, 7000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * tt))) * 0.22, a_, 0.5, 0.2, True)
for a_, b_ in ((T[2], T[4]), (T[48], T[50]), (T[51], T[53]), (T[70], T[72]), (T[72], T[73])):
    m = int((b_ - a_) * sr); c = np.zeros(m)
    for _ in range(int(40 * (b_ - a_))): p_ = rng.integers(0, max(1, m - 2000)); l = rng.integers(200, 1500); c[p_:p_ + l] += rng.standard_normal(l) * np.exp(-np.arange(l) / 200) * rng.uniform(0.1, 0.4)
    put(c * 0.35 + lp(rng.standard_normal(m), 300) * 0.1, a_, 0.5, 0.4, True)
for a_, b_ in ((T[5], T[12]), (T[13], T[34]), (T[37], T[40])):
    m = int((b_ - a_) * sr); put(lp(rng.standard_normal(m), 500) * 0.12 * np.minimum(1, np.arange(m) / sr), a_, 0.5, 0, True)
for k in range(4): m = int(0.3 * sr); tt = np.arange(m) / sr; put(bp(rng.standard_normal(m), 1500, 5000) * np.exp(-tt * 8) * 0.5, T[11] + 1 + k * 1.1, 0.4, 0.3, True)  # yük
exec(open('mtail.py').read())
