"""Sıcak Masalcı: out/lNN.mp3 dosyalarını kırpar, boşluklarla birleştirir, zamanlamaları yazar, ses işleme zincirini uygular.
Kullanım: python3 merge.py [script.txt] [out_klasörü] [çıktı_adı]
Çıktılar: ham.wav, voice.mp3, timings.json (cümle ve kelime zamanları, 30 fps kare)."""
import json, subprocess, sys, glob, os
import numpy as np

SR = 48000
SCRIPT = sys.argv[1] if len(sys.argv) > 1 else 'script.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out'
NAME = sys.argv[3] if len(sys.argv) > 3 else 'voice'
HEAD, SENT_GAP, PARA_GAP, TAIL = 1.6, 0.28, 0.7, 4.5
FPS = 30
EXTRA = {0: 0.6, 4: 0.4, 8: 1.0, 14: 0.9, 16: 0.3, 20: 0.9, 23: 1.3, 25: 0.3, 30: 0.3, 33: 0.3, 37: 1.3, 38: 0.8, 40: 0.4, 42: 0.6, 45: 0.8, 47: 0.3}

def decode(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'atempo=1.14', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def trim(x):
    thr = np.abs(x).max() * 0.03
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    a = max(0, idx[0] - int(0.02 * SR)); b = min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b]

# script.txt: her cümle bir satır, paragraflar boş satırla ayrılır (synth.sh boş satırları atlar)
lines, para_end = [], []
for block in open(SCRIPT, encoding='utf-8').read().strip().split('\n\n'):
    ls = [l.strip() for l in block.split('\n') if l.strip()]
    for k, l in enumerate(ls): lines.append(l.split('|', 1)[1] if l.startswith('@') and '|' in l else l); para_end.append(k == len(ls) - 1)

files = sorted(glob.glob(os.path.join(OUT, 'l*.mp3')), key=lambda p: int(os.path.basename(p)[1:-4]))
assert len(files) == len(lines), f'{len(files)} ses dosyası, {len(lines)} cümle — eşleşmiyor'

parts = [np.zeros(int(HEAD * SR))]; t = HEAD; timings = []
for i, (f, line) in enumerate(zip(files, lines)):
    x = trim(decode(f)); d = len(x) / SR
    words = line.split(); chars = [len(w) for w in words]; tot = sum(chars) or 1; acc = 0; wt = []
    for w, c in zip(words, chars):
        w0 = t + d * acc / tot; acc += c; w1 = t + d * acc / tot
        wt.append({'w': w, 'f0': round(w0 * FPS), 'f1': round(w1 * FPS)})
    timings.append({'i': i + 1, 'text': line, 'start': round(t, 3), 'end': round(t + d, 3), 'f0': round(t * FPS), 'f1': round((t + d) * FPS), 'para_end': para_end[i], 'words': wt})
    parts.append(x); t += d
    gap = TAIL if i == len(lines) - 1 else (PARA_GAP if para_end[i] else SENT_GAP)
    gap += EXTRA.get(i, 0)
    parts.append(np.zeros(int(gap * SR))); t += gap

ham = np.concatenate(parts)
d16 = (np.clip(ham, -1, 1) * 32767).astype(np.int16)
import wave
with wave.open('ham.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d16.tobytes())
json.dump({'fps': FPS, 'duration': round(len(ham) / SR, 3), 'sentences': timings}, open('timings.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

AF = ('aresample=48000:resampler=soxr,equalizer=f=200:t=h:w=200:g=2,equalizer=f=3000:t=q:w=1.2:g=1,'
      'aexciter=amount=0.6:drive=4:blend=0:freq=8000:ceil=18000,aecho=0.9:0.6:24|41:0.12|0.07,highpass=f=70,'
      'deesser=i=0.3:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=140:makeup=2,alimiter=limit=0.89')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'ham.wav', '-af', AF, '-ar', '44100', '-b:a', '256k', f'{NAME}.mp3'], check=True)
print(f'{len(lines)} cümle, {len(ham) / SR:.1f} sn -> ham.wav, {NAME}.mp3, timings.json')
