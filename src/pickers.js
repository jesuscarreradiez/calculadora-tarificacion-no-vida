/* ════════════════════════════════════════════════════════════════
   SELECTORES REUTILIZABLES: distribuciones, frecuencias, medidas,
   origen de la siniestralidad y. Notación del resumen teórico.
   ════════════════════════════════════════════════════════════════ */
'use strict';
const P = (function () {
  const T = TNV, f = T.fmt;
  const vv = UI.v;

  /* ───────── Familias continuas (tema 1) ───────── */
  const CF = {
    normal: { lab: 'Normal N(m; s)', modes: { p: { lab: 'm y s', f: [['m', 'm = 𝔼(y)', '0'], ['s', 's = σ(y)', '1', { pos: 1 }]], mk: x => T.normal(x.m, x.s), ex: x => `normal N(${f(x.m)}; ${f(x.s)}): 𝔼 = ${f(x.m)}, σ = ${f(x.s)}.` } } },
    lognormal: {
      lab: 'Log-normal', modes: {
        mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '1000', { pos: 1 }], ['sd', 'σ(y)', '250', { pos: 1 }]], mk: x => T.lognormalMoments(x.E, x.sd), ex: (x, D) => `Log-normal de media ${f(x.E)} y desviación ${f(x.sd)}, es decir, e<sup>z</sup> con z ∼ N(m; s). Sus parámetros salen de 𝔼 = e<sup>m+s²/2</sup> y σ² = (e<sup>s²</sup> − 1)𝔼²: s² = log(σ²/𝔼² + 1) = log(${f(x.sd)}²/${f(x.E)}² + 1) = ${f(D.sg * D.sg)} (s = ${f(D.sg)}) y m = log 𝔼 − s²/2 = log(${f(x.E)}) − ${f(D.sg * D.sg)}/2 = ${f(D.mu)}.` },
        log: { lab: 'm y s del logaritmo', f: [['m', 'm (media de log y)', '0'], ['s', 's (desv. de log y)', '1', { pos: 1 }]], mk: x => T.lognormal(x.m, x.s), ex: (x, D) => `Log-normal: y = e<sup>z</sup> con z ∼ N(${f(x.m)}; ${f(x.s)}). Sus momentos son 𝔼 = e<sup>m+s²/2</sup> = e<sup>${f(x.m)} + ${f(x.s)}²/2</sup> = ${f(D.mean)} y σ² = (e<sup>s²</sup> − 1)𝔼² = (e<sup>${f(x.s * x.s)}</sup> − 1) × ${f(D.mean)}² = ${f(D.var)} (σ = ${f(D.sd)}).` }
      }
    },
    exponencial: { lab: 'Exponencial (media β)', modes: { p: { lab: 'β', f: [['b', 'β = 𝔼(y)', '100', { pos: 1 }]], mk: x => T.gammaD(1, x.b), ex: x => `Exponencial de media β = ${f(x.b)} (una Gamma con α = 1): 𝔼 = β = ${f(x.b)}, σ² = β² = ${f(x.b * x.b)} (σ = ${f(x.b)}).` } } },
    gamma: {
      lab: 'Gamma / Erlang', modes: {
        p: { lab: 'α y β', f: [['a', 'α (forma)', '2', { pos: 1 }], ['b', 'β (escala)', '100', { pos: 1 }]], mk: x => T.gammaD(x.a, x.b), ex: (x, D) => `Gamma(α = ${f(x.a)}; β = ${f(x.b)}): 𝔼 = αβ = ${f(x.a)} × ${f(x.b)} = ${f(D.mean)}, σ² = αβ² = ${f(x.a)} × ${f(x.b)}² = ${f(D.var)} (σ = ${f(D.sd)}).` },
        sum: { lab: 'suma de k exponenciales de media β', f: [['k', 'k (nº de exponenciales)', '3', { pos: 1 }], ['b', 'β (media de cada una)', '70', { pos: 1 }]], mk: x => T.gammaD(x.k, x.b), ex: (x, D) => `La suma de ${f(x.k)} exponenciales independientes de media ${f(x.b)} es una Gamma (Erlang) con α = ${f(x.k)} y β = ${f(x.b)} (la suma de exponenciales independientes de igual media es Gamma): 𝔼 = αβ = ${f(x.k)} × ${f(x.b)} = ${f(D.mean)}, σ² = αβ² = ${f(x.k)} × ${f(x.b)}² = ${f(D.var)} (σ = ${f(D.sd)}).` },
        mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '200', { pos: 1 }], ['sd', 'σ(y)', '100', { pos: 1 }]], mk: x => T.gammaD((x.E / x.sd) ** 2, x.sd * x.sd / x.E), ex: (x, D) => `Gamma de media ${f(x.E)} y desviación ${f(x.sd)}. De 𝔼 = αβ y σ² = αβ²: β = σ²/𝔼 = ${f(x.sd)}²/${f(x.E)} = ${f(D.be)} y α = 𝔼/β = (𝔼/σ)² = ${f(D.al)}.` },
        erl: { lab: 'Erlang por media y desviación (α redondeado a entero)', f: [['E', '𝔼(y)', '200', { pos: 1 }], ['sd', 'σ(y)', '100', { pos: 1 }]], mk: x => T.gammaD(Math.max(1, Math.round((x.E / x.sd) ** 2)), x.sd * x.sd / x.E), ex: (x, D) => `Erlang: β = σ²/𝔼 = ${f(D.be)} y α = 𝔼²/σ² = ${f((x.E / x.sd) ** 2)} redondeado a ${f(D.al)} (se redondea a entero); 𝔼 = αβ = ${f(D.mean)}, σ = β√α = ${f(D.sd)}.` }
      }
    },
    chi2: { lab: 'χ² con n grados de libertad', modes: { p: { lab: 'n', f: [['n', 'n (grados de libertad)', '4', { pos: 1 }]], mk: x => T.gammaD(x.n / 2, 2), ex: x => `χ²(${f(x.n)}) = Gamma(α = n/2 = ${f(x.n / 2)}; β = 2) (§1.4.4).` } } },
    wald: {
      lab: 'Wald (inversa gaussiana)', modes: {
        p: { lab: 'm y β', f: [['m', 'm (media)', '1', { pos: 1 }], ['b', 'β (forma)', '1', { pos: 1 }]], mk: x => T.wald(x.m, x.b), ex: (x, D) => `Wald(m = ${f(x.m)}; β = ${f(x.b)}): 𝔼(y) = m, σ²(y) = m³/β = ${f(D.var)}.` },
        mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '1', { pos: 1 }], ['sd', 'σ(y)', '1', { pos: 1 }]], mk: x => T.wald(x.E, x.E ** 3 / (x.sd * x.sd)), ex: (x, D) => `m = 𝔼(y) = ${f(x.E)}, β = m³/σ² = ${f(D.be)}.` }
      }
    },
    beta: {
      lab: 'Beta (u; v)', modes: {
        p: { lab: 'u y v', f: [['u', 'u', '2', { pos: 1 }], ['v', 'v', '3', { pos: 1 }]], mk: x => T.betaD(x.u, x.v), ex: (x, D) => `Beta(u = ${f(x.u)}; v = ${f(x.v)}). Por (13): 𝔼 = u/(u+v) = ${f(D.mean)}, σ² = uv/((u+v+1)(u+v)²) = ${f(D.var)}.` },
        mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '0,4'], ['sd', 'σ(y)', '0,2', { pos: 1 }]], mk: x => { const k = x.E * (1 - x.E) / (x.sd * x.sd) - 1; if (!(k > 0) || !(x.E > 0 && x.E < 1)) throw new Error('Momentos imposibles para una beta (hace falta 0 < 𝔼 < 1 y σ² < 𝔼(1−𝔼)).'); return T.betaD(x.E * k, (1 - x.E) * k); }, ex: (x, D) => `Despejando (13): u = ${f(D.u)}, v = ${f(D.v)}.` }
      }
    },
    uniforme: { lab: 'Uniforme U(a; b)', modes: { p: { lab: 'a y b', f: [['a', 'a', '0'], ['b', 'b', '1']], mk: x => { if (!(x.b > x.a)) throw new Error('Debe cumplirse a < b.'); return T.uniform(x.a, x.b); }, ex: (x, D) => `U(${f(x.a)}; ${f(x.b)}): 𝔼 = (a+b)/2 = ${f(D.mean)}, σ² = (b−a)²/12 = ${f(D.var)}.` } ,
      mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '0,5'], ['sd', 'σ(y)', '0,2887', { pos: 1 }]], mk: x => T.uniform(x.E - x.sd * Math.sqrt(3), x.E + x.sd * Math.sqrt(3)), ex: (x, D) => `Uniforme con 𝔼 = ${f(x.E)} y σ = ${f(x.sd)}: a = 𝔼 − σ√3 = ${f(D.mean - x.sd * Math.sqrt(3))}, b = 𝔼 + σ√3 = ${f(D.mean + x.sd * Math.sqrt(3))} (pues σ² = (b − a)²/12).` } } },
    gumbel: { lab: 'Gumbel (μ; β)', modes: { p: { lab: 'μ y β', f: [['mu', 'μ (moda)', '0'], ['b', 'β', '1', { pos: 1 }]], mk: x => T.gumbel(x.mu, x.b), ex: (x, D) => `Gumbel (§1.7): 𝔼 = μ + Mβ = ${f(D.mean)} (M ≈ 0,5772156649), σ² = β²π²/6 = ${f(D.var)}.` } } },
    frechet: { lab: 'Fréchet (m; s; α)', modes: { p: { lab: 'm, s, α', f: [['m', 'm', '0'], ['s', 's', '1', { pos: 1 }], ['a', 'α', '3', { pos: 1 }]], mk: x => T.frechet(x.m, x.s, x.a), ex: (x, D) => `Fréchet (§1.8): 𝔼 = m + sΓ(1 − 1/α) = ${f(D.mean)} (α > 1); σ² = s²(Γ(1 − 2/α) − Γ(1 − 1/α)²) = ${f(D.var)} (α > 2).` } } },
    weibull: { lab: 'Weibull (m; α; β)', modes: { p: { lab: 'm, α, β', f: [['m', 'm (umbral)', '0'], ['a', 'α (forma)', '2', { pos: 1 }], ['b', 'β (escala)', '1', { pos: 1 }]], mk: x => T.weibull(x.m, x.a, x.b), ex: (x, D) => `Weibull (§1.9): 𝔼 = m + βΓ(1 + 1/α) = ${f(D.mean)}, σ² = β²(Γ(1 + 2/α) − Γ(1 + 1/α)²) = ${f(D.var)}.` } } },
    pareto: {
      lab: 'Pareto (α; β)', modes: {
        p: { lab: 'α y β', f: [['a', 'α', '3', { pos: 1 }], ['b', 'β', '200', { pos: 1 }]], mk: x => T.pareto(x.a, x.b), ex: (x, D) => `Pareto(α = ${f(x.a)}; β = ${f(x.b)}), con F(x) = 1 − (β/(β + x))<sup>α</sup>: 𝔼 = β/(α − 1) = ${f(x.b)}/${f(x.a - 1)} = ${f(D.mean)}${x.a > 2 ? `, σ² = αβ²/((α − 1)²(α − 2)) = ${f(x.a)} × ${f(x.b)}²/(${f(x.a - 1)}² × ${f(x.a - 2)}) = ${f(D.var)}` : ' (varianza infinita: α ≤ 2)'}.` },
        mom: { lab: 'su media y su desviación', f: [['E', '𝔼(y)', '100', { pos: 1 }], ['sd', 'σ(y)', '150', { pos: 1 }]], mk: x => { const r = x.sd * x.sd / (x.E * x.E); if (!(r > 1)) throw new Error('Una Pareto necesita σ > 𝔼 (coeficiente de variación mayor que 1).'); const a = 2 * r / (r - 1); return T.pareto(a, x.E * (a - 1)); }, ex: (x, D) => `De (17): σ²/𝔼² = α/(α−2) ⇒ α = ${f(D.al)}, β = 𝔼(α−1) = ${f(D.be)}.` }
      }
    },
    gpd: { lab: 'Pareto generalizada (ξ; η)', modes: { p: { lab: 'ξ y η', f: [['xi', 'ξ', '0,3'], ['eta', 'η', '100', { pos: 1 }]], mk: x => T.gpd(x.xi, x.eta), ex: (x, D) => `Pareto generalizada (ec. 18) con ξ = ${f(x.xi)}, η = ${f(x.eta)}: 𝔼 = η/(1−ξ) = ${f(D.mean)}.` } } },
    student: { lab: 't de Student', modes: { p: { lab: 'α (g.l.)', f: [['nu', 'α (grados de libertad)', '5', { pos: 1 }], ['m', 'desplazamiento m', '0'], ['s', 'escala s', '1', { pos: 1 }]], mk: x => T.student(x.nu, x.m, x.s), ex: (x, D) => `t de Student con ${f(x.nu)} g.l.${(x.m || x.s !== 1) ? ', y = m + s·t' : ''}: σ²(t) = α/(α−2) ${x.nu > 2 ? '= ' + f(x.nu / (x.nu - 2)) : '(infinita para α ≤ 2)'}.` } } }
  };
  const CF_ALL = Object.keys(CF);
  const CF_POS = ['exponencial', 'gamma', 'lognormal', 'normal', 'pareto', 'weibull', 'gpd', 'wald', 'uniforme', 'beta', 'chi2', 'frechet'];

  /* ───────── Familias discretas sencillas ───────── */
  // Probabilidades que no suman exactamente 1 por redondeo del enunciado (p. ej. 0,33; 0,33; 0,33):
  // si la diferencia es pequeña se normalizan y se avisa; si es grande, error con una pista.
  function normP(ps, what) {
    const s = ps.reduce((a, b) => a + b, 0);
    if (ps.some(x => x < 0)) throw new Error(`Hay probabilidades negativas en ${what}.`);
    if (Math.abs(s - 1) <= 1e-6) return { ps, note: '' };
    if (Math.abs(s - 1) <= 0.011) return { ps: ps.map(x => x / s), note: ` (Las probabilidades de ${what} suman ${f(s)} por redondeo; se han normalizado dividiendo entre ${f(s)}.)` };
    throw new Error(`Las probabilidades de ${what} suman ${f(s)} y deben sumar 1. Si son fracciones, escríbelas como 1/3 en vez de 0,33.`);
  }
  const MIXF = { lognormal: 'Log-normal', gamma: 'Gamma', exponencial: 'Exponencial', normal: 'Normal', constante: 'Constante' };
  const DF = {
    mixtura: {
      lab: 'Mixtura de tipos (leve, moderado, grave…) por media y desviación',
      fields: p => [{ id: p + 'mx', type: 'rows', label: 'Un tipo de siniestro por fila: probabilidad, distribución, media y desviación', cols: [{ id: 'nom', label: 'Tipo', type: 'text', w: '16%' }, { id: 'p', label: 'Prob.' }, { id: 'fam', label: 'Distribución', type: 'sel', opts: Object.entries(MIXF), def: 'lognormal', w: '24%' }, { id: 'E', label: 'Media' }, { id: 'sd', label: 'Desviación' }],
        def: [{ nom: 'Leve', p: '0,8', fam: 'lognormal', E: '1', sd: '0,5' }, { nom: 'Moderado', p: '0,15', fam: 'lognormal', E: '3', sd: '2' }, { nom: 'Grave', p: '0,05', fam: 'lognormal', E: '10', sd: '10' }], wide: true }],
      build: (V, p) => {
        const rows = V.rows(p + 'mx'); if (!rows.length) throw new Error('Añade al menos un tipo de siniestro.');
        const nP = normP(rows.map(r => r.p), 'los tipos de siniestro'); rows.forEach((r, i) => { r.p = nP.ps[i]; });
        const comps = rows.map((r, i) => {
          const fam = r.fam || 'lognormal';
          if (fam === 'constante') return T.constant(r.E);
          if (!(r.sd > 0) && fam !== 'exponencial') throw new Error(`Tipo ${i + 1}: la desviación debe ser positiva.`);
          if (fam === 'lognormal') return T.lognormalMoments(r.E, r.sd);
          if (fam === 'gamma') return T.gammaD((r.E / r.sd) ** 2, r.sd * r.sd / r.E);
          if (fam === 'exponencial') return T.gammaD(1, r.E);
          return T.normal(r.E, r.sd);
        });
        const D = T.mixtureDist(comps, rows.map(r => r.p));
        const Vm = rows.reduce((a, r, i) => a + r.p * comps[i].mean ** 2, 0) - D.mean ** 2, Ev = rows.reduce((a, r, i) => a + r.p * comps[i].var, 0);
        return { D, ex: `${nP.note ? nP.note.trim() + ' ' : ''}La severidad es una mixtura: ${rows.map((r, i) => `${r.nom || 'tipo ' + (i + 1)} con probabilidad ${f(r.p)} (${MIXF[r.fam || 'lognormal'].toLowerCase()} de media ${f(r.E)} y desviación ${f(r.fam === 'exponencial' ? r.E : r.sd)})`).join('; ')}. Por la ley de la esperanza total, 𝔼(S) = Σ pᵢ𝔼ᵢ = ${rows.map((r, i) => `${f(r.p)} × ${f(comps[i].mean)}`).join(' + ')} = ${f(D.mean)}; y σ²(S) = varianza de las medias + media de las varianzas = (Σ pᵢ𝔼ᵢ² − 𝔼(S)²) + Σ pᵢσᵢ² = ${f(Vm)} + ${f(Ev)} = ${f(D.var)} (σ(S) = ${f(D.sd)}).` };
      }
    },
    constante: {
      lab: 'Constante (siempre el mismo valor)',
      fields: p => [{ id: p + 'cte', type: 'num', label: 'Valor', def: '1' }],
      build: (V, p) => { const c = V.n(p + 'cte'); return { D: T.constant(c), ex: `Variable constante igual a ${f(c)}.` }; }
    },
    discreta: {
      lab: 'Discreta (valores y probabilidades)',
      fields: p => [
        { id: p + 'dx', type: 'text', label: 'Valores (separados por «;»)', def: '0; 1; 2; 3', wide: true },
        { id: p + 'dp', type: 'text', label: 'Probabilidades (separadas por «;»)', def: '0,4; 0,35; 0,2; 0,05', wide: true }],
      build: (V, p) => {
        const xs = V.list(p + 'dx'), ps = V.list(p + 'dp');
        if (xs.length !== ps.length) throw new Error(`Hay ${xs.length} valores y ${ps.length} probabilidades.`);
        const nP = normP(ps, 'la distribución discreta');
        const D = T.discreteTable(xs, nP.ps);
        const E2 = xs.reduce((a, x, i) => a + x * x * nP.ps[i], 0);
        return { D, ex: `Toma los valores ${xs.map((x, i) => `${f(x)} (prob. ${f(nP.ps[i])})`).join(', ')}: 𝔼 = Σ x·p = ${xs.map((x, i) => `${f(x)} × ${f(nP.ps[i])}`).join(' + ')} = ${f(D.mean)}, 𝔼(·²) = ${f(E2)} y σ² = 𝔼(·²) − 𝔼² = ${f(D.var)}.${nP.note}` };
      }
    }
  };

  /* ───────── Frecuencias (tema 2) ───────── */
  const FR = {
    poisson: { lab: 'Poisson (λ)', modes: { p: { lab: 'λ', f: [['lam', 'λ = 𝔼(N)', '1', { pos: 1 }]], mk: x => T.poisson(x.lam), ex: x => `N ∼ Poisson(λ = ${f(x.lam)}), con IP(N = n) = e<sup>−λ</sup>λ<sup>n</sup>/n!: 𝔼(N) = σ²(N) = λ = ${f(x.lam)}.` } } },
    binneg: {
      lab: 'Binomial negativa (α; θ)', modes: {
        p: { lab: 'α y θ', f: [['a', 'α', '1', { pos: 1 }], ['th', 'θ', '0,4']], mk: x => { if (!(x.th > 0 && x.th < 1)) throw new Error(`θ = ${f(x.th)} no está entre 0 y 1. Si el enunciado da la media y la varianza de N (p. ej. «media 3 y varianza 15»), cambia «Introducir mediante» a «𝔼(N) y σ²(N)».`); return T.negbin(x.a, x.th); }, ex: (x, D) => `N ∼ BN(α = ${f(x.a)}; θ = ${f(x.th)}), con IP(N = n) = Γ(n + α)/(Γ(α)n!)·θ<sup>α</sup>(1 − θ)<sup>n</sup>: 𝔼(N) = α(1 − θ)/θ = ${f(x.a)} × ${f(1 - x.th)}/${f(x.th)} = ${f(D.mean)} y σ²(N) = α(1 − θ)/θ² = ${f(x.a)} × ${f(1 - x.th)}/${f(x.th)}² = ${f(D.var)}.` },
        pg: { lab: 'mixtura Poisson–Gamma (α y β de λ)', f: [['a', 'α de la gamma', '1', { pos: 1 }], ['b', 'β de la gamma', '2', { pos: 1 }]], mk: x => T.negbin(x.a, 1 / (1 + x.b)), ex: (x, D) => `Como λ ∼ Gamma(α = ${f(x.a)}; β = ${f(x.b)}) y N|λ ∼ Poisson(λ), la mixtura Poisson–Gamma es una binomial negativa: N ∼ BN(α = ${f(x.a)}; θ = 1/(1 + β) = 1/(1 + ${f(x.b)}) = ${f(D.th)}). Por tanto 𝔼(N) = 𝔼(λ) = αβ = ${f(x.a)} × ${f(x.b)} = ${f(D.mean)} y σ²(N) = 𝔼(λ) + σ²(λ) = αβ + αβ² = ${f(x.a * x.b)} + ${f(x.a * x.b * x.b)} = ${f(D.var)}.` },
        mv: { lab: '𝔼(N) y σ²(N)', f: [['E', '𝔼(N)', '1,5', { pos: 1 }], ['V', 'σ²(N)', '3,75', { pos: 1 }]], mk: x => { if (!(x.V > x.E)) throw new Error('La binomial negativa exige σ²(N) > 𝔼(N).'); const th = x.E / x.V; return T.negbin(x.E * th / (1 - th), th); }, ex: (x, D) => `N es binomial negativa de media ${f(x.E)} y varianza ${f(x.V)}. De 𝔼(N) = α(1 − θ)/θ y σ²(N) = α(1 − θ)/θ²: θ = 𝔼(N)/σ²(N) = ${f(x.E)}/${f(x.V)} = ${f(D.th)} y α = 𝔼(N)·θ/(1 − θ) = ${f(x.E)} × ${f(D.th)}/${f(1 - D.th)} = ${f(D.al)}.` }
      }
    },
    geometrica: { lab: 'Geométrica (θ)', modes: { p: { lab: 'θ', f: [['th', 'θ', '0,5', { prob: 1 }]], mk: x => T.negbin(1, x.th), ex: (x, D) => `N geométrica = BN(α = 1; θ = ${f(x.th)}): 𝔼(N) = (1 − θ)/θ = ${f(1 - x.th)}/${f(x.th)} = ${f(D.mean)}, σ²(N) = (1 − θ)/θ² = ${f(D.var)}.` } } },
    tabla: {
      lab: 'Tabla de valores (N = 0, 1, 2…)',
      fields: p => [
        { id: p + 'tx', type: 'text', label: 'Valores de N (separados por «;»)', def: '0; 1; 2', wide: true },
        { id: p + 'tp', type: 'text', label: 'Probabilidades (separadas por «;»)', def: '0,5; 0,3; 0,2', wide: true }],
      build: (V, p) => {
        const xs = V.list(p + 'tx'), ps = V.list(p + 'tp');
        if (xs.length !== ps.length) throw new Error(`Hay ${xs.length} valores de N y ${ps.length} probabilidades.`);
        const nP = normP(ps, 'N');
        const D = T.freqTable(xs, nP.ps);
        const E2 = xs.reduce((a, x, i) => a + x * x * nP.ps[i], 0);
        return { D, ex: `N toma los valores ${xs.map((x, i) => `${f(x)} (prob. ${f(ps[i])})`).join(', ')}. Por tanto 𝔼(N) = Σ n·IP(N = n) = ${xs.map((x, i) => `${f(x)} × ${f(nP.ps[i])}`).join(' + ')} = ${f(D.mean)}, 𝔼(N²) = ${xs.map((x, i) => `${f(x)}² × ${f(nP.ps[i])}`).join(' + ')} = ${f(E2)} y σ²(N) = 𝔼(N²) − 𝔼(N)² = ${f(E2)} − ${f(D.mean)}² = ${f(D.var)}.${nP.note}`, xs, ps: nP.ps };
      }
    },
    binomial: { lab: 'Binomial (n; p)', modes: { p: { lab: 'n y p', f: [['n', 'n', '10', { pos: 1 }], ['p', 'p', '0,1', { prob: 1 }]], mk: x => { if (Math.round(x.n) !== x.n) throw new Error('n debe ser entero.'); return T.binomial(x.n, x.p); }, ex: (x, D) => `N ∼ Bin(n = ${f(x.n)}; p = ${f(x.p)}). Por (23): 𝔼(N) = np = ${f(D.mean)}, σ²(N) = np(1−p) = ${f(D.var)}.` } } }
  };

  /* ───────── Generador de campos para familias ───────── */
  function withShow(fields, cond) { return fields.map(fd => Object.assign({}, fd, { show: v => cond(v) && (!fd.show || fd.show(v)) })); }
  function famFields(p, REG, keys, defFam, over, label) {
    over = over || {};
    const fields = [{ id: p + 'fam', type: 'sel', label: label || 'Distribución', def: defFam, opts: keys.map(k => [k, (REG[k] || DF[k]).lab]), wide: true }];
    for (const k of keys) {
      const F = REG[k] || DF[k];
      if (!F.modes) { fields.push(...withShow(F.fields(p), v => v[p + 'fam'] === k).map(fd => over[fd.id] !== undefined ? Object.assign(fd, { def: over[fd.id] }) : fd)); continue; }
      const modes = Object.keys(F.modes);
      if (modes.length > 1) fields.push({ id: `${p}${k}_mode`, type: 'sel', label: 'Introducir mediante', def: modes[0], opts: modes.map(m => [m, F.modes[m].lab]), wide: true, show: v => v[p + 'fam'] === k });
      for (const m of modes) for (const [nm, lab, d] of F.modes[m].f) {
        const id = `${p}${k}_${m}_${nm}`;
        fields.push({ id, type: 'num', label: lab, def: over[id] !== undefined ? over[id] : d, show: v => v[p + 'fam'] === k && (modes.length === 1 || v[`${p}${k}_mode`] === m) });
      }
    }
    return fields;
  }
  function buildFam(V, p, REG) {
    const k = V.s(p + 'fam'), F = REG[k] || DF[k];
    if (!F) throw new Error('Distribución no reconocida.');
    if (!F.modes) return Object.assign({ fam: k }, F.build(V, p));
    const modes = Object.keys(F.modes), m = modes.length > 1 ? V.s(`${p}${k}_mode`) : modes[0], M = F.modes[m] || F.modes[modes[0]];
    const x = {};
    for (const [nm, , , o] of M.f) x[nm] = V.n(`${p}${k}_${m}_${nm}`, o);
    const D = M.mk(x);
    return { D, ex: M.ex ? M.ex(x, D) : '', fam: k, mode: m, x };
  }

  /* ───────── Medidas de riesgo ───────── */
  const MEAS = [
    ['CVaR', 'CVaR — valor en riesgo condicional'], ['VaR', 'VaR — valor en riesgo'],
    ['SW', 'SWₐ — Wang espectral'], ['Wang', 'Wₐ — medida de Wang (distorsión)'],
    ['SDPT', 'SDPTₐ — DPT espectral'], ['DPT', 'DPTₐ — distorsión potencial'],
    ['SPow', 'Espectral con g(t) = tᵃ  (ρ = 2∫μ·CVaR dμ ⇒ a = 2)'],
    ['WCVaR', 'WCVaR — CVaR ponderado (p. ej. 0,5CVaR80 + 0,5CVaR90)'],
    ['Expectil', '𝔈μ — expectil'], ['Entropica', 'ℰμ — medida entrópica'], ['SigmaE', 'ρσ = σ + 𝔼 (desviación típica)'],
    ['GDist', 'Distorsión con g(t) escrita a mano  (ρ = ∫ VaR₁₋ₜ·g′(t) dt)'], ['GSpec', 'Espectral con g(t) escrita a mano  (ρ = ∫ CVaR₁₋ₜ·g′(t) dt)']
  ];
  const usesG = t => t === 'GDist' || t === 'GSpec';
  function gSpec(t, txt) {
    const g = T.compileExpr(txt, ['t']);
    const chk = [0, 0.25, 0.5, 0.75, 1].map(u => g(u));
    if (!(Math.abs(chk[0]) < 1e-9 && Math.abs(chk[4] - 1) < 1e-9)) throw new Error(`g(t) debe cumplir g(0) = 0 y g(1) = 1 (da g(0) = ${T.fmt(chk[0], 6)}, g(1) = ${T.fmt(chk[4], 6)}).`);
    for (let k = 1; k < 5; k++) if (!(chk[k] >= chk[k - 1] - 1e-12)) throw new Error('g(t) debe ser creciente en [0, 1].');
    return { type: t, g, gtxt: txt };
  }
  const usesLvl = t => t === 'VaR' || t === 'CVaR', usesA = t => ['SW', 'Wang', 'SDPT', 'DPT', 'SPow'].includes(t), usesMu = t => t === 'Expectil' || t === 'Entropica';
  function measFields(p, def, label) {
    def = Object.assign({ type: 'CVaR', lvl: '95', a: '1', mu: '0,3' }, def || {});
    return [
      { id: p + 'rho', type: 'sel', label: label || 'Medida de riesgo ρ', def: def.type, opts: MEAS, wide: true },
      { id: p + 'lvl', type: 'num', label: 'Nivel de confianza 1 − μ (%)', def: def.lvl, show: v => usesLvl(v[p + 'rho']), help: '95 ⇒ μ = 0,05' },
      { id: p + 'a', type: 'num', label: 'Parámetro a', def: def.a, show: v => usesA(v[p + 'rho']), help: 'SW₁ ⇒ a = 1' },
      { id: p + 'mu', type: 'num', label: 'Parámetro μ', def: def.mu, show: v => usesMu(v[p + 'rho']), help: 'Expectil: 0 < μ ≤ 1/2 (𝔈₀,₃ ⇒ 0,3)' },
      { id: p + 'g', type: 'text', label: 'g(t)', def: def.g || '1-(1-t)^6', show: v => usesG(v[p + 'rho']), wide: true, help: 'Variable t. Admite ^, exp, log, sqrt, Phi, PhiInv, e, pi. Ej.: 1-(1-t)^6 · Phi(PhiInv(t)+1) · log(3t+1)/log(4) · t^0,25 · (1-exp(-t))/(1-1/e)' },
      { id: p + 'wl', type: 'text', label: 'Niveles de confianza (%)', def: def.wl || '80; 90', show: v => v[p + 'rho'] === 'WCVaR', help: 'Separados por «;»' },
      { id: p + 'wk', type: 'text', label: 'Pesos kᵢ', def: def.wk || '0,5; 0,5', show: v => v[p + 'rho'] === 'WCVaR', help: 'Deben sumar 1' }
    ];
  }
  function specOf(t, par, what) {
    if (usesLvl(t)) {
      let l = par; if (!(l > 0)) throw new Error(`Nivel de confianza no válido en ${what || 'la medida'}.`);
      if (l >= 1) l = l / 100;
      if (!(l > 0 && l < 1)) throw new Error(`El nivel de confianza debe estar entre 0 y 100 %.`);
      return { type: t, mu: Math.round((1 - l) * 1e12) / 1e12 };
    }
    if (usesA(t)) { if (!isFinite(par)) throw new Error('Falta el parámetro a.'); if (t !== 'SW' && t !== 'Wang' && !(par > 0)) throw new Error('El parámetro a debe ser positivo.'); return { type: t, a: par }; }
    if (t === 'Expectil') { if (!(par > 0 && par <= 0.5)) throw new Error('El expectil 𝔈μ requiere 0 < μ ≤ 1/2.'); return { type: t, mu: par }; }
    if (t === 'Entropica') { if (!(par > 0)) throw new Error('La medida entrópica requiere μ > 0.'); return { type: t, mu: par }; }
    return { type: t };
  }
  function buildMeas(V, p) {
    const t = V.s(p + 'rho');
    if (t === 'WCVaR') {
      const ls = V.list(p + 'wl'), ks = V.list(p + 'wk');
      if (ls.length !== ks.length || !ls.length) throw new Error('El WCVaR necesita tantos pesos como niveles.');
      if (Math.abs(ks.reduce((a, b) => a + b, 0) - 1) > 1e-6) throw new Error('Los pesos del WCVaR deben sumar 1.');
      return { type: t, mus: ls.map(l => specOf('CVaR', l).mu), ks };
    }
    if (usesG(t)) return gSpec(t, V.s(p + 'g'));
    const par = usesLvl(t) ? V.n(p + 'lvl') : usesA(t) ? V.n(p + 'a') : usesMu(t) ? V.n(p + 'mu') : NaN;
    return specOf(t, par);
  }
  const rn = (sp, arg) => T.riskName(sp, arg);

  /* Explicación del riesgo de la N(0,1) (ec. 44–48) */
  let MC01 = null; const MCC = {};
  function mc01(sp) {   // estimación por simulación (100.000 normales, semilla fija), para citarla junto a la integral numérica
    const k = JSON.stringify(sp, (kk, v) => typeof v === 'function' ? undefined : v);
    if (MCC[k] !== undefined) return MCC[k];
    if (!MC01) { const g = T.rng(20240601), n = 100000, xs = new Array(n); for (let i = 0; i < n; i++) xs[i] = g.norm(); MC01 = T.makeDisc(xs, new Array(n).fill(1)); }
    let v; try { v = T.risk(MC01, sp); } catch (e) { v = NaN; }
    return (MCC[k] = v);
  }
  const numTxt = sp => { const v = mc01(sp); return isFinite(v) ? `(integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo el integrando en cada punto y sumo por trapecios; por simulación de Monte Carlo, con 100.000 normales, se obtiene ≈ ${f(v, 4)}, igual salvo el error de simulación)` : '(integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo el integrando en cada punto y sumo por trapecios)'; };
  function std01Explain(sp) {
    const r = T.rhoStd(sp), L = sp.mu !== undefined ? T.fmtPctLevel(1 - sp.mu) : '';
    switch (sp.type) {
      case 'VaR': return `VaR<sub>${L}</sub>(−ỹ) = Φ<sup>−1</sup>(${f(1 - sp.mu)}) = ${vv(r)}`;
      case 'CVaR': { const z = T.PhiInv(sp.mu); return `CVaR<sub>${L}</sub>(−ỹ) = φ(Φ<sup>−1</sup>(μ))/μ; aquí μ = ${f(sp.mu)} y Φ<sup>−1</sup>(${f(sp.mu)}) = ${f(z)}, así que φ(${f(z)})/${f(sp.mu)} = ${f(T.phi(z))}/${f(sp.mu)} = ${vv(r)}`; }
      case 'Wang': return `W<sub>${f(sp.a)}</sub>(−ỹ) = a = ${vv(r)}, porque la distorsión de Wang convierte la N(0,1) en una N(a; 1)`;
      case 'SW': return `SW<sub>${f(sp.a)}</sub>(−ỹ) = ∫₀¹ CVaR<sub>1−t</sub>(−ỹ)·exp(−aΦ<sup>−1</sup>(t) − a²/2) dt = ${vv(r)} ${numTxt(sp)}`;
      case 'SDPT': return `SDPT<sub>${f(sp.a)}</sub>(−ỹ) = ∫₀¹ CVaR<sub>1−t</sub>(−ỹ)·a(1 − t)<sup>a−1</sup> dt = ${vv(r)} ${numTxt(sp)}`;
      case 'DPT': return `DPT<sub>${f(sp.a)}</sub>(−ỹ) = ∫₀¹ VaR<sub>1−t</sub>(−ỹ)·a(1 − t)<sup>a−1</sup> dt = ${vv(r)} ${numTxt(sp)}`;
      case 'SPow': return `ρ(−ỹ) = ${Math.abs(sp.a - 2) < 1e-12 ? '2∫₀¹ μ·CVaR<sub>1−μ</sub>(−ỹ) dμ' : `∫₀¹ CVaR<sub>1−t</sub>(−ỹ)·a t<sup>a−1</sup> dt`} = ${vv(r)}${Math.abs(sp.a - 2) < 1e-12 ? ' = 1/√π' : ' ' + numTxt(sp)}`;
      case 'Expectil': { const z = r, c = (1 - 2 * sp.mu) / sp.mu; return `𝔈<sub>${f(sp.mu)}</sub>(−ỹ) es la solución de z = ((1 − 2μ)/μ)·(φ(z) − z(1 − Φ(z))) = ${f(c)}·(φ(z) − z(1 − Φ(z))). La resuelvo en la hoja de cálculo con «Buscar objetivo» (en una celda z, en otra z − ${f(c)}·(φ(z) − z(1 − Φ(z))) con φ(z) = =DISTR.NORM.ESTAND.N(z;FALSO) y Φ(z) = =DISTR.NORM.ESTAND.N(z;VERDADERO), y cambio z hasta que la diferencia es 0): z = ${vv(z)}`; }
      case 'Entropica': return `ℰ<sub>μ</sub>(−ỹ) = (1/μ)·log 𝔼(e<sup>μỹ</sup>) = μ/2 = ${vv(r)}`;
      case 'SigmaE': return `ρ<sub>σ</sub>(−ỹ) = 𝔼(ỹ) + σ(ỹ) = 1`;
      case 'GDist': return `ρ<sub>g</sub>(−ỹ) = ∫₀¹ VaR<sub>1−t</sub>(−ỹ)·g′(t) dt = ∫₀¹ Φ<sup>−1</sup>(1 − t)·g′(t) dt ⇒ ${vv(r)} ${numTxt(sp)}`;
      case 'GSpec': return `ρ<sup>esp</sup><sub>g</sub>(−ỹ) = ∫₀¹ CVaR<sub>1−t</sub>(−ỹ)·g′(t) dt = ∫₀¹ (φ(Φ<sup>−1</sup>(t))/t)·g′(t) dt ⇒ ${vv(r)} ${numTxt(sp)}`;
      case 'WCVaR': return `WCVaR(−ỹ) = ${T.wcvarDef(sp, '−ỹ')} = Σ kᵢ·φ(Φ<sup>−1</sup>(μᵢ))/μᵢ = ${sp.mus.map((m, i) => `${f(sp.ks[i])} × ${f(T.rhoStd({ type: 'CVaR', mu: m }))}`).join(' + ')} = ${vv(r)}`;
    }
    return '';
  }
  /* Explicación general del cálculo de ρ(−y) para una distribución D */
  function genExplain(sp, D, val, kind) {
    const nm = rn(sp);
    if (sp.type === 'VaR') return `${nm} = percentil ${T.fmtPctLevel(1 - sp.mu)} de y = F<sup>−1</sup>(${f(1 - sp.mu)}) = ${vv(val)} (ec. 31${kind === 'discreta' || kind === 'compuesta' || kind === 'otra' ? `; lo busco en la tabla de la distribución acumulada: es el primer valor x con F(x) ≥ ${f(1 - sp.mu)}` : ''})`;
    if (sp.type === 'CVaR') {
      if (kind === 'lognormal') { const z = T.PhiInv(1 - sp.mu), sg = D.sg ?? Math.sqrt(Math.log(1 + D.var / (D.mean * D.mean))); return `${nm} = (e<sup>m+s²/2</sup>/μ)·[1 − Φ(Φ<sup>−1</sup>(1 − μ) − s)] (ec. 49). Con e<sup>m+s²/2</sup> = 𝔼(y) = ${f(D.mean)}, μ = ${f(sp.mu)}, Φ<sup>−1</sup>(${f(1 - sp.mu)}) = ${f(z)} y s = ${f(sg)}: (${f(D.mean)}/${f(sp.mu)})·[1 − Φ(${f(z)} − ${f(sg)})] = ${f(D.mean / sp.mu)} × [1 − Φ(${f(z - sg)})] = ${f(D.mean / sp.mu)} × ${f(1 - T.Phi(z - sg))} = ${vv(val)}`; }
      const va = D.VaR(sp.mu);
      return `${nm} = VaR + 𝔼((y − VaR)<sup>+</sup>)/μ = ${f(va)} + ${f(D.SL(va))}/${f(sp.mu)} = ${vv(val)} (media de y en el ${T.fmtPctLevel(sp.mu)} de peores casos: busco el VaR como el percentil ${T.fmtPctLevel(1 - sp.mu)} en la tabla de la distribución acumulada y sumo (y − VaR)·IP(y) sobre los valores que lo superan)`;
    }
    if (sp.type === 'Expectil') return `${nm} = z, solución de z = 𝔼(y) + ((1 − 2μ)/μ)·𝔼((y − z)<sup>+</sup>) (ec. 43) ⇒ ${vv(val)} (la resuelvo en la hoja de cálculo con «Buscar objetivo»: cambio z hasta que las dos partes de la igualdad coinciden)`;
    if (sp.type === 'Wang' && kind === 'lognormal') return `${nm} = e<sup>m + as + s²/2</sup> = ${vv(val)}`;
    if (sp.type === 'Wang') return `${nm} = ∫₀¹ VaR<sub>1−t</sub>(−y) g′(t) dt con g(t) = Φ(Φ<sup>−1</sup>(t) + a) (ec. 35) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'DPT') return `${nm} = ∫₀¹ VaR<sub>1−t</sub>(−y)·a(1 − t)<sup>a−1</sup> dt (ec. 35) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'SW') return `${nm} = ∫₀¹ CVaR<sub>1−t</sub>(−y)·g′<sub>a</sub>(t) dt, g′<sub>a</sub>(t) = exp(−aΦ<sup>−1</sup>(t) − a²/2) (ec. 40, 36) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'SDPT') return `${nm} = ∫₀¹ CVaR<sub>1−t</sub>(−y)·a(1 − t)<sup>a−1</sup> dt (ec. 40) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'SPow') return `${nm} = ∫₀¹ CVaR<sub>1−t</sub>(−y)·a t<sup>a−1</sup> dt = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'Entropica') return `${nm} = (1/μ)·log 𝔼(e<sup>μy</sup>) = ${vv(val)}${D.heavy ? ' (¡cola pesada! en teoría es +∞)' : ''}`;
    if (sp.type === 'WCVaR') return `${nm} = ${T.wcvarDef(sp)} = ${sp.mus.map((m, i) => `${f(sp.ks[i])} × ${f(D.CVaR(m))}`).join(' + ')} = ${vv(val)} (ec. 34)`;
    if (sp.type === 'SigmaE') return `${nm} = σ(y) + 𝔼(y) = ${f(D.sd)} + ${f(D.mean)} = ${vv(val)}`;
    if (sp.type === 'GDist') return `${nm} = ∫₀¹ VaR<sub>1−t</sub>(−y)·g′(t) dt (medida de distorsión) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    if (sp.type === 'GSpec') return `${nm} = ∫₀¹ CVaR<sub>1−t</sub>(−y)·g′(t) dt (medida espectral) = ${vv(val)} (integral numérica: en la hoja de cálculo pongo una rejilla fina de t, calculo en cada punto el cuantil de y y el peso, y sumo por trapecios)`;
    return `${nm} = ${vv(val)}`;
  }

  /* ───────── Origen de la siniestralidad y (temas 4 y 5) ───────── */
  const SRC_LAB = { cartera: 'Cartera de pólizas (tabla) → normal', cont: 'Distribución continua (normal, log-normal…)', compuesta: 'Compuesta: frecuencia × severidad', discreta: 'Discreta (valores y probabilidades)', qfun: 'Dada por su VaR₁₋μ(−y) como fórmula de μ (y de un factor X)' };
  function srcFields(p, kinds, def, over) {
    over = over || {};
    const out = [{ id: p + 'src', type: 'sel', label: 'Siniestralidad y', def: def || kinds[0], opts: kinds.map(k => [k, SRC_LAB[k]]), wide: true }];
    const is = k => v => v[p + 'src'] === k;
    if (kinds.includes('cartera')) out.push(...withShow([
      { id: p + 'cart', type: 'rows', label: 'Pólizas independientes (la columna «Riesgo» del enunciado no se usa aquí)', cols: [{ id: 'n', label: 'Nº pólizas' }, { id: 'E', label: 'Coste esperado' }, { id: 's', label: 'Desviación' }], def: over.cart || [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }] }
    ], is('cartera')));
    if (kinds.includes('cont')) out.push(...withShow(famFields(p + 'c_', CF, CF_ALL, over.contFam || 'normal', over), is('cont')));
    if (kinds.includes('compuesta')) out.push(...withShow([
      ...famFields(p + 'N_', FR, Object.keys(FR), 'binneg', over, 'Frecuencia N'),
      ...famFields(p + 'S_', CF, CF_POS.concat(['mixtura', 'constante', 'discreta']), 'lognormal', over, 'Severidad S'),
      { id: p + 'd', type: 'num', label: 'Franquicia por siniestro d', def: '', ph: 'sin franquicia' },
      { id: p + 'L', type: 'num', label: 'Indemnización máx. por siniestro', def: '', ph: 'sin límite' },
      { id: p + 'F', type: 'num', label: 'Indemnización máx. anual (agregada)', def: '', ph: 'sin límite' }
    ], is('compuesta')));
    if (kinds.includes('discreta')) out.push(...withShow(DF.discreta.fields(p + 'y'), is('discreta')));
    if (kinds.includes('qfun')) out.push(...withShow([
      { id: p + 'qf', type: 'text', label: 'VaR₁₋μ(−y) = (fórmula en mu y, si hay factor, X)', def: over.qf || '1 - mu + (2 - mu)X', wide: true, help: 'Escribe mu para μ. Ej.: 1-mu+(2-mu)X · -100log(mu) (exponencial) · 200(mu^(-1/3)-1) (Pareto)' },
      { id: p + 'qX', type: 'num', label: 'Valor del factor X', def: over.qX || '', ph: 'vacío ⇒ resultado en función de X' }
    ], is('qfun')));
    return out;
  }
  function buildSrc(V, p) {
    const k = V.s(p + 'src');
    if (k === 'cartera') {
      const rows = V.rows(p + 'cart');
      if (!rows.length) throw new Error('La tabla de pólizas está vacía.');
      let m = 0, v2 = 0;
      for (const r of rows) { if (!(r.n > 0) || !(r.s >= 0)) throw new Error('Revisa la tabla: nº de pólizas y desviaciones deben ser positivos.'); m += r.n * r.E; v2 += r.n * r.s * r.s; }
      const s = Math.sqrt(v2);
      const D = T.normal(m, s);
      const ex = `Por la teoría del riesgo individual (ec. 61) y el Teorema Central del Límite, la siniestralidad de la cartera es normal:` +
        UI.eq(`𝔼(y) = Σ n<sub>i</sub>·𝔼(y<sub>i</sub>) = ${rows.map(r => `${f(r.n)}·${f(r.E)}`).join(' + ')} = ${vv(m)}<br>σ²(y) = Σ n<sub>i</sub>·σ²(y<sub>i</sub>) = ${rows.map(r => `${f(r.n)}·${f(r.s)}²`).join(' + ')} = ${f(v2)} ⇒ σ(y) = ${vv(s)}`) +
        `Por tanto y ∼ N(${f(m)}; ${f(s)}). `;
      return { D, ex, normal: true, m, s, kind: 'normal' };
    }
    if (k === 'cont') {
      const b = buildFam(V, p + 'c_', CF);
      return { D: b.D, ex: b.ex, normal: b.fam === 'normal', m: b.D.mean, s: b.D.sd, kind: b.fam };
    }
    if (k === 'compuesta') {
      const N = buildFam(V, p + 'N_', FR), S = buildFam(V, p + 'S_', CF);
      const d = V.nOpt(p + 'd') || 0, L = V.nOpt(p + 'L'), F = V.nOpt(p + 'F');
      const r = T.compound({ freq: N.D, sev: S.D, d, L, F });
      let ex = `Frecuencia: ${N.ex}<br>Severidad: ${S.ex}`;
      if (d || L !== null || F !== null) ex += `<br>Modificaciones: ${d ? 'franquicia por siniestro ' + f(d) + '; ' : ''}${L !== null ? 'indemnización máxima por siniestro ' + f(L) + '; ' : ''}${F !== null ? 'indemnización máxima anual ' + f(F) : ''}.`;
      ex += `<br>Distribución de y por discretización de la severidad (paso h = ${f(r.h, 4)}) y composición exacta (equivalente al método de Panjer, ec. 65): 𝔼(y) = ${f(r.dist.mean)}, σ(y) = ${f(r.dist.sd)}.`;
      return { D: r.dist, ex, normal: false, m: r.dist.mean, s: r.dist.sd, kind: 'compuesta' };
    }
    if (k === 'qfun') {
      const txt = V.s(p + 'qf'), hasX = /X/.test(txt), Xv = V.nOpt(p + 'qX');
      const Q = T.compileExpr(txt, ['mu', 'X']);
      const mk = X => T.fromQuantile(mu => Q(mu, X));
      const X0 = hasX ? (Xv === null ? 0 : Xv) : 0, D = mk(X0);
      const ex = `Nos dan directamente la función VaR: VaR<sub>1−μ</sub>(−y${hasX ? '|X' : ''}) = ${T.prettyF(txt)}${hasX && Xv !== null ? `, con X = ${f(Xv)}` : ''}. Como VaR<sub>1−μ</sub>(−y) es el cuantil 1 − μ de y, todas las medidas de distorsión se obtienen integrando esta función: ρ<sub>g</sub>(−y) = ∫₀¹ VaR<sub>1−μ</sub>(−y)·g′(μ) dμ; en particular 𝔼(y) = ∫₀¹ VaR<sub>1−μ</sub>(−y) dμ.` + (hasX && Xv === null ? ' Como no se fija X, el resultado se da en función de X (abajo, con X = 0 en las tablas).' : '');
      return { D, ex, normal: false, m: D.mean, s: D.sd, kind: 'qfun', qtxt: T.prettyF(txt), hasX, Xfree: hasX && Xv === null, mk, X0 };
    }
    if (k === 'discreta') { const b = DF.discreta.build(V, p + 'y'); return { D: b.D, ex: b.ex, normal: false, m: b.D.mean, s: b.D.sd, kind: 'discreta' }; }
    throw new Error('Origen de y no reconocido.');
  }

  /* ───────── Reaseguro: prueba de la comonotonía a partir de la expresión del tratado ───────── */
  // yc, yr: tratados lineales a trozos (y_c cedido, y_r = y − y_c); dada: 'c' o 'r' (lo que da el enunciado)
  /* Función de Excel que da F⁻¹(p) para una familia (o null si no hay una directa) */
  function xlInv(fam, D, p) {
    const x = v => f(v).replace(/−/g, '-'), P = typeof p === 'number' ? x(p) : p;
    return ({ normal: () => `=DISTR.NORM.INV(${P};${x(D.mean)};${x(D.sd)})`, lognormal: () => `=DISTR.LOGNORM.INV(${P};${x(D.mu)};${x(D.sg)})`, gamma: () => `=INV.GAMMA(${P};${x(D.al)};${x(D.be)})`, exponencial: () => `=INV.GAMMA(${P};1;${x(D.mean)})`, weibull: () => null }[fam] || (() => null))();
  }
  /* 𝔼((S − d)⁺) con la fórmula cerrada de la familia (o null) */
  function slFam(fam, D, d) {
    if (fam === 'gamma') return `αβ[1 − F<sub>α+1</sub>(d)] − d[1 − F<sub>α</sub>(d)] = ${f(D.mean)} × ${f(1 - T.gammaD(D.al + 1, D.be).cdf(d), 8)} − ${f(d)} × ${f(1 - D.cdf(d), 8)} (F<sub>α</sub> = Gamma(${f(D.al)}; ${f(D.be)}), F<sub>α+1</sub> = Gamma(${f(D.al + 1)}; ${f(D.be)}), que calculo con =DISTR.GAMMA.N(d;α;β;VERDADERO))`;
    if (fam === 'lognormal') { const a = (Math.log(d) - D.mu - D.sg * D.sg) / D.sg, b = (Math.log(d) - D.mu) / D.sg; return `𝔼(S)[1 − Φ((log d − m − s²)/s)] − d[1 − Φ((log d − m)/s)] = ${f(D.mean)} × [1 − Φ(${f(a, 6)})] − ${f(d)} × [1 − Φ(${f(b, 6)})] = ${f(D.mean)} × ${f(1 - T.Phi(a), 8)} − ${f(d)} × ${f(1 - T.Phi(b), 8)}`; }
    if (fam === 'normal') { const z = (d - D.mean) / D.sd; return `σφ((d − 𝔼)/σ) + (𝔼 − d)(1 − Φ((d − 𝔼)/σ)) = ${f(D.sd)}·φ(${f(z, 6)}) + (${f(D.mean - d)})·[1 − Φ(${f(z, 6)})]`; }
    if (fam === 'exponencial') return `β·e<sup>−d/β</sup> = ${f(D.mean)} × e<sup>−${f(d)}/${f(D.mean)}</sup>`;
    return null;
  }
  /* Una línea que justifica la aditividad comonótona a partir de las pendientes del tratado */
  function comonoLine(yc, sp) {
    const sl = T.plSlopes(yc), tr = x => `${x.from > 0 ? f(x.from) + ' ≤ ' : ''}y${isFinite(x.to) ? ' < ' + f(x.to) : ''}`;
    const ok = sl.every(x => x.slope >= -1e-12 && x.slope <= 1 + 1e-12);
    const one = sl.length === 1;
    return `Las pendientes de y<sub>c</sub> son ${sl.map(x => `${f(x.slope)}${one ? '' : ` (${tr(x)})`}`).join(' y ')}, y las del retenido y<sub>r</sub> = y − y<sub>c</sub> son ${sl.map(x => f(1 - x.slope)).join(' y ')}. ${ok ? `Todas están en [0, 1], así que y, y<sub>c</sub> e y<sub>r</sub> son comonótonos (funciones no decrecientes de y) y ${rn(sp)}, que es comonótona aditiva y homogénea, se reparte entre sus partes:` : 'Alguna está fuera de [0, 1]: no son comonótonos y no se puede sumar el riesgo por partes.'}`;
  }
  /* y* con y_c(y*) = objetivo: se busca el tramo (y_c es lineal a trozos) y se despeja con su pendiente y ordenada */
  function invTreaty(yc, target) {
    const sl = T.plSlopes(yc), g = x => T.plEval(yc, x);
    const tr = x => `${x.from > 0 ? f(x.from) + ' ≤ ' : ''}y${isFinite(x.to) ? ' < ' + f(x.to) : ''}`;
    const kinks = sl.filter(x => x.from > 0).map(x => `y<sub>c</sub>(${f(x.from)}) = ${f(g(x.from))}`);
    for (const x of sl) {
      const v0 = g(x.from), v1 = isFinite(x.to) ? g(x.to) : (x.slope > 0 ? Infinity : v0);
      if (x.slope > 1e-15 && target >= v0 - 1e-9 && target <= v1 + 1e-9) {
        const b = v0 - x.slope * x.from, y = (target - b) / x.slope;
        const txt = `${kinks.length ? `Evaluando y<sub>c</sub> en los cambios de pendiente, ${kinks.join(', ')}, el valor ${f(target)} cae en el tramo ${tr(x)}. ` : ''}Ahí y<sub>c</sub> = ${f(x.slope)}y ${b < 0 ? '− ' + f(-b) : '+ ' + f(b)}, así que` +
          UI.eq(`${f(x.slope)}·y* ${b < 0 ? '− ' + f(-b) : '+ ' + f(b)} = ${f(target)} ⇒ y* = (${f(target)} ${b < 0 ? '+ ' + f(-b) : '− ' + f(b)})/${f(x.slope)} = ${vv(y)}`);
        return { y, txt };
      }
    }
    return { y: Infinity, txt: `y<sub>c</sub> nunca llega a ${f(target)} (en el último tramo es constante), así que la reaseguradora no puede perder: y* = +∞.` };
  }
  /* Umbrales escritos en función de la media: (y − 1,05𝔼(y))+, (y − 105 %·E)+, (y − E(y))+ → número */
  function subE(str, m) {
    let used = null;
    const out = String(str).replace(/(\(\s*y\s*[−–-]\s*)([\d.,]*\s*%?)\s*[·*×]?\s*(?:I?E|𝔼|IE)\s*(?:\(\s*y\s*\))?(\s*\))/g, (all, a, c, b) => {
      let k = c.trim() === '' ? 1 : T.parseNum(c.replace('%', '')); if (/%/.test(c) || k > 5) k /= 100;
      const U = k * m; used = { k, U }; return a + T.fmt(U).replace(/\s/g, '') + b;
    });
    return { s: out, used };
  }
  function comonoAns(yc, yr, dada) {
    const sl = T.plSlopes(yc), ok = sl.every(x => x.slope >= -1e-12 && x.slope <= 1 + 1e-12), c0 = T.plEval(yc, 0);
    const tr = x => !(x.from > 0) && !isFinite(x.to) ? 'para todo y ≥ 0' : `${isFinite(x.from) && x.from > 0 ? f(x.from) + ' ≤ ' : ''}y${isFinite(x.to) ? ' < ' + f(x.to) : ''}`;
    const kinks = [...new Set(yc.layers.map(l => l.U))].sort((a, b) => a - b);
    const bad = sl.filter(x => !(x.slope >= -1e-12 && x.slope <= 1 + 1e-12));
    let h = `Los requerimientos habituales son que riesgo cedido y retenido sean no negativos y que y, y<sub>c</sub> e y<sub>r</sub> sean comonótonos, es decir, que y<sub>c</sub> e y<sub>r</sub> sean funciones no decrecientes de y (si la siniestralidad aumenta, no disminuye lo que paga ninguna de las dos partes). Como y<sub>r</sub> = y − y<sub>c</sub>, basta comprobar que en cada tramo la pendiente de y<sub>c</sub> está entre 0 y 1 (entonces la de y<sub>r</sub>, que es 1 menos la anterior, también).<br>`;
    h += `${dada === 'r' ? `A partir de y<sub>r</sub> = ${T.treatyToString(yr)}, el cedido es y<sub>c</sub> = y − y<sub>r</sub> = ${T.treatyToString(yc)}.` : `El cedido es y<sub>c</sub> = ${T.treatyToString(yc)} y el retenido y<sub>r</sub> = y − y<sub>c</sub> = ${T.treatyToString(yr)}.`} ${kinks.length ? `Las funciones (y − U)<sup>+</sup> cambian de pendiente en ${kinks.map(u => 'y = ' + f(u)).join(', ')}, así que hay ${sl.length} tramos` : 'No hay ningún (y − U)<sup>+</sup>: una sola pendiente'}. Derivando en cada tramo:`;
    h += UI.eq(sl.map(x => `${tr(x)}: &nbsp; y<sub>c</sub>′ = ${f(x.slope)}, &nbsp; y<sub>r</sub>′ = 1 − ${f(x.slope)} = ${f(1 - x.slope)} &nbsp; ${x.slope >= -1e-12 && x.slope <= 1 + 1e-12 ? '∈ [0, 1] ✓' : '∉ [0, 1] ✗'}`).join('<br>'));
    h += ok ? `Todas las pendientes están en [0, 1] y y<sub>c</sub>(0) = ${f(c0)}${Math.abs(c0) < 1e-12 ? '' : ' (revisa la constante)'}, luego 0 ≤ y<sub>c</sub> ≤ y (y también 0 ≤ y<sub>r</sub> ≤ y); además y<sub>c</sub> e y<sub>r</sub> son funciones no decrecientes de y. Por tanto riesgo retenido, riesgo cedido y riesgo global son comonótonos: se cumplen los requerimientos habituales.`
      : `En ${bad.map(tr).join(' y ')} la pendiente de y<sub>c</sub> sale de [0, 1], así que ${bad.some(x => x.slope < 0) ? 'y<sub>c</sub> decrece' : 'y<sub>r</sub> decrece'} en ese tramo: <b>no son comonótonos</b> y el tratado no cumple los requerimientos habituales (habría riesgo moral).`;
    return { html: h, ok, sl };
  }

  /* ───────── Reaseguro: explicación de capas ───────── */
  function slFormula(src, U) {
    const D = src.D;
    if (src.normal) {
      const z = (U - src.m) / src.s;
      if (Math.abs(U - src.m) <= 1e-9 * Math.max(1, Math.abs(src.m))) return `La prioridad es justo la media, U = 𝔼(y) = ${f(src.m)}: la reaseguradora paga todo lo que la siniestralidad supere a lo esperado. Entonces (U − m)/s = 0 y la fórmula se simplifica: 𝔼((y − ${f(U)})<sup>+</sup>) = s·φ(0) = s/√(2π) = ${f(src.s)}/√(2π) = ${vv(D.SL(U))}`;
      return `𝔼((y − ${f(U)})<sup>+</sup>) = s·φ((U − m)/s) + (m − U)(1 − Φ((U − m)/s)) = ${f(src.s)}·φ(${f(z, 6)}) + (${f(src.m - U)})·${f(T.Phi(-z), 8)} = ${vv(D.SL(U))}`;
    }
    return `𝔼((y − ${f(U)})<sup>+</sup>) = ${vv(D.SL(U))}`;
  }
  function layerFormula(src, sp, U, val, rhoGiven) {
    if (src.normal && sp.type === 'CVaR') {
      const va = src.D.VaR(sp.mu), lv = T.fmtPctLevel(1 - sp.mu), cv = rhoGiven ?? T.risk(src.D, sp), vaT = src.m !== undefined ? `VaR<sub>${lv}</sub>(−y) = m + s·Φ<sup>−1</sup>(${f(1 - sp.mu)}) = ${f(src.m)} + ${f(src.s)} × ${f(T.PhiInv(1 - sp.mu))} = ${f(va)}` : `VaR<sub>${lv}</sub>(−y) = ${f(va)}`;
      if (va >= U) return `Como ${vaT} ≥ ${f(U)}, en el ${T.fmtPctLevel(sp.mu)} de peores casos (y − ${f(U)})<sup>+</sup> = y − ${f(U)}, luego CVaR<sub>${lv}</sub>(−(y − ${f(U)})<sup>+</sup>) = CVaR<sub>${lv}</sub>(−y) − ${f(U)} = ${f(cv)} − ${f(U)} = ${vv(val)}`;
      return `Como ${vaT} < ${f(U)}, CVaR<sub>${lv}</sub>(−(y − ${f(U)})<sup>+</sup>) = 𝔼((y − ${f(U)})<sup>+</sup>)/μ = ${f(src.D.SL(U))}/${f(sp.mu)} = ${vv(val)}`;
    }
    if (src.normal && T.translationInvariant(sp) && sp.type !== 'Entropica') {
      const z = (U - src.m) / src.s, Zp = val / src.s;
      const nm = rn(sp, '−(y − ' + f(U) + ')<sup>+</sup>');
      if (Math.abs(z) < 1e-12) return `Como la prioridad es la media, (y − ${f(U)})<sup>+</sup> = (m + sZ − m)<sup>+</sup> = s·Z<sup>+</sup> con Z ∼ N(0,1), y la medida es homogénea: ${nm} = s·${rn(sp, '−Z<sup>+</sup>')} = ${f(src.s)} × ${f(Zp, 8)} = ${vv(val)} (${rn(sp, '−Z<sup>+</sup>')} lo calculo aplicando la medida a Z<sup>+</sup> = max(Z, 0), cuyos cuantiles son max(Φ<sup>−1</sup>(p), 0): ${sp.type === 'VaR' || sp.type === 'CVaR' ? 'fórmula de la normal truncada en 0' : 'integral numérica en la hoja de cálculo, sobre una rejilla fina de t'})`;
      return `Con y = m + sZ, (y − ${f(U)})<sup>+</sup> = s·(Z − z)<sup>+</sup> con z = (U − m)/s = ${f(z, 6)}; por homogeneidad, ${nm} = s·${rn(sp, '−(Z − z)<sup>+</sup>')} = ${f(src.s)} × ${f(Zp, 8)} = ${vv(val)} (${rn(sp, '−(Z − z)<sup>+</sup>')} lo calculo aplicando la medida a (Z − z)<sup>+</sup>, cuyos cuantiles son max(Φ<sup>−1</sup>(p) − z, 0)${sp.type === 'VaR' || sp.type === 'CVaR' ? '' : ': integral numérica en la hoja de cálculo, sobre una rejilla fina de t'})`;
    }
    return `${rn(sp, '−(y − ' + f(U) + ')<sup>+</sup>')} = ${vv(val)}`;
  }

  /* ───────── Credibilidad de Bühlmann (tema 10), compartida por varias herramientas ─────────
     o = {E, Ev, Ve, h, xb, sym ('N' o 'y'), target (descuento objetivo, opcional), quien} */
  function buhlmann(R, o) {
    const eq = UI.eq, ht = o.Ev / o.Ve, z = o.h / (o.h + ht), Eb = z * o.xb + (1 - z) * o.E, red = (o.E - Eb) / o.E, Y = o.sym || 'y', Pn = o.par || 'Λ';
    if (!(o.Ve > 0)) throw new Error('La varianza de medias es 0: todos los asegurados son iguales (no hay heterogeneidad) y la credibilidad no se aplica.');
    R.tile('h̃ = 1/I (Bühlmann)', ht).tile('Peso z de la muestra', z).tile(`𝔼 a posteriori (Bühlmann)`, Eb, { main: true }).tile(red >= 0 ? 'Reducción (Bühlmann)' : 'Recargo (Bühlmann)', Math.abs(red), { pct: 1, main: true });
    R.key('ht', ht).key('z', z).key('Eb', Eb).key('redB', red);
    R.step('Credibilidad de Bühlmann (ec. 114–116)', eq(`h̃ = 𝔼(σ²(${Y}|${Pn}))/σ²(𝔼(${Y}|${Pn})) = ${f(o.Ev)}/${f(o.Ve)} = ${vv(ht)}`) +
      eq(`z = h/(h + h̃) = ${f(o.h)}/(${f(o.h)} + ${f(ht)}) = ${vv(z)}; &nbsp; media muestral = ${vv(o.xb)}`) +
      eq(`𝔼 a posteriori = ${f(z)} × ${f(o.xb)} + ${f(1 - z)} × ${f(o.E)} = ${vv(Eb)} ⇒ ${red >= 0 ? 'reducción' : 'recargo'} = |${f(o.E)} − ${f(Eb)}|/${f(o.E)} = ${vv(Math.abs(red))}`));
    R.uses('buhl', 'redpp');
    const RR = o.noSec ? R : R.sec('Credibilidad de Bühlmann');
    RR.ans('Bühlmann: planteamiento.', `Bühlmann aproxima la esperanza a posteriori por una media ponderada de la experiencia del asegurado y la media de la cartera: 𝔼 a posteriori ≈ z·x̄ + (1 − z)·𝔼, con z = h/(h + h̃) y h̃ = media de varianzas / varianza de medias (el inverso del índice de mixtura).<br>` +
      `• Paso 1 (media a priori): 𝔼(${Y}) = ${vv(o.E)}.<br>• Paso 2 (media de varianzas): 𝔼(σ²(${Y}|${Pn})) = ${o.evTxt ? o.evTxt + ' = ' : ''}${vv(o.Ev)}.<br>• Paso 3 (varianza de medias): σ²(𝔼(${Y}|${Pn})) = ${vv(o.Ve)}.<br>• Paso 4: h̃ = ${f(o.Ev)}/${f(o.Ve)} = ${vv(ht)}.<br>• Paso 5: del asegurado hay h = ${f(o.h)} dato${o.h === 1 ? '' : 's'} con media muestral x̄ = ${vv(o.xb)}.`);
    RR.ans('Peso z de la muestra y 1 − z de la información poblacional.', `En función del número de datos h: z(h) = h/(h + h̃) = h/(h + ${f(ht)}) y 1 − z(h) = ${f(ht)}/(h + ${f(ht)}). Crece con h y tiende a 1: cuantos más datos propios, más pesan. Para este asegurado:` + eq(`z = ${f(o.h)}/(${f(o.h)} + ${f(ht)}) = ${vv(z)} &nbsp;&nbsp;&nbsp; 1 − z = ${vv(1 - z)}`) + `La experiencia del asegurado pesa un <b>${T.fmtPct(z)}</b> y la información de la cartera un <b>${T.fmtPct(1 - z)}</b>. ${z < 0.5 ? 'z es bajo: hay pocos datos o la cartera es bastante homogénea (h̃ grande), así que se confía sobre todo en la media de la cartera.' : 'z es alto: hay bastantes datos o la cartera es heterogénea (h̃ pequeño), así que la experiencia propia pesa mucho.'}`);
    RR.ans('Prima y porcentaje de reducción o recargo.', eq(`𝔼 a posteriori = z·x̄ + (1 − z)·𝔼 = ${f(z)} × ${f(o.xb)} + ${f(1 - z)} × ${f(o.E)} = ${vv(Eb)}`) + `Bajo el PPVE la prima es proporcional a la esperanza, así que el porcentaje de ${red >= 0 ? 'reducción' : 'recargo'} es` + eq(`${red >= 0 ? `(${f(o.E)} − ${f(Eb)})/${f(o.E)}` : `(${f(Eb)} − ${f(o.E)})/${f(o.E)}`} = ${vv(Math.abs(red))} ≈ ${T.fmtPct(Math.abs(red))}`) + (!isFinite(red) || !isFinite(z) ? '' : Math.abs(red) < 1e-12 ? `<b>Conclusión:</b> la prima no cambia, porque la media observada coincide con la esperada a priori.` : `<b>Conclusión:</b> se debe <b>${red > 0 ? 'reducir' : 'recargar'}</b> la prima un ${(Math.abs(red) * 100).toFixed(2).replace('.', ',')} %, porque la media observada (${f(o.xb)}) es ${red > 0 ? 'inferior' : 'superior'} a la esperada a priori (${f(o.E)})${z >= 0.5 ? `, y como z es alta (${f(z, 2)}) la experiencia propia pesa mucho` : `; como z es baja (${f(z, 2)}), la experiencia propia pesa poco y el ajuste es moderado`}.`));
    if (o.target !== null && o.target !== undefined) {
      const X = o.target >= 1 ? o.target / 100 : o.target, hx = ht * X / (1 - X), hn = Math.ceil(hx - 1e-9);
      R.tile(`Años sin siniestros para un descuento del ${T.fmtPct(X)}`, String(hn)); R.key('hTarget', hx).key('hYears', hn);
      R.sec('Años sin siniestros para un descuento').ans(`Años sin siniestros para un descuento del ${T.fmtPct(X)}.`, `Sin siniestros la media muestral es 0, y 𝔼 a posteriori = (1 − z)𝔼 = 𝔼/(Ih + 1). La reducción es z = hI/(hI + 1) ≥ ${f(X)} ⇔ h ≥ (1/I)(1/(1 − ${f(X)}) − 1) = ${f(ht)} × ${f(X / (1 - X))} = ${vv(hx)}. Habrán de transcurrir ${hn} años${Math.abs(hx - Math.round(hx)) > 1e-9 ? ` (con ${hn - 1} la reducción sería ligeramente menor)` : ''}.`);
    }
    return { ht, z, Eb, red };
  }
  return { xlInv, slFam, usesG, gSpec, subE, invTreaty, comonoLine, comonoAns, normP, buhlmann, CF, CF_ALL, CF_POS, DF, FR, MEAS, famFields, buildFam, withShow, measFields, buildMeas, specOf, usesLvl, usesA, usesMu, std01Explain, genExplain, srcFields, buildSrc, slFormula, layerFormula, rn };
})();
