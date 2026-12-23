"""Calo di velocità: ricalcolo indipendente (integrazione fitta con numpy) di N, intervallo e carichi, a confronto con drop.js su serie a caso.
Le formule sono riscritte qui, senza usare il codice dell'app. Uso: dropref.py [quante serie]; le funzioni servono anche a drop.py"""
import json, subprocess, sys, pathlib
import numpy as np
ALL = [(100, 1, 0), (95, 3.28, 1.66), (90, 4.94, 1.90), (85, 7.15, 2.19), (80, 9.75, 2.51), (75, 12.37, 2.88), (70, 14.80, 3.31), (65, 17.11, 3.80), (60, 19.53, 4.37)]
BEN = [(100, 1, 0), (95, 2.59, 1.25), (90, 4.11, 1.46), (85, 6.23, 1.71), (80, 8.82, 1.99), (75, 11.51, 2.33), (70, 14.08, 2.72), (65, 16.59, 3.17), (60, 19.34, 3.70)]
def pct(n, eq=None, k=0.):
    T = BEN if eq == 'bench' else ALL; r = np.log([a[1] + k * a[2] for a in T]); c = [a[0] for a in T]; x = np.log(n)
    return c[-1] - 5 * (x - r[-1]) / (r[-1] - r[-2]) if x > r[-1] else float(np.interp(x, r, c))
def nat(p, eq=None):
    T = BEN if eq == 'bench' else ALL; r = np.log([a[1] for a in T]); c = np.array([a[0] for a in T], float)
    return 1. if p >= 100 else float(np.exp(r[-1] + (60 - p) / 5 * (r[-1] - r[-2]))) if p < 60 else float(np.exp(np.interp(-p, -c, r)))
def fit(vs, mvt, eq=None):
    vs = np.array(vs, float); n = len(vs); b = int(np.argmax(vs)); vb = vs[b]; i = np.arange(b, n) + 1; m = n - b
    n0 = np.log(np.clip(nat(100 - 70 * (vb - mvt), eq), 2, 25)); ln = np.linspace(np.log(max(1, n - .5)), np.log(40), 700); zp = np.linspace(-2, 2, 61); zf = np.linspace(-2, 2, 31)
    d = vb - np.minimum(mvt + .04 * zf, vb - .02); w = np.zeros(len(ln))
    for z in zp:
        x = np.exp(1.55 * np.exp(.38 * z) * (np.log(i)[None, :] - ln[:, None])); ss = (((vs[b:] - vb)[None, None, :] + d[:, None, None] * x[None]) ** 2).sum(2)
        w += np.exp(-z * z / 2) * (np.exp(-zf ** 2 / 2)[:, None] * (1 + ss / (6 * .035 ** 2)) ** (-(6 + m) / 2)).sum(0)
    w *= np.exp(-.5 * ((ln - n0) / .5) ** 2); c = np.concatenate([[0], np.cumsum((w[1:] + w[:-1]) / 2)]); c /= c[-1]
    return tuple(float(np.exp(np.interp(a, c, ln))) for a in (.5, .16, .84))
def load(kg, N, k, eq=None, body=0.):
    L = kg + body; n, lo, hi = N; x = L * pct(k, eq) / pct(n, eq); a, b = L * pct(k, eq) / pct(lo, eq), L * pct(k, eq) / pct(hi, eq); z = [L * pct(k, eq, s) / pct(n, eq, s) for s in (-1, 1)]
    return x - body, x - np.hypot(x - a, max(0, x - min(z))) - body, x + np.hypot(b - x, max(0, max(z) - x)) - body
if __name__ == '__main__':
    M = int(sys.argv[1]) if len(sys.argv) > 1 else 150; r = np.random.default_rng(5); S = []
    while len(S) < M:
        eq, mvt = [('squat', .30), ('bench', .17), (None, .25), ('dead', .33)][r.integers(4)]; vb = mvt + r.uniform(.08, .7); N = r.uniform(3, 20); p = np.exp(np.log(1.55) + .38 * r.normal()); k = int(r.integers(3, max(4, int(N)) + 1)); vf = mvt + .03 * r.normal()
        v = [round(float(vb - (vb - vf) * (i / N) ** p + .02 * r.normal()), 3) for i in range(1, k + 1)]
        if min(v) > .05 and 1 - v[-1] / max(v) >= .1: S.append(dict(vs=v, vf=mvt, eq=eq, kg=float(r.integers(20, 200)), body=float(r.choice([0, 80]))))
    js = """const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js']), S = JSON.parse(require('fs').readFileSync(0)); console.log(JSON.stringify(S.map(s => { const d = PL.D.fit(s.vs, s.vf, s.eq), q = { load: s.kg, eq: s.eq, body: s.body }; return [d.N, d.lo, d.hi, ...[1, 4, 6, 8, 10].flatMap(k => { const r = PL.D.load(d, k, q); return [r.kg + s.body, r.lo + s.body, r.hi + s.body]; })]; })));"""
    out = json.loads(subprocess.run(['node', '-e', js], input=json.dumps(S), capture_output=True, text=True, check=True, cwd=pathlib.Path(__file__).parent).stdout); E = []
    for s, o in zip(S, out):
        N = fit(s['vs'], s['vf'], s['eq']); ref = [*N, *[x + s['body'] for k in (1, 4, 6, 8, 10) for x in load(s['kg'], N, k, s['eq'], s['body'])]]; E.append(np.abs(np.log(np.array(o) / np.array(ref))))
    E = np.array(E); good = np.array([(o[5] - o[4]) / 2 / o[3] <= .2 for o in out]); a, g = E[good][:, 3::3], E[good][:, 4:]
    print(f'{M} serie, {good.sum()} con stima buona. Scarto dal ricalcolo: carico mediano {100 * np.median(a):.2f}%, massimo {100 * a.max():.2f}%; estremi degli intervalli, massimo {100 * g.max():.2f}%; N, massimo {100 * E[good][:, 0].max():.2f}%')
    ok = a.max() < .01 and g.max() < .025 and E[good][:, 0].max() < .025; print('CALO DI VELOCITÀ:', 'identico al ricalcolo entro l’1%, tutto a posto' if ok else 'DIVERSO dal ricalcolo'); sys.exit(0 if ok else 1)
