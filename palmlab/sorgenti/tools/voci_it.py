"""Rifà i due suoni della scelta Campioni (src/suoni/pastasciutta.mp3 e siuuu.mp3). Serve solo per cambiarli: l'app usa i file già pronti.
Uso: voci_it.py [nome…]   Servono ffmpeg, numpy, scipy, pyworld; per la pastasciutta anche onnx, onnxruntime e, in $PIPER, il file .onnx della voce it_IT-riccardo-x_low di Piper.
La frase è letta da una voce italiana di sintesi con tono neutro e poi gridata con gli stessi passaggi di voci.py. Il «Siuuu» non parte da nessuna voce: è una s, una i e una u
costruite dalle loro formanti, dette da una voce davanti e da una curva dietro, ognuna con altezza, corporatura e attacco diversi, più il boato. Sono voci generiche: non imitano nessuno.
I valori sono stati cercati facendole ascoltare a un riconoscitore di parole (Whisper) e a uno di suoni (YAMNet), pulite, dal telefono e in palestra."""
import os, pathlib, sys
import numpy as np, pyworld as pw
from scipy import ndimage, signal
import voci
from voci import SR, STEP

# ---------- «Ne dovete mangiare ancora di pastasciutta!» ----------
TEXT = 'ne dovˈete mandʒˈare aŋkˈora di pˌastaʃˈutːa!'
# suoni e secondi a cui cominciano nella lettura neutra, segnati a mano sullo spettrogramma; l'ultimo numero è la fine
SEG, END = [('n', 0.05), ('ey', 0.075), ('d', 0.15), ('ow', 0.2), ('v', 0.25), ('ey', 0.278), ('t', 0.333), ('ey', 0.385), ('m', 0.418), ('aa', 0.455), ('n', 0.505), ('jh', 0.557), ('aa', 0.595), ('r', 0.67), ('ey', 0.685), ('n', 0.768), ('k', 0.835), ('ow', 0.873), ('r', 0.927), ('aa', 0.938), ('d', 0.985), ('iy', 1.025), ('p', 1.062), ('aa', 1.125), ('s', 1.172), ('t', 1.225), ('aa', 1.268), ('s', 1.315), ('uw', 1.47), ('t', 1.545), ('aa', 1.665)], 1.76
PASTA = dict(dur=[2.478, 1.24, 0.767, 0.827, 0.947, 1.486, 0.972, 1.194, 0.976, 1.871, 0.914, 1.098, 2.771, 1.207, 1.133, 0.852, 0.927, 2.123, 0.729, 1.194, 0.965, 1.2, 1.063, 1.684, 1.202, 1.01, 1.163, 0.895, 2.025, 1.603, 1.904],
    note=[(0, 0, 206.8), (1, 0.5, 206.2), (5, 0.5, 239.0), (7, 0.5, 207.6), (9, 0.5, 248.2), (12, 0.45, 276.5), (14, 0.6, 241.9), (17, 0.45, 282.0), (19, 0.6, 229.1), (21, 0.5, 235.1), (23, 0.5, 221.0), (26, 0.5, 266.2), (28, 0.4, 283.6), (28, 1.0, 259.5), (30, 0.3, 248.2), (30, 1, 189.0)],
    gain=[1.3, 1.1] + [1.] * 29, soft=22.81, jit=0.03376, size=1.008, f1=1.114, push=25.99, air=0.1583, rel=0.1773, flat=0.312, rough=0.1142, drive=1.619, rt=1.096, rev=0.04416, tail=.4)

def neutral():
    """la lettura neutra, sempre uguale. La n iniziale si allunga, se no si perde: per questo si tocca la durata dei suoni dentro il modello"""
    import json, onnx, onnxruntime as ort
    from onnx import TensorProto, helper
    path = os.environ['PIPER']; m = onnx.load(path); g = m.graph; c = next(n for n in g.node if n.name == '/Ceil'); i = list(g.node).index(c)
    g.node.insert(i, helper.make_node('Mul', [c.input[0], 'stretch'], ['stretched'])); g.node[i + 1].input[0] = 'stretched'; g.input.append(helper.make_tensor_value_info('stretch', TensorProto.FLOAT, [1, 1, 'n']))
    ids = json.load(open(path + '.json'))['phoneme_id_map']; ph = [[c, 1.] for c in TEXT]; ph[0][1] = 4.; ph[1][1] = 1.3; ph[TEXT.index('ʃ') - 1][1] = 1.3
    a, k = [1, 0], [1, 1]
    for p, s in ph: a += [ids[p][0], 0]; k += [s, s]
    a.append(2); k.append(1); ort.set_seed(2)
    x = ort.InferenceSession(m.SerializeToString(), providers=['CPUExecutionProvider']).run(None, {'input': np.array([a], np.int64), 'input_lengths': np.array([len(a)], np.int64), 'scales': np.array([.2, 1.2, 0], np.float32), 'stretch': np.array([[k]], np.float32)})[0].ravel().astype(float)
    f, t = pw.dio(x, SR, f0_floor=65, f0_ceil=320, frame_period=STEP); f = pw.stonemask(x, f, t, SR)
    return [(p, s, e) for (p, s), e in zip(SEG, [s for _, s in SEG[1:]] + [END])], pw.cheaptrick(x, f, t, SR), pw.d4c(x, f, t, SR), f

def pasta():
    o = dict(PASTA, read=neutral); return voci.room(voci.shout(o), o)

# ---------- «Siuuu!» ----------
SIU = dict(s=0.14, i=0.2841, g=0.1668, u=0.9529, f0=271.4, up=1.222, mid=0.9147, end=0.5971, jit=0.055, vib=0.003448, open=0.3989, bw=1.489, tilt=0.2986, push=21.67, sg=0.7948, air=0.229, rel=0.2898, rough=0.1881, drive=1.734, n=24, sp=1.523, late=0.05457, lead=1.319, cr=0.4791, ch=1.148, ext=0.7194, rt=1.159, rev=0.4008, when=0.6264, seed=8)
FFT = pw.get_cheaptrick_fft_size(SR); HZ = np.linspace(0, SR / 2, FFT // 2 + 1)
VOWEL_I, VOWEL_U, WIDTH = np.array([330, 2250, 2950, 3650, 4700.]), np.array([400, 760, 2450, 3350, 4300.]), np.array([80, 115, 140, 200, 280.])   # formanti e larghezze, in Hz
band = lambda x, lo, hi, n=1: signal.sosfilt(signal.butter(n, [lo, hi], 'band', fs=SR, output='sos'), x)
rms = lambda x: np.sqrt((x ** 2).mean())

def voice(q, r, k=1., size=1., lead=False):
    """una persona che dice «siuuu». k: quanto è più acuta; size: corporatura; lead: la voce davanti, senza variazioni a caso nelle durate"""
    j = lambda s: 1 + r.normal(0, s) * (not lead); ds, di, dg, du = q['s'] * j(.12), q['i'] * j(.12), q['g'] * j(.2), q['u'] * j(.1); D = ds + di + dg + du; n = int(D * 1000 / STEP); T = np.arange(n) * STEP / 1000
    v = T >= ds; m = np.clip((T - ds - di) / dg, 0, 1); m = m * m * (3 - 2 * m); wide = np.interp(T, [0, ds + di + dg, D], [0, 0, 1]) * q['open']
    # nota: sale sulla i, tiene la u e poi cala; un po' instabile, come in chi grida
    F = np.exp(ndimage.gaussian_filter1d(np.interp(T, [0, ds, ds + di * .6, ds + di + dg, ds + di + dg + du * .25, D - du * .35, D], np.log(q['f0'] * k * np.array([.8, .84, 1., q['up'], q['up'] * .99, q['up'] * q['mid'], q['end']]))), 14))
    w = signal.lfilter([.08], [1, -.92], r.standard_normal(n)); slow = ndimage.gaussian_filter1d(r.standard_normal(n), 40); slow /= slow.std() + 1e-9
    F *= 1 + q['jit'] * w + .012 * slow + q['vib'] * np.sin(2 * np.pi * r.uniform(4.8, 6.2) * T + r.uniform(0, 6.3)) * np.clip((T - ds - di - dg) / .4, 0, 1)
    # bocca: dalla i alla u, più aperta verso la fine; la prima formante non scende mai sotto la nota
    P = np.exp(np.log(q.get('a', VOWEL_I))[None] * (1 - m[:, None]) + np.log(q.get('b', VOWEL_U))[None] * m[:, None]); P[:, 0] *= 1 + wide * .35; P[:, 1] *= 1 + wide * .25
    P = P * size * (1 + .1 * ndimage.gaussian_filter1d(r.standard_normal((n, 5)), 25, axis=0)); P[:, 0] = np.maximum(P[:, 0], F * 1.02); B = WIDTH * q['bw']
    H = sum(10 * np.log10((P[:, z:z + 1] ** 2 + (B[z] / 2) ** 2) ** 2 / ((HZ[None] ** 2 - P[:, z:z + 1] ** 2) ** 2 + (B[z] * HZ[None]) ** 2 + 1)) for z in range(5))
    H += (-q['tilt'] * np.log2(np.maximum(HZ, 100) / 300) + q['push'] * np.exp(-(np.log2((HZ + 1) / 2700) / .75) ** 2) - 8 * np.exp(-(HZ / 140) ** 2))[None]
    H = np.clip(H, H.max(1, keepdims=True) - 62, None); H -= 10 * np.log10((10 ** (H / 10)).mean(1, keepdims=True))
    hiss = np.maximum(-((np.log2((HZ + 1) / (5600 * size)) / .42) ** 2) * 9 - (HZ < 2500) * 18, -60); hiss -= 10 * np.log10((10 ** (hiss / 10)).mean()); x = np.clip((T - ds + .012) / .024, 0, 1)[:, None]
    S = 10 ** ((H * x + (hiss[None] + q['sg']) * (1 - x)) / 10) * 1e-4; A = np.clip(np.clip(.02 + q['air'] * np.clip(HZ / 4500, 0, 1.2) ** 1.5, 0, 1)[None] * x + 1 - x, 1e-3, .999)
    y = pw.synthesize(np.where(v, F, 0), S.copy(order='C'), A.copy(order='C'), SR, STEP); t = np.arange(len(y)) / SR; y *= np.interp(t, [0, .05, ds * .8, ds, ds + .03, ds + di, ds + di + dg, D - q['rel'], D], [0, .8, 1, .75, .9, 1, 1, .8, 0])
    turn = np.cumsum(np.interp(t, T, F)) / SR; y *= 1 - q['rough'] * (.5 - .5 * np.cos(np.pi * turn + .6 * np.sin(2 * np.pi * 23 * t))) * np.interp(t, T, v * 1.); return np.tanh(q['drive'] * y / np.abs(y).max()) / np.tanh(q['drive'])

def cheer(L):
    """il boato: una ventina di grida brevi, sulle vocali e, a, o, con il brusio e qualche battito di mani"""
    r = np.random.default_rng(5); z = np.zeros(L); D = L / SR; open_ = np.array([[520, 1900, 2650, 3600, 4600.], [820, 1300, 2600, 3600, 4600.], [560, 950, 2500, 3400, 4400.]])
    for _ in range(19):
        d = r.uniform(.35, 1.1); P = open_[r.choice(3, p=[.4, .45, .15])]; f0 = np.exp(r.uniform(np.log(192), np.log(654)))
        y = voice(dict(a=P * r.normal(1, .05), b=P * r.normal(1, .05), s=.02, i=.12, g=.08, u=d, f0=f0, up=r.uniform(1.05, 1.35), mid=r.uniform(.85, 1), end=r.uniform(.55, .8), open=0, jit=.05, vib=.003, bw=1.4, tilt=.61, push=21.4, sg=-30, air=.28, rel=.2, rough=.31, drive=2), r, 1., np.clip(1 + .12 * np.log2(f0 / 260), .92, 1.2))
        i = int(r.uniform(0, max(.05, D - .6)) * SR); y = y[:L - i]; z[i:i + len(y)] += r.uniform(.25, 1) * y
    x = r.standard_normal(L); hum = band(x, 500, 1500); hush = band(x, 1500, 5000); hands = np.zeros(L); k = int(.015 * SR)
    for _ in range(int(130 * D)): i = r.integers(0, L - k); hands[i:i + k] += r.uniform(.2, 1) * r.standard_normal(k) * np.exp(-np.arange(k) / (.003 * SR))
    hands = band(hands, 900, 4500); return z / rms(z) + .43 * (hum / rms(hum) + .7 * hush / rms(hush)) + .3 * hands / rms(hands)

def siuuu(q=SIU):
    """prima la voce davanti e la curva insieme, poi il boato"""
    r = np.random.default_rng(q['seed']); lead = voice(q, np.random.default_rng(2), 1., 1.02, True); people = []
    for i in range(q['n']):
        st = r.normal(0, q['sp']) - 5 * (i % 4 == 3) + 5 * (i % 7 == 5); y = voice(q, r, 2 ** (st / 12), np.clip(1 + .012 * st + r.normal(0, .035), .9, 1.18)); d = r.uniform(.3, 1)
        y = signal.sosfilt(signal.butter(1, r.uniform(2200, 6000), fs=SR, output='sos'), y); people.append((int(max(0, r.normal(q['late'], .045)) * SR), d * y))
    L = max([len(lead)] + [a + len(y) for a, y in people]) + int(q['ext'] * SR); stand = np.zeros(L); D = L / SR; t = np.arange(L) / SR
    for a, y in people: stand[a:a + len(y)] += y
    b = cheer(L); z = q['cr'] * stand / rms(stand) + q['ch'] * b / rms(b) * np.interp(t, [0, .3 * D, q['when'] * D, .85 * D, D], [0, .1, 1, 1, 0]); z[:len(lead)] += q['lead'] * lead / rms(lead)
    n = int(q['rt'] * 1.1 * SR); e = band(np.random.default_rng(11).standard_normal(n) * 10 ** (-3 * np.arange(n) / SR / q['rt']), 220, 3800, 2); e[:int(.015 * SR)] = 0; z = signal.sosfilt(signal.butter(2, 150, 'high', fs=SR, output='sos'), z); back = signal.fftconvolve(z, e)[:L]
    z += q['rev'] * back * rms(z) / rms(back); q35 = int(.35 * SR); z[-q35:] *= np.linspace(1, 0, q35) ** 1.5; z = np.tanh(1.6 * np.concatenate([np.zeros(int(.01 * SR)), z]) / np.abs(z).max()); return .7 * z / np.abs(z).max()

if __name__ == '__main__':
    for name in sys.argv[1:] or ('pastasciutta', 'siuuu'): z = {'pastasciutta': pasta, 'siuuu': siuuu}[name](); voci.write(name, z)
