// Ida y vuelta de «Hallar la distribución a partir de dos primas»: se eligen parámetros al azar,
// se calculan dos primas con el motor y se comprueba que la herramienta recupera los parámetros.
// Uso: NODE_PATH=$(npm root -g) node test/fit.js [semilla]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + require('path').resolve(__dirname, '../dist/Calculadora_Tarificacion_No_Vida.html'));
  const seed = +(process.argv[2] || 3);
  const res = await p.evaluate(async seed => {
    let st = seed; const rnd = () => { st = (st * 16807) % 2147483647; return st / 2147483647; };
    const T = TNV, meds = [['VaR', '90'], ['VaR', '99'], ['CVaR', '95'], ['CVaR', '80'], ['Wang', '0,5'], ['SW', '1'], ['Expectil', '0,1']];
    const mk = { normal: () => { const m = 50 + 200 * rnd(), s = 5 + 50 * rnd(); return { D: T.normal(m, s), par: { m, s } }; },
      lognormal: () => { const m = 3 + 3 * rnd(), s = 0.1 + 0.9 * rnd(); return { D: T.lognormal(m, s), par: { c: Math.exp(m), th: s } }; },
      gamma: () => { const a = 0.5 + 6 * rnd(), be = 10 + 200 * rnd(); return { D: T.gammaD(a, be), par: { c: be, th: a } }; },
      pareto: () => { const a = 2.5 + 6 * rnd(), be = 50 + 500 * rnd(); return { D: T.pareto(a, be), par: { c: be, th: a } }; },
      weibull: () => { const a = 0.6 + 3 * rnd(), be = 10 + 200 * rnd(); return { D: T.weibull(0, a, be), par: { c: be, th: a } }; },
      uniforme: () => { const a = 10 * rnd(), w = 20 + 100 * rnd(); return { D: T.uniform(a, a + w), par: { m: a, s: w } }; },
      gumbel: () => { const m = 50 * rnd(), s = 5 + 20 * rnd(); return { D: T.gumbel(m, s), par: { m, s } }; },
      exponencial: () => { const be = 10 + 300 * rnd(); return { D: T.gammaD(1, be), par: { c: be } }; } };
    const out = [];
    for (const fam of Object.keys(mk)) for (let rep = 0; rep < 4; rep++) {
      const { D, par } = mk[fam](); const m1 = meds[Math.floor(rnd() * meds.length)]; let m2; do { m2 = meds[Math.floor(rnd() * meds.length)]; } while (m2 === m1);
      const spec = m => { const [t, v] = m; const x = T.parseNum(v); return t === 'VaR' || t === 'CVaR' ? { type: t, mu: 1 - x / 100 } : t === 'Expectil' ? { type: t, mu: x } : { type: t, a: x }; };
      const A1 = 1 + 0.1 * rnd(), B1 = 0.05 + 0.2 * rnd(), A2 = 1 + 0.1 * rnd(), B2 = 0.05 + 0.2 * rnd();
      const P1 = A1 * D.mean + B1 * T.risk(D, spec(m1)), P2 = A2 * D.mean + B2 * T.risk(D, spec(m2));
      const fld = (k, m, A, B, P) => { const o = {}; o[`e${k}A`] = String(A).replace('.', ','); o[`e${k}B`] = String(B).replace('.', ','); o[`e${k}_rho`] = m[0]; o[`e${k}P`] = String(P).replace('.', ','); if (m[0] === 'VaR' || m[0] === 'CVaR') o[`e${k}_lvl`] = m[1]; else if (m[0] === 'Expectil') o[`e${k}_mu`] = m[1]; else o[`e${k}_a`] = m[1]; return o; };
      window.__TNV_LAST = null;
      UI.openWith('t4-normal', Object.assign({ fam, e3on: false }, fld(1, m1, A1, B1, P1), fld(2, m2, A2, B2, P2)));
      for (let i = 0; i < 400 && !window.__TNV_LAST; i++) await new Promise(r => setTimeout(r, 25));
      const R = window.__TNV_LAST; if (!R) { out.push(`${fam}: sin resultado`); continue; }
      if (R.error) { out.push(`${fam} ${m1[0]}/${m2[0]}: ERROR ${R.error}`); continue; }
      const k = R.keys, got = fam === 'normal' || fam === 'uniforme' || fam === 'gumbel' ? { m: k.m, s: k.s } : fam === 'exponencial' ? { c: k.c } : { c: k.c, th: k.th };
      const bad = Object.keys(par).filter(q => !(Math.abs(got[q] - par[q]) <= 1e-5 * Math.max(1, Math.abs(par[q]))));
      out.push(`${bad.length ? 'DIF ' : 'ok  '} ${fam} ${m1.join('')}/${m2.join('')}: ` + Object.keys(par).map(q => `${q} ${par[q].toFixed(6)} → ${got[q] !== undefined ? got[q].toFixed(6) : '?'}`).join(', '));
    }
    return out;
  }, seed);
  console.log(res.join('\n'));
  console.log(`\nDIF: ${res.filter(x => x.startsWith('DIF') || x.includes('ERROR')).length} de ${res.length} · errores JS: ${errs.length ? errs.join(' | ') : 'ninguno'}`);
  await b.close();
})();
