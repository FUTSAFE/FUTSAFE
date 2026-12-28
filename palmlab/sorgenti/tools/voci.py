"""Rifà le voci in inglese dei suoni di inizio e fine serie (src/suoni/*.mp3; pastasciutta e siuuu: voci_it.py). Serve solo per cambiarle: l'app usa i file già pronti.
Uso: voci.py [nome…]   Servono flite (nel PATH o in $FLITE), ffmpeg, numpy, scipy, pyworld.
Flite legge la frase con voce neutra; qui diventa un grido: vocali allungate, nota più alta che sale e scende, bocca più aperta (prima formante più alta),
più energia tra 1 e 5 kHz, un po' di ruvidezza e saturazione, la stanza attorno. Sono voci generiche: non partono da registrazioni e non imitano nessuno.
I valori sono stati cercati facendole ascoltare a un riconoscitore di parole (PocketSphinx) e a uno di suoni (YAMNet), pulite, dal telefono e in palestra,
con nota e brillantezza vicine a quelle di un grido vero."""
import os, pathlib, subprocess, sys, tempfile, wave
import numpy as np, pyworld as pw
from scipy import ndimage, signal

SR, STEP = 16000, 2.5   # campioni al secondo, passo dell'analisi in millisecondi
OUT = pathlib.Path(__file__).resolve().parent.parent/'src'/'suoni'
VOWELS = {'ay', 'ey', 'iy', 'ae', 'ah', 'aa', 'ih', 'ow', 'uw', 'er'}; SMOOTH = {'l', 'w', 'y', 'm', 'n', 'r'}; SILENT = {'t', 's', 'pau', 'k', 'p'}
# dur: quanto si allunga ogni suono; note: (suono, punto da 0 a 1, Hz); gain: forza di ogni suono
VOICES = {
    'its-time': dict(voice='rms', text="It's time!", dur=[1.357, 0.913, 1.38, 1.59, 2.695, 1.305],
        note=[(0, 0.0, 189.8), (0, 1.0, 230.6), (3, 0.0, 218.8), (4, 0.4, 318.3), (4, 0.73, 320.2), (5, 1.0, 181.0)], gain=[0.943, 0.809, 0.771, 1.07, 0.888, 0.767],
        soft=45.5, jit=0.0665, size=1.0347, f1=1.055, push=24.96, air=0.109, rel=0.212, flat=0.128, rough=0.323, drive=2.067, rt=1.277, rev=0.129, tail=0.6),
    'lightweight-baby': dict(voice='rms', text='Light weight, baby!', dur=[0.857, 1.728, 0.868, 1.086, 2.609, 0.957, 1.186, 1.446, 1.667, 1.286, 2.082],
        note=[(0, 0.0, 236.0), (1, 0.4, 282.1), (1, 1.0, 256.4), (4, 0.4, 226.3), (4, 1.0, 217.9), (8, 0.3, 246.6), (8, 1.0, 264.7), (10, 0.2, 258.0), (10, 1.0, 151.6)], gain=[0.738, 0.804, 0.898, 0.513, 0.807, 0.841, 0.752, 0.457, 0.791, 0.872, 0.965],
        soft=18.8, jit=0.0211, size=1.0427, f1=1.09, push=21.54, air=0.09, rel=0.174, flat=0.399, rough=0.186, drive=1.438, rt=1.251, rev=0.057, tail=0.45),
    'yeah-buddy': dict(voice='rms', text='Yeah buddy!', dur=[1.072, 2.732, 0.982, 2.87, 1.098, 2.424],
        note=[(0, 0.0, 130.4), (1, 0.5, 255.0), (1, 1.0, 215.0), (3, 0.3, 382.5), (3, 1.0, 295.1), (5, 0.25, 241.6), (5, 1.0, 152.6)], gain=[0.699, 0.86, 1.073, 1.014, 0.607, 1.005],
        soft=25.7, jit=0.0333, size=1.0401, f1=1.237, push=33.93, air=0.068, rel=0.139, flat=0.495, rough=0.19, drive=1.648, rt=0.808, rev=0.142, tail=0.45)
}

def read(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; assert w.getframerate() == SR and w.getnchannels() == 1; return x

def neutral(voice, text):
    """la frase letta da Flite: suoni con i loro tempi, timbro, soffio e nota, ogni 2,5 ms"""
    with tempfile.TemporaryDirectory() as d:
        said = subprocess.run([*os.environ.get('FLITE', 'flite').split(), '-voice', voice, '-psdur', '-t', text, '-o', d + '/x.wav'], capture_output=True, text=True, check=True).stdout; x = read(d + '/x.wav')
    phones, at = [], 0.
    for q in said.split(): name, end = q.split(':'); phones.append((name, at, float(end))); at = float(end)
    f, t = pw.harvest(x, SR, f0_floor=65, f0_ceil=300, frame_period=STEP); return phones[1:-1], pw.cheaptrick(x, f, t, SR), pw.d4c(x, f, t, SR), f

def shout(o):
    phones, spec, noise, f = o['read']() if 'read' in o else neutral(o['voice'], o['text']); src, mark = [], []
    for k, (p, a, b) in enumerate(phones):
        L = b - a; D = o['dur'][k] * (.1 if p == 'pau' else L); e = min(.028, L * .28); mid = (a + b) / 2; n0 = len(src)
        parts = [(D, mid - .002, mid + .002)] if p == 'pau' else [(e, a, a + e), (max(.01, D - 2 * e), a + e, b - e), (e, b - e, b)] if p in VOWELS else [(D, a, b)]
        for d, t0, t1 in parts: src += list(np.linspace(t0, t1, max(1, int(round(d * 1000 / STEP))), endpoint=False))
        mark.append((n0, len(src)))
    n = len(src); at = np.array(src) * 1000 / STEP; T = np.arange(n) * STEP / 1000; pick = lambda A: np.stack([ndimage.map_coordinates(A[:, k], [at], order=1) for k in range(A.shape[1])], 1)
    S, A = np.exp(pick(np.log(spec + 1e-16))), np.clip(pick(noise), 1e-3, 1); v = ndimage.map_coordinates((f > 0).astype(float), [at], order=1) > .5; vow, wide = np.zeros(n), np.ones(n)
    for (p, _, _), (i, j) in zip(phones, mark):
        if p in VOWELS or p in SMOOTH: v[i:j] = True; vow[i:j] = 1 if p in VOWELS else .7
        elif p in SILENT: v[i:j] = False
        wide[i:j] += (o['f1'] - 1) * (.25 if p in ('iy', 'ih', 'uw') else .6 if p in ('ey', 'ow', 'er') else 1 if p in VOWELS else .4)   # meno nelle vocali chiuse: «baby» non deve diventare «bay»
    pts = sorted((mark[k][0] + u * (mark[k][1] - mark[k][0]), h) for k, u, h in o['note']); F = np.exp(ndimage.gaussian_filter1d(np.interp(np.arange(n), [p[0] for p in pts], [np.log(p[1]) for p in pts]), o['soft'] / STEP, mode='nearest'))
    r = np.random.default_rng(4); F *= 1 + signal.lfilter([.08], [1, -.92], r.standard_normal(n)) * o['jit']; F[~v] = 0
    fr = np.linspace(0, SR / 2, S.shape[1]); idx = np.arange(len(fr)); wide = ndimage.gaussian_filter1d(wide, 8); low = np.clip((2200 - fr) / 1000, 0, 1); S = np.stack([np.interp(np.interp(fr / (o['size'] * (1 + (wide[i] - 1) * low)), fr, idx), idx, S[i]) for i in range(n)])
    vs = ndimage.gaussian_filter1d(np.maximum(vow, v * .4), 6)[:, None]; push = o['push'] * np.exp(-(np.log2((fr + 1) / 2300) / .95) ** 2) - 6 * np.exp(-(fr / 170) ** 2)
    S *= 10 ** (push[None] * (.35 + .65 * vs) / 10); A = np.clip(A + o['air'] * np.clip(fr / 5000, 0, 1)[None] * vs, 1e-3, 1); y = pw.synthesize(F, S.copy(order='C'), A.copy(order='C'), SR, STEP)
    g = np.ones(n); tt = np.arange(len(y)) / SR; end = T[-1]
    for k, ((p, _, _), (i, j)) in enumerate(zip(phones, mark)): g[i:j] = .02 if p == 'pau' else o['gain'][k]
    g *= np.clip((T + .012) / .03, 0, 1) * np.where(T > end - o['rel'], np.clip((end - T) / o['rel'], 0, 1) ** .8, 1); y *= np.interp(tt, T, ndimage.gaussian_filter1d(g, 3))
    env = np.sqrt(signal.sosfiltfilt(signal.butter(2, 12, fs=SR, output='sos'), y ** 2).clip(1e-9)); y = y / (env / env.max() + o['flat']) * (1 + o['flat'])
    turn = np.cumsum(np.interp(tt, T, F)) / SR; y *= 1 - o['rough'] * np.interp(tt, T, ndimage.gaussian_filter1d(vow, 10)) * (.5 - .5 * np.cos(np.pi * turn))
    return np.tanh(o['drive'] * y / np.abs(y).max()) / np.tanh(o['drive'])

def room(y, o):
    r = np.random.default_rng(11); y = np.concatenate([np.zeros(int(.01 * SR)), y, np.zeros(int(o['tail'] * SR))]); big = signal.sosfilt(signal.butter(2, 150, 'high', fs=SR, output='sos'), y)
    L = int(o['rt'] * 1.1 * SR); echo = signal.sosfilt(signal.butter(2, [260, 4200], 'band', fs=SR, output='sos'), r.standard_normal(L) * 10 ** (-3 * np.arange(L) / SR / o['rt'])); echo[:int(.012 * SR)] = 0
    back = signal.fftconvolve(big, echo)[:len(y)]; z = big + o['rev'] * back * np.abs(big).max() / np.abs(back).max(); q = int(.8 * o['tail'] * SR); z[-q:] *= np.linspace(1, 0, q) ** 1.5
    z = np.tanh(1.5 * z / np.abs(z).max()); return .7 * z / np.abs(z).max()   # non oltre: l'mp3 rialza i picchi anche di un terzo

def write(name, z):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        w = wave.open(t.name, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((z * 32767).astype(np.int16).tobytes()); w.close()
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '40k', '-id3v2_version', '0', '-write_id3v1', '0', str(OUT/f'{name}.mp3')], check=True)
    print(f'{name}: {len(z) / SR:.2f} s (C.LEN in calls.js), {(OUT/f"{name}.mp3").stat().st_size} byte')

if __name__ == '__main__':
    for name in sys.argv[1:] or VOICES: o = VOICES[name]; y = shout(o); write(name, room(y, o)); print(f'  parole fino a {len(y) / SR:.2f} s')
