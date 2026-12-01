"""Comprueba la herramienta de regresión (t11-reg) con cuadros de datos aleatorios:
MCO ponderado (numpy), regresión de cuantiles (programación lineal, scipy) y logit por MV (scipy).
Uso: NODE_PATH=$(npm root -g) python3 test/regcheck.py [semilla]"""
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy.optimize import linprog, minimize

rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
cases = []
for k in range(24):
    p = int(rng.integers(1, 4)); n = int(rng.integers(p + 3, p + 9))
    X = rng.integers(-5, 30, size=(n, p)).astype(float)
    w = rng.integers(1, 2000, size=n).astype(float)
    kind = ['y', 'logy', 'bin'][k % 3]
    if kind == 'bin':
        pr = 1 / (1 + np.exp(-(-1 + X @ rng.normal(0, 0.05, p))))
        yv = np.clip(np.round(w * pr), 1, w - 1)
    else:
        yv = np.round(50 + X @ rng.normal(2, 3, p) + rng.normal(0, 15, n), 3)
        if kind == 'logy': yv = np.abs(yv) + 5
    tau = float(rng.choice([0.7, 0.9, 0.95]))
    cases.append(dict(X=X.tolist(), w=w.tolist(), y=yv.tolist(), kind=kind, tau=tau))

js = r"""
const { chromium } = require('playwright');
(async () => {
  const cases = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[3]);
  const out = [];
  for (const c of cases) {
    const vals = { dat: c.X.map((x, i) => ({ w: String(c.w[i]), x1: String(x[0]).replace('.', ','), x2: x[1] !== undefined ? String(x[1]) : '', x3: x[2] !== undefined ? String(x[2]) : '', y: String(c.y[i]).replace('.', ',') })),
      resp: c.kind, link: 'logit', mLin: true, mML: c.kind === 'bin', mQR: c.kind !== 'bin', qrl: String(c.tau * 100).replace('.', ','), mTr: false, cli: [] };
    await p.evaluate(v => { window.__TNV_LAST = null; UI.openWith('t11-reg', v); }, vals);
    await p.waitForFunction(() => window.__TNV_LAST, null, { timeout: 120000 });
    out.push(await p.evaluate(() => window.__TNV_LAST.error ? { error: window.__TNV_LAST.error } : window.__TNV_LAST.keys));
  }
  console.log(JSON.stringify(out)); await b.close();
})();
"""
d = tempfile.mkdtemp()
cf, jf = os.path.join(d, 'c.json'), os.path.join(d, 'r.js')
open(cf, 'w').write(json.dumps(cases)); open(jf, 'w').write(js)
html = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dist', 'Calculadora_Tarificacion_No_Vida.html'))
res = json.loads(subprocess.run(['node', jf, cf, html], capture_output=True, text=True, env=os.environ).stdout)

bad = 0; checks = 0
def cmp(tag, a, b, tol=1e-6):
    global bad, checks
    checks += 1
    if not (abs(a - b) <= tol * max(1, abs(b))): bad += 1; print(f'DIF {tag}: calc {a} ref {b}')

for i, (c, r) in enumerate(zip(cases, res)):
    if 'error' in r: print('ERROR', i, r['error']); bad += 1; continue
    X = np.column_stack([np.ones(len(c['y'])), np.array(c['X'])]); w = np.array(c['w']); y = np.array(c['y'])
    if c['kind'] == 'logy': z = np.log(y)
    elif c['kind'] == 'bin': pp = y / w; z = np.log(pp / (1 - pp))
    else: z = y
    W = np.diag(w); be = np.linalg.solve(X.T @ W @ X, X.T @ W @ z)
    tag = '_logit' if c['kind'] == 'bin' else ''
    for j, v in enumerate(be): cmp(f'{i} MCO b{j}', r[f'b{j}{tag}'], v)
    if c['kind'] != 'bin':
        # cuantiles: min Σ w (τ u⁺ + (1−τ) u⁻), u⁺ − u⁻ = z − Xβ
        n, p = X.shape; t = c['tau']
        cvec = np.concatenate([np.zeros(p), t * w, (1 - t) * w])
        A = np.hstack([X, np.eye(n), -np.eye(n)])
        lp = linprog(cvec, A_eq=A, b_eq=z, bounds=[(None, None)] * p + [(0, None)] * (2 * n), method='highs')
        objc = sum(wi * (t * max(ri, 0) + (t - 1) * min(ri, 0)) for wi, ri in zip(w, z - X @ np.array([r[f'q{j}_{round(t * 1000)}'] for j in range(p)])))
        cmp(f'{i} cuantil τ={t} (pérdida mínima)', objc, lp.fun, 1e-7)
    else:
        k = y; nn = w
        def nll(b):
            e = X @ b; return -np.sum(k * e - nn * np.log1p(np.exp(e)))
        mo = minimize(nll, be, method='BFGS', options={'gtol': 1e-10})
        cmp(f'{i} logit MV ℓ', r['ll_logit'], -mo.fun, 1e-7)
print(f'\nCasos: {len(cases)} · comprobaciones: {checks} · discrepancias: {bad}')
