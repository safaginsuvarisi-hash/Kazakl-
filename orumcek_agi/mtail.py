# ===== reverb + çıkış =====
def ir(seed, dur=2.6):
    r = np.random.default_rng(seed); n = int(dur * sr); t = np.arange(n) / sr
    x = r.standard_normal(n) * np.exp(-t * 2.6); x = lp(x, 6000); x[:int(0.02 * sr)] *= np.linspace(0, 1, int(0.02 * sr)); return x / np.sqrt((x ** 2).sum())
wl = fftconvolve(L, ir(1))[:N]; wr = fftconvolve(R, ir(2))[:N]
Lm = L + wl * 0.55; Rm = R + wr * 0.55
Xl = XL + fftconvolve(XL, ir(3, 1.2))[:N] * 0.25; Xr = XR + fftconvolve(XR, ir(4, 1.2))[:N] * 0.25
def save(name, l, r):
    m = np.stack([l, r], 1); m = m / (np.abs(m).max() + 1e-9) * 0.9
    with wave.open(name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m * 32767).astype(np.int16).tobytes())
save('music.wav', Lm, Rm); save('sfx.wav', Xl, Xr)
print('ok', END)
