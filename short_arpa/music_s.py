exec(open('mlib.py').read())
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(1.0, (b - a) / 3), rel=0.5, bright=br), a, v, pan)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12)):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9); put(gong(4, 82), t, 0.3 * k)
    for m in ch: put(brass(hz(m), 1.0), t, 0.18 * k)
def taikoP(a, b, v, patn, big=0.8):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
pat = [hj(0, D3), hj(1, D3), hj(2, D3), hj(1, D3), hj(0, D3), hj(4, D3 - 12), hj(5, D3 - 12), hj(4, D3 - 12)]
# kanca
hit(0.2, 1.0, (D3, D3 + 1, D3 + 6)); drone(0.2, T[2], D2 + 1, 0.4, 0, 6); put(choir(hz(D3 + 1), T[2] - 0.4, a=0.6, rel=0.4, vowel='o'), 0.3, 0.14)
# yolculuk groove
t = T[2]; k = 0
while t < T[3] - 0.05:
    for j in range(8):
        tt = t + j * B / 2
        if tt < T[3]: put(pluck(hz(pat[(j + k * 3) % 8] + 12), 1.0, 1.0, 0.6), tt, 0.18, 0.35)
    for bb, kind in ((0, 'd'), (0.5, 't'), (1, 't'), (1.5, 'd'), (2, 't'), (2.75, 't'), (3, 'd'), (3.5, 't')):
        tt = t + bb * B
        if tt < T[3]: put(dum() if kind == 'd' else tek(0.8), tt, 0.45 if kind == 'd' else 0.25)
    t += 4 * B; k += 1
drone(T[2], T[3], D2, 0.3)
# sinsi + yüzleşme
drone(T[3], T[6], D2 + 1, 0.32, 0.2); drone(T[3], T[6], D2, 0.25, -0.2)
t = T[3]; i = 0
while t < T[6] - 0.05: put(pluck(hz(hj([7, 6, 5, 4, 5, 6, 4, 1][i % 8], D3)), 1.2, 1, 0.4), t, 0.12, 0.3); put(tek(0.5), t, 0.1, 0.4); t += B / 2; i += 1
put(taiko(1.2), T[4] - 0.02, 0.6); taikoP(T[5], T[6], 0.3, ((0, 1), (1, 0.6), (2, 0.8), (3, 0.6)))
put(riser(1.0), T[6] - 1.0, 0.3)
# tuzak
hit(T[6], 1.1, (D3, D3 + 1, D3 + 6)); taikoP(T[6] + 0.3, T[8], 0.42, ((0, 1), (0.5, 0.5), (1, 0.7), (1.5, 0.5), (2, 0.9), (2.5, 0.5), (3, 0.7), (3.5, 0.5)), 0.6); drone(T[6], T[8], D2, 0.4)
hit(T[7] + 0.5, 1.3, (D3, D3 + 1, D3 + 6))
# son
gap_i = int((T[8] - 0.03) * sr)
for A in (L, R): A[gap_i:] *= 0
ney([(hj(4), 0, 0.9), (hj(3), 0.9, 0.4), (hj(1), 1.3, 0.5), (hj(0), 1.8, 1.6)], T[8] + 0.1, 0.24)
drone(T[8], END, D2, 0.3, 0, 4)
hit(T[8] + 1.4, 0.9); put(choir(hz(D3 + 7), END - T[8] - 1.4, a=0.3, rel=0.4), T[8] + 1.4, 0.15)
# efektler (kısık)
put(whoosh(0.5), T[3] + 0.3, 0.12, -0.3, True)
for k2 in range(5): m = int(0.12 * sr); put(bp(rng.standard_normal(m), 800, 3000) * np.exp(-np.arange(m) / sr * 30), 0.9 + k2 * 0.33, 0.4, 0.1, True)
for k2 in range(5): m = int(0.12 * sr); put(bp(rng.standard_normal(m), 800, 3000) * np.exp(-np.arange(m) / sr * 30), T[5] + (T[6] - T[5]) * 0.5 + 0.7 + k2 * 0.33, 0.4, 0.1, True)
for k2 in range(2): m = int(0.4 * sr); tt = np.arange(m) / sr; put((np.sin(2 * np.pi * 75 * tt) + lp(rng.standard_normal(m), 600)) * np.exp(-tt * 16), T[7] + 0.5 + k2 * 0.3, 0.8, -0.2, True)
for k2 in range(int((T[3] - T[2]) / 0.31)): m = int(0.07 * sr); put(bp(rng.standard_normal(m), 300, 1600) * np.exp(-np.arange(m) / sr * 50), T[2] + k2 * 0.31, 0.1, 0.3, True)
for sh in (T[2], T[3], T[5], T[7], T[8]): put(whoosh(0.45), sh - 0.25, 0.12, 0, True)
exec(open('mtail.py').read())
