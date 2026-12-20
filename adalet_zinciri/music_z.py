exec(open('mlib.py').read())
from scipy.signal import lfilter
ST = d['sentences']; TE = [0] + [s['end'] for s in ST]
S0 = lambda k: T[k + 1]; S1 = lambda k: TE[k + 1]
WT = lambda k, n: ST[k]['words'][min(n, len(ST[k]['words']) - 1)]['f0'] / 30
BPM = 92; B = 60 / BPM
D5 = D4 + 12
def m(deg, base=D4): return hj(deg, base)
def drone(a, b, mm, v, pan=0, br=5): put(strings(hz(mm), b - a, a=min(1.5, (b - a) / 3), rel=0.6, bright=br), a, v, pan)
def pad(a, b, ch, v, vowel='a'):
    for j, mm in enumerate(ch): put(choir(hz(mm), b - a, a=min(1.2, (b - a) / 3), rel=0.8, vowel=vowel), a, v, j * 0.4 - 0.4); put(strings(hz(mm - 12), b - a, a=min(1.2, (b - a) / 3), rel=0.8, bright=8), a, v, 0.4 - j * 0.4)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12), gg=True):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9)
    if gg: put(gong(5, 82), t, 0.28 * k)
    for mm in ch: put(brass(hz(mm), 1.2), t, 0.15 * k)
def cut(a, b):
    i, j = int(a * sr), int(b * sr); f = int(0.03 * sr)
    for A in (L, R): A[max(0, i - f):i] *= np.linspace(1, 0, min(f, i)); A[i:j] = 0
def bellS(f, dur=4.0):
    n = int(dur * sr); tt = np.arange(n) / sr; x = np.zeros(n)
    for r, a, dk in [(0.5, 0.6, 0.8), (1, 1, 1.2), (1.19, 0.5, 1.8), (1.5, 0.4, 2.2), (2.0, 0.5, 2.6), (2.52, 0.3, 3.4), (2.66, 0.25, 3.8), (3.0, 0.2, 4.5), (4.2, 0.15, 6)]:
        x += a * np.sin(2 * np.pi * f * r * tt + r) * np.exp(-tt * dk)
    x[:200] *= np.linspace(0, 1, 200); return x / 3
def bells(t, k=1.0, n=5, sfx=True):
    for i in range(n): put(bellS(hz(D4 + [12, 7, 15, 5, 19][i % 5] + (0 if i < 5 else 12)), 4.5), t + i * 0.07 + 0.02 * np.sin(i), 0.35 * k, 0.6 * np.sin(i * 1.7), sfx)
def santur(a, b, degs, v=0.11, step=B / 2, base=D4, pan=0.3, trem=True):
    t = a; i = 0
    while t < b - 0.05:
        f = hz(m(degs[i % len(degs)], base)); put(pluck(f, 1.4, 1, 0.75), t, v, pan); put(pluck(f * 2, 1.0, 1, 0.8), t + 0.012, v * 0.35, -pan)
        if trem and i % 4 == 3: put(pluck(f, 0.8, 1, 0.8), t + step / 2, v * 0.6, pan)
        t += step; i += 1
def daf(a, b, v=1.0, pat=((0, 'd'), (1, 't'), (1.5, 't'), (2, 'd'), (2.5, 't'), (3, 't'), (3.5, 't'))):
    t = a
    while t < b - 0.05:
        for bb, kd in pat:
            tt = t + bb * B
            if tt < b - 0.05: put(dum() if kd == 'd' else tek(0.7), tt, (0.42 if kd == 'd' else 0.16) * v, -0.2 if kd == 'd' else 0.25)
        t += 4 * B
def taikoP(a, b, v=0.4, patn=((0, 1), (1.5, 0.5), (2, 0.8), (3, 0.5), (3.5, 0.6)), big=0.9):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
def osti(a, b, v=0.14, base=D3, seq=(0, 1, 2, 1, 0, 1, 4, 2)):
    t = a; i = 0
    while t < b - 0.05: put(strings(hz(m(seq[i % len(seq)], base)), 0.18, a=0.01, rel=0.06, bright=10), t, v, 0.4 * ((i % 2) * 2 - 1)); t += B / 4; i += 1
def heart(a, n, gap=0.75, v=0.55):
    for k in range(n):
        tb = a + k * gap; nn = int(0.3 * sr); tt = np.arange(nn) / sr; hb = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 18); put(hb, tb, v); put(hb, tb + 0.18, v * 0.7)
def noise(a, b, v, f1, f2, sfx=True, pan=0):
    n = int((b - a) * sr); x = bp(rng.standard_normal(n), f1, f2); e = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.4 * sr)); put(x * e, a, v, pan, sfx)
def clank(t, v=0.3):
    nn = int(1.2 * sr); tt = np.arange(nn) / sr; x = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for f, k in [(1800, 6), (2650, 8), (3900, 11), (5200, 14)]); put(x * 0.25, t, v, 0.3, True)
THEME = [(m(0), 0, 0.5), (m(1), 0.5, 0.5), (m(2), 1.0, 1.0), (m(3), 2.0, 0.5), (m(2), 2.5, 0.5), (m(1), 3.0, 0.5), (m(0), 3.5, 1.5)]
THEME2 = [(m(4), 0, 0.5), (m(5), 0.5, 0.5), (m(4), 1.0, 0.5), (m(3), 1.5, 0.5), (m(2), 2.0, 1.0), (m(1), 3.0, 0.5), (m(2), 3.5, 1.5)]
def sc(notes, k): return [(a, s * k, dd * k) for a, s, dd in notes]

# 1) KANCA
drone(0, S0(1), D2, 0.35, 0, 4); put(bellS(hz(D3), 6), 0.5, 0.25, 0, True)
hit(S0(1), 1.1); bells(S0(1), 1.0)
taikoP(S0(1) + 0.4, S0(2), 0.35); osti(S0(1) + 0.4, S0(2), 0.12)
drone(S0(1), S0(4), D2 + 1, 0.3, 0, 7)
heart(S0(2), int((S0(3) - S0(2)) / 0.7), 0.7, 0.55)
for k in (0, 4, 7): put(impact(0.5), WT(2, k), 0.35)
cut(S0(3) - 0.05, S0(3) + 0.9)
ney([(m(4), 0, 0.5), (m(2), 0.5, 1.4)], S0(3) + 0.1, 0.3)
hit(WT(4, 4), 1.2, (D3, D3 + 7, D3 + 12)); bells(WT(4, 4), 0.8)
pad(WT(4, 4), S0(5) + 0.5, (D4, D4 + 4, D4 + 7), 0.08)
# 2) TUZ (av)
daf(S0(5), WT(8, 5), 0.8); santur(S0(5), WT(8, 5), [0, 2, 4, 2, 1, 2, 0, -1], 0.1)
drone(S0(5), WT(8, 5), D3, 0.22, 0.2, 5)
ney(sc(THEME, B), S0(5) + 0.6, 0.32)
put(impact(0.4), S0(6), 0.3); put(impact(0.4), S0(8), 0.3)
cut(WT(8, 5) - 0.05, WT(8, 5) + 0.05)
put(bellS(hz(D5 + 7), 2.5), WT(8, 5) + 1.1, 0.25)
drone(WT(8, 5), WT(8, 12), D2, 0.3, 0, 4); put(riser(WT(8, 12) - WT(8, 8)), WT(8, 8), 0.2)
hit(WT(8, 12), 1.0, (D3, D3 + 1, D3 + 6)); pad(WT(8, 12), S0(9), (D3, D3 + 1, D3 + 5), 0.1, 'o')
# 3) HÜKÜMDAR
hit(S0(9), 0.8); daf(S0(9), S0(10), 1.0); pad(S0(9), S0(10), (D4, D4 + 4, D4 + 7), 0.08)
for mm, s0, dd in sc(THEME2, B * 0.8): put(brass(hz(mm), dd), S0(9) + 0.3 + s0, 0.17, -0.1)
drone(S0(10), S0(12), D2 + 1, 0.32, 0, 5); heart(S0(11), 3, 0.8, 0.4)
for k in (0, 3, 7): hit(WT(12, k), 0.6, (D3, D3 + 1, D3 + 6), False)
osti(S0(12), S0(14), 0.1, D3, (0, 1, 0, 1, 0, 1, 4, 1))
put(gong(5, 60), S0(13), 0.3); drone(S0(13), S0(14), D2, 0.35, 0, 3)
# 4) ZİNCİR EMRİ
hit(S0(14), 0.7); drone(S0(14), S0(21), D2, 0.25, 0, 6)
taikoP(S0(15), S0(18), 0.32); osti(S0(15), S0(18), 0.13)
tt = S0(15) + (1.5 * np.pi - (S0(15) * 6) % (2 * np.pi)) / 6
while tt < WT(15, 6): clank(tt, 0.55); tt += 2 * np.pi / 6
bells(WT(15, 6) + 0.3, 0.5)
for k in range(3): hit(WT(17, k * 2), 0.6, (D3, D3 + 7, D3 + 12), False)
pad(S0(18), S0(21), (D3 + 12, D3 + 16, D3 + 19), 0.1); daf(S0(18), S0(19), 0.8)
for mm, s0, dd in sc(THEME, B): put(brass(hz(mm - 12), dd), S0(18) + 1 + s0, 0.16)
hit(WT(18, 8), 0.9); hit(S0(20), 0.8)
# 5) SESSİZLİK
cut(S0(21) - 0.05, S0(21) + 0.3)
drone(S0(21), S0(25), D3, 0.18, 0, 3)
santur(S0(21) + 0.2, S0(25), [4, 2, 1, 0], 0.07, B, D4, 0.4, False)
for k in range(3): put(bellS(hz(D5), 1.5), WT(22, k * 2), 0.12)
noise(S0(21), S0(25), 0.04, 300, 900)
drone(S0(24), S0(25), D2 + 1, 0.3, 0, 3); heart(S0(24), 4, 0.8, 0.35)
# 6) YABANCI + ÇAN
ney([(m(2), 0, 0.6), (m(1), 0.6, 0.6), (m(0), 1.2, 1.4)], S0(25) + 0.2, 0.3)
tt = S0(25)
while tt < S1(25) + 1.2: put(dum(), tt, 0.12, 0.4, True); tt += 0.62
cut(S1(25) + 0.1, S1(25) + 0.6)
bells(S1(25) + 0.85, 0.7); hit(S1(25) + 1.35, 1.3); bells(S1(25) + 1.35, 1.3); bells(S1(25) + 1.9, 0.9)
clank(S1(25) + 2.45, 0.9); clank(S1(25) + 2.75, 0.5)
osti(S0(26), S0(27), 0.1, D3, (0, 2, 4, 2)); daf(S0(26), S0(27), 0.6)
noise(S0(27), S0(28), 0.18, 300, 2200)  # kahkaha uğultusu
for i in range(14): put(tek(0.4), S0(27) + i * 0.09, 0.08, 0.5 * np.sin(i), True)
cut(S0(28) - 0.05, S0(29) - 0.05); drone(S0(28), S0(29), D2, 0.3, 0, 3)
hit(S0(29), 0.9); taikoP(S0(29), WT(29, 18), 0.35); drone(S0(29), S0(30), D2 + 1, 0.28, 0, 6)
hit(WT(29, 8), 1.0, (D4, D4 + 4, D4 + 7)); bells(WT(29, 8), 0.8); pad(WT(29, 8), WT(29, 18), (D4, D4 + 4, D4 + 7), 0.1)
hit(WT(29, 18), 1.2)
# 7) ÇARŞI + GERİ DÖNÜŞ
daf(S0(30), WT(30, 4), 0.8); santur(S0(30), WT(30, 4), [0, 1, 2, 4, 2, 1], 0.09); noise(S0(30), WT(30, 4), 0.06, 200, 1500)
cut(WT(30, 4) - 0.05, WT(30, 4) + 0.6); drone(WT(30, 4), S0(31), D2, 0.3)
drone(S0(31), S0(32), D3, 0.22, 0, 5); santur(WT(31, 3), S0(32), [0, 2, 4, 5, 4, 2], 0.08, B / 2)
ney(sc(THEME2, B * 1.2), WT(31, 3) + 0.2, 0.3)
pad(S0(32), S0(33), (D3, D3 + 3, D3 + 7), 0.1, 'o'); noise(S0(32), WT(32, 10), 0.1, 2000, 7000)
put(impact(0.9), WT(32, 4) + 0.33, 0.6, 0, True); put(dum(), WT(32, 4) + 0.33, 0.8, 0, True)
ney([(m(2), 0, 1.0), (m(1), 1.0, 1.0), (m(0), 2.0, 2.2)], WT(32, 7), 0.28)
# 8) YÜZLEŞME + HÜKÜM
osti(S0(33), S0(34), 0.12, D3, (0, 1, 0, 1)); drone(S0(33), S0(35), D2 + 1, 0.28, 0, 6)
pad(S0(34), S0(35), (D3 + 12, D3 + 15, D3 + 19), 0.09, 'o'); ney(sc(THEME, B * 1.1), S0(34) + 0.5, 0.25)
cut(S0(35) - 0.15, S0(35) + 0.05)
hit(S0(35), 1.4, (D3, D3 + 4, D3 + 7)); pad(S0(35), S0(36) + 1, (D4, D4 + 4, D4 + 7), 0.13); bells(S0(35), 0.8)
daf(S0(36), S0(37), 0.9)
for mm, s0, dd in sc(THEME2, B): put(brass(hz(mm - 12 + 0), dd), S0(36) + 0.3 + s0, 0.17)
# 9) YANKI
taikoP(S0(37), S0(40), 0.35); daf(S0(37), S0(40), 1.0); santur(S0(37), S0(40), [0, 2, 4, 5, 4, 2, 1, 0], 0.1)
pad(S0(38), S0(40), (D4, D4 + 4, D4 + 7), 0.1); hit(S0(39), 1.1); bells(S0(39), 1.0)
for mm, s0, dd in sc(THEME, B): put(brass(hz(mm), dd), S0(39) + 0.2 + s0, 0.18); put(choir(hz(mm), dd, a=0.1, rel=0.4), S0(39) + 0.2 + s0, 0.1)
pad(S0(40), S0(43), (D3 + 12, D3 + 16, D3 + 19), 0.11); santur(S0(40), S0(43), [4, 2, 1, 0], 0.08, B)
put(riser(1.4), S0(41) + 1.1, 0.2); hit(S0(41) + 2.5, 0.7, (D3, D3 + 4, D3 + 7), False)
# 10) KAPANIŞ
drone(S0(43), END, D2, 0.25, 0, 4); santur(S0(43), S0(46), [0, -1, 0, 2, 1, 0], 0.07, B)
ney([(m(4), 0, 1.0), (m(2), 1.0, 0.8), (m(1), 1.8, 0.8), (m(0), 2.6, 2.4)], S0(43) + 0.4, 0.28)
pad(S0(45), S0(47), (D3, D3 + 4, D3 + 7), 0.09, 'o')
cut(S0(47) - 0.2, S0(47)); bells(S0(47), 1.0); hit(S0(47), 0.8, (D3, D3 + 7, D3 + 12)); pad(S0(47) + 0.3, END, (D3, D3 + 7, D3 + 12), 0.1)
exec(open('mtail.py').read())
