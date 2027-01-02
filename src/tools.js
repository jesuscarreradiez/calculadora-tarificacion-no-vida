/* ════════════════════════════════════════════════════════════════
   TEMAS Y EJERCICIOS (temas 1–5 del resumen teórico)
   ════════════════════════════════════════════════════════════════ */
'use strict';
(function () {
  const T = TNV, f = T.fmt, eq = UI.eq, vv = UI.v;
  const pct = x => T.fmtPct(x);
  const rn = P.rn;
  const MK = t => ({ VaR: 'var31', CVaR: 'cvar33', WCVaR: 'wcvar34', Expectil: 'exp43', Wang: 'dist35', DPT: 'dist35', SW: 'spec40', SDPT: 'spec40', SPow: 'spec40' })[t];

  /* ═════════ TEMAS ═════════ */
  UI.tema({
    n: 1, short: 'Continuas', title: 'Distribuciones continuas', color: 'var(--t1)',
    desc: 'Normal, log-normal, Wald, gamma (exponencial, Erlang, χ²), beta, valores extremos (Gumbel, Fréchet, Weibull), Pareto, Pareto generalizada y t de Student. Sirven para la severidad o para el coste agregado.',
    formulas: [
      ['Normal', 'ỹ = (y − m)/s ∼ N(0,1); y = m + sỹ (ec. 2)'],
      ['Log-normal (6)', '𝔼(y) = e<sup>m+s²/2</sup>; σ²(y) = (e<sup>s²</sup> − 1)e<sup>2m+s²</sup>'],
      ['Log-normal (7)', 's² = log(σ²/𝔼² + 1); m = log 𝔼 − s²/2'],
      ['Gamma (12)', '𝔼 = αβ; σ² = αβ². Suma de gammas de igual β: Gamma(Σαᵢ, β)'],
      ['Exponencial', 'F(x) = 1 − e<sup>−x/β</sup>; se autorreplica en cola: (y − s)|y > s ∼ y'],
      ['Pareto (14–17)', 'F(x) = 1 − (β/(x+β))<sup>α</sup>; 𝔼 = β/(α−1); σ² = αβ²/((α−1)²(α−2)); (y − s)|y > s ∼ Pareto(α, β + s)'],
      ['Wald', '𝔼 = m; σ² = m³/β'],
      ['Beta (13)', '𝔼 = u/(u+v); σ² = uv/((u+v+1)(u+v)²)']
    ]
  });
  UI.tema({
    n: 2, short: 'Discretas', title: 'Distribuciones discretas', color: 'var(--t2)',
    desc: 'Modelos para la frecuencia N (número de siniestros): binomial, Poisson, binomial negativa y geométrica.',
    formulas: [
      ['Binomial (23)', 'IP(N = x) = C(n,x)pˣ(1−p)<sup>n−x</sup>; 𝔼 = np; σ² = np(1−p)'],
      ['Poisson', 'IP(N = x) = e<sup>−λ</sup>λˣ/x!; 𝔼 = σ² = λ. Suma de Poisson indep.: Poisson(Σλᵢ)'],
      ['Binomial negativa (24)', 'IP(N = x) = Γ(x+α)/(Γ(α)x!)·θ<sup>α</sup>(1−θ)ˣ; 𝔼 = α(1−θ)/θ; σ² = α(1−θ)/θ²'],
      ['Geométrica', 'BN con α = 1'],
      ['Poisson–Gamma (29)', 'λ ∼ Gamma(α, β), N|λ ∼ Poisson(λ) ⇒ N ∼ BN(α, θ = 1/(1+β)); índice de mixtura β'],
      ['Clase (c, d, 0)', 'IP(N = x) = (c + d/x)·IP(N = x−1): Poisson c = 0, d = λ; BN c = 1−θ, d = (1−θ)(α−1)']
    ]
  });
  UI.tema({
    n: 3, short: 'Compuestas y mixturas', title: 'Distribuciones compuestas y mixturas', color: 'var(--t3)',
    desc: 'Coste agregado y = S₁ + … + S<sub>N</sub> (frecuencia × severidad), con franquicias e indemnizaciones máximas, prima, probabilidad de pérdida y riesgo. Mixturas e índice de mixtura.',
    formulas: [
      ['Compuesta (26)', '𝔼(y) = 𝔼(N)𝔼(S); σ²(y) = 𝔼(N)σ²(S) + σ²(N)𝔼(S)²'],
      ['Mixtura (27)', '𝔼(y) = 𝔼(𝔼(y|Λ)); σ²(y) = 𝔼(σ²(y|Λ)) + σ²(𝔼(y|Λ))'],
      ['Índice de mixtura (28)', 'I = σ²(𝔼(y|Λ))/𝔼(σ²(y|Λ)); composición: I = σ²(N)𝔼(S)²/(𝔼(N)σ²(S))'],
      ['Franquicia d', 'cada siniestro paga (S − d)<sup>+</sup>'],
      ['Indemnización máxima L', 'cada siniestro paga min{S, L}; anual: min{y, F}'],
      ['Prima', 'Π(y) = a·𝔼(y) + b·ρ(−y); riesgo del asegurador ρ(Π(y) − y) = ρ(−y) − Π(y)']
    ]
  });
  UI.tema({
    n: 4, short: 'Medidas de riesgo', title: 'Medidas de riesgo', color: 'var(--t4)',
    desc: 'VaR, CVaR, CVaR ponderado, distorsiones (Wang, DPT), medidas espectrales (SWₐ, SDPTₐ), expectiles, entrópica y ρσ; riesgo de normales y log-normales. Convención: y es la pérdida (indemnización) y se calcula ρ(−y).',
    formulas: [
      ['Normal (44)', 'ρ(−y) = m + ρ<sub>(0,1)</sub>·s'],
      ['VaR, CVaR normal (45)', 'VaR<sub>1−μ</sub> = Φ<sup>−1</sup>(1−μ); CVaR<sub>1−μ</sub> = φ(Φ<sup>−1</sup>(μ))/μ'],
      ['CVaR (33)', 'CVaR<sub>1−μ</sub> = (1/μ)∫₀<sup>μ</sup> VaR<sub>1−t</sub> dt = VaR + 𝔼((y − VaR)<sup>+</sup>)/μ'],
      ['Distorsión (35)', 'ρ<sub>g</sub> = ∫₀¹ VaR<sub>1−t</sub> g′(t)dt; Wang: g(t) = Φ(Φ<sup>−1</sup>(t) + a); DPT: g(t) = 1 − (1 − t)<sup>a</sup>'],
      ['Espectral (40)', 'ρ = ∫₀¹ CVaR<sub>1−t</sub> g′(t)dt (SWₐ y SDPTₐ)'],
      ['Expectil (42–43)', 'μ𝔼((y − x)<sup>+</sup>) = (1−μ)𝔼((x − y)<sup>+</sup>); 𝔈<sub>μ</sub> = −E<sub>μ</sub>, 0 < μ ≤ 1/2'],
      ['Log-normal (49)', 'VaR<sub>1−μ</sub>(−y) = e<sup>m+sΦ⁻¹(1−μ)</sup>; CVaR<sub>1−μ</sub>(−y) = (e<sup>m+s²/2</sup>/μ)[1 − Φ(Φ<sup>−1</sup>(1−μ) − s)]'],
      ['Entrópica', 'ℰ<sub>μ</sub>(y) = (1/μ)log 𝔼(e<sup>−μy</sup>); normal: m + μs²/2 (pérdidas)'],
      ['Cota (56)', 'CVaR<sub>1−ν</sub> ≤ 𝔈<sub>μ</sub> + μ(𝔼(y) + 𝔈<sub>μ</sub>(y))/(ν(1−2μ))']
    ]
  });
  UI.tema({
    n: 5, short: 'Reaseguro', title: 'Reaseguro', color: 'var(--t5)',
    desc: 'Cuota-parte, stop-loss y reaseguros mixtos y<sub>c</sub> = Σ aᵢ(y − Uᵢ)<sup>+</sup>; comonotonía, riesgo cedido y retenido, prima del reaseguro y prima de la cartera.',
    formulas: [
      ['Descomposición (58)', 'y = y<sub>r</sub> + y<sub>c</sub>'],
      ['Cuota-parte', 'y<sub>c</sub> = αy; y<sub>r</sub> = (1−α)y'],
      ['Stop-loss', 'y<sub>c</sub> = (y − U)<sup>+</sup>; y<sub>r</sub> = min{y, U}'],
      ['Mixto (59)', 'y<sub>c</sub> = Σ aᵢ(y − Uᵢ)<sup>+</sup>, U₁ = 0 es la cuota-parte'],
      ['Comonotonía', '0 ≤ a₁ + … + aₖ ≤ 1 para todo k (pendientes de y<sub>c</sub> y de y<sub>r</sub> entre 0 y 1)'],
      ['Aditividad (tema 8)', 'ρ(−y<sub>c</sub>) = Σ aᵢρ(−(y − Uᵢ)<sup>+</sup>) si ρ es comonótona aditiva y homogénea'],
      ['Prima de la cartera (71)', 'Π = ρ(−y) − R₀; con reaseguro: ρ(−y) − R₀ + (Π<sub>r</sub> − ρ(−y<sub>c</sub>))']
    ]
  });
  UI.tema({ n: 99, short: 'Próximamente', offLabel: '11–13', title: '', color: 'var(--faint)', off: true });

  /* ═════════ Utilidades comunes ═════════ */
  const level = sp => T.fmtPctLevel(1 - sp.mu);
  // «VaR 95; CVaR 95; SW 1; Expectil 0,3» → especificaciones de medidas
  const MEAS_ALIAS = { var: 'VaR', cvar: 'CVaR', sw: 'SW', wang: 'Wang', w: 'Wang', dpt: 'DPT', sdpt: 'SDPT', expectil: 'Expectil', e: 'Expectil', entropica: 'Entropica', spow: 'SPow' };
  function parseMeasList(str) {
    return String(str || '').split(/[;|\n]+/).map(x => x.trim()).filter(Boolean).map(tok => {
      const m = tok.match(/^([A-Za-zñÑáéíóú𝔈]+)\s*[_ ]?\s*([−\-+]?[\d.,]+)\s*%?$/);
      if (!m) throw new Error(`No entiendo la medida «${tok}». Escribe p. ej. «VaR 95; CVaR 95; SW 1».`);
      const t = MEAS_ALIAS[m[1].toLowerCase().replace('𝔈', 'e')];
      if (!t) throw new Error(`Medida desconocida «${m[1]}». Usa VaR, CVaR, SW, Wang, DPT, SDPT o Expectil.`);
      return P.specOf(t, T.parseNum(m[2]), `«${tok}»`);
    });
  }
  function normalCartera(n, E, sd, sp, Pi) {
    // aproximación normal de la cartera de n pólizas (TCL, tema 6)
    const mN = n * E, sN = Math.sqrt(n) * sd;
    const r01 = T.rhoStd(sp);
    const rhoN = sp.type === 'Entropica' ? mN + sp.mu * sN * sN / 2 : mN + r01 * sN;
    return { mN, sN, r01, rhoN, ploss: Pi !== null ? T.Phi(-(n * Pi - mN) / sN) : null };
  }

  /* ═════════ T1 · Distribución continua ═════════ */
  UI.tool({
    id: 't1-dist', tema: 1, title: 'Momentos, probabilidades y cuantiles',
    short: 'Parámetros ↔ media y desviación, F(x), percentiles, exceso sobre un umbral.',
    cuando: 'te dan una severidad o un coste continuo (p. ej. «log-normal de media 1000 y desviación 250») y necesitas sus parámetros, probabilidades o percentiles.',
    que: 'Identifica la distribución continua del enunciado, pasa de sus parámetros a su media y desviación (o al revés) con las fórmulas del tema 1, y calcula probabilidades F(x), percentiles y lo que queda por encima de un umbral (útil para franquicias, límites y stop-loss).',
    groups: [
      { title: 'Distribución', fields: P.famFields('d_', P.CF, P.CF_ALL, 'lognormal') },
      {
        title: 'Consultas (opcionales)', fields: [
          { id: 'x', type: 'num', label: 'Valor x para F(x) = IP(y ≤ x)', def: '', ph: 'opcional' },
          { id: 'p', type: 'num', label: 'Probabilidad p para el cuantil', def: '0,95', help: 'Admite 0,95 o 95 %' },
          { id: 's', type: 'num', label: 'Umbral s (exceso, franquicia, límite)', def: '', ph: 'opcional', help: 'Calcula 𝔼((y − s)⁺), 𝔼(min{y, s}) y la cola por encima de s' }
        ]
      },
      { title: 'VaR y CVaR con fórmula explícita', optional: true, openIf: v => v.apVC, tag: 'propuesto', fields: [
        { id: 'apVC', type: 'check', label: 'Expresión explícita de VaR₁₋μ(−y) y CVaR₁₋μ(−y) y su valor', def: false, wide: true },
        { id: 'vcL', type: 'num', label: 'Nivel de confianza 1 − μ (%)', def: '95', show: v => v.apVC }
      ] },
      { title: 'Máximo de n severidades independientes', optional: true, openIf: v => v.mxN, tag: 'propuesto', fields: [
        { id: 'mxN', type: 'num', label: 'n (nº de severidades)', def: '', ph: 'p. ej. 10', help: 'y = max(S₁, …, Sₙ) con Sᵢ independientes con la distribución de arriba' },
        { id: 'mxSim', type: 'num', label: 'Tamaño de la simulación', def: '5000', show: v => v.mxN }
      ] }
    ],
    solve(V, { result }) {
      const R = result();
      const b = P.buildFam(V, 'd_', P.CF), D = b.D;
      R.tile('𝔼(y)', D.mean, { main: true }).tile('σ(y)', D.sd, { main: true }).tile('σ²(y)', D.var).tile('Coef. de variación σ/𝔼', D.sd / D.mean);
      R.step('Identificación de la distribución', b.ex);
      R.key('E', D.mean).key('sd', D.sd);
      R.uses(b.fam === 'normal' ? 'norm2' : b.fam === 'lognormal' ? 'ln67' : (b.fam === 'gamma' || b.fam === 'exponencial') ? 'gam12' : b.fam === 'pareto' ? 'par17' : null);
      R.ans('Distribución.', `${b.ex} Por tanto, 𝔼(y) = ${vv(D.mean)} y σ(y) = ${vv(D.sd)}.`);
      const x = V.nOpt('x');
      if (x !== null) {
        const F = D.cdf(x);
        R.tile(`F(${f(x)}) = IP(y ≤ ${f(x)})`, F).tile(`IP(y > ${f(x)})`, 1 - F);
        let extra = '';
        if (b.fam === 'normal') extra = `IP(y ≤ x) = Φ((x − m)/s) = Φ(${f((x - D.mean) / D.sd, 8)})`;
        else if (b.fam === 'lognormal') extra = `IP(y ≤ x) = Φ((log x − m)/s) = Φ(${f((Math.log(x) - D.mu) / D.sg, 8)})`;
        else if (b.fam === 'exponencial') extra = `IP(y ≤ x) = 1 − e<sup>−x/β</sup> (ec. 11)`;
        else if (b.fam === 'pareto') extra = `IP(y ≤ x) = 1 − (β/(x+β))<sup>α</sup> (ec. 15)`;
        R.step('Función de distribución', (extra ? eq(extra + ` = ${vv(F)}`) : '') + `IP(y > ${f(x)}) = 1 − F(${f(x)}) = ${vv(1 - F)}` + (D.pdf ? `; densidad f(${f(x)}) = ${f(D.pdf(x))}` : ''));
        R.key('F', F);
        R.ans('Probabilidad.', `${extra ? extra + ' = ' + vv(F) : 'F(' + f(x) + ') = ' + vv(F)}, es decir, IP(y ≤ ${f(x)}) = ${vv(F)} e IP(y > ${f(x)}) = ${vv(1 - F)}.`);
      }
      let p = V.nOpt('p');
      if (p !== null) {
        if (p >= 1) p /= 100;
        if (!(p > 0 && p < 1)) throw new Error('La probabilidad p debe estar entre 0 y 1.');
        const q = D.q(p);
        R.tile(`Cuantil al ${T.fmtPctLevel(p)}`, q);
        const zp = T.PhiInv(p);
        let how = `el x que cumple F(x) = ${f(p)}, que se obtiene invirtiendo F numéricamente`;
        if (b.fam === 'normal') how = `m + s·Φ<sup>−1</sup>(p) = ${f(D.mean)} + ${f(D.sd)} × ${f(zp, 8)}`;
        else if (b.fam === 'lognormal') how = `e<sup>m + sΦ<sup>−1</sup>(p)</sup> = e<sup>${f(D.mu, 8)} + ${f(D.sg, 8)} × ${f(zp, 8)}</sup> = e<sup>${f(D.mu + D.sg * zp, 8)}</sup>`;
        else if (b.fam === 'exponencial') how = `−β·log(1 − p) = −${f(D.mean)} × log(${f(1 - p)})`;
        else if (b.fam === 'pareto') how = `β((1 − p)<sup>−1/α</sup> − 1) = ${f(D.be)} × (${f(1 - p)}<sup>−1/${f(D.al)}</sup> − 1)`;
        else if (b.fam === 'uniforme') how = `a + p(b − a) = ${f(D.a)} + ${f(p)} × ${f(D.b - D.a)}`;
        else if (b.fam === 'weibull') how = `m + β(−log(1 − p))<sup>1/α</sup> = ${f(D.m)} + ${f(D.be)} × (−log ${f(1 - p)})<sup>1/${f(D.al)}</sup>`;
        else if (b.fam === 'frechet') how = `m + s(−log p)<sup>−1/α</sup> = ${f(D.m)} + ${f(D.s)} × (−log ${f(p)})<sup>−1/${f(D.al)}</sup>`;
        else if (b.fam === 'gumbel') how = `μ − β·log(−log p) = ${f(D.mu)} − ${f(D.be)} × log(−log ${f(p)})`;
        else if (b.fam === 'gpd') how = `(η/ξ)((1 − p)<sup>−ξ</sup> − 1) = (${f(D.eta)}/${f(D.xi)}) × (${f(1 - p)}<sup>−${f(D.xi)}</sup> − 1)`;
        else if (b.fam === 'gamma' && Math.abs(D.al - Math.round(D.al)) < 1e-12) how = `el x que cumple F(x) = ${f(p)}; para la Erlang, F(x) = 1 − e<sup>−x/β</sup>Σ<sub>k<α</sub>(x/β)<sup>k</sup>/k!, y resolviendo numéricamente`;
        else if (b.fam === 'gamma') how = `el x que cumple F(x) = ${f(p)} (F es la gamma incompleta), resolviendo numéricamente`;
        R.step(`Cuantil (percentil ${T.fmtPctLevel(p)})`, eq(`F<sup>−1</sup>(${f(p)}) = ${how} = ${vv(q)}`) + `Coincide con VaR<sub>${T.fmtPctLevel(p)}</sub>(−y) si y es una pérdida (ec. 31).`);
        R.key('q', q); R.uses('var31');
        const xlq = P.xlInv(b.fam, D, p) ? () => P.xlInv(b.fam, D, p) : null;
        R.ans('Percentil.', `El percentil ${T.fmtPctLevel(p)} es F<sup>−1</sup>(${f(p)}) = ${how.replace(', y resolviendo numéricamente', '').replace(', resolviendo numéricamente', '')} = ${vv(q)}${xlq ? ` (lo calculo en Excel con ${xlq()})` : ''}${p > 0.5 ? `, que coincide con VaR<sub>${T.fmtPctLevel(p)}</sub>(−y) si y representa pérdidas` : ''}.`);
      }
      const s = V.nOpt('s');
      if (s !== null) {
        const sl = D.SL(s), sf = D.sf ? D.sf(s) : 1 - D.cdf(s);
        R.tile(`𝔼((y − ${f(s)})<sup>+</sup>)`, sl).tile(`𝔼(min{y, ${f(s)}})`, D.mean - sl).tile(`𝔼(y − s | y > s)`, sl / sf);
        let auto = '';
        if (b.fam === 'exponencial') auto = `Autorréplica (prop. 1.3.2.2): (y − s)|y > s es otra exponencial de media ${f(D.mean)}.`;
        if (b.fam === 'pareto') auto = `Prop. 1.6.1: (y − s)|y > s es Pareto(α = ${f(D.al)}; β + s = ${f(D.be + s)}), de media ${f((D.be + s) / (D.al - 1))}.`;
        if (b.fam === 'gpd') auto = `Prop. 1.7.1: (y − s)|y > s es Pareto generalizada(ξ = ${f(D.xi)}; ξs + η = ${f(D.xi * s + D.eta)}).`;
        R.step(`Umbral s = ${f(s)}`, eq(`𝔼((y − s)<sup>+</sup>) = ${vv(sl)} &nbsp; (lo que paga una franquicia s, o un stop-loss de prioridad s)`) +
          eq(`𝔼(min{y, s}) = 𝔼(y) − 𝔼((y − s)<sup>+</sup>) = ${vv(D.mean - sl)} &nbsp; (indemnización máxima s)`) +
          eq(`IP(y > s) = ${vv(sf)}; &nbsp; 𝔼(y − s | y > s) = 𝔼((y − s)<sup>+</sup>)/IP(y > s) = ${vv(sl / sf)}`) + auto);
        R.key('sl', sl);
        const gam = b.fam === 'gamma' ? `αβ[1 − F<sub>α+1</sub>(s)] − s[1 − F<sub>α</sub>(s)] = ${f(D.mean)} × ${f(1 - T.gammaD(D.al + 1, D.be).cdf(s), 8)} − ${f(s)} × ${f(1 - D.cdf(s), 8)} (F<sub>α</sub> = Gamma(α; β), F<sub>α+1</sub> = Gamma(α + 1; β))` : null;
        const par = b.fam === 'pareto' ? `((β + s)/(α − 1))·(β/(β + s))<sup>α</sup> = (${f(D.be + s)}/${f(D.al - 1)}) × (${f(D.be)}/${f(D.be + s)})<sup>${f(D.al)}</sup>` : null;
        const slF = gam ? gam.replace(/\bs\b/g, f(s)) : par ? par : b.fam === 'exponencial' ? `β·e<sup>−s/β</sup> = ${f(D.mean)} × e<sup>−${f(s)}/${f(D.mean)}</sup>` : b.fam === 'normal' ? `σφ((s − 𝔼)/σ) + (𝔼 − s)(1 − Φ((s − 𝔼)/σ)) = ${f(D.sd)}·φ(${f((s - D.mean) / D.sd, 6)}) + (${f(D.mean - s)})·${f(1 - T.Phi((s - D.mean) / D.sd), 8)}` : b.fam === 'lognormal' ? `𝔼(y)[1 − Φ((log U − m − s²)/s)] − U·[1 − Φ((log U − m)/s)] (U = umbral; m, s del logaritmo) = ${f(D.mean)} × ${f(1 - T.Phi((Math.log(s) - D.mu - D.sg * D.sg) / D.sg), 8)} − ${f(s)} × ${f(1 - T.Phi((Math.log(s) - D.mu) / D.sg), 8)}` : `∫<sub>${f(s)}</sub><sup>∞</sup>(1 − F(x))dx`;
        R.ans(`Umbral ${f(s)}.`, `Lo que pagaría una franquicia (o un stop-loss) de ${f(s)} es` + eq(`𝔼((y − ${f(s)})<sup>+</sup>) = ${slF} = ${vv(sl)}`) + `y lo que paga una indemnización máxima de ${f(s)}, 𝔼(min{y, ${f(s)}}) = 𝔼(y) − 𝔼((y − ${f(s)})<sup>+</sup>) = ${f(D.mean)} − ${f(sl)} = ${vv(D.mean - sl)}. Además IP(y > ${f(s)}) = ${vv(sf)} y 𝔼(y − ${f(s)} | y > ${f(s)}) = ${f(sl)}/${f(sf)} = ${vv(sl / sf)}. ${auto}`);
      }
      if (V.b('apVC')) {
        let L = V.n('vcL'); if (L >= 1) L /= 100; if (!(L > 0 && L < 1)) throw new Error('Nivel de confianza no válido.');
        const mu = 1 - L, va = D.VaR(mu), cv = D.CVaR(mu), Lp = T.fmtPctLevel(L);
        const z = T.PhiInv(L);
        const F = {
          normal: [`m + sΦ<sup>−1</sup>(1 − μ)`, `${f(D.mean)} + ${f(D.sd)} × ${f(z)}`, `m + s·φ(Φ<sup>−1</sup>(1 − μ))/μ`, `${f(D.mean)} + ${f(D.sd)} × ${f(T.phi(z))}/${f(mu)}`],
          lognormal: [`e<sup>m + sΦ<sup>−1</sup>(1 − μ)</sup>`, `e<sup>${f(D.mu)} + ${f(D.sg)} × ${f(z)}</sup>`, `(e<sup>m + s²/2</sup>/μ)·[1 − Φ(Φ<sup>−1</sup>(1 − μ) − s)]`, `(${f(D.mean)}/${f(mu)}) × [1 − Φ(${f(z)} − ${f(D.sg)})]`],
          exponencial: [`−β·log μ`, `−${f(D.mean)} × log ${f(mu)}`, `β(1 − log μ) = VaR + β`, `${f(D.mean)} × (1 − log ${f(mu)})`],
          uniforme: [`b − μ(b − a)`, `${f(D.b)} − ${f(mu)} × ${f(D.b - D.a)}`, `b − μ(b − a)/2 (punto medio entre el VaR y b)`, `${f(D.b)} − ${f(mu)} × ${f(D.b - D.a)}/2`],
          pareto: [`β(μ<sup>−1/α</sup> − 1)`, `${f(D.be)} × (${f(mu)}<sup>−1/${f(D.al)}</sup> − 1)`, `(α·VaR + β)/(α − 1) (α > 1)`, `(${f(D.al)} × ${f(va)} + ${f(D.be)})/${f(D.al - 1)}`],
          weibull: [`m + β(−log μ)<sup>1/α</sup>`, `${f(D.m)} + ${f(D.be)} × (−log ${f(mu)})<sup>1/${f(D.al)}</sup>`, `m + (β/μ)·Γ(1 + 1/α; −log μ) (gamma incompleta superior)`, null],
          gumbel: [`μ<sub>G</sub> − β·log(−log(1 − μ))`, `${f(D.mu)} − ${f(D.be)} × log(−log ${f(L)})`, `VaR + 𝔼((y − VaR)<sup>+</sup>)/μ (integral numérica)`, null],
          frechet: [`m + s(−log(1 − μ))<sup>−1/α</sup>`, `${f(D.m)} + ${f(D.s)} × (−log ${f(L)})<sup>−1/${f(D.al)}</sup>`, `VaR + 𝔼((y − VaR)<sup>+</sup>)/μ (integral numérica)`, null],
          gpd: [`(η/ξ)(μ<sup>−ξ</sup> − 1)`, `(${f(D.eta)}/${f(D.xi)}) × (${f(mu)}<sup>−${f(D.xi)}</sup> − 1)`, `(VaR + η)/(1 − ξ) (ξ < 1)`, `(${f(va)} + ${f(D.eta)})/${f(1 - D.xi)}`]
        }[b.fam];
        R.key('VaRx', va).key('CVaRx', cv);
        R.sec('VaR y CVaR explícitos').ans(`VaR y CVaR al ${Lp}.`, F ? `Invirtiendo la función de distribución (VaR<sub>1−μ</sub>(−y) es el cuantil 1 − μ, ec. 31) y usando CVaR<sub>1−μ</sub>(−y) = VaR + 𝔼((y − VaR)<sup>+</sup>)/μ (ec. 33):` +
          eq(`VaR<sub>1−μ</sub>(−y) = ${F[0]} = ${F[1]} = ${vv(va)}`) + eq(`CVaR<sub>1−μ</sub>(−y) = ${F[2]}${F[3] ? ' = ' + F[3] : ''} = ${vv(cv)}`) + `con μ = ${f(mu)}.`
          : `Para esta distribución el VaR se obtiene invirtiendo F numéricamente y el CVaR como VaR + 𝔼((y − VaR)<sup>+</sup>)/μ:` + eq(`VaR<sub>${Lp}</sub>(−y) = F<sup>−1</sup>(${f(L)}) = ${vv(va)}; &nbsp; CVaR<sub>${Lp}</sub>(−y) = ${f(va)} + ${f(D.SL(va))}/${f(mu)} = ${vv(cv)}`));
      }
      const nMax = V.nOpt('mxN');
      if (nMax !== null) {
        const n = Math.round(nMax); if (!(n >= 1)) throw new Error('n debe ser un entero ≥ 1.');
        const M = T.fromQuantile(u => D.qs(-Math.expm1(Math.log1p(-u) / n)));
        const ns = Math.max(100, Math.round(V.n('mxSim') || 5000)), rg = T.rng(12345), smp = [];
        for (let k = 0; k < ns; k++) { let mx = -Infinity; for (let j = 0; j < n; j++) mx = Math.max(mx, D.q(rg.u())); smp.push(mx); }
        const sm = smp.reduce((a, c) => a + c, 0) / ns, ssd = Math.sqrt(smp.reduce((a, c) => a + (c - sm) * (c - sm), 0) / (ns - 1));
        const bG = M.sd * Math.sqrt(6) / Math.PI, mG = M.mean - T.EULER * bG, G = T.gumbel(mG, bG);
        const dom = ['pareto', 'frechet', 'student', 'gpd'].includes(b.fam) && !(b.fam === 'gpd' && D.xi <= 0) ? 'Fréchet' : ['uniforme', 'beta'].includes(b.fam) ? 'Weibull' : 'Gumbel';
        const why = dom === 'Fréchet' ? 'su cola es potencial (IP(S > x) ≈ x<sup>−α</sup>), y los máximos de colas potenciales tienden a una Fréchet' : dom === 'Weibull' ? 'está acotada por arriba, y los máximos de variables acotadas tienden a una Weibull (invertida) con extremo en ese tope' : 'su cola decae más deprisa que cualquier potencia (tipo exponencial, como la log-normal, la normal o la gamma), y los máximos de estas colas tienden a una Gumbel';
        const qs = [0.5, 0.9, 0.95, 0.99];
        R.key('maxE', M.mean).key('maxSd', M.sd);
        R.sec(`Máximo de ${n} severidades`).ans('Distribución del máximo.', `Sea y = max(S<sub>1</sub>, …, S<sub>${n}</sub>) con S<sub>i</sub> independientes e idénticamente distribuidas con función de distribución F. El máximo es ≤ x si y solo si todas lo son:` +
          eq(`F<sub>y</sub>(x) = IP(S<sub>1</sub> ≤ x, …, S<sub>n</sub> ≤ x) = F(x)<sup>n</sup> = F(x)<sup>${n}</sup>`) + `Sus percentiles salen invirtiendo: F<sub>y</sub><sup>−1</sup>(p) = F<sup>−1</sup>(p<sup>1/n</sup>)${P.xlInv(b.fam, D, 'q') ? ` (cada F<sup>−1</sup>(q) lo calculo en Excel con ${P.xlInv(b.fam, D, 'q')})` : ''}, y su media 𝔼(y) = ∫₀¹ F<sup>−1</sup>(u<sup>1/n</sup>) du (integral numérica: en la hoja de cálculo pongo una rejilla fina de u y promedio F<sup>−1</sup>(u<sup>1/n</sup>)):` +
          eq(`𝔼(y) = ${vv(M.mean)}, &nbsp; σ(y) = ${vv(M.sd)}<br>${qs.map(q => `percentil ${T.fmtPctLevel(q)}: F<sup>−1</sup>(${f(q)}<sup>1/${n}</sup>) = F<sup>−1</sup>(${f(Math.pow(q, 1 / n))}) = ${f(M.q(q))}`).join('<br>')}`))
          .ans('Simulación de Monte Carlo.', `Modelo: para cada una de las ${f(ns)} realizaciones se generan ${n} uniformes independientes u<sub>1</sub>, …, u<sub>${n}</sub> en (0, 1), se transforman por el método de la inversa en severidades S<sub>j</sub> = F<sup>−1</sup>(u<sub>j</sub>) y se guarda y = max<sub>j</sub> S<sub>j</sub>. Con ${f(ns)} realizaciones se obtiene media muestral ${f(sm)} y desviación ${f(ssd)}, que coinciden con los valores exactos ${f(M.mean)} y ${f(M.sd)} salvo el error de simulación (del orden de σ/√${f(ns)} = ${f(M.sd / Math.sqrt(ns))} en la media).`)
          .ans('Gumbel, Fréchet o Weibull.', `Por el teorema de valores extremos, el máximo normalizado de muchas variables independientes solo puede tender a una Gumbel, una Fréchet o una Weibull. Aquí la candidata es la <b>${dom}</b>, porque ${why}. ${dom === 'Gumbel' ? `Ajustando una Gumbel por momentos (β = σ√6/π = ${f(bG)}, μ = 𝔼 − γβ = ${f(mG)}) y comparando percentiles:` + eq(qs.map(q => `${T.fmtPctLevel(q)}: máximo ${f(M.q(q))} · Gumbel ${f(G.q(q))}`).join('<br>')) + `La aproximación ${Math.abs(G.q(0.99) / M.q(0.99) - 1) < 0.03 ? 'es buena' : 'es razonable pero no exacta: n es pequeño y la convergencia (sobre todo con colas log-normales) es lenta'}.` : 'Con n pequeño la aproximación es solo orientativa.'}`);
      }
      const ps = [0.5, 0.75, 0.9, 0.95, 0.99, 0.995];
      R.table('Percentiles', ['p', 'F<sup>−1</sup>(p)'], ps.map(q => [T.fmtPctLevel(q), D.q(q)]));
      return R;
    },
    examples: [
      { id: 'p1', label: 'Propuesto 1 · máximo de 10 log-normales (100; 30): simulación y Gumbel', values: { d_fam: 'lognormal', d_lognormal_mode: 'mom', d_lognormal_mom_E: '100', d_lognormal_mom_sd: '30', p: '', mxN: '10', mxSim: '5000' } },
      { id: 'p2', label: 'Propuesto 2 · VaR y CVaR explícitos (Pareto)', values: { d_fam: 'pareto', p: '', apVC: true, vcL: '99' } },
      { id: 'j26', label: 'Junio 2026 · Ej. 2 · severidad log-normal (1000; 250)', values: { d_fam: 'lognormal', d_lognormal_mode: 'mom', d_lognormal_mom_E: '1000', d_lognormal_mom_sd: '250', s: '1200' } },
      { id: 'j23', label: 'Junio 2023 · Ej. 2 · severidad log-normal (100; 150)', values: { d_fam: 'lognormal', d_lognormal_mode: 'mom', d_lognormal_mom_E: '100', d_lognormal_mom_sd: '150' } },
      { id: 'j24', label: 'Junio 2024 · Ej. 3 · suma de 3 exponenciales de media 70', values: { d_fam: 'gamma', d_gamma_mode: 'sum', d_gamma_sum_k: '3', d_gamma_sum_b: '70', s: '100' } },
      { id: 'j25', label: 'Junio 2025 · Ej. 3 · exponencial de media 100 con franquicia 95', values: { d_fam: 'exponencial', d_exponencial_p_b: '100', s: '95' } }
    ]
  });

  /* ═════════ T1 · Sumas ═════════ */
  UI.tool({
    id: 't1-suma', tema: 1, title: 'Sumas de variables independientes',
    short: 'Combinaciones de normales, sumas de gammas o exponenciales (Erlang).',
    cuando: 'el enunciado suma variables: varias carteras normales independientes, «suma de dos exponenciales», etc.',
    que: 'Obtiene la distribución de una suma de variables independientes: una combinación lineal de normales sigue siendo normal (se suman medias y varianzas) y la suma de gammas con la misma escala β es otra gamma (Erlang si los α son enteros).',
    groups: [
      { title: 'Tipo de suma', fields: [{ id: 'tipo', type: 'sel', label: 'Variables', def: 'normal', opts: [['normal', 'Normales independientes: Σ cᵢ·yᵢ'], ['gamma', 'Gammas independientes con el mismo β']], wide: true }] },
      {
        title: 'Variables', fields: [
          { id: 'nr', type: 'rows', label: 'Normales N(mᵢ; sᵢ) con coeficiente cᵢ', cols: [{ id: 'c', label: 'cᵢ', def: '1' }, { id: 'm', label: 'mᵢ' }, { id: 's', label: 'sᵢ' }], def: [{ c: '1', m: '2.450.000', s: '221.359,4362' }, { c: '1', m: '1.500.000', s: '134.164,0786' }], show: v => v.tipo === 'normal' },
          { id: 'gr', type: 'rows', label: 'Gammas: parámetro αᵢ (exponencial ⇒ α = 1)', cols: [{ id: 'a', label: 'αᵢ' }], def: [{ a: '1' }, { a: '1' }], show: v => v.tipo === 'gamma' },
          { id: 'gb', type: 'num', label: 'β común (escala)', def: '100', show: v => v.tipo === 'gamma' }
        ]
      },
      { title: 'Consulta (opcional)', fields: [{ id: 'x', type: 'num', label: 'x para IP(suma ≤ x)', def: '', ph: 'opcional' }] }
    ],
    solve(V, { result }) {
      const R = result();
      let D;
      if (V.s('tipo') === 'normal') {
        const rows = V.rows('nr'); if (!rows.length) throw new Error('Añade al menos una normal.');
        const m = rows.reduce((a, r) => a + r.c * r.m, 0), v2 = rows.reduce((a, r) => a + r.c * r.c * r.s * r.s, 0);
        D = T.normal(m, Math.sqrt(v2));
        R.step('Combinación lineal de normales independientes (§1.1)', `Cualquier combinación lineal de normales independientes es normal:` +
          eq(`m = Σ cᵢmᵢ = ${rows.map(r => `${f(r.c)}·${f(r.m)}`).join(' + ')} = ${vv(m)}`) +
          eq(`s² = Σ cᵢ²sᵢ² = ${rows.map(r => `${f(r.c)}²·${f(r.s)}²`).join(' + ')} = ${f(v2)} ⇒ s = ${vv(Math.sqrt(v2))}`));
      } else {
        const rows = V.rows('gr'), be = V.n('gb', { pos: 1 }); if (!rows.length) throw new Error('Añade al menos una gamma.');
        const al = rows.reduce((a, r) => a + r.a, 0);
        D = T.gammaD(al, be);
        R.step('Suma de gammas de igual β (§1.4.5)', eq(`α = Σ αᵢ = ${rows.map(r => f(r.a)).join(' + ')} = ${vv(al)}, &nbsp; β = ${f(be)}`) + `La suma es Gamma(${f(al)}; ${f(be)})${Number.isInteger(al) ? ' — una Erlang' : ''}: 𝔼 = αβ = ${f(D.mean)}, σ² = αβ² = ${f(D.var)}.`);
      }
      R.uses(V.s('tipo') === 'normal' ? 'norm2' : 'gam12');
      R.tile('𝔼(suma)', D.mean, { main: true }).tile('σ(suma)', D.sd, { main: true }).tile('σ²(suma)', D.var);
      R.ans('Distribución de la suma.', V.s('tipo') === 'normal' ? (() => { const rows = V.rows('nr'); return `Cualquier combinación lineal de normales independientes es normal, con media la combinación de las medias y varianza Σcᵢ²sᵢ²:` + eq(`𝔼 = Σ cᵢmᵢ = ${rows.map(r => `${f(r.c)} × ${f(r.m)}`).join(' + ')} = ${vv(D.mean)}`) + eq(`σ² = Σ cᵢ²sᵢ² = ${rows.map(r => `${f(r.c)}² × ${f(r.s)}²`).join(' + ')} = ${f(D.var)} ⇒ σ = ${vv(D.sd)}`) + `Por tanto la suma es N(${f(D.mean)}; ${f(D.sd)}).`; })() : (() => { const rows = V.rows('gr'); return `La suma de gammas independientes con el mismo β es otra gamma con α = Σαᵢ = ${rows.map(r => f(r.a)).join(' + ')} = ${f(D.al)} y el mismo β = ${f(D.be)}. Por tanto la suma es Gamma(${f(D.al)}; ${f(D.be)}), con` + eq(`𝔼 = αβ = ${f(D.al)} × ${f(D.be)} = ${vv(D.mean)}; &nbsp; σ² = αβ² = ${f(D.al)} × ${f(D.be)}² = ${f(D.var)} (σ = ${vv(D.sd)})`); })());
      R.key('E', D.mean).key('sd', D.sd);
      const x = V.nOpt('x');
      if (x !== null) { R.tile(`IP(suma ≤ ${f(x)})`, D.cdf(x)); R.key('F', D.cdf(x)); }
      return R;
    },
    examples: [
      { id: 'e24', label: 'Enero 2024 · Ej. 2c · suma de las dos carteras (y + ỹ)', values: { tipo: 'normal', nr: [{ c: '1', m: '2.450.000', s: '221.359,4362' }, { c: '1', m: '1.500.000', s: '134.164,0786' }] } },
      { id: 'j24', label: 'Junio 2024 · Ej. 3 · suma de tres exponenciales de media 70', values: { tipo: 'gamma', gr: [{ a: '1' }, { a: '1' }, { a: '1' }], gb: '70' } }
    ]
  });

  /* ═════════ T2 · Frecuencia ═════════ */
  UI.tool({
    id: 't2-freq', tema: 2, title: 'Distribución de la frecuencia N',
    short: 'Probabilidades, media, varianza y parámetros de Panjer de Poisson, BN, geométrica o binomial.',
    cuando: 'necesitas IP(N = x), 𝔼(N), σ²(N), o pasar de una mixtura Poisson–Gamma a binomial negativa.',
    que: 'Describe el número de siniestros N: su media, su varianza y la tabla de probabilidades IP(N = x), junto con los parámetros (c, d) de la fórmula recurrente en la que se basa el método de Panjer.',
    groups: [
      { title: 'Frecuencia', fields: P.famFields('f_', P.FR, Object.keys(P.FR), 'binneg') },
      {
        title: 'Consultas (opcionales)', fields: [
          { id: 'x', type: 'num', label: 'Valor x para IP(N = x)', def: '', ph: 'opcional' },
          { id: 'kmax', type: 'num', label: 'Mostrar la tabla hasta x =', def: '', ph: 'automático' }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      const b = P.buildFam(V, 'f_', P.FR), N = b.D;
      R.tile('𝔼(N)', N.mean, { main: true }).tile('σ²(N)', N.var, { main: true }).tile('σ(N)', Math.sqrt(N.var)).tile('IP(N = 0)', N.pmf(0));
      R.step('Distribución de N', b.ex);
      R.key('E', N.mean).key('V', N.var).key('p0', N.pmf(0));
      R.uses(b.fam === 'poisson' ? 'pois' : b.fam === 'binneg' || b.fam === 'geometrica' ? 'nb24' : null); if (b.mode === 'pg') R.uses('pg29');
      R.ans('', `${b.ex} La probabilidad de no tener siniestros es ${b.fam === 'binneg' || b.fam === 'geometrica' ? `IP(N = 0) = θ<sup>α</sup> = ${f(b.D.th)}<sup>${f(b.D.al)}</sup> = ` : b.fam === 'poisson' ? `IP(N = 0) = e<sup>−λ</sup> = e<sup>−${f(b.D.mean)}</sup> = ` : 'IP(N = 0) = '}${vv(N.pmf(0))}.`);
      if (N.ab) R.step('Fórmula recurrente (clase (c, d, 0), base del método de Panjer)', eq(`IP(N = x) = (c + d/x)·IP(N = x − 1), &nbsp; c = ${vv(N.ab.c)}, d = ${vv(N.ab.d)}`));
      const x = V.nOpt('x');
      if (x !== null) {
        const px = N.pmf(Math.round(x)), Fx = N.cdf(x);
        R.tile(`IP(N = ${f(x)})`, px).tile(`IP(N ≤ ${f(x)})`, Fx).tile(`IP(N > ${f(x)})`, 1 - Fx);
        R.key('px', px);
        const xi = Math.round(x), fac = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
        const pf = b.fam === 'poisson' ? `IP(N = ${xi}) = e<sup>−λ</sup>λ<sup>${xi}</sup>/${xi}! = e<sup>−${f(N.mean)}</sup> × ${f(N.mean)}<sup>${xi}</sup>/${fac(xi)} = ` : (b.fam === 'binneg' || b.fam === 'geometrica') ? `IP(N = ${xi}) = Γ(${xi} + α)/(Γ(α)·${xi}!)·θ<sup>α</sup>(1 − θ)<sup>${xi}</sup> = Γ(${f(xi + N.al)})/(Γ(${f(N.al)}) × ${fac(xi)}) × ${f(N.th)}<sup>${f(N.al)}</sup> × ${f(1 - N.th)}<sup>${xi}</sup> = ` : `IP(N = ${xi}) = `;
        const cdfTxt = xi > 0 ? `IP(N ≤ ${xi}) = ${Array.from({ length: xi + 1 }, (_, k) => f(N.pmf(k))).join(' + ')} = ` : `IP(N ≤ 0) = `;
        R.sec(`Probabilidades de N en ${f(x)}`).ans('', eq(`${pf}${vv(px)}`) + eq(`${cdfTxt}${vv(Fx)}; &nbsp; IP(N > ${xi}) = 1 − ${f(Fx)} = ${vv(1 - Fx)}`));
      }
      let km = V.nOpt('kmax');
      if (km === null) { km = 0; let c = 0; while (c < 0.9999 && km < 40) { c += N.pmf(km); km++; } km = Math.max(km - 1, 5); }
      km = Math.min(200, Math.round(km));
      const rows = []; let c = 0;
      for (let k = 0; k <= km; k++) { const p = N.pmf(k); c += p; rows.push([String(k), p, c, Math.max(0, 1 - c)]); }
      R.table('Tabla de probabilidades', ['x', 'IP(N = x)', 'IP(N ≤ x)', 'IP(N > x)'], rows);
      return R;
    },
    examples: [
      { id: 'j26', label: 'Junio 2026 · Ej. 2 · BN(α = 1; θ = 0,4)', values: { f_fam: 'binneg', f_binneg_mode: 'p', f_binneg_p_a: '1', f_binneg_p_th: '0,4' } },
      { id: 'e26', label: 'Enero 2026 · Ej. 2 · λ ∼ Gamma(1; 2), N|λ Poisson', values: { f_fam: 'binneg', f_binneg_mode: 'pg', f_binneg_pg_a: '1', f_binneg_pg_b: '2' } },
      { id: 'j24', label: 'Junio 2024 · Ej. 4 · λ ∼ Gamma(5; 0,1), N|λ Poisson', values: { f_fam: 'binneg', f_binneg_mode: 'pg', f_binneg_pg_a: '5', f_binneg_pg_b: '0,1' } }
    ]
  });

  UI.tool({
    id: 't2-suma', tema: 2, title: 'Suma de frecuencias independientes',
    short: 'Poisson + Poisson, BN de igual θ, binomiales de igual p.',
    cuando: 'agregas carteras o tipos de pólizas cuya frecuencia es de la misma familia.',
    que: 'Suma frecuencias independientes de la misma familia, que se mantiene: Poisson con Poisson, binomial negativa con el mismo θ, binomial con el mismo p.',
    groups: [
      { title: 'Familia', fields: [{ id: 'tipo', type: 'sel', label: 'Frecuencias', def: 'poisson', opts: [['poisson', 'Poisson(λᵢ)'], ['binneg', 'Binomial negativa(αᵢ; θ) con θ común'], ['binomial', 'Binomial(nᵢ; p) con p común']], wide: true }] },
      {
        title: 'Sumandos', fields: [
          { id: 'rows', type: 'rows', label: 'Parámetro de cada sumando (λᵢ, αᵢ o nᵢ)', cols: [{ id: 'k', label: 'Parámetro' }], def: [{ k: '0,5' }, { k: '1,2' }] },
          { id: 'th', type: 'num', label: 'θ común', def: '0,5', show: v => v.tipo === 'binneg' },
          { id: 'p', type: 'num', label: 'p común', def: '0,1', show: v => v.tipo === 'binomial' }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result(); const rows = V.rows('rows'); const s = rows.reduce((a, r) => a + r.k, 0); const t = V.s('tipo');
      let N, txt;
      if (t === 'poisson') { N = T.poisson(s); txt = `La suma de Poisson independientes es Poisson de parámetro Σλᵢ = ${rows.map(r => f(r.k)).join(' + ')} = ${vv(s)}.`; }
      else if (t === 'binneg') { const th = V.n('th', { prob: 1 }); N = T.negbin(s, th); txt = `La suma de binomiales negativas independientes con el mismo θ es otra BN con α = Σαᵢ = ${rows.map(r => f(r.k)).join(' + ')} = ${vv(s)} y θ = ${f(th)}.`; }
      else { const p = V.n('p', { prob: 1 }); N = T.binomial(s, p); txt = `La suma de binomiales independientes con el mismo p es otra binomial con n = Σnᵢ = ${rows.map(r => f(r.k)).join(' + ')} = ${vv(s)} y p = ${f(p)}.`; }
      R.step('Distribución de la suma', txt);
      R.uses(t === 'poisson' ? 'pois' : t === 'binneg' ? 'nb24' : null);
      R.ans('Distribución de la suma.', `${txt} Por tanto 𝔼(N) = ${vv(N.mean)} y σ²(N) = ${vv(N.var)}${t === 'binneg' ? ` (α(1 − θ)/θ y α(1 − θ)/θ²)` : t === 'binomial' ? ' (np y np(1 − p))' : ''}.`);
      R.tile('𝔼(N)', N.mean, { main: true }).tile('σ²(N)', N.var, { main: true }).tile('IP(N = 0)', N.pmf(0));
      R.key('E', N.mean).key('V', N.var);
      return R;
    }
  });

  /* ═════════ T3 · Coste agregado ═════════ */
  UI.tool({
    id: 't3-agregado', tema: 3, title: 'Coste agregado: frecuencia × severidad', tag: 'el más frecuente',
    short: 'Media, desviación, CVaR, prima, probabilidad de pérdida; franquicias e indemnizaciones máximas; cartera de n pólizas.',
    cuando: '«La frecuencia es … y la severidad es …». Sirve para los apartados de media, desviación, CVaR, prima, riesgo del asegurador, probabilidad de perder dinero y n mínimo de pólizas.',
    que: 'Construye la indemnización anual de una póliza y = S₁ + … + S<sub>N</sub> (composición de frecuencia y severidad, tema 3). La media y la desviación salen de la fórmula (26); el CVaR (o la medida elegida) necesita la distribución completa de y, que se obtiene discretizando la severidad y componiendo de forma exacta (equivale al método de Panjer; también puede simularse por Monte Carlo). Con ello se calculan la prima, el riesgo que asume el asegurador y la probabilidad de perder dinero.',
    groups: [
      { title: 'Frecuencia N', fields: [
        { id: 'grOn', type: 'check', label: 'La frecuencia depende del grupo de asegurado (G1, G2…): una tabla por grupo', def: false, wide: true, tag: '1/16 exámenes' },
        { id: 'grX', type: 'text', label: 'Valores de N (separados por «;»)', def: '0; 1; 2', wide: true, show: v => v.grOn },
        { id: 'grRows', type: 'rows', label: 'Un grupo por fila: nº de pólizas (o peso) y probabilidades de cada valor de N', cols: [{ id: 'w', label: 'Pólizas', w: '24%' }, { id: 'p', label: 'Probabilidades (separadas por «;»)', type: 'text' }], def: [{ w: '30.000', p: '0,5; 0,4; 0,1' }, { w: '30.000', p: '0,4; 0,4; 0,2' }, { w: '40.000', p: '0,4; 0,3; 0,3' }], show: v => v.grOn },
        ...P.withShow(P.famFields('N_', P.FR, Object.keys(P.FR), 'binneg'), v => !v.grOn)] },
      { title: 'Severidad S', fields: P.famFields('S_', P.CF, P.CF_POS.concat(['mixtura', 'constante', 'discreta']), 'lognormal') },
      {
        title: 'Medida de riesgo y principio de prima', fields: [
          ...P.measFields('m_'),
          { id: 'info_p', type: 'info', html: 'Π(y) = a·𝔼(y) + b·ρ(−y). &nbsp;Ej.: 1,05·𝔼(y) + 0,1·CVaR<sub>99%</sub>(−y) ⇒ a = 1,05, b = 0,1.<br>• <b>Principio del valor esperado (PPVE)</b> con recargo de seguridad k₁: Π = (1 + k₁)·𝔼(y) ⇒ a = 1 + k₁, b = 0 (k₁ = 10 % ⇒ a = 1,1, b = 0).<br>• Prima pura (solo 𝔼(y)): a = 1, b = 0.<br>• Si el enunciado da <b>dos principios de prima</b> (p. ej. apartados b) y c)), el primero va aquí y el segundo en «Segunda prima o prima de referencia» (a₂, b₂), con la medida de arriba; las probabilidades de pérdida salen para las dos.' },
          { id: 'A', type: 'num', label: 'a (coeficiente de 𝔼(y))', def: '1,05' },
          { id: 'B', type: 'num', label: 'b (coeficiente de ρ(−y))', def: '0,1' }
        ]
      },
      {
        title: 'Apartado · Franquicia e indemnización máxima (cota o límite, por siniestro o anual)', optional: true, openIf: v => v.d || v.L || v.F || v.Dg, fields: [
          { id: 'limMode', type: 'sel', label: '¿Cómo pide el enunciado estas limitaciones?', def: 'sep', wide: true, opts: [['sep', '«Vuelva a determinar la prima si…»: primero sin limitaciones y luego cada una en su apartado'], ['base', 'Forman parte del modelo desde el principio (todo se calcula ya con ellas)']] },
          { id: 'd', type: 'num', label: 'Franquicia por siniestro d', def: '', ph: 'sin franquicia', help: 'Cada siniestro paga (S − d)⁺' },
          { id: 'L', type: 'num', label: 'Indemnización máx. por siniestro', def: '', ph: 'sin límite', help: 'Cada siniestro paga min{S, L}' },
          { id: 'F', type: 'num', label: 'Indemnización máx. anual F', def: '', ph: 'sin límite', help: 'Se paga min{y, F}', wide: true },
          { id: 'Dg', type: 'num', label: 'Franquicia sobre el coste anual D: se paga (y − D)⁺', def: '', ph: 'sin franquicia anual', help: '«Franquicia igual a 5» aplicada al coste agregado: calcula todo también para (y − D)⁺', wide: true }
        ]
      },
      {
        title: 'Apartado · Segunda prima o prima de referencia', optional: true, openIf: v => v.A2 || v.B2 || v.refP, fields: [
          { id: 'A2', type: 'num', label: 'Segunda prima Π₂: a₂', def: '', ph: 'opcional', help: 'Si el enunciado da dos principios (Π₁ y Π₂)' },
          { id: 'B2', type: 'num', label: 'Segunda prima Π₂: b₂', def: '', ph: 'opcional' },
          { id: 'refP', type: 'num', label: 'Prima de referencia (a priori)', def: '', ph: 'opcional', help: 'Calcula el % de reducción/recargo de Π frente a ella', wide: true }
        ]
      },
      {
        title: 'Apartado · Probabilidades de perder o de ganar', optional: true, openIf: v => v.eps || v.gfrac || v.ncond || v.lossF, fields: [
          { id: 'eps', type: 'num', label: 'Objetivo IP(pérdida) ≤ ε ⇒ k mínimo', def: '', ph: 'opcional (p. ej. 20 %)', help: 'Calcula el k mínimo de Π = (1+k)𝔼(y) + b·ρ(−y)', wide: true },
          { id: 'gfrac', type: 'num', label: 'IP(ganar al menos esta fracción de Π)', def: '', ph: 'p. ej. 0,5', help: 'IP(Π − y ≥ f·Π) = IP(y ≤ (1 − f)Π)' },
          { id: 'ncond', type: 'num', label: 'Condicionar a N = n y a N ≤ n', def: '', ph: 'p. ej. 1', help: 'IP(ganar | N = n) e IP(ganar | N ≤ n); usa la fracción anterior si la hay' },
          { id: 'lossF', type: 'num', label: 'IP(pérdidas > f·Π): f =', def: '', ph: 'p. ej. 0,85', help: 'Pérdidas = y − Π; IP(y − Π > f·Π) = IP(y > (1 + f)Π)' }
        ]
      },
      {
        title: 'Apartado · Otras medidas de riesgo', optional: true, openIf: v => v.extra, fields: [
          { id: 'extra', type: 'text', label: 'Otras medidas a calcular', def: '', ph: 'p. ej. VaR 95; CVaR 95; SW 1', help: 'Se calculan para y (y para (y − D)⁺ si hay franquicia anual)', wide: true }
        ]
      },
      {
        title: 'Apartado · Distribución exacta por Panjer (severidad discreta)', optional: true, openIf: v => v.panjP, fields: [
          { id: 'panjP', type: 'num', label: 'Panjer: hasta U con IP(y > U) ≤', def: '', ph: 'p. ej. 0,3', help: 'Sólo con severidad discreta: tabla de Panjer hasta ese umbral', wide: true }
        ]
      },
      {
        title: 'Apartado · Cartera de n pólizas (riesgo individual y colectivo)', optional: true, openIf: v => v.n || v.epsN, fields: [
          { id: 'n', type: 'num', label: 'Número de pólizas n', def: '', ph: 'opcional' },
          { id: 'epsN', type: 'num', label: 'ε para el n mínimo', def: '', ph: 'p. ej. 5 %', help: 'n mínimo con IP(pérdida) ≤ ε y con ρ(nΠ − Y) ≤ 0' },
          { id: 'nD', type: 'num', label: 'De ellas, con la franquicia anual D', def: '', ph: 'p. ej. 2500 (la mitad)', help: 'Necesita la franquicia anual D del grupo de arriba' },
          { id: 'nMd', type: 'num', label: 'De ellas, con la franquicia por siniestro d', def: '', ph: 'p. ej. 1000', help: 'Usa la d del apartado «Franquicia e indemnización máxima»' },
          { id: 'nML', type: 'num', label: 'De ellas, con la indemnización máx. por siniestro L', def: '', ph: 'p. ej. 1000', help: 'Usa la L del apartado «Franquicia e indemnización máxima»' },
          { id: 'nMF', type: 'num', label: 'De ellas, con la indemnización máx. anual F', def: '', ph: 'opcional', help: 'Usa la F del apartado «Franquicia e indemnización máxima». El resto de pólizas va sin limitación', wide: true },
          { id: 'colOn', type: 'check', label: 'Riesgo colectivo: distribución exacta de la cartera (sin aproximar por la normal) y comparación', def: false, wide: true },
          { id: 'mkOn', type: 'check', label: 'La cartera usa otra medida de riesgo', def: false, wide: true },
          ...P.withShow(P.measFields('mk_', { type: 'CVaR', lvl: '95' }, 'Medida de riesgo de la cartera'), v => v.mkOn),
          { id: 'crOn', type: 'check', label: 'Reaseguro sobre la cartera: prima de toda la cartera con el tratado (como en «Recargos»)', def: false, wide: true, show: v => v.n },
          { id: 'crTr', type: 'text', label: 'Tratado (cópialo tal cual del enunciado)', def: '(y − 950.000)+ − (y − 1.150.000)+', wide: true, show: v => v.n && v.crOn, help: 'y es aquí la siniestralidad de toda la cartera. Ej.: 0,2y · retención 80 % · (y − U)+ · (y − 1,05𝔼(y))+' },
          { id: 'crT', type: 'sel', label: 'La expresión es', def: 'c', opts: [['c', 'el riesgo cedido y_c'], ['r', 'el riesgo retenido y_r']], show: v => v.n && v.crOn },
          { id: 'crK1', type: 'num', label: 'k₁ʳ de la reaseguradora', def: '0,02', show: v => v.n && v.crOn, help: 'Π_r = (1 + k₁ʳ)𝔼(y_c) + k₂ʳρ(−y_c). «1,02𝔼(y)» ⇒ k₁ʳ = 0,02, k₂ʳ = 0' },
          { id: 'crK2', type: 'num', label: 'k₂ʳ de la reaseguradora', def: '0', show: v => v.n && v.crOn }
        ]
      },
      {
        title: 'Apartados adicionales', optional: true, openIf: v => v.apRel || v.apSim || v.apModa || v.apK1, fields: [
          { id: 'apRel', type: 'check', label: 'Relación entre recargos de la prima: k₂ en función de k₁', def: false, wide: true, tag: 'clase' },
          { id: 'apK1', type: 'check', label: 'Recargo de seguridad k₁ (PPVE) que anula el riesgo de la reserva final', def: false, wide: true, tag: 'propuesto' },
          { id: 'k1R0', type: 'num', label: 'Reserva inicial R₀', def: '0', show: v => v.apK1 },
          { id: 'apModa', type: 'check', label: '¿Cuántas modas tiene la distribución de y? (densidad e interpretación)', def: false, wide: true, tag: 'propuesto' },
          { id: 'apSim', type: 'check', label: 'Procedimiento para estimar la distribución de y (simulación de Monte Carlo), al principio de la respuesta', def: false, wide: true, tag: '2/16 exámenes · clase' }
        ]
      },
      {
        title: 'Apartado · Contraste por Monte Carlo', optional: true, openIf: v => v.mc, fields: [
          { id: 'mc', type: 'check', label: 'Comprobar también por simulación de Monte Carlo', def: false },
          { id: 'mcn', type: 'num', label: 'Nº de simulaciones', def: '100000' },
          { id: 'seed', type: 'num', label: 'Semilla', def: '12345' }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      let grp = null;
      if (V.b('grOn')) {
        const xs = V.list('grX'), rows = (V.raw.grRows || []).filter(r => String(r.p || '').trim());
        if (!rows.length) throw new Error('Escribe al menos un grupo.');
        grp = rows.map((r, i) => { const w = T.parseNum(r.w), ps = String(r.p).split(/[;|]+/).map(x => T.parseNum(x.trim())).filter(x => !isNaN(x)); if (!(w > 0)) throw new Error(`Grupo ${i + 1}: número de pólizas no válido.`); if (ps.length !== xs.length) throw new Error(`Grupo ${i + 1}: hace falta una probabilidad por cada valor de N (${xs.length}).`); const sp0 = ps.reduce((a, b) => a + b, 0); if (Math.abs(sp0 - 1) > 1e-6) throw new Error(`Grupo ${i + 1}: las probabilidades suman ${f(sp0)}, no 1.`); return { w, ps }; });
        const W = grp.reduce((a, g) => a + g.w, 0), pmix = xs.map((_, j) => grp.reduce((a, g) => a + g.w / W * g.ps[j], 0));
        grp.xs = xs; grp.W = W; grp.pmix = pmix;
      }
      const Nb = grp ? { D: T.freqTable(grp.xs, grp.pmix), fam: 'tabla', ex: `N depende del grupo. Para un asegurado genérico (sin saber su grupo), por el teorema de las probabilidades totales, IP(N = n) = Σ IP(G)·IP(N = n | G), con IP(G) = pólizas del grupo/total (${grp.map(g => f(g.w)).join(' + ')} = ${f(grp.W)}):` + eq(grp.xs.map((x, j) => `IP(N = ${f(x)}) = ${grp.map(g => `${f(g.w / grp.W, 4)} × ${f(g.ps[j])}`).join(' + ')} = ${f(grp.pmix[j])}`).join('<br>')) } : P.buildFam(V, 'N_', P.FR), Sb = P.buildFam(V, 'S_', P.CF);
      if (grp) { const Dm = Nb.D; Nb.ex += ` Por tanto 𝔼(N) = ${f(Dm.mean)} y σ²(N) = ${f(Dm.var)}.`; }
      const sepLim = V.s('limMode') !== 'base', dIn = V.nOpt('d') || 0, LIn = V.nOpt('L'), FIn = V.nOpt('F');
      const d = sepLim ? 0 : dIn, L = sepLim ? null : LIn, F = sepLim ? null : FIn;
      if (dIn < 0) throw new Error('La franquicia no puede ser negativa.');
      if (LIn !== null && !(LIn > 0)) throw new Error('La indemnización máxima por siniestro debe ser positiva.');
      if (FIn !== null && !(FIn > 0)) throw new Error('La indemnización máxima anual debe ser positiva.');
      const Dg = V.nOpt('Dg'); if (Dg !== null && !(Dg > 0)) throw new Error('La franquicia anual debe ser positiva.');
      const sp = P.buildMeas(V, 'm_'); const A = V.n('A'), B = V.n('B');
      const mc = V.b('mc') ? { n: Math.min(2e6, Math.round(V.n('mcn', { pos: 1 }))), seed: Math.round(V.n('seed')) } : null;
      const r = T.compound({ freq: Nb.D, sev: Sb.D, d, L, F, mc });
      const D = r.dist;
      const Ey = F !== null ? D.mean : r.Ey, sdy = F !== null ? D.sd : r.sdy;
      const rho = T.risk(D, sp), Pi = A * Ey + B * rho, ploss = D.sf(Pi), p0 = r.Py0;
      const RN = rn(sp);
      R.tile('𝔼(y)', Ey, { main: true }).tile('σ(y)', sdy, { main: true }).tile(RN, rho, { main: true });
      if (A !== 1 || B !== 0) R.tile('Prima Π(y)', Pi, { main: true }).tile(`Riesgo ${rn(sp, 'Π(y) − y')}`, rho - Pi);
      R.tile('IP(pérdida) = IP(y > Π)', ploss, { hint: 'probabilidad de que la compañía pierda dinero' }).tile('IP(y = 0)', p0, { hint: 'se queda con el 100 % de la prima' });
      R.key('E', Ey).key('sd', sdy).key('rho', rho).key('prima', Pi).key('riesgo', rho - Pi).key('ploss', ploss).key('p0', p0);
      if (sp.type === 'CVaR') { const va = D.VaR(sp.mu); R.tiles.splice(3, 0, { l: `VaR<sub>${level(sp)}</sub>(−y)`, v: va }); R.key('var', va); }
      R.uses(Nb.fam === 'poisson' ? 'pois' : Nb.fam === 'binneg' || Nb.fam === 'geometrica' ? 'nb24' : null);
      if (Nb.mode === 'pg') R.uses('pg29');
      if (Sb.fam === 'mixtura') R.uses('mixt27');
      if (Sb.fam === 'lognormal') R.uses('ln67'); if (Sb.fam === 'gamma' || Sb.fam === 'exponencial') R.uses('gam12');
      R.uses('comp26'); if (d > 0 || L !== null || F !== null) R.uses('franq');

      R.step('Frecuencia N', Nb.ex);
      R.step('Severidad S', Sb.ex);
      const mods = d > 0 || L !== null;
      if (mods) {
        const pay = (d > 0 ? `(S − ${f(d)})<sup>+</sup>` : 'S');
        R.step('Indemnización por siniestro', `Cada siniestro paga P = ${L !== null ? `min{${pay}, ${f(L)}}` : pay}.` +
          eq(`𝔼(P) = ${vv(r.EP)}, &nbsp; σ²(P) = ${vv(r.VP)}${d > 0 ? `, &nbsp; IP(P = 0) = F<sub>S</sub>(${f(d)}) = ${f(r.P0pay)}` : ''}`) +
          (Sb.fam === 'exponencial' && d > 0 && L === null ? `Comprobación (autorréplica): 𝔼((S − d)<sup>+</sup>) = β·e<sup>−d/β</sup> = ${f(Sb.D.mean * Math.exp(-d / Sb.D.mean))}.` : ''));
      }
      const S_ = mods ? 'P' : 'S';
      R.step('Momentos del coste agregado (ec. 26)', eq(`𝔼(y) = 𝔼(N)·𝔼(${S_}) = ${f(r.EN)} × ${f(r.EP)} = ${vv(r.Ey)}`) +
        eq(`σ²(y) = 𝔼(N)σ²(${S_}) + σ²(N)𝔼(${S_})² = ${f(r.EN)} × ${f(r.VP)} + ${f(r.VN)} × ${f(r.EP)}² = ${f(r.Vy)} ⇒ σ(y) = ${vv(r.sdy)}`));
      if (F !== null) R.step(`Indemnización máxima anual F = ${f(F)}`, `La compañía paga min{y, F}:` + eq(`𝔼(min{y, F}) = 𝔼(y) − 𝔼((y − F)<sup>+</sup>) = ${f(r.Ey)} − ${f(r.Ey - D.mean)} = ${vv(D.mean)}; &nbsp; σ = ${vv(D.sd)}; &nbsp; IP(y ≥ F) = ${f(D.pAt(F))}`));
      R.step(`Riesgo ${RN}`, `No hay fórmula cerrada para la distribución de y. Se discretiza la severidad (paso h = ${f(r.h, 4)}) y se compone exactamente (resultado equivalente al de la fórmula de Panjer, ec. 65; también puede estimarse por Monte Carlo).` +
        eq(P.genExplain(sp, D, rho, 'compuesta')));
      if (A !== 1 || B !== 0) {
        R.step('Prima', eq(`Π(y) = ${f(A)}·𝔼(y) + ${f(B)}·${RN} = ${f(A)} × ${f(Ey)} + ${f(B)} × ${f(rho)} = ${vv(Pi)}`));
        R.step('Riesgo del asegurador tras cobrar la prima', eq(`${rn(sp, 'Π(y) − y')} = ${RN} − Π(y) = ${f(rho)} − ${f(Pi)} = ${vv(rho - Pi)}`) +
          'Por invarianza por traslaciones. ' + (rho - Pi > 0 ? 'Es positivo: póliza a póliza el asegurador asume un riesgo alto, pero lo acepta porque se mitiga diversificando con muchos asegurados; el riesgo conjunto de la cartera tras cobrar las primas debe ser nulo o negativo.' : 'Es ≤ 0: la prima cubre el riesgo de la póliza.'));
      }
      {
        var closed = null;
        if (Nb.fam === 'tabla' && !mods && F === null && Nb.D.nmax <= 6) {
          const pm = Nb.D.pmTab, S0 = Sb.D, terms = []; let ok = true;
          for (let n = 1; n <= Nb.D.nmax; n++) {
            if (!(pm[n] > 0)) continue;
            let t;
            if (Sb.fam === 'normal') t = `Φ((x − ${f(n * S0.mean)})/${n === 1 ? f(S0.sd) : '(' + f(S0.sd) + '√' + n + ')'})`;
            else if (Sb.fam === 'exponencial' || (Sb.fam === 'gamma' && S0.al)) t = `F<sub>Gamma(${f(n * S0.al)}; ${f(S0.be)})</sub>(x)`;
            else if (Sb.fam === 'constante') t = `𝟙(x ≥ ${f(n * S0.xs[0])})`;
            else { ok = false; break; }
            terms.push(`${f(pm[n])}·${t}`);
          }
          const nz = []; for (let n = 1; n <= Nb.D.nmax; n++) if (pm[n] > 0) nz.push(n);
          const single = ok && Sb.fam === 'normal' && nz.length === 1 ? { p1: pm[nz[0]], M: nz[0] * S0.mean, Sd: S0.sd * Math.sqrt(nz[0]) } : null;
          const dens = [], fexp = [];
          if (ok) for (let n = 1; n <= Nb.D.nmax; n++) {
            if (!(pm[n] > 0)) continue;
            if (Sb.fam === 'normal') { const sd = n === 1 ? f(S0.sd) : `${f(S0.sd)}√${n}`; dens.push(`${f(pm[n])}·φ((x − ${f(n * S0.mean)})/${n === 1 ? sd : '(' + sd + ')'})/${n === 1 ? sd : '(' + sd + ')'}`); }
            else if (Sb.fam === 'exponencial' || Sb.fam === 'gamma') {
              const a = n * S0.al, be = S0.be;
              dens.push(`${f(pm[n])}·${Math.abs(a - 1) < 1e-12 ? '' : `x${Math.abs(a - 2) < 1e-12 ? '' : `<sup>${f(a - 1)}</sup>`}·`}e<sup>−x/${f(be)}</sup>/${Math.abs(a - 1) < 1e-12 ? f(be) : `(${Math.abs(a - Math.round(a)) < 1e-12 ? (Math.round(a) <= 2 ? '' : `${f(Math.round(a) - 1)}!·`) : `Γ(${f(a)})·`}${f(be)}<sup>${f(a)}</sup>)`}`);
              if (Math.abs(a - Math.round(a)) < 1e-12) { const k = Math.round(a); fexp.push(`${f(pm[n])}·[1 − e<sup>−x/${f(be)}</sup>${k > 1 ? `(${Array.from({ length: k }, (_, j) => j === 0 ? '1' : j === 1 ? `x/${f(be)}` : `(x/${f(be)})<sup>${j}</sup>/${j}!`).join(' + ')})` : ''}]`); }
            }
          }
          if (ok) closed = { disc: Sb.fam === 'constante' || Sb.fam === 'const', dens: dens.length ? dens.join(' + ') : null, fexp: fexp.length ? `F<sub>y</sub>(x) = ${f(pm[0])} + ${fexp.join(' + ')}` : null, single, expr: `F<sub>y</sub>(x) = ${f(pm[0])} + ${terms.join(' + ')}`, p0: pm[0], why: Sb.fam === 'exponencial' ? 'la suma de n exponenciales de media β es una Gamma(n; β)' : Sb.fam === 'normal' ? 'la suma de n normales independientes N(m; s) es N(nm; s√n)' : Sb.fam === 'gamma' ? 'la suma de n Gamma(α; β) independientes es Gamma(nα; β)' : 'la severidad es constante' };
        }
        const ePay = d > 0 && L !== null ? `∫<sub>${f(d)}</sub><sup>${f(d + L)}</sup>(1 − F<sub>S</sub>(x))dx` : d > 0 ? `∫<sub>${f(d)}</sub><sup>∞</sup>(1 − F<sub>S</sub>(x))dx` : `∫<sub>0</sub><sup>${f(L)}</sup>(1 − F<sub>S</sub>(x))dx`;
        const bE = Sb.D.mean, slG = Sb.fam !== 'exponencial' && (d > 0) !== (L !== null) ? P.slFam(Sb.fam, Sb.D, d > 0 ? d : L) : null, expTxt = slG ? (d > 0 ? ` (con la fórmula de la familia, 𝔼((S − d)<sup>+</sup>) = ${slG})` : ` (𝔼(min{S, L}) = 𝔼(S) − 𝔼((S − L)<sup>+</sup>), con 𝔼((S − L)<sup>+</sup>) = ${slG} = ${f(Sb.D.SL(L))})`) : Sb.fam === 'exponencial' && d > 0 && L === null ? ` (para la exponencial, por la falta de memoria, 𝔼((S − d)<sup>+</sup>) = β·e<sup>−d/β</sup> = ${f(bE)} × e<sup>−${f(d)}/${f(bE)}</sup>)` : Sb.fam === 'exponencial' && !d && L !== null ? ` (para la exponencial, 𝔼(min{S, L}) = β(1 − e<sup>−L/β</sup>) = ${f(bE)} × (1 − e<sup>−${f(L)}/${f(bE)}</sup>))` : '';
        const exp2 = Sb.fam === 'exponencial' && d > 0 && L === null ? ` (exponencial: 2β²e<sup>−d/β</sup>)` : Sb.fam === 'exponencial' && !d && L !== null ? ` (exponencial: 2β²(1 − e<sup>−L/β</sup>) − 2βL·e<sup>−L/β</sup>)` : '';
        const modTxt = mods ? `<br>Con ${d > 0 ? `una franquicia por siniestro de ${f(d)}` : ''}${d > 0 && L !== null ? ' y ' : ''}${L !== null ? `una indemnización máxima por siniestro de ${f(L)}` : ''}, la compañía paga por cada siniestro P = ${L !== null ? `min{${d > 0 ? '(S − ' + f(d) + ')<sup>+</sup>' : 'S'}, ${f(L)}}` : `(S − ${f(d)})<sup>+</sup>`}. Sus momentos son` +
          eq(`𝔼(P) = ${ePay} = ${vv(r.EP)}${expTxt}<br>𝔼(P²) = 2${ePay.replace('(1 − F', '(x − ' + (d > 0 ? f(d) : '0') + ')(1 − F').replace('(x − 0)', 'x')} = ${f(r.VP + r.EP * r.EP)}${exp2} ⇒ σ²(P) = 𝔼(P²) − 𝔼(P)² = ${f(r.VP + r.EP * r.EP)} − ${f(r.EP)}² = ${vv(r.VP)}`) +
          (d > 0 ? `Además, un siniestro no paga nada con probabilidad IP(P = 0) = F<sub>S</sub>(${f(d)}) = ${f(r.P0pay)}.` : '') : '';
        if (V.b('apSim')) {
          const ND = Nb.D, bnB = ND.th ? (1 - ND.th) / ND.th : null;
          const rng = { poisson: `Poisson(${f(ND.mean)}) (por inversión: U uniforme y n es el primer valor con F<sub>N</sub>(n) ≥ U)`, tabla: 'según su tabla (inversión: U uniforme y se busca el valor n con F(n − 1) < U ≤ F(n))', binneg: ND.th ? `BN(α = ${f(ND.al)}; θ = ${f(ND.th)}) como mixtura Poisson–Gamma: primero λ ∼ Gamma(α = ${f(ND.al)}; β = (1 − θ)/θ = ${f(bnB)}) y después n ∼ Poisson(λ) (o por inversión de la función de distribución de N)` : 'binomial negativa (como mixtura Poisson–Gamma o por inversión)' }[Nb.fam] || 'su distribución';
          const kInt = Sb.fam === 'gamma' && Sb.D.al && Math.abs(Sb.D.al - Math.round(Sb.D.al)) < 1e-9 ? Math.round(Sb.D.al) : null;
          const parTxt = (Nb.fam === 'binneg' && ND.th ? `N ∼ BN con 𝔼(N) = ${f(ND.mean)} y σ²(N) = ${f(ND.var)} ⇒ θ = 𝔼/σ² = ${f(ND.th)} y α = 𝔼·θ/(1 − θ) = ${f(ND.al)}. ` : '') + (kInt ? `S es una Erlang (gamma de forma entera) con 𝔼(S) = ${f(Sb.D.mean)} y σ²(S) = ${f(Sb.D.var)} ⇒ k = 𝔼²/σ² = ${kInt} y β = σ²/𝔼 = ${f(Sb.D.be)}: es la suma de ${kInt} exponenciales independientes de media ${f(Sb.D.be)}.` : '');
          R.sec('Procedimiento para estimar la distribución de y').ans('Procedimiento (simulación de Monte Carlo).', `y = S₁ + … + S<sub>N</sub> no tiene una distribución con fórmula cerrada, pero se puede estimar por simulación de Monte Carlo. ${parTxt ? 'Parámetros: ' + parTxt : ''}<br>` +
            `• Paso 1: generar una realización n de N, ${rng}.<br>• Paso 2: si n = 0, el coste del año es y = 0.<br>` +
            `• Paso 3: si n ≥ 1, generar n severidades independientes S₁, …, S<sub>n</sub>${Sb.fam === 'mixtura' ? ' (para cada siniestro se elige primero su tipo con sus probabilidades y después su severidad)' : Sb.fam === 'lognormal' ? ' con S = e<sup>m+sZ</sup>, Z ∼ N(0,1)' : Sb.fam === 'exponencial' ? ` por inversión: S = −β·log(1 − U) = −${f(Sb.D.mean)}·log(1 − U), con U uniforme en (0, 1)` : Sb.fam === 'normal' ? ' con S = m + sZ, Z ∼ N(0,1)' : kInt ? `, cada una como suma de ${kInt} exponenciales: S = −${f(Sb.D.be)}·(log U₁ + … + log U<sub>${kInt}</sub>), con U<sub>j</sub> uniformes independientes en (0, 1)` : Sb.fam === 'gamma' ? ' con un generador de la gamma' : ''}${mods ? ', aplicar ' + (d > 0 ? `la franquicia (S − ${f(d)})<sup>+</sup>` : '') + (d > 0 && L !== null ? ' y ' : '') + (L !== null ? `el límite min{·, ${f(L)}}` : '') : ''} y sumarlas: y = S₁ + … + S<sub>n</sub>${F !== null ? `, y pagar min{y, ${f(F)}}` : ''}.<br>` +
            `• Paso 4: repetir los pasos 1 a 3 un número grande de veces M (p. ej. 100.000), con realizaciones independientes.<br>` +
            `• Paso 5: la muestra y₁, …, y<sub>M</sub> aproxima la distribución de y: su histograma estima la densidad y la proporción de valores ≤ x estima F<sub>y</sub>(x). La media y la desviación muestrales estiman 𝔼(y) y σ(y); ${sp.mu !== undefined ? `ordenando la muestra y<sub>(1)</sub> ≤ … ≤ y<sub>(M)</sub>, VaR<sub>${T.fmtPctLevel(1 - sp.mu)}</sub>(−y) ≈ y<sub>(⌈${f(1 - sp.mu)}·M⌉)</sub> (el percentil ${T.fmtPctLevel(1 - sp.mu)}) y CVaR<sub>${T.fmtPctLevel(1 - sp.mu)}</sub>(−y) ≈ media de los ${f(sp.mu)}·M valores más altos (con M = 100.000, la media de los ${f(sp.mu * 100000)} mayores)` : 'el VaR es el percentil correspondiente y el CVaR la media de los valores que lo superan'}${['SW', 'SDPT', 'Wang', 'DPT'].includes(sp.type) ? '; las medidas espectrales y de distorsión se estiman ponderando los valores ordenados con su función de pesos' : ''}.<br>` +
            (Sb.fam === 'exponencial' || Sb.fam === 'gamma' ? `También se puede escribir analíticamente: condicionando a N, y la suma de n ${Sb.fam === 'exponencial' ? 'exponenciales de media β' : `Gamma(${f(Sb.D.al)}; ${f(Sb.D.be)})`} es una Gamma(${Sb.fam === 'exponencial' ? 'n' : `${f(Sb.D.al)}n`}; ${f(Sb.D.be)}), luego F<sub>y</sub>(x) = IP(N = 0) + Σ<sub>n≥1</sub> IP(N = n)·F<sub>Gamma(${Sb.fam === 'exponencial' ? 'n' : `${f(Sb.D.al)}n`}; ${f(Sb.D.be)})</sub>(x), que se suma numéricamente truncando la serie.<br>` : '') + `Alternativa exacta: discretizar la severidad y aplicar la fórmula recursiva de Panjer (o la composición por FFT), que es lo que hace esta calculadora; da lo mismo que la simulación sin su error aleatorio. Como comprobación, la media y la varianza simuladas deben parecerse a 𝔼(y) = 𝔼(N)𝔼(S) = ${f(r.Ey)} y σ²(y) = 𝔼(N)σ²(S) + σ²(N)𝔼(S)² = ${f(r.Vy)}.`);
        }
        R.sec('Coste agregado: media, desviación, riesgo y prima').ans('Media y desviación.', `El coste anual es y = P₁ + … + P<sub>N</sub>, una suma de un número aleatorio N de indemnizaciones independientes e independientes de N.<br>Frecuencia: ${Nb.ex}<br>Severidad: ${Sb.ex}${modTxt}<br>Por la ley de la esperanza total y la de la varianza total (condicionando a N), 𝔼(y) = 𝔼(N)𝔼(${S_}) y σ²(y) = 𝔼(N)σ²(${S_}) + σ²(N)𝔼(${S_})²:` +
          eq(`𝔼(y) = ${f(r.EN)} × ${f(r.EP)} = ${vv(r.Ey)}<br>σ²(y) = ${f(r.EN)} × ${f(r.VP)} + ${f(r.VN)} × ${f(r.EP)}² = ${f(r.Vy)} ⇒ σ(y) = ${vv(r.sdy)}`) +
          (F !== null ? `Como la compañía paga como máximo ${f(F)} al año, la indemnización anual es min{y, ${f(F)}}:` + eq(`𝔼(min{y, ${f(F)}}) = 𝔼(y) − 𝔼((y − ${f(F)})<sup>+</sup>) = ${f(r.Ey)} − ${f(r.Ey - D.mean)} = ${vv(D.mean)}`) + `con desviación ${vv(D.sd)} y IP(y ≥ ${f(F)}) = ${f(D.pAt(F))} (obtenidas de la distribución numérica de y).` : ''));
        if (closed) R.uses('tpt');
        if (closed) R.ans('Distribución del coste global.', `Como N solo toma unos pocos valores, la distribución de y sale del teorema de las probabilidades totales, condicionando al número de siniestros: F<sub>y</sub>(x) = Σ IP(N = n)·F<sub>y|N=n</sub>(x). Si N = 0, y = 0; si N = n ≥ 1, y es la suma de n severidades independientes, y ${closed.why}. Por tanto, para x ≥ 0,` +
          eq(closed.expr) + (closed.fexp ? `que, escrita con la función de distribución de la Erlang, es` + eq(closed.fexp) : '') +
          (Sb.fam === 'constante' ? `Como la severidad es constante, y es discreta: toma los valores ${Nb.D.pmTab.map((p, k) => p > 0 ? `${f(k * Sb.D.mean)} (prob. ${f(p)})` : null).filter(Boolean).join(', ')}. ` : `La distribución es mixta: tiene una masa de probabilidad IP(y = 0) = IP(N = 0) = ${f(closed.p0)} en el cero (años sin siniestros) y, para x > 0, ${closed.dens ? 'densidad' : 'una parte continua.'}` + (closed.dens ? eq(`f<sub>y</sub>(x) = ${closed.dens}`) : ' ')) + `Con ella se calculan los percentiles, el VaR y el CVaR.`);
        R.uses(MK(sp.type)); if (r.unit && !(Nb.D.ab && F === null)) R.uses('panjer65');
        R.ans(`${RN}.`, (closed ? `Con la distribución de y obtenida arriba,` + eq(closed.expr + ', x ≥ 0') + `${sp.type === 'VaR' || sp.type === 'CVaR' ? (closed.single && (1 - sp.mu) > closed.p0 ? (() => { const c = closed.single, q = (1 - sp.mu - closed.p0) / c.p1, z = T.PhiInv(q); return `El VaR es el x tal que F<sub>y</sub>(x) = ${f(1 - sp.mu)}:` + eq(`${f(closed.p0)} + ${f(c.p1)}·Φ((x − ${f(c.M)})/${f(c.Sd)}) = ${f(1 - sp.mu)} ⇒ Φ(z) = (${f(1 - sp.mu)} − ${f(closed.p0)})/${f(c.p1)} = ${f(q)} ⇒ z = Φ<sup>−1</sup>(${f(q)}) = ${f(z)} ⇒ x = ${f(c.M)} + ${f(c.Sd)} × ${f(z)} = ${f(c.M + c.Sd * z)}`) + (sp.type === 'CVaR' ? 'y con él' : ''); })() : (closed.disc ? `Como y es discreta, el VaR es el primer valor x con F<sub>y</sub>(x) ≥ ${f(1 - sp.mu)}, que leo directamente en la tabla de valores de y:` : `El VaR es el x tal que F<sub>y</sub>(x) = ${f(1 - sp.mu)}, que resuelvo en la hoja de cálculo con «Buscar objetivo» (cambio x hasta que F<sub>y</sub>(x) vale ${f(1 - sp.mu)}):`)) : 'Con esa distribución:'}`
          : `La distribución de y no tiene expresión cerrada, así que la obtengo numéricamente: discretizo la severidad y aplico la recursión de Panjer, que da lo mismo que simular por Monte Carlo con muchísimas simulaciones. Con esa distribución:`) + (closed && closed.single && sp.type === 'VaR' && (1 - sp.mu) > closed.p0 ? '' : eq(P.genExplain(sp, D, rho, closed ? 'cont' : 'compuesta').replace(/ \(ec\. [\d, ]+\)/g, '').replace(/ \(media de y en el [\s\S]*\)$/, ''))) +
          (sp.type === 'CVaR' && closed && !closed.disc ? `donde el VaR es el x que he obtenido con «Buscar objetivo» y 𝔼((y − VaR)<sup>+</sup>) = ∫<sub>VaR</sub><sup>∞</sup>(1 − F<sub>y</sub>(x))dx, que calculo en la hoja de cálculo sumando 1 − F<sub>y</sub>(x) sobre una rejilla fina de x (o con la fórmula cerrada de cada término gamma); así el CVaR es la media de y en el ${T.fmtPctLevel(sp.mu)} de peores casos.` : sp.type === 'CVaR' ? `donde VaR<sub>${level(sp)}</sub>(−y) es el percentil ${level(sp)} de y (lo busco en la columna de la distribución acumulada: el primer valor z con F<sub>y</sub>(z) ≥ ${f(1 - sp.mu)}; si trabajo con una muestra simulada, =PERCENTIL.INC(muestra; ${f(1 - sp.mu)})) y 𝔼((y − VaR)<sup>+</sup>) = Σ<sub>z > VaR</sub>(z − VaR)·IP(y = z), de modo que el CVaR es la media de y en el ${T.fmtPctLevel(sp.mu)} de peores casos.` : ''));
        if (V.b('apSim')) R.uses('mc72');
        if (A !== 1 || B !== 0) {
          R.uses('prima66');
          R.ans('Prima.', `Con el principio de prima dado,` + eq(`Π(y) = ${f(A)}·𝔼(y) + ${f(B)}·${RN} = ${f(A)} × ${f(Ey)} + ${f(B)} × ${f(rho)} = ${vv(Pi)}`));
          if (F !== null || L !== null || d) {
            const r0 = T.compound({ freq: Nb.D, sev: Sb.D }), rho0 = T.risk(r0.dist, sp), P00 = A * r0.Ey + B * rho0, dP = Pi - P00;
            const lim = [d ? `franquicia ${f(d)}` : '', L !== null ? `indemnización máxima por siniestro ${f(L)}` : '', F !== null ? `indemnización máxima anual ${f(F)}` : ''].filter(Boolean).join(' y ');
            R.key('prima0', P00).key('dPrima', dP);
            R.ans('Comparación con la prima sin la limitación.', `Sin la ${lim}, 𝔼(y) = ${f(r0.Ey)} y ${RN} = ${f(rho0)}, así que` + eq(`Π sin limitación = ${f(A)} × ${f(r0.Ey)} + ${f(B)} × ${f(rho0)} = ${vv(P00)}`) +
              `Con la ${lim} la prima ${dP < 0 ? 'baja' : 'sube'} a ${f(Pi)}: ${dP < 0 ? '−' : '+'}${f(Math.abs(dP))} (${(Math.abs(dP) / P00 * 100).toFixed(1).replace('.', ',')} %). ${dP < 0 ? `Sobre todo baja la parte de riesgo (${f(rho0)} → ${f(rho)}), porque el límite corta la cola, que es lo que penaliza la medida de riesgo.` : ''}`);
          }
          R.uses('trasl');
          R.ans('Riesgo del asegurador.', `Por la invarianza por traslaciones, ${/ \+ /.test(RN) ? 'ρ(Π(y) − y) = ρ(−y) − Π(y) (ρ es la medida de arriba)' : `${rn(sp, 'Π(y) − y')} = ${RN} − Π(y)`} = ${f(rho)} − ${f(Pi)} = ${vv(rho - Pi)}.` +
            (rho - Pi > 0 ? ` El asegurador acepta una prima que le deja un riesgo tan superior a cero porque ese riesgo se mitiga diversificando con otros asegurados: tras cobrar las primas, el riesgo global de la cartera debe ser nulo o negativo.` : ` La prima cubre el riesgo de la póliza.`));
        }
        const N0 = Nb.D.pmf ? Nb.D.pmf(0) : null, P0 = d > 0 ? r.P0pay : 0;
        R.ans('Probabilidad de pérdida.', `La compañía pierde dinero cuando la indemnización supera la prima${A === 1 && B === 0 ? ` (sin principio de prima dado, tomo la prima pura Π = 𝔼(y) = ${f(Ey)})` : ''}:` + eq(`IP(pérdida) = IP(y > Π) = 1 − F<sub>y</sub>(${f(Pi)}) = ${vv(ploss)}`) + `(F<sub>y</sub> la leo de la distribución de y obtenida arriba), luego no pierde con probabilidad ${vv(1 - ploss)}. Se queda con el 100 % de la prima cuando no paga nada, ${P0 > 0 ? `es decir, cuando ningún siniestro supera la franquicia: IP(y = 0) = Σ IP(N = n)·IP(P = 0)<sup>n</sup> = ${Nb.fam === 'poisson' ? `e<sup>−λ(1 − IP(P = 0))</sup> = e<sup>−${f(Nb.D.mean)} × ${f(1 - P0)}</sup> = ` : (Nb.fam === 'binneg' || Nb.fam === 'geometrica') ? `(θ/(1 − (1 − θ)IP(P = 0)))<sup>α</sup> = (${f(Nb.D.th)}/(1 − ${f(1 - Nb.D.th)} × ${f(P0)}))<sup>${f(Nb.D.al)}</sup> = ` : ''}${vv(p0)}` : N0 !== null ? `es decir, cuando no hay siniestros: IP(y = 0) = IP(N = 0) = ${Nb.fam === 'poisson' ? `e<sup>−${f(Nb.D.mean)}</sup> = ` : (Nb.fam === 'binneg' || Nb.fam === 'geometrica') ? `θ<sup>α</sup> = ${f(Nb.D.th)}<sup>${f(Nb.D.al)}</sup> = ` : ''}${vv(p0)}` : `IP(y = 0) = ${vv(p0)}`}.`);
      }
      R.step('Probabilidad de pérdida', eq(`IP(pérdida) = IP(y > Π(y)) = IP(y > ${f(Pi)}) = ${vv(ploss)} ⇒ IP(no perder) = ${vv(1 - ploss)}`) + eq(`IP(y = 0) = ${vv(p0)} &nbsp; (la compañía se queda con el 100 % de la prima)`));
      // Segunda prima
      const A2 = V.nOpt('A2'), B2 = V.nOpt('B2');
      if (A2 !== null || B2 !== null) {
        const a2 = A2 === null ? 1 : A2, b2 = B2 === null ? 0 : B2, P2 = a2 * Ey + b2 * rho, pl2 = D.sf(P2);
        R.tile('Prima Π₂(y)', P2, { main: true }).tile('IP(pérdida) con Π₂', pl2);
        R.key('prima2', P2).key('ploss2', pl2);
        R.step('Segunda prima Π₂', eq(`Π₂(y) = ${f(a2)}·𝔼(y)${b2 ? ` + ${f(b2)}·${RN}` : ''} = ${f(a2)} × ${f(Ey)}${b2 ? ` + ${f(b2)} × ${f(rho)}` : ''} = ${vv(P2)}`) + eq(`IP(y > Π₂) = ${vv(pl2)}`));
        R.sec('Segunda prima').ans('Segunda prima.', `Con el segundo principio, Π₂(y) = ${f(a2)} × ${f(Ey)}${b2 ? ` + ${f(b2)} × ${f(rho)}` : ''} = ${vv(P2)}, y la probabilidad de que la compañía pierda dinero es IP(y > ${f(P2)}) = ${vv(pl2)}.`);
      }
      // ── Otras medidas y franquicia sobre el coste anual (y − D)⁺ ──
      const extra = parseMeasList(V.s('extra'));
      let Zd = null;
      if (Dg !== null) {
        Zd = T.makeDisc(Array.from(D.xs, x => Math.max(x - Dg, 0)), Array.from(D.ps));
        Zd.VaR = mu => Math.max(D.VaR(mu) - Dg, 0);
        Zd.CVaR = mu => { if (mu >= 1) return Zd.mean; const v = D.VaR(mu); return Math.max(v - Dg, 0) + D.SL(Math.max(v, Dg)) / mu; };
        Zd.CVaRz = z => Zd.CVaR(T.Phi(z));
      }
      const lossF = V.nOpt('lossF');
      if (extra.length) {
        R.table(`Medidas de riesgo${Zd ? ' sin y con franquicia anual' : ''}`, ['Medida', 'De y', ...(Zd ? [`De (y − ${f(Dg)})<sup>+</sup>`] : [])], extra.map(e => [rn(e), T.risk(D, e), ...(Zd ? [T.risk(Zd, e)] : [])]), { top: true });
        extra.forEach((e, i) => { R.key('x' + (i + 1), T.risk(D, e)); if (Zd) R.key('xz' + (i + 1), T.risk(Zd, e)); });
        R.uses(...extra.map(e => MK(e.type)));
        R.sec('Otras medidas de riesgo').ans('Medidas de riesgo.', `Sobre la distribución de y (${r.unit ? 'exacta' : 'obtenida numéricamente'}): ${extra.map(e => `${rn(e)} = ${vv(T.risk(D, e))}`).join('; ')}.`);
      }
      if (lossF !== null) {
        const pl = D.sf((1 + lossF) * Pi); R.tile(`IP(pérdidas > ${f(lossF)}·Π)`, pl); R.key('plossF', pl);
        R.sec('Pérdidas superiores a una fracción de la prima').ans(`Pérdidas superiores al ${pct(lossF)} de la prima.`, `Las pérdidas son y − Π; superan ${f(lossF)}·Π si y > ${f(1 + lossF)} × ${f(Pi)} = ${f((1 + lossF) * Pi)}, lo que ocurre con probabilidad IP(y > ${f((1 + lossF) * Pi)}) = ${vv(pl)}.`);
      }
      if (Zd) {
        const Ez = Zd.mean, sdz = Zd.sd, rz = T.risk(Zd, sp), Pz = A * Ez + B * rz, plz = Zd.sf(Pz);
        R.tile(`𝔼((y − ${f(Dg)})<sup>+</sup>)`, Ez, { main: true }).tile(`σ((y − ${f(Dg)})<sup>+</sup>)`, sdz).tile(`${rn(sp, '−(y − ' + f(Dg) + ')<sup>+</sup>')}`, rz).tile('Prima con franquicia anual', Pz, { main: true }).tile('IP(pérdida) con franquicia', plz);
        R.key('Ez', Ez).key('sdz', sdz).key('rhoz', rz).key('primaz', Pz).key('plossz', plz);
        R.step(`Franquicia sobre el coste anual: z = (y − ${f(Dg)})<sup>+</sup>`, `La compañía sólo paga el exceso del coste anual sobre ${f(Dg)}. Como z es función no decreciente de y, VaR(−z) = (VaR(−y) − D)<sup>+</sup> y CVaR<sub>1−μ</sub>(−z) = (VaR − D)<sup>+</sup> + 𝔼((y − max{VaR, D})<sup>+</sup>)/μ:` +
          eq(`𝔼(z) = 𝔼((y − ${f(Dg)})<sup>+</sup>) = ${vv(Ez)}; &nbsp; σ(z) = ${vv(sdz)}; &nbsp; IP(z = 0) = IP(y ≤ ${f(Dg)}) = ${vv(D.cdf(Dg))}`) +
          eq(`${rn(sp, '−z')} = ${vv(rz)}; &nbsp; Π(z) = ${f(A)} × ${f(Ez)} + ${f(B)} × ${f(rz)} = ${vv(Pz)}; &nbsp; IP(z > Π) = ${vv(plz)}`));
        R.sec('Franquicia anual').ans(`Con franquicia anual de ${f(Dg)}.`, `Con la franquicia la compañía paga z = (y − ${f(Dg)})<sup>+</sup>. Su esperanza es 𝔼((y − ${f(Dg)})<sup>+</sup>) = ${vv(Ez)} y su desviación ${vv(sdz)}; ${rn(sp, '−z')} = ${vv(rz)}${extra.filter(e => rn(e) !== rn(sp)).length ? `; además ${extra.filter(e => rn(e) !== rn(sp)).map(e => `${rn(e, '−z')} = ${vv(T.risk(Zd, e))}`).join(', ')}` : ''}. La prima es Π(z) = ${f(A)} × ${f(Ez)} + ${f(B)} × ${f(rz)} = ${vv(Pz)} (frente a ${f(Pi)} sin franquicia) y la probabilidad de pérdidas es IP(z > ${f(Pz)}) = ${vv(plz)}${lossF !== null ? `; la de que las pérdidas superen el ${pct(lossF)} de la prima, IP(z > ${f((1 + lossF) * Pz)}) = ${vv(Zd.sf((1 + lossF) * Pz))}` : ''}.`);
        if (lossF !== null) R.key('plossFz', Zd.sf((1 + lossF) * Pz));
      }
      // Relación entre k1 y k2 para reproducir la prima
      if ((A !== 1 || B !== 0) && rho > 0) {
        const c0 = Pi / rho, c1 = Ey / rho;
        R.step('Relación entre k₁ y k₂ para obtener la misma prima', eq(`(1 + k₁)𝔼(y) + k₂·${RN} = Π ⇔ k₂ = Π/${RN} − (𝔼(y)/${RN})(1 + k₁) = ${f(c0)} − ${f(c1)}(1 + k₁)`) +
          `Por ejemplo, k₁ = 0 ⇒ k₂ = ${f(c0 - c1)}; k₂ = 0 ⇒ k₁ = ${f(Pi / Ey - 1)}; k₁ = −1 ⇒ k₂ = ${f(c0)}. Cuanto más recargo de seguridad, menos recargo por riesgo (relación lineal decreciente).`);
        if (V.b('apRel')) R.sec('Relación entre recargos').ans('Relación entre recargos.', `Escribiendo la misma prima como Π = (1 + k₁)𝔼(y) + k₂${RN} = ${f(Pi)} y despejando k₂:` + eq(`k₂ = Π/${RN} − (𝔼(y)/${RN})(1 + k₁) = ${f(Pi)}/${f(rho)} − (${f(Ey)}/${f(rho)})(1 + k₁) = ${f(c0)} − ${f(c1)}(1 + k₁)`) + (B === 0 ? `Como Π = ${f(A)}·𝔼(y), en forma compacta` + eq(`k₂ = (${f(A)} − 1 − k₁)·𝔼(y)/${RN} = (${f(A - 1)} − k₁) × ${f(c1)}`) : '') + `Es una recta decreciente: los dos recargos son sustitutivos. Cada punto que se baja k₁ se compensa subiendo k₂ solo ${f(c1, 4)} puntos, porque k₂ multiplica a ${RN}, que es ${f(rho / Ey, 4)} veces 𝔼(y): el recargo por riesgo «rinde» más por unidad. Sus extremos son k₁ = 0 ⇒ k₂ = ${f(c0 - c1)} y k₂ = 0 ⇒ k₁ = ${f(Pi)}/${f(Ey)} − 1 = ${f(Pi / Ey - 1)}; y con k₁ = −1 (prima proporcional al riesgo) k₂ = Π/${RN} = ${f(Pi)}/${f(rho)} = ${f(c0)}.`);
        R.key('kRel0', c0 - c1);
      }
      if (V.b('apK1')) {
        const R0k = V.n('k1R0'), Pk = rho - R0k, k1k = Pk / Ey - 1;
        R.key('k1anula', k1k).key('primaK1', Pk).key('pPerdK1', D.sf(Pk)).key('p2PiK1', D.sf(2 * Pk));
        R.sec('Recargo que anula el riesgo').ans('Recargo de seguridad que anula el riesgo.', `Con el principio del valor esperado, Π = (1 + k₁)𝔼(y). La reserva final es R₀ + Π − y y queremos que su riesgo sea cero. Por invariancia por traslaciones,` +
          eq(`ρ(R₀ + Π − y) = ${/ \+ /.test(RN) ? 'ρ(−y)' : RN} − R₀ − Π = 0 ⇒ Π = ${/ \+ /.test(RN) ? 'ρ(−y)' : RN} − R₀ = ${R0k ? f(rho) + ' − ' + f(R0k) + ' = ' : ''}${vv(Pk)}`) +
          eq(`k₁ = Π/𝔼(y) − 1 = ${f(Pk)}/${f(Ey)} − 1 = ${vv(k1k)}`) +
          `Con esa prima, la compañía pierde dinero cuando la indemnización supera lo cobrado:` + eq(`IP(y > Π) = IP(y > ${f(Pk)}) = ${vv(D.sf(Pk))}`) +
          `y la probabilidad de que la indemnización supere el doble de la prima es` + eq(`IP(y > 2Π) = IP(y > ${f(2 * Pk)}) = ${vv(D.sf(2 * Pk))}`));
      }
      if (V.b('apModa') && D.kind === 'disc') {
        const h = r.h || 1, xs = D.xs, ps = D.ps, n0 = D.pAt(0);
        const pos = []; for (let i = 0; i < D.n; i++) if (xs[i] > 1e-12) pos.push(i);
        const hi = D.VaR(0.0005), w = Math.max(1, Math.round((hi / h) / 150));
        const dens = pos.map(i => { let a = 0, c = 0; for (let j = Math.max(0, i - w); j <= Math.min(D.n - 1, i + w); j++) if (xs[j] > 1e-12) { a += ps[j]; c++; } return { x: xs[i], f: a / (c * h) }; }).filter(o => o.x <= hi);
        const fmax = Math.max(...dens.map(o => o.f)), modes = [];
        const W = Math.max(2, 3 * w);
        for (let k = 0; k < dens.length; k++) {
          let isMax = dens[k].f > 1e-4 * fmax;
          for (let j = Math.max(0, k - W); j <= Math.min(dens.length - 1, k + W) && isMax; j++) if (dens[j].f > dens[k].f) isMax = false;
          if (isMax && (!modes.length || dens[k].x - modes[modes.length - 1].x > 2 * W * h)) modes.push(dens[k]);
        }
        const nm = modes.length + (n0 > 0 ? 1 : 0);
        R.key('nModas', nm);
        R.sec('Modas de la distribución').ans('¿Cuántas modas?', `A partir de la distribución obtenida de y (discretizada con paso h = ${f(h, 4)}) se mira dónde la probabilidad se acumula:` +
          eq(`${n0 > 0 ? `Masa en y = 0: IP(y = 0) = IP(N = 0) = ${vv(n0)} (una «moda» puntual: el año sin siniestros)<br>` : ''}${modes.map((m, i) => `Máximo local ${i + 1} de la densidad: y ≈ ${f(m.x)}, f(y) ≈ ${f(m.f)}`).join('<br>')}`) +
          `En total la distribución tiene ${nm} moda${nm > 1 ? 's' : ''}${n0 > 0 ? ' (contando el átomo en 0)' : ''}. ${modes.length > 1 ? `Cada máximo de la parte continua corresponde a un «tipo» de año: ${Sb.fam === 'mixtura' ? 'la severidad es una mixtura, así que hay años dominados por siniestros moderados y años en los que aparece algún siniestro grave, que desplazan el coste mucho más a la derecha' : 'años con distinto número de siniestros, que se separan porque la severidad está concentrada'}.` : (Sb.fam === 'mixtura' ? 'La parte continua tiene un único máximo: aunque la severidad es una mixtura, los siniestros graves son tan poco frecuentes que no forman un segundo pico, sino una cola derecha larga (densidad pequeña pero que decae despacio), que es la que dispara las medidas de riesgo.' : 'La parte continua tiene un único máximo: el número de siniestros y la severidad se mezclan en una sola joroba.')} Esto confirma que y no es normal: una prima basada solo en media y desviación no recogería bien su cola.`);
        R.table('Densidad aproximada de y (parte continua)', ['y', 'f(y)'], dens.filter((_, k) => k % Math.max(1, Math.round(dens.length / 30)) === 0).map(o => [o.x, o.f]));
      }
      // Reducción frente a una prima de referencia
      const refP = V.nOpt('refP');
      if (refP !== null) {
        const red = (refP - Pi) / refP;
        R.tile(red >= 0 ? 'Reducción de prima' : 'Recargo de prima', Math.abs(red), { pct: 1, main: true }); R.key('red', red);
        R.step('Variación frente a la prima de referencia', eq(`(${f(refP)} − ${f(Pi)})/${f(refP)} = ${vv(red)} ⇒ ${red >= 0 ? 'reducción' : 'recargo'} del ${pct(Math.abs(red))}`));
        R.ans(red >= 0 ? 'Reducción.' : 'Recargo.', `Frente a la prima de referencia ${f(refP)}, el porcentaje de ${red >= 0 ? 'reducción' : 'recargo'} es (${f(refP)} − ${f(Pi)})/${f(refP)} = ${vv(Math.abs(red))} ≈ ${pct(Math.abs(red))}.`);
      }
      const eps0 = V.nOpt('eps');
      if (eps0 !== null) {
        const eps = eps0 >= 1 ? eps0 / 100 : eps0;
        const Pst = D.q(1 - eps), k = (Pst - B * rho) / Ey - 1;
        R.tile(`k mínimo (IP(pérdida) ≤ ${pct(eps)})`, k, { main: true });
        R.key('kmin', k);
        R.sec('Recargo mínimo para una probabilidad de pérdida').ans('Recargo mínimo.', `Para que IP(pérdida) ≤ ${pct(eps)} la prima debe alcanzar el percentil ${T.fmtPctLevel(1 - eps)} de y (IP(y > Π) ≤ ${f(eps)} ⇔ F<sub>y</sub>(Π) ≥ ${f(1 - eps)}), que leo en la distribución acumulada de y: ${f(Pst)}. Igualando la prima a ese valor, (1 + k) × ${f(Ey)} + ${f(B)} × ${f(rho)} = ${f(Pst)}, y despejando, k = (${f(Pst)} − ${f(B)} × ${f(rho)})/${f(Ey)} − 1 = ${vv(k)} (${pct(k)}).`);
        R.step(`Recargo k mínimo para IP(pérdida) ≤ ${pct(eps)}`, `Hace falta Π ≥ percentil ${T.fmtPctLevel(1 - eps)} de y = ${f(Pst)}. Con Π = (1 + k)𝔼(y) + ${f(B)}·${RN}:` +
          eq(`k = (${f(Pst)} − ${f(B)} × ${f(rho)})/${f(Ey)} − 1 = ${vv(k)}`) + `Si el enunciado pide «inferior» estrictamente, cualquier k ligeramente mayor sirve.`);
      }
      const gfr = V.nOpt('gfrac');
      if (gfr !== null) {
        const thr = (1 - gfr) * Pi, pg = D.cdf(thr);
        R.tile(`IP(ganar ≥ ${f(gfr)}·Π)`, pg); R.key('pgan', pg);
        R.step(`Probabilidad de ganar al menos ${f(gfr)}·Π`, eq(`IP(Π − y ≥ ${f(gfr)}Π) = IP(y ≤ ${f(1 - gfr)} × ${f(Pi)}) = IP(y ≤ ${f(thr)}) = ${vv(pg)}`));
        R.sec('Probabilidad de ganar una parte de la prima').ans(`Ganar al menos ${pct(gfr)} de la prima.`, `La compañía gana al menos ${f(gfr)}·Π si Π − y ≥ ${f(gfr)}Π, es decir, si y ≤ (1 − ${f(gfr)}) × ${f(Pi)} = ${f(thr)}. Con la distribución de y,` + eq(`IP(y ≤ ${f(thr)}) = F<sub>y</sub>(${f(thr)}) = ${vv(pg)}`));
        if (A2 !== null || B2 !== null) {
          const P2g = (A2 === null ? 1 : A2) * Ey + (B2 === null ? 0 : B2) * rho, thr2 = (1 - gfr) * P2g, pg2 = D.cdf(thr2);
          R.tile(`IP(ganar ≥ ${f(gfr)}·Π₂)`, pg2); R.key('pgan2', pg2);
          R.ans(`Ganar al menos ${pct(gfr)} de la prima, con Π₂.`, `Con el segundo precio, Π₂ = ${f(P2g)}, la compañía gana al menos ${f(gfr)}·Π₂ si y ≤ (1 − ${f(gfr)}) × ${f(P2g)} = ${f(thr2)}:` + eq(`IP(y ≤ ${f(thr2)}) = F<sub>y</sub>(${f(thr2)}) = ${vv(pg2)}`) + `${pg2 > pg ? 'Es mayor que con Π₁: como Π₂ es más alto, el umbral de y por debajo del cual se conserva esa parte de la prima también es más alto.' : ''}`);
        }
      }
      const nc = V.nOpt('ncond');
      if (nc !== null) {
        const k = Math.round(nc), thr = gfr !== null ? (1 - gfr) * Pi : Pi;
        const objTxt = gfr !== null ? `ganar al menos ${f(gfr)}·Π, es decir, y ≤ ${f(thr)}` : `ganar dinero, es decir, y ≤ Π = ${f(Pi)}`;
        const pS = j => j === 0 ? 1 : T.compound({ freq: T.freqTable([j], [1]), sev: Sb.D, d, L }).dist.cdf(thr);
        const pk = pS(k);
        let how = `IP(P₁ + … + P${k === 1 ? '₁' : '<sub>' + k + '</sub>'} ≤ ${f(thr)})`;
        if (Sb.fam === 'normal' && !mods) how = `IP(${k === 1 ? 'S₁' : 'S₁ + … + S<sub>' + k + '</sub>'} ≤ ${f(thr)}) = Φ((${f(thr)} − ${k} × ${f(Sb.D.mean)})/(${f(Sb.D.sd)} × √${k})) = Φ(${f((thr - k * Sb.D.mean) / (Sb.D.sd * Math.sqrt(k)), 8)})`;
        else if (Sb.fam === 'exponencial' && !mods) how = k === 1 ? `IP(S₁ ≤ ${f(thr)}) = 1 − e<sup>−${f(thr)}/${f(Sb.D.mean)}</sup>` : `IP(S₁ + … + S<sub>${k}</sub> ≤ ${f(thr)}) = 1 − e<sup>−x/β</sup>Σ<sub>i<${k}</sub>(x/β)<sup>i</sup>/i! con x/β = ${f(thr / Sb.D.mean)} (la suma es Gamma(${k}; ${f(Sb.D.mean)}))`;
        let num = 0, den = 0; const parts = [];
        for (let j = 0; j <= k; j++) { const pj = Nb.D.pmf(j), q = pS(j); num += pj * q; den += pj; parts.push(`${f(pj)} × ${f(q)}`); }
        const pLe = num / den;
        R.tile(`IP(${gfr !== null ? 'ganar ≥ ' + f(gfr) + 'Π' : 'ganar'} | N = ${k})`, pk).tile(`IP(${gfr !== null ? 'ganar ≥ ' + f(gfr) + 'Π' : 'ganar'} | N ≤ ${k})`, pLe);
        R.key('pcond', pk).key('pcondLe', pLe);
        R.step(`Probabilidades condicionadas al número de siniestros`, eq(`N = ${k}: ${how} = ${vv(pk)}`) +
          eq(`N ≤ ${k}: Σ<sub>j≤${k}</sub> IP(N = j)·IP(y ≤ ${f(thr)} | N = j) / IP(N ≤ ${k}) = (${parts.join(' + ')})/${f(den)} = ${vv(pLe)}`));
        R.sec('Condicionando al número de siniestros').ans(`Condicionando al número de siniestros.`, `Se quiere ${objTxt}. Si hubo exactamente ${k} siniestro${k === 1 ? '' : 's'}:` + eq(`${how} = ${vv(pk)}`) + `Si sólo se sabe que no hubo más de ${k}, por el teorema de las probabilidades totales y la definición de probabilidad condicionada (con IP(y ≤ ${f(thr)} | N = 0) = 1):` + eq(`IP(y ≤ ${f(thr)} | N ≤ ${k}) = Σ<sub>j≤${k}</sub> IP(N = j)·IP(y ≤ ${f(thr)} | N = j)/IP(N ≤ ${k}) = (${parts.join(' + ')})/${f(den)} = ${vv(pLe)}`));
      }
      // Recursión de Panjer explícita cuando la severidad es discreta en retícula
      if (r.unit && Nb.D.ab && F === null) {
        const u = r.unit, { c, d: dd } = Nb.D.ab, fP = r.fP;
        const rows = []; let cum = 0;
        const pthr = V.nOpt('panjP'); let Uthr = null;
        for (let z = 0; z < 60; z++) { const pz = D.pAt(z * u); cum += pz; rows.push([f(z * u), pz, cum, Math.max(0, 1 - cum)]); if (pthr !== null && Uthr === null && 1 - cum <= pthr + 1e-12) Uthr = z * u; if (pthr !== null ? (Uthr !== null && z > 2) : (1 - cum < 0.005 && z > 4)) break; }
        if (Uthr !== null) { R.tile(`Umbral U con IP(y > U) ≤ ${f(pthr)}`, Uthr); R.key('Upanj', Uthr); }
        const g0 = D.pAt(0), g1 = D.pAt(u);
        R.table(`Distribución de y por la fórmula de Panjer (unidad ${f(u)})`, ['y', 'IP(y = z)', 'IP(y ≤ z)', 'IP(y > z)'], rows);
        R.step('Fórmula recursiva de Panjer (ec. 65)', `N es de la clase (c, d, 0) con c = ${f(c)} y d = ${f(dd)}. Trabajando en unidades de ${f(u)}, la severidad toma los valores ${fP.map((p, j) => p > 0 ? `${j}` : null).filter(Boolean).slice(0, 8).join(', ')} con probabilidades ${fP.filter(p => p > 0).slice(0, 8).map(p => f(p)).join(', ')}.` +
          eq(`IP(y = 0) = P<sub>N</sub>(IP(S = 0)) = ${vv(g0)}`) +
          eq(`IP(y = z) = (1/(1 − c·IP(S = 0))) Σ<sub>x=1</sub><sup>z</sup> (c + d·x/z)·IP(S = x)·IP(y = z − x)`) +
          eq(`IP(y = ${f(u)}) = (c + d)·IP(S = 1)·IP(y = 0)/(1 − c·IP(S = 0)) = ${vv(g1)}`) + 'La tabla siguiente recoge los primeros valores.');
        R.uses('panjer65');
        R.sec('Distribución exacta por Panjer').ans('Fórmula de Panjer.', `Con la unidad monetaria ${f(u)}, N pertenece a la clase (c, d, 0) con c = ${f(c)}, d = ${f(dd)}. La recursión IP(y = z) = (1/(1 − c·IP(S = 0)))Σ<sub>x=1</sub><sup>z</sup>(c + dx/z)IP(S = x)IP(y = z − x), partiendo de IP(y = 0) = ${f(g0)}, da: ${rows.slice(1, Uthr !== null ? rows.length : 10).map(r0 => `IP(y = ${r0[0]}) = ${f(r0[1])}`).join('; ')}.${Uthr !== null ? ` Como IP(y > ${f(Uthr)}) = ${f(1 - rows.find(x => x[0] === f(Uthr))[2])} ≤ ${f(pthr)}, basta llegar hasta U = ${f(Uthr)}.` : ''}`);
      }
      // Distribución explícita de y cuando N toma pocos valores (Teorema de las probabilidades totales)
      if (closed) {
        R.step('Distribución del coste global (teorema de las probabilidades totales)', `F<sub>y</sub>(x) = IP(N = 0) + Σ IP(N = n)·F<sub>y|N=n</sub>(x), y y|N = n es la suma de n severidades independientes:` + eq(closed.expr + ', x ≥ 0'));
      }
      R.step('Índice de mixtura de la composición (§3.2)', eq(`I = σ²(N)𝔼(${S_})²/(𝔼(N)σ²(${S_})) = ${vv(r.Imix)}`));

      // Cartera de n pólizas
      const n = V.nOpt('n'), eN0 = V.nOpt('epsN');
      if (n !== null || eN0 !== null) {
        const spK = V.b('mkOn') ? P.buildMeas(V, 'mk_') : sp, r01 = T.rhoStd(spK);
        R.uses('tcl61', 'norm45');
        let html = 'Por el Teorema Central del Límite, la cartera de n pólizas independientes es aproximadamente normal (teoría del riesgo individual, tema 6).';
        if (n !== null) {
          const c = normalCartera(n, Ey, sdy, spK, (A !== 1 || B !== 0) ? Pi : null);
          html += eq(`Y ∼ N(n𝔼(y); √n σ(y)) = N(${f(c.mN)}; ${f(c.sN)})`) + eq(`${rn(spK, '−Y')} = ${f(c.mN)} + ${f(c.r01)} × ${f(c.sN)} = ${vv(c.rhoN)} &nbsp; (ρ<sub>(0,1)</sub> = ${f(c.r01)})`) +
            eq(`Prima por póliza = ${rn(spK, '−Y')}/n = ${vv(c.rhoN / n)}; &nbsp; con Π = 𝔼(y) + k·${RN}: k = (${f(c.rhoN / n)} − ${f(Ey)})/${f(rho)} = ${vv((c.rhoN / n - Ey) / rho)}`);
          R.tile(`${rn(spK, '−Y')} de la cartera`, c.rhoN).tile('Prima por póliza (cartera)', c.rhoN / n);
          R.key('rhoCart', c.rhoN).key('kEq', (c.rhoN / n - Ey) / rho);
          if (!(V.nOpt('nMd') || V.nOpt('nML') || V.nOpt('nMF'))) R.sec('Cartera de n pólizas').ans(`Cartera de ${f(n)} pólizas.`, `Con n = ${f(n)} pólizas independientes e idénticas, la siniestralidad de la cartera Y = y₁ + … + y<sub>n</sub> tiene 𝔼(Y) = n𝔼(y) y σ²(Y) = nσ²(y), y por el teorema central del límite es aproximadamente normal (teoría del riesgo individual):` +
            eq(`𝔼(Y) = ${f(n)} × ${f(Ey)} = ${f(c.mN)}; &nbsp; σ(Y) = √n·σ(y) = √${f(n)} × ${f(sdy)} = ${f(c.sN)}`) + `Para la normal estándar, ${spK.type === 'Entropica' ? `ρ(−ỹ) = ${f(c.r01)}` : P.std01Explain(spK)}, luego` +
            eq(`${rn(spK, '−Y')} = 𝔼(Y) + σ(Y)·ρ(−ỹ) = ${f(c.mN)} + ${f(c.sN)} × ${f(c.r01)} = ${vv(c.rhoN)}`) +
            `La prima de toda la cartera es ${f(c.rhoN)}, es decir, ${f(c.rhoN)}/${f(n)} = ${vv(c.rhoN / n)} por póliza. Escrita como Π = 𝔼(y) + k·${RN}: k = (${f(c.rhoN / n)} − ${f(Ey)})/${f(rho)} = ${vv((c.rhoN / n - Ey) / rho)}, mucho menor que en la póliza aislada gracias a la diversificación.`);
          const nMd = V.nOpt('nMd') || 0, nML = V.nOpt('nML') || 0, nMF = V.nOpt('nMF') || 0;
          if (nMd || nML || nMF) {
            if (nMd && !(dIn > 0)) throw new Error('Para las pólizas con franquicia, escribe la franquicia por siniestro d en «Franquicia e indemnización máxima».');
            if (nML && LIn === null) throw new Error('Para las pólizas con indemnización máxima por siniestro, escribe L en «Franquicia e indemnización máxima».');
            if (nMF && FIn === null) throw new Error('Para las pólizas con indemnización máxima anual, escribe F en «Franquicia e indemnización máxima».');
            const n0 = n - nMd - nML - nMF; if (n0 < 0) throw new Error('Las pólizas con limitaciones suman más que n.');
            const r0 = T.compound({ freq: Nb.D, sev: Sb.D });
            const mods = [{ lab: 'sin limitación', n: n0, E: r0.Ey, sd: r0.sdy }];
            if (nMd) { const q = T.compound({ freq: Nb.D, sev: Sb.D, d: dIn }); mods.push({ lab: `con franquicia por siniestro ${f(dIn)}`, n: nMd, E: q.Ey, sd: q.sdy }); }
            if (nML) { const q = T.compound({ freq: Nb.D, sev: Sb.D, L: LIn }); mods.push({ lab: `con indemnización máxima por siniestro ${f(LIn)}`, n: nML, E: q.Ey, sd: q.sdy }); }
            if (nMF) { const q = T.compound({ freq: Nb.D, sev: Sb.D, F: FIn }); mods.push({ lab: `con indemnización máxima anual ${f(FIn)}`, n: nMF, E: q.dist.mean, sd: q.dist.sd }); }
            const ms = mods.filter(x => x.n > 0), mT = ms.reduce((a, x) => a + x.n * x.E, 0), vT = ms.reduce((a, x) => a + x.n * x.sd * x.sd, 0), sT = Math.sqrt(vT);
            const r01m = T.rhoStd(spK), rhoT = mT + r01m * sT;
            R.key('mMix', mT).key('sMix', sT).key('rhoMix', rhoT);
            R.tile(`${rn(spK, '−Y')} de la cartera mixta`, rhoT, { main: true });
            R.sec('Cartera con varias modalidades').ans('Distribución de la cartera.', `La cartera mezcla ${ms.length} modalidades de póliza, todas independientes. Cada modalidad tiene su media y su desviación (calculadas con su limitación):` +
              eq(ms.map(x => `${f(x.n)} pólizas ${x.lab}: 𝔼 = ${f(x.E)}, σ = ${f(x.sd)}`).join('<br>')) +
              `Por la teoría del riesgo individual, la indemnización global Y es la suma de todas, con media la suma de las medias y varianza la suma de las varianzas:` +
              eq(`𝔼(Y) = ${ms.map(x => `${f(x.n)} × ${f(x.E)}`).join(' + ')} = ${vv(mT)}<br>σ²(Y) = ${ms.map(x => `${f(x.n)} × ${f(x.sd)}²`).join(' + ')} = ${f(vT)} ⇒ σ(Y) = ${vv(sT)}`) +
              `y, por el teorema central del límite, Y ≈ N(${f(mT)}; ${f(sT)}).`)
              .ans(`${rn(spK, '−Y')}.`, `Para la normal estándar, ${P.std01Explain(spK)}, así que` + eq(`${rn(spK, '−Y')} = 𝔼(Y) + σ(Y)·ρ(−ỹ) = ${f(mT)} + ${f(sT)} × ${f(r01m)} = ${vv(rhoT)}`));
          }
          if (V.b('crOn')) {
            const DN = T.normal(c.mN, c.sN);
            const k0 = R.key; R.key = function (k, v) { return k0.call(this, 'cr_' + k, v); };
            try { P.reaMulti(R, { src: { D: DN, normal: true, m: c.mN, s: c.sN, ex: '', kind: 'normal', rhoY: c.rhoN }, sp: spK, spR: null, R0: 0, k1: V.n('crK1'), k2: V.n('crK2'), trs: [{ e: V.s('crTr'), t: V.s('crT') }], rec: true, inline: true, secPre: 'Cartera con reaseguro · ' }); } finally { R.key = k0; }
          }
          if (c.ploss !== null) {
            html += eq(`IP(pérdida de la cartera) = IP(Y > nΠ) = 1 − Φ(√n(Π − 𝔼(y))/σ(y)) = 1 − Φ(${f(Math.sqrt(n) * (Pi - Ey) / sdy, 8)}) = ${vv(c.ploss)}`);
            R.tile('IP(pérdida) de la cartera', c.ploss);
            R.key('plossCart', c.ploss);
            R.ans('Pérdida de la cartera.', `Si cada póliza paga Π = ${f(Pi)}, la cartera pierde dinero cuando Y > nΠ:` + eq(`IP(Y > nΠ) = 1 − Φ((nΠ − n𝔼(y))/(√n σ(y))) = 1 − Φ(√n(Π − 𝔼(y))/σ(y)) = 1 − Φ(√${f(n)} × (${f(Pi)} − ${f(Ey)})/${f(sdy)}) = 1 − Φ(${f(Math.sqrt(n) * (Pi - Ey) / sdy, 8)}) = ${vv(c.ploss)}`) + `prácticamente nula: la diversificación elimina el riesgo de pérdida.`);
          }
        }
        if (eN0 !== null && (A !== 1 || B !== 0)) {
          const eN = eN0 >= 1 ? eN0 / 100 : eN0;
          if (!(Pi > Ey)) html += '<div class="warn">La prima no supera la siniestralidad esperada: no existe n que reduzca la probabilidad de pérdida.</div>';
          else {
            const z = T.PhiInv(1 - eN), n1 = Math.ceil((sdy * z / (Pi - Ey)) ** 2 - 1e-9), n2 = Math.ceil((sdy * r01 / (Pi - Ey)) ** 2 - 1e-9);
            html += eq(`IP(pérdida) = 1 − Φ(√n(Π − 𝔼)/σ) ≤ ${pct(eN)} ⇔ √n ≥ σ·Φ<sup>−1</sup>(${f(1 - eN)})/(Π − 𝔼) = ${f(sdy)} × ${f(z, 8)}/${f(Pi - Ey)} ⇒ n ≥ ${f((sdy * z / (Pi - Ey)) ** 2)} ⇒ <b>n = ${n1}</b>`) +
              eq(`${rn(spK, 'nΠ − Y')} = n𝔼 + √n σ ρ<sub>(0,1)</sub> − nΠ ≤ 0 ⇔ √n ≥ σρ<sub>(0,1)</sub>/(Π − 𝔼) = ${f(sdy)} × ${f(r01)}/${f(Pi - Ey)} ⇒ n ≥ ${f((sdy * r01 / (Pi - Ey)) ** 2)} ⇒ <b>n = ${n2}</b>`);
            R.tile(`n mínimo con IP(pérdida) ≤ ${pct(eN)}`, String(n1)).tile(`n mínimo con ${rn(spK, 'nΠ − Y')} ≤ 0`, String(n2));
            R.key('nP', n1).key('nR', n2);
            R.sec('Número mínimo de pólizas').ans('Número mínimo de pólizas.', `Con n pólizas la siniestralidad es aproximadamente N(n𝔼(y); √n σ(y)). La compañía pierde dinero con probabilidad 1 − Φ(√n(Π − 𝔼(y))/σ(y)) ≤ ${pct(eN)} si √n ≥ ${f(sdy)} × ${f(z, 8)}/${f(Pi - Ey)}, es decir, n ≥ ${f((sdy * z / (Pi - Ey)) ** 2)}: el mínimo es <b>n = ${n1}</b>. Para que ${rn(spK, 'nΠ − Y')} = n(𝔼(y) − Π) + √n σ(y)·${f(r01)} ≤ 0 hace falta n ≥ ${f((sdy * r01 / (Pi - Ey)) ** 2)}: el mínimo es <b>n = ${n2}</b>.`);
          }
        }
        // Parte de la cartera con franquicia anual y riesgo colectivo exacto
        if (n !== null) {
          const nD = V.nOpt('nD') || 0;
          if (nD && !Zd) throw new Error('Para «De ellas, con la franquicia anual» indica la franquicia anual D.');
          if (nD < 0 || nD > n) throw new Error('El nº de pólizas con franquicia debe estar entre 0 y n.');
          const n0 = n - nD, mI = n0 * Ey + (nD ? nD * Zd.mean : 0), sI = Math.sqrt(n0 * sdy * sdy + (nD ? nD * Zd.var : 0)), rI = spK.type === 'Entropica' ? mI + spK.mu * sI * sI / 2 : mI + r01 * sI;
          if (nD) {
            R.tile('Prima de la cartera mixta', rI, { main: true }); R.key('rhoMix', rI);
            const k1 = rI / mI - 1;
            html += eq(`${f(n0)} pólizas sin franquicia y ${f(nD)} con ella: m = ${f(n0)} × ${f(Ey)} + ${f(nD)} × ${f(Zd.mean)} = ${f(mI)}; s = √(${f(n0)} × ${f(sdy)}² + ${f(nD)} × ${f(Zd.sd)}²) = ${f(sI)}`) + eq(`${rn(spK, '−Y')} = ${f(mI)} + ${f(r01)} × ${f(sI)} = ${vv(rI)}`);
            R.sec('Cartera con parte de las pólizas con franquicia').ans('Cartera con la mitad de pólizas con franquicia.', `Con ${f(n0)} pólizas sin franquicia (𝔼 = ${f(Ey)}, σ = ${f(sdy)}) y ${f(nD)} con franquicia (𝔼 = ${f(Zd.mean)}, σ = ${f(Zd.sd)}), la cartera es aproximadamente normal de media ${f(mI)} y desviación ${f(sI)}, luego hay que cobrar ${rn(spK, '−Y')} = ${f(mI)} + ${f(r01)} × ${f(sI)} = ${vv(rI)}. Con el recargo de seguridad máximo k₁ = ${vv(k1)} (k₂ = 0), cada asegurado sin franquicia paga ${f(Ey)} × ${f(1 + k1)} = ${vv(Ey * (1 + k1))} y cada uno con franquicia ${f(Zd.mean)} × ${f(1 + k1)} = ${vv(Zd.mean * (1 + k1))}. (Para repartir con k₂ usa «Recargos» con dos filas: 𝔼, σ y riesgo de cada tipo de póliza.)`);
          }
          if (V.b('colOn')) {
            const parts = [{ dist: D, n: n0 }]; if (nD) parts.push({ dist: Zd, n: nD });
            const Y = T.sumIID(parts), rC = T.risk(Y, spK), dif = (rC - rI) / rI;
            R.tile(`${rn(spK, '−Y')} (riesgo colectivo)`, rC, { main: true }).tile('Prima por póliza (colectivo)', rC / n);
            R.key('rhoCol', rC).key('difCol', dif);
            R.table('Riesgo individual (normal) frente a riesgo colectivo (distribución exacta de la cartera)', ['', 'Individual (normal)', 'Colectivo (exacto)'],
              [['𝔼(Y)', mI, Y.mean], ['σ(Y)', sI, Y.sd], [rn(spK, '−Y') + ' = prima de la cartera', rI, rC], ['Prima media por póliza', rI / n, rC / n]], { top: true });
            html += eq(`Riesgo colectivo: la distribución de Y = suma de las ${f(n)} pólizas se obtiene exactamente elevando la función característica de cada póliza a su nº de pólizas (FFT) ⇒ ${rn(spK, '−Y')} = ${vv(rC)} (${dif >= 0 ? '+' : '−'}${pct(Math.abs(dif))} respecto de la normal)`);
            R.sec('Riesgo colectivo').ans('Riesgo colectivo y comparación.', `Si en lugar de aproximar por la normal se obtiene la distribución de la cartera a partir de la de cada póliza (riesgo colectivo), ${rn(spK, '−Y')} = ${vv(rC)}, frente a ${f(rI)} con la teoría del riesgo individual (${dif >= 0 ? 'un ' + pct(dif) + ' más' : 'un ' + pct(-dif) + ' menos'}). Ambos enfoques deberían coincidir, pero la convergencia a la normal (TCL) es sólo en el límite: con ${f(n)} pólizas aún queda algo de asimetría${Sb.D.heavy ? ' (la severidad tiene cola pesada)' : ''}, que la normal ignora; si además se simula, hay error de Monte Carlo. Por prudencia se suele cobrar la prima mayor${rC >= rI ? ', la del riesgo colectivo' : ''}.`);
          }
          if (V.b('apSim')) R.ans('Modelo de simulación de la cartera (si lo piden).', `Se simulan muchos costes anuales de una póliza (p. ej. 1.000.000) como en el modelo anterior${nD ? ', sin y con franquicia' : ''}; después se eligen al azar ${f(n)} de esos valores${nD ? ` (${f(nD)} de la muestra con franquicia)` : ''} y se suman, y se repite la operación (p. ej. 10.000 veces). La muestra de sumas es una muestra del coste de la cartera: su histograma y un test de normalidad dicen si se puede aplicar la teoría del riesgo individual, y su percentil y la media de su cola dan el VaR y el CVaR de la cartera.`);
        }
        R.step('Cartera de n pólizas independientes', html);
      }
      if (r.mcDist) {
        const M = r.mcDist, rm = T.risk(M, sp), Pm = A * M.mean + B * rm;
        R.table('Distribución exacta frente a Monte Carlo', ['Magnitud', 'Exacta (discretización)', `Monte Carlo (${f(mc.n)} sim., semilla ${mc.seed})`], [
          ['𝔼(y)', Ey, M.mean], ['σ(y)', sdy, M.sd], [RN, rho, rm], ['Π(y)', Pi, Pm], ['IP(y > Π)', ploss, M.sf(Pm)], ...extra.map(e => [rn(e), T.risk(D, e), T.risk(M, e)]),
          ...(Zd ? (() => { const Mz = M.map(x => Math.max(x - Dg, 0)), rmz = T.risk(Mz, sp); return [[`𝔼((y − ${f(Dg)})<sup>+</sup>)`, Zd.mean, Mz.mean], [`σ((y − ${f(Dg)})<sup>+</sup>)`, Zd.sd, Mz.sd], [rn(sp, '−z'), T.risk(Zd, sp), rmz], ...extra.map(e => [rn(e, '−z'), T.risk(Zd, e), T.risk(Mz, e)])]; })() : [])]);
        R.sec('Contraste por Monte Carlo').ans('Por simulación (Monte Carlo).', `Procediendo por ${f(mc.n)} simulaciones de Monte Carlo se obtiene 𝔼(y) ≈ ${f(M.mean)}, σ(y) ≈ ${f(M.sd)} y ${RN} ≈ ${f(rm)}${extra.length ? ', ' + extra.map(e => `${rn(e)} ≈ ${f(T.risk(M, e))}`).join(', ') : ''}, de donde Π(y) ≈ ${f(Pm)}. (Valores exactos: ${f(Ey)}, ${f(sdy)} y ${f(rho)}.)`);
        R.note('Monte Carlo cambia con la semilla: diferencias del 1 % en el CVaR son normales. Por eso los valores del examen (simulados) no coinciden exactamente con los exactos.');
      }
      if (grp) {
        const per = grp.map(g => { const rr = T.compound({ freq: T.freqTable(grp.xs, g.ps), sev: Sb.D }); return { g, E: rr.Ey, sd: rr.sdy, rho: T.risk(rr.dist, sp) }; });
        per.forEach((x, i) => R.key('Eg' + (i + 1), x.E).key('sdg' + (i + 1), x.sd).key('rg' + (i + 1), x.rho));
        R.sec('Cuadro de la cartera por grupos').ans('Cuadro por grupo.', `Para cada grupo, el coste anual y = S₁ + … + S<sub>N</sub> tiene la frecuencia de su grupo, así que 𝔼(y|G) = 𝔼(N|G)𝔼(S) y σ²(y|G) = 𝔼(N|G)σ²(S) + σ²(N|G)𝔼(S)²; el riesgo se calcula sobre la distribución de y en cada grupo:` +
          eq(per.map((x, i) => { const Dn = T.freqTable(grp.xs, x.g.ps); return `G${i + 1}: 𝔼(N) = ${f(Dn.mean)}, σ²(N) = ${f(Dn.var)} ⇒ 𝔼(y) = ${f(Dn.mean)} × ${f(Sb.D.mean)} = ${vv(x.E)}; &nbsp; σ(y) = ${vv(x.sd)}; &nbsp; ${RN} = ${vv(x.rho)}`; }).join('<br>')) +
          `Con el número de pólizas de cada grupo, el cuadro de la cartera queda:<div class="tbl-wrap"><table class="t"><tr><th>Grupo</th><th>Pólizas</th><th>Coste esperado</th><th>Desviación</th><th>Riesgo ${RN}</th></tr>${per.map((x, i) => `<tr><td>G${i + 1}</td><td class="n">${f(x.g.w)}</td><td class="n">${f(x.E)}</td><td class="n">${f(x.sd)}</td><td class="n">${f(x.rho)}</td></tr>`).join('')}</table></div>`);
        R.action('Llevar este cuadro a «Recargos»', 't8-recargos', Object.assign({ src: 'tabla', cart: per.map(x => ({ n: String(x.g.w).replace('.', ','), E: String(x.E).replace('.', ','), s: String(x.sd).replace('.', ','), r: String(x.rho).replace('.', ',') })), m_rho: sp.type }, sp.mu !== undefined && (sp.type === 'VaR' || sp.type === 'CVaR') ? { m_lvl: String(Math.round((1 - sp.mu) * 1e6) / 1e4).replace('.', ',') } : {}), 'Si después piden los recargos de esta cartera:');
      }
      // Limitaciones como apartados separados («vuelva a determinar la prima si…»)
      if (sepLim) {
        const lims = [dIn > 0 ? { k: 'd', v: dIn } : null, FIn !== null ? { k: 'F', v: FIn } : null, LIn !== null ? { k: 'L', v: LIn } : null].filter(Boolean);
        lims.forEach(lm => {
          const rr = T.compound({ freq: Nb.D, sev: Sb.D, d: lm.k === 'd' ? lm.v : 0, L: lm.k === 'L' ? lm.v : null, F: lm.k === 'F' ? lm.v : null });
          const DD = rr.dist, E_ = lm.k === 'F' ? DD.mean : rr.Ey, rho_ = T.risk(DD, sp), P_ = A * E_ + B * rho_, pl_ = DD.sf(P_), dP = P_ - Pi;
          const tit = lm.k === 'F' ? `Con indemnización máxima anual F = ${f(lm.v)}` : lm.k === 'L' ? `Con indemnización máxima por siniestro L = ${f(lm.v)}` : `Con franquicia por siniestro d = ${f(lm.v)}`;
          const ePay = lm.k === 'd' ? `∫<sub>${f(lm.v)}</sub><sup>∞</sup>(1 − F<sub>S</sub>(x))dx` : `∫<sub>0</sub><sup>${f(lm.v)}</sup>(1 − F<sub>S</sub>(x))dx`;
          const bE = Sb.D.mean, slF_ = Sb.fam !== 'exponencial' ? P.slFam(Sb.fam, Sb.D, lm.v) : null, exp1 = slF_ ? (lm.k === 'd' ? ` = ${slF_}` : lm.k === 'L' ? ` = 𝔼(S) − 𝔼((S − ${f(lm.v)})<sup>+</sup>), con 𝔼((S − ${f(lm.v)})<sup>+</sup>) = ${slF_} = ${f(Sb.D.SL(lm.v))}; luego 𝔼(P) = ${f(Sb.D.mean)} − ${f(Sb.D.SL(lm.v))}` : '') : Sb.fam === 'exponencial' ? (lm.k === 'd' ? ` = β·e<sup>−d/β</sup> = ${f(bE)} × e<sup>−${f(lm.v)}/${f(bE)}</sup>` : lm.k === 'L' ? ` = β(1 − e<sup>−L/β</sup>) = ${f(bE)} × (1 − e<sup>−${f(lm.v)}/${f(bE)}</sup>)` : '') : '';
          let plan;
          if (lm.k === 'F') plan = `Ahora la compañía paga como máximo ${f(lm.v)} al año: la indemnización anual es min{y, ${f(lm.v)}}, con y el coste agregado de antes. Su esperanza es` +
            eq(`𝔼(min{y, ${f(lm.v)}}) = 𝔼(y) − 𝔼((y − ${f(lm.v)})<sup>+</sup>) = ${f(r.Ey)} − ${f(r.Ey - E_)} = ${vv(E_)}`) + `y su desviación ${vv(DD.sd)}. Los años con y ≥ ${f(lm.v)} (probabilidad ${f(DD.pAt(lm.v))}) la compañía paga exactamente ${f(lm.v)}.`;
          else plan = `Ahora cada siniestro paga P = ${lm.k === 'L' ? `min{S, ${f(lm.v)}}` : `(S − ${f(lm.v)})<sup>+</sup>`} en lugar de S. Sus momentos son` +
            eq(`𝔼(P) = ${ePay}${exp1} = ${vv(rr.EP)}; &nbsp; σ²(P) = ${vv(rr.VP)}`) + `y, con la misma frecuencia,` +
            eq(`𝔼(y) = 𝔼(N)𝔼(P) = ${f(rr.EN)} × ${f(rr.EP)} = ${vv(E_)}<br>σ²(y) = 𝔼(N)σ²(P) + σ²(N)𝔼(P)² = ${f(rr.EN)} × ${f(rr.VP)} + ${f(rr.VN)} × ${f(rr.EP)}² = ${f(rr.Vy)} ⇒ σ(y) = ${vv(rr.sdy)}`);
          const capTxt = lm.k === 'F' && sp.type === 'CVaR' && DD.pAt(lm.v) >= sp.mu - 1e-12 ? `Como IP(y ≥ ${f(lm.v)}) = ${f(DD.pAt(lm.v))} ≥ μ = ${f(sp.mu)}, en el ${T.fmtPctLevel(sp.mu)} de peores años la compañía paga siempre ${f(lm.v)}:` + eq(`${rn(sp, `−min{y, ${f(lm.v)}}`)} = ${vv(rho_)}`) : eq(P.genExplain(sp, DD, rho_, 'compuesta').replace(/ \(ec\. [\d, ]+\)/g, ''));
          const ks = lm.k === 'F' ? '_F' : lm.k === 'L' ? '_L' : '_d';
          R.key('E' + ks, E_).key('rho' + ks, rho_).key('prima' + ks, P_).key('ploss' + ks, pl_);
          if (lims.length === 1) R.key('E', E_).key('rho', rho_).key('prima', P_).key('ploss', pl_);
          R.sec(tit).ans('Planteamiento.', plan).ans(`${RN}.`, capTxt)
            .ans('Prima.', `Con el mismo principio,` + eq(`Π = ${f(A)} × ${f(E_)} + ${f(B)} × ${f(rho_)} = ${vv(P_)}`) + `Frente a la prima sin limitación, ${f(Pi)}, ${dP < 0 ? 'baja' : 'sube'} ${f(Math.abs(dP))} (${(Math.abs(dP) / Pi * 100).toFixed(1).replace('.', ',')} %)${dP < 0 && rho_ < rho ? `, sobre todo porque baja el riesgo (${f(rho)} → ${f(rho_)}): la limitación corta la cola, que es lo que penaliza la medida` : ''}.`)
            .ans('Probabilidad de pérdida.', (() => { const yy = lm.k === 'F' ? `min{y, ${f(lm.v)}}` : 'y', plA = DD.sf(Pi); R.key('ploss0' + ks, plA); if (lims.length === 1) R.key('plossPrev', plA);
              return `La compañía pierde dinero cuando lo que paga supera lo que cobra. Si se mantiene la prima del apartado sin limitación, Π = ${f(Pi)} (lo que suele pedir «la prima es la del apartado anterior»):` +
                eq(`IP(pérdida) = IP(${yy} > ${f(Pi)}) = ${vv(plA)} &nbsp; ⇒ &nbsp; IP(no perder) = 1 − ${f(plA)} = ${vv(1 - plA)}`) +
                `Si en cambio se cobra la nueva prima Π = ${f(P_)}:` + eq(`IP(pérdida) = IP(${yy} > ${f(P_)}) = ${vv(pl_)} &nbsp; ⇒ &nbsp; IP(no perder) = ${vv(1 - pl_)}`) +
                (plA < pl_ ? `Con la prima anterior la probabilidad de no perder es mayor, porque la limitación reduce lo que se paga pero no lo que se cobra.` : ''); })());
          R.tile(tit.replace('Con ', 'Prima con '), P_, { main: true });
        });
      }
      return R;
    },
    examples: ((xs) => xs.map(x => { const v = x.values; if ((v.d || v.L || v.F) && !v.limMode) v.limMode = ['j26-2c', 'j26-2d', 'e17-3c', 'j25-3b'].includes(x.id) ? 'sep' : 'base'; return x; }))([
      { id: 'p12', label: 'Propuesto 12 · N ∈ {0, 1, 2} (0,7; 0,2; 0,1), severidad suma de 3 exponenciales de media 2; Π con VaR 90 %, CVaR 99 % y 𝔈₀,₂', values: { N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,7; 0,2; 0,1', S_fam: 'gamma', S_gamma_mode: 'sum', S_gamma_sum_k: '3', S_gamma_sum_b: '2', m_rho: 'VaR', m_lvl: '90', A: '1,04', B: '0,015', extra: 'CVaR 99; Expectil 0,2' } },
      { id: 'p13', label: 'Propuesto 13 · como el 12 con N Poisson(0,5) y franquicia U = 3', values: { N_fam: 'poisson', N_poisson_p_lam: '0,5', S_fam: 'gamma', S_gamma_mode: 'sum', S_gamma_sum_k: '3', S_gamma_sum_b: '2', d: '3', m_rho: 'VaR', m_lvl: '90', A: '1,04', B: '0,015', extra: 'CVaR 99; Expectil 0,2' } },
      { id: 'p21', label: 'Propuesto 21 · cartera BN(800; 0,2), severidad suma de 3 exponenciales de media 5, Π = 1,15𝔼 + 0,25CVaR95', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '800', N_binneg_p_th: '0,2', S_fam: 'gamma', S_gamma_mode: 'sum', S_gamma_sum_k: '3', S_gamma_sum_b: '5', m_rho: 'CVaR', m_lvl: '95', A: '1,15', B: '0,25', apRel: true } },
      { id: 'p22', label: 'Propuesto 22 · Panjer: Poisson(2), log-normal (12; 3), CVaR 94 %', values: { N_fam: 'poisson', N_poisson_p_lam: '2', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '12', S_lognormal_mom_sd: '3', m_rho: 'CVaR', m_lvl: '94', A: '1', B: '0' } },
      { id: 'p23', label: 'Propuesto 23 · Poisson(2), severidad 150…750 equiprobable: Panjer hasta IP(y > U) ≤ 0,1, PPVE 5 % y 1,01𝔼 + 0,05CVaR60', values: { N_fam: 'poisson', N_poisson_p_lam: '2', S_fam: 'discreta', S_dx: '150; 300; 450; 600; 750', S_dp: '0,2; 0,2; 0,2; 0,2; 0,2', panjP: '0,1', m_rho: 'CVaR', m_lvl: '60', A: '1,05', B: '0', A2: '1,01', B2: '0,05' } },
      { id: 'p19', label: 'Propuesto 19 · BN(1; 0,6), mixtura 98 % Erlang(3; 10) + 2 % Erlang(2; 200): modas, PPVE 30 % y k₁ que anula el WCVaR', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,6', S_fam: 'mixtura', S_mx: [{ nom: 'Moderado', p: '0,98', fam: 'gamma', E: '30', sd: '17,32050808' }, { nom: 'Grave', p: '0,02', fam: 'gamma', E: '400', sd: '282,8427125' }], m_rho: 'WCVaR', m_wl: '15; 40; 70; 99', m_wk: '0,15; 0,15; 0,3; 0,4', A: '1,3', B: '0', apModa: true, apK1: true, k1R0: '0', lossF: '1' } },
      { id: 'mc-ej1', label: 'Macro de simulación «Ejemplo_1» · N ∈ {0, 1, 2} (0,5; 0,3; 0,2), severidad exponencial de media 100, VaR y CVaR al 80 %', values: { N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,5; 0,3; 0,2', S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '80', A: '1', B: '0', extra: 'VaR 80' },
        expect: [{ k: 'E', l: 'Coste esperado', v: 69.7425029134601, src: 'Monte Carlo, 100.000 simulaciones' }, { k: 'sd', l: 'Desviación típica', v: 114.06620699588672, src: 'Monte Carlo' }, { k: 'var', l: 'VaR 80 %', v: 134.39453449146816, src: 'Monte Carlo' }, { k: 'rho', l: 'CVaR 80 %', v: 260.19415980629446, src: 'Monte Carlo' }],
        note: 'La macro simula; la calculadora da los valores exactos (𝔼 = 0,7 × 100 = 70). Las diferencias son el error de simulación.' },
      { id: 'nov10-ag', label: 'Clase 10 nov. 2026 · a)–g), k)–l) · N ∈ {0…4}, severidad leve/moderada/grave (log-normales), franquicia anual 5, cartera de 5.000', values: { N_fam: 'tabla', N_tx: '0; 1; 2; 3; 4', N_tp: '0,4; 0,2; 0,2; 0,1; 0,1', S_fam: 'mixtura', S_mx: [{ nom: 'Leve', p: '0,8', fam: 'lognormal', E: '1', sd: '0,5' }, { nom: 'Moderado', p: '0,15', fam: 'lognormal', E: '3', sd: '2' }, { nom: 'Grave', p: '0,05', fam: 'lognormal', E: '10', sd: '10' }], m_rho: 'SW', m_a: '1', A: '1,1', B: '0,1', extra: 'VaR 95; CVaR 95; SW 1', Dg: '5', lossF: '0,85', n: '5000', colOn: true, mkOn: true, mk_rho: 'CVaR', mk_lvl: '95' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 2.275, src: 'analítico' }, { k: 'sd', l: 'σ(y)', v: 4.289157842747222 }, { k: 'x2', l: 'CVaR<sub>95%</sub>(−y)', v: 15.819965325458567, src: '1.000.000 sim.' }, { k: 'Ez', l: '𝔼((y − 5)<sup>+</sup>)', v: 0.6368078762429434, src: 'simulado' }, { k: 'sdz', l: 'σ((y − 5)<sup>+</sup>)', v: 3.30753588354234, src: 'simulado' }, { k: 'rhoCart', l: 'Prima de la cartera (riesgo individual)', v: 11873.86644, src: 'solución (usa ρ(0,1) = 1,6449, el del VaR)' }, { k: 'rhoCol', l: 'Prima de la cartera (riesgo colectivo)', v: 12041.28381, src: 'simulado' }],
        note: 'Ejercicio de clase (no es de examen). <b>Posible errata en g):</b> la solución usa ρ(0,1) = 1,6449, que es el de VaR<sub>95%</sub>, aunque el enunciado pide CVaR<sub>95%</sub> (ρ(0,1) = 2,0627). Con el CVaR la prima de la cartera sale ≈ 12.000,6 y el riesgo colectivo exacto ≈ 12.018, muy cerca de su 12.041 simulado. Los momentos con franquicia y los CVaR de la solución están simulados.' },
      { id: 'nov10-j', label: 'Clase 10 nov. 2026 · j)–l) · la mitad de las 5.000 pólizas con franquicia anual 5', values: { N_fam: 'tabla', N_tx: '0; 1; 2; 3; 4', N_tp: '0,4; 0,2; 0,2; 0,1; 0,1', S_fam: 'mixtura', S_mx: [{ nom: 'Leve', p: '0,8', fam: 'lognormal', E: '1', sd: '0,5' }, { nom: 'Moderado', p: '0,15', fam: 'lognormal', E: '3', sd: '2' }, { nom: 'Grave', p: '0,05', fam: 'lognormal', E: '10', sd: '10' }], m_rho: 'SW', m_a: '1', A: '1,1', B: '0,1', extra: 'VaR 95; CVaR 95; SW 1', Dg: '5', lossF: '0,85', n: '5000', colOn: true, mkOn: true, mk_rho: 'CVaR', mk_lvl: '95', nD: '2500' },
        expect: [{ k: 'rhoMix', l: 'Prima de la cartera (individual)', v: 7724.973481, src: 'solución (con ρ(0,1) del VaR)' }, { k: 'rhoCol', l: 'Prima de la cartera (colectivo)', v: 7871.248224, src: 'simulado' }],
        note: 'Misma errata que en g): la solución usa el ρ(0,1) del VaR<sub>95%</sub>.' },
      { id: 'e16-3', label: 'Enero 2016 · Ej. 3 · BN(3; 0,5), exponencial(1000), CVaR 80 %, ganar ≥ ½ prima (y con N ≤ 1)', values: { apSim: true, N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '3', N_binneg_p_th: '0,5', S_fam: 'exponencial', S_exponencial_p_b: '1000', m_rho: 'CVaR', m_lvl: '80', A: '1,05', B: '0,1', gfrac: '0,5', ncond: '1' } },
      { id: 'e15-2b', label: 'Enero 2015 · Ej. 2 · BN de media 2 y varianza 10, Erlang (100; 5000): simulación, Π₁ = 1,1𝔼, Π₂ con CVaR 90 %, pérdidas y relación k₁–k₂ para Π₃ = Π₁', values: { N_fam: 'binneg', N_binneg_mode: 'mv', N_binneg_mv_E: '2', N_binneg_mv_V: '10', S_fam: 'gamma', S_gamma_mode: 'mom', S_gamma_mom_E: '100', S_gamma_mom_sd: 'sqrt(5000)', m_rho: 'CVaR', m_lvl: '90', A: '1,1', B: '0', A2: '1,05', B2: '0,05', apRel: true, apSim: true } },
      { id: 'e14-3c', label: 'Enero 2014 · Ej. 3 · Poisson(2), severidad 100–400 equiprobable, Panjer hasta IP(y > U) ≤ 0,3, VaR 70 %, PPVE 10 %', values: { N_fam: 'poisson', N_poisson_p_lam: '2', S_fam: 'discreta', S_dx: '100; 200; 300; 400', S_dp: '0,25; 0,25; 0,25; 0,25', m_rho: 'VaR', m_lvl: '70', A: '1,05', B: '0,05', A2: '1,1', B2: '0', panjP: '0,3' } },
      { id: 'e22-3a', label: 'Enero 2022 · Ej. 3a · N ∈ {0, 1, 2}, severidad N(100; 10): distribución del coste', values: { N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,5; 0,3; 0,2', S_fam: 'normal', S_normal_p_m: '100', S_normal_p_s: '10', m_rho: 'CVaR', m_lvl: '95', A: '1', B: '0' } },
      { id: 'e22-3b', label: 'Enero 2022 · Ej. 3b · N ∈ {0, 1, 2}, severidad exponencial(100)', values: { N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,5; 0,3; 0,2', S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '95', A: '1', B: '0' } },
      { id: 'e20-3', label: 'Enero 2020 · Ej. 3 · BN(2; 0,6), log-normal(1000; 300), CVaR 90 %', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '2', N_binneg_p_th: '0,6', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '300', m_rho: 'CVaR', m_lvl: '90', A: '1,2', B: '0,05' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 1333.33 }, { k: 'sd', l: 'σ(y)', v: Math.sqrt(2342222.222) }, { k: 'rho', l: 'CVaR<sub>90%</sub>(−y)', v: 4770.029014, src: 'Monte Carlo (Ej_3a)' }, { k: 'prima', l: 'Π(y)', v: 1838.50 }, { k: 'p0', l: 'IP(beneficio = prima) = IP(N = 0)', v: 0.36 }] },
      { id: 'e18-3ab', label: 'Enero 2018 · Ej. 3a-b · BN(1; 0,4), severidad N(1000; 100), VaR 99 %', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,4', S_fam: 'normal', S_normal_p_m: '1000', S_normal_p_s: '100', m_rho: 'VaR', m_lvl: '99', A: '1,05', B: '0,1', ncond: '1' },
        expect: [{ k: 'prima', l: 'Π(y)', v: 2434.400395, src: 'Monte Carlo (Ejercicio_3a)' }, { k: 'pcond', l: 'IP(ganar | N = 1)', v: 1, src: 'Φ(14,34) ≃ 1' }] },
      { id: 'e18-3c', label: 'Enero 2018 · Ej. 3c · N ∈ {0, 3} equiprobables, severidad N(1000; 100)', values: { N_fam: 'tabla', N_tx: '0; 3', N_tp: '0,5; 0,5', S_fam: 'normal', S_normal_p_m: '1000', S_normal_p_s: '100', m_rho: 'VaR', m_lvl: '99', A: '1,05', B: '0,1' },
        expect: [{ k: 'rho', l: 'VaR<sub>99%</sub>(−y)', v: 3355.719746, src: 'fórmula cerrada' }, { k: 'prima', l: 'Π(y)', v: 1910.571975 }] },
      { id: 'e17-3ab', label: 'Enero 2017 · Ej. 3a-b · BN(3; 0,5), exponencial(1000), 0,5CVaR80 + 0,5CVaR90', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '3', N_binneg_p_th: '0,5', S_fam: 'exponencial', S_exponencial_p_b: '1000', m_rho: 'WCVaR', m_wl: '80; 90', m_wk: '0,5; 0,5', A: '1,05', B: '0,1', gfrac: '0,5' } },
      { id: 'e17-3c', label: 'Enero 2017 · Ej. 3c · con franquicia de 800', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '3', N_binneg_p_th: '0,5', S_fam: 'exponencial', S_exponencial_p_b: '1000', d: '800', m_rho: 'WCVaR', m_wl: '80; 90', m_wk: '0,5; 0,5', A: '1,05', B: '0,1' } },
      {
        id: 'j26-2', label: 'Junio 2026 · Ej. 2 completo · a) prima, b) riesgo, c) cota anual 3000, d) cota por siniestro 1200', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,4', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '250', m_rho: 'CVaR', m_lvl: '95', A: '1,03', B: '0,05', limMode: 'sep', F: '3000', L: '1200' },
        expect: [{ k: 'prima_F', l: 'Π con F = 3000', v: 1344.795601 }, { k: 'prima_L', l: 'Π con L = 1200', v: 1851.963488 }]
      },
      {
        id: 'e19-3', label: 'Enero 2019 · Ej. 3 · tres grupos (30.000 / 30.000 / 40.000), severidad 1000, VaR 85 %: cuadro de la cartera', values: { grOn: true, grX: '0; 1; 2', grRows: [{ w: '30.000', p: '0,5; 0,4; 0,1' }, { w: '30.000', p: '0,4; 0,4; 0,2' }, { w: '40.000', p: '0,4; 0,3; 0,3' }], S_fam: 'constante', S_cte: '1000', m_rho: 'VaR', m_lvl: '85', A: '1', B: '0' },
        expect: [{ k: 'Eg1', l: '𝔼 G1', v: 600 }, { k: 'sdg2', l: 'σ G2', v: 748.3314774 }, { k: 'rg3', l: 'VaR₈₅ G3', v: 2000 }]
      },
      {
        id: 'j15-2', label: 'Junio 2015 · Ej. 2 · BN (media 3; varianza 15), Erlang (media 200; varianza 5000): simulación, VaR y CVaR 85 %, Π₁ y Π₂, ganar más del 30 %', values: { apSim: true, N_fam: 'binneg', N_binneg_mode: 'mv', N_binneg_mv_E: '3', N_binneg_mv_V: '15', S_fam: 'gamma', S_gamma_mode: 'mom', S_gamma_mom_E: '200', S_gamma_mom_sd: 'sqrt(5000)', m_rho: 'CVaR', m_lvl: '85', A: '1,05', B: '0', A2: '1,025', B2: '0,05', extra: 'VaR 85', gfrac: '0,3' } },
      {
        id: 'j26-2ab', label: 'Junio 2026 · Ej. 2a-b · BN(1; 0,4) y log-normal(1000; 250)',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,4', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '250', m_rho: 'CVaR', m_lvl: '95', A: '1,03', B: '0,05' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 1500, src: 'ec. 26' }, { k: 'rho', l: 'CVaR<sub>95%</sub>(−y)', v: 7516.528836, src: 'Monte Carlo (macro Ej_2ab)' }, { k: 'prima', l: 'Π(y)', v: 1920.826442, src: 'con el CVaR simulado' }, { k: 'riesgo', l: 'CVaR<sub>95%</sub>(Π(y) − y)', v: 5595.702394, src: 'ρ(−y) − Π(y)' }],
        note: 'El examen estima el CVaR con 100.000 simulaciones; la calculadora obtiene la distribución exacta. La diferencia (≈1 %) es ruido de simulación. Activa «Contraste por Monte Carlo» para verlo.'
      },
      {
        id: 'j26-2c', label: 'Junio 2026 · Ej. 2c · con indemnización máxima anual 3000',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,4', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '250', F: '3000', m_rho: 'CVaR', m_lvl: '95', A: '1,03', B: '0,05' },
        expect: [{ k: 'E', l: '𝔼(min{y, 3000})', v: 1159.937477, src: 'Monte Carlo (Ej_2c)' }, { k: 'rho', l: 'CVaR<sub>95%</sub>(−y)', v: 3001.2, src: 'Monte Carlo (debe ser 3000)' }, { k: 'prima', l: 'Π(y)', v: 1344.795601, src: '' }]
      },
      {
        id: 'j26-2d', label: 'Junio 2026 · Ej. 2d · con indemnización máxima por siniestro 1200',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '0,4', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '250', L: '1200', m_rho: 'CVaR', m_lvl: '95', A: '1,03', B: '0,05' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 1450.197903, src: 'Monte Carlo (Ej_2d)' }, { k: 'rho', l: 'CVaR<sub>95%</sub>(−y)', v: 7165.192972, src: 'Monte Carlo' }, { k: 'prima', l: 'Π(y)', v: 1851.963488, src: '' }]
      },
      {
        id: 'j25-3a', label: 'Junio 2025 · Ej. 3a · Poisson(1) y exponencial(100), CVaR 99 %',
        values: { N_fam: 'poisson', N_poisson_p_lam: '1', S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '99', A: '1,05', B: '0,1' },
        expect: [{ k: 'rho', l: 'CVaR<sub>99%</sub>(−y)', v: 755.1252288, src: 'Monte Carlo (Jun_Ej_3a)' }, { k: 'prima', l: 'Π(y)', v: 180.5125229, src: '' }]
      },
      {
        id: 'j25-3b', label: 'Junio 2025 · Ej. 3b · con franquicia 95',
        values: { N_fam: 'poisson', N_poisson_p_lam: '1', S_fam: 'exponencial', S_exponencial_p_b: '100', d: '95', m_rho: 'CVaR', m_lvl: '99', A: '1,05', B: '0,1' },
        expect: [{ k: 'prima', l: 'Π(y)', v: 94.057083, src: 'Monte Carlo (Jun_Ej_3b)' }, { k: 'ploss', l: 'IP(pérdida)', v: 0.14995, src: 'proporción simulada' }]
      },
      {
        id: 'j24-3', label: 'Junio 2024 · Ej. 3 · BN(1; 1/4), suma de 3 exponenciales(70), franquicia 100',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/4', S_fam: 'gamma', S_gamma_mode: 'sum', S_gamma_sum_k: '3', S_gamma_sum_b: '70', d: '100', m_rho: 'CVaR', m_lvl: '95', A: '1,05', B: '0,02', epsN: '5%' }
      },
      {
        id: 'j23-2', label: 'Junio 2023 · Ej. 2 · BN(1,1; 0,5), log-normal(100; 150), 10.000 pólizas y reaseguro de la cartera',
        values: { crOn: true, crTr: '(y − 950.000)+ − (y − 1.150.000)+', crT: 'c', crK1: '0,02', crK2: '0', N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1,1', N_binneg_p_th: '0,5', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '100', S_lognormal_mom_sd: '150', m_rho: 'CVaR', m_lvl: '94', A: '1', B: '0', n: '10000' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 110 }, { k: 'sd', l: 'σ(y)', v: 216.2174831 }, { k: 'rho', l: 'CVaR<sub>94%</sub>(−y)', v: 766.0145962, src: 'Monte Carlo (Ej_2a)' }, { k: 'rhoCart', l: 'CVaR<sub>94%</sub> de la cartera', v: 1142927.457, src: 'aprox. normal' }, { k: 'kEq', l: 'k de cada póliza', v: 0.005604, src: '' }]
      },
      {
        id: 'e24-3', label: 'Enero 2024 · Ej. 3 · BN(1; 1/2), suma de 2 exponenciales(100), franquicia 100, 1.800 pólizas',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/2', S_fam: 'gamma', S_gamma_mode: 'sum', S_gamma_sum_k: '2', S_gamma_sum_b: '100', d: '100', m_rho: 'CVaR', m_lvl: '95', A: '1,05', B: '0,04', n: '1800' }
      },
      {
        id: 'e23-3c', label: 'Enero 2023 · Ej. 3c · 1.000 pólizas de cada modalidad (sin, franquicia 40, máximo 120): distribución y CVaR 90 %', values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/2', S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0', limMode: 'sep', d: '40', L: '120', n: '3000', nMd: '1000', nML: '1000' }
      },
      {
        id: 'e23-3i', label: 'Enero 2023 · Ej. 3 (i) · BN(1; 1/2), exponencial(100), k mínimo para IP(pérdida) < 20 %',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/2', S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0,02', eps: '20%' }
      },
      {
        id: 'e23-3ii', label: 'Enero 2023 · Ej. 3 (ii) · con franquicia 40',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/2', S_fam: 'exponencial', S_exponencial_p_b: '100', d: '40', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0,02', eps: '20%' }
      },
      {
        id: 'e23-3iii', label: 'Enero 2023 · Ej. 3 (iii) · con indemnización máxima 120 por siniestro',
        values: { N_fam: 'binneg', N_binneg_mode: 'p', N_binneg_p_a: '1', N_binneg_p_th: '1/2', S_fam: 'exponencial', S_exponencial_p_b: '100', L: '120', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0,02', eps: '20%' },
        note: 'Apartado b): si se pide un único k válido para las tres modalidades, toma el mayor de los tres k mínimos (i), (ii) y (iii). Para el apartado c) (cartera de 1.000 pólizas de cada modalidad) usa el ejemplo «Enero 2023 · Ej. 3c» de la Calculadora de medidas de riesgo.'
      },
      {
        id: 'e26-2b-pri', label: 'Enero 2026 · Ej. 2b · a priori: λ ∼ Gamma(1; 2), log-normal(1000; 500)',
        values: { N_fam: 'binneg', N_binneg_mode: 'pg', N_binneg_pg_a: '1', N_binneg_pg_b: '2', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '500', m_rho: 'CVaR', m_lvl: '95', A: '1,05', B: '0,05' },
        expect: [{ k: 'rho', l: 'CVaR<sub>95%</sub>(−y) a priori', v: 9770.040799, src: 'Monte Carlo (Ej_2b_1)' }],
        note: 'La solución oficial escribe la prima como 1,05 × 2 + 0,05 × CVaR (usa 𝔼(N) = 2 en vez de 𝔼(y) = 2000). Revisa ese paso si lo vas a copiar.'
      },
      {
        id: 'e26-2b-pos', label: 'Enero 2026 · Ej. 2b · a posteriori: λ ∼ Gamma(5; 2/9)',
        values: { N_fam: 'binneg', N_binneg_mode: 'pg', N_binneg_pg_a: '5', N_binneg_pg_b: '2/9', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '500', m_rho: 'CVaR', m_lvl: '95', A: '1,05', B: '0,05', refP: '2586,565' },
        note: 'La prima de referencia es la prima a priori calculada con el ejemplo anterior (valores exactos): así sale directamente el % de reducción.',
        expect: [{ k: 'rho', l: 'CVaR<sub>95%</sub>(−y) a posteriori', v: 4730.701926, src: 'Monte Carlo (Ej_2b_2)' }]
      },
      {
        id: 'e25-3b-pri', label: 'Enero 2025 · Ej. 3b · a priori: Poisson(0,8), log-normal(100; 50)',
        values: { N_fam: 'poisson', N_poisson_p_lam: '0,8', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '100', S_lognormal_mom_sd: '50', m_rho: 'CVaR', m_lvl: '90', A: '1,1', B: '0,1' },
        expect: [{ k: 'prima', l: 'Π(y) a priori', v: 118.5384821, src: 'Monte Carlo (Ej_3b_1)' }]
      },
      {
        id: 'e25-3b-pos', label: 'Enero 2025 · Ej. 3b · a posteriori: Poisson(0,571428571)',
        values: { N_fam: 'poisson', N_poisson_p_lam: '4*0,2/(1+2*0,2)', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '100', S_lognormal_mom_sd: '50', m_rho: 'CVaR', m_lvl: '90', A: '1,1', B: '0,1', refP: '118,3596253' },
        note: 'La prima de referencia es la prima a priori calculada con el ejemplo anterior (valores exactos): así sale directamente el % de reducción.',
        expect: [{ k: 'prima', l: 'Π(y) a posteriori', v: 87.84963941, src: 'Monte Carlo (Ej_3b_2)' }]
      }
    ])
  });

  /* ═════════ T3 · Momentos: severidad por tipos y coste agregado ═════════ */
  UI.tool({
    id: 't3-momentos', tema: 3, title: 'Momentos e índices de mixtura: severidad por tipos',
    short: 'Severidad mezcla de tipos (leve/grave…) y coste agregado: medias, varianzas, índices de mixtura y ratios; con severidades correlacionadas.',
    cuando: '«Los siniestros pueden ser leves (media …, desviación …, probabilidad …) o graves (…)» y «la frecuencia es …»: media, varianza, índice de mixtura de la severidad y del coste agregado.',
    que: 'Trabaja sólo con momentos. La severidad es una mixtura de tipos: su media es la media de las medias y su varianza = varianza de las medias + media de las varianzas (ec. 27). El coste agregado y = S₁ + … + S<sub>N</sub> es otra mixtura (condicionando a N): media de varianzas 𝔼(N)σ²(S) y varianza de medias 𝔼(S)²σ²(N) (ec. 26). Si las severidades están correlacionadas, la media de varianzas añade rσ²(S)𝔼(N(N − 1)).',
    groups: [
      {
        title: 'Severidad S', fields: [
          { id: 'sm', type: 'sel', label: 'La severidad es', def: 'tipos', opts: [['tipos', 'Mixtura de tipos (probabilidad, media, desviación)'], ['una', 'Una sola: media y desviación']], wide: true },
          { id: 'sev', type: 'rows', label: 'Tipos de siniestro', cols: [{ id: 'nom', label: 'Tipo', type: 'text' }, { id: 'p', label: 'Probabilidad' }, { id: 'E', label: 'Media' }, { id: 'sd', label: 'Desviación' }], def: [{ nom: 'Leve', p: '0,99', E: '10', sd: '100' }, { nom: 'Grave', p: '0,01', E: '1000', sd: '1.000.000' }], show: v => v.sm === 'tipos' },
          { id: 'SE', type: 'num', label: '𝔼(S)', def: '20', show: v => v.sm === 'una' }, { id: 'Ssd', type: 'num', label: 'σ(S)', def: '100', show: v => v.sm === 'una' }
        ]
      },
      { title: 'Frecuencia N', fields: P.famFields('N_', P.FR, Object.keys(P.FR), 'tabla', { N_tp: '0,7; 0,2; 0,1' }) },
      { title: 'Correlación entre severidades (opcional)', optional: true, openIf: v => v.rc, fields: [{ id: 'rc', type: 'num', label: 'Correlación r entre dos severidades del mismo año', def: '', ph: 'independientes (0)', wide: true }] }
    ],
    solve(V, { result }) {
      const R = result();
      let ES, VS, txtS;
      if (V.s('sm') === 'tipos') {
        const ts = V.raw.sev ? V.raw.sev.map((r, i) => {
          const p = T.parseNum(r.p), E = T.parseNum(r.E), sd = T.parseNum(r.sd);
          if ([p, E, sd].some(isNaN)) throw new Error(`Revisa el tipo ${i + 1}.`);
          return { nom: String(r.nom || 'Tipo ' + (i + 1)), p, E, sd };
        }) : [];
        if (!ts.length) throw new Error('Añade al menos un tipo de siniestro.');
        const nPm = P.normP(ts.map(t => t.p), 'los tipos de siniestro'); ts.forEach((t, i) => { t.p = nPm.ps[i]; }); if (nPm.note) R.warn(nPm.note.trim());
        ES = ts.reduce((a, t) => a + t.p * t.E, 0);
        const Vm = ts.reduce((a, t) => a + t.p * t.E * t.E, 0) - ES * ES, Ev = ts.reduce((a, t) => a + t.p * t.sd * t.sd, 0);
        VS = Vm + Ev;
        R.tile('𝔼(S)', ES).tile('σ²(S)', VS).tile('Índice de mixtura de S', Vm / Ev);
        R.key('ES', ES).key('VmS', Vm).key('EvS', Ev).key('VS', VS).key('IS', Vm / Ev);
        R.table('Severidad (mixtura de tipos)', ['Concepto', 'Valor'], [['Esperanza 𝔼(S)', ES], ['Varianza de medias', Vm], ['Media de varianzas', Ev], ['Varianza σ²(S)', VS], ['Índice de mixtura', Vm / Ev], ['Desviación σ(S)', Math.sqrt(VS)], ['Ratio media/desviación', ES / Math.sqrt(VS)], ['Ratio desviación/media', Math.sqrt(VS) / ES]]);
        R.step('Severidad: mixtura de tipos (ec. 27–28)', eq(`𝔼(S) = Σ pᵢ𝔼ᵢ = ${ts.map(t => `${f(t.p)} × ${f(t.E)}`).join(' + ')} = ${vv(ES)}`) +
          eq(`Varianza de medias = Σ pᵢ𝔼ᵢ² − 𝔼(S)² = ${ts.map(t => `${f(t.p)} × ${f(t.E)}²`).join(' + ')} − ${f(ES)}² = ${vv(Vm)}`) +
          eq(`Media de varianzas = Σ pᵢσᵢ² = ${ts.map(t => `${f(t.p)} × ${f(t.sd)}²`).join(' + ')} = ${vv(Ev)}`) +
          eq(`σ²(S) = ${f(Vm)} + ${f(Ev)} = ${vv(VS)}; &nbsp; I = ${f(Vm)}/${f(Ev)} = ${vv(Vm / Ev)}`));
        R.uses('mixt27', 'mixt28');
        R.sec('Severidad').ans('Severidad.', `La severidad es una mixtura de ${ts.map(t => `${t.nom.toLowerCase()} (probabilidad ${f(t.p)}, media ${f(t.E)}, desviación ${f(t.sd)})`).join(' y ')}. Condicionando al tipo de siniestro, por la ley de la esperanza total y la de la varianza total (σ² = varianza de las medias + media de las varianzas):` +
          eq(`𝔼(S) = Σ pᵢ𝔼ᵢ = ${ts.map(t => `${f(t.p)} × ${f(t.E)}`).join(' + ')} = ${vv(ES)}`) +
          eq(`Varianza de las medias = Σ pᵢ𝔼ᵢ² − 𝔼(S)² = ${ts.map(t => `${f(t.p)} × ${f(t.E)}²`).join(' + ')} − ${f(ES)}² = ${vv(Vm)}`) +
          eq(`Media de las varianzas = Σ pᵢσᵢ² = ${ts.map(t => `${f(t.p)} × ${f(t.sd)}²`).join(' + ')} = ${vv(Ev)}`) +
          eq(`σ²(S) = ${f(Vm)} + ${f(Ev)} = ${vv(VS)} ⇒ σ(S) = ${vv(Math.sqrt(VS))}`) + `El índice de mixtura (varianza de las medias entre media de las varianzas) es I = ${f(Vm)}/${f(Ev)} = ${vv(Vm / Ev)}. Ratio media/desviación = ${vv(ES / Math.sqrt(VS))}; desviación/media = ${vv(Math.sqrt(VS) / ES)}.`);
        txtS = 'mixtura';
      } else {
        ES = V.n('SE'); const sd = V.n('Ssd', { pos: 1 }); VS = sd * sd; txtS = 'dada';
        R.tile('𝔼(S)', ES).tile('σ²(S)', VS);
      }
      const Nb = P.buildFam(V, 'N_', P.FR), N = Nb.D, EN = N.mean, VN = N.var, ENN = VN + EN * EN - EN;
      const agg = r => { const Ev = EN * VS + r * VS * ENN, Vm = ES * ES * VN, Vy = Ev + Vm, E = EN * ES; return { E, Ev, Vm, Vy, I: Vm / Ev, sd: Math.sqrt(Vy) }; };
      const a0 = agg(0), rc = V.nOpt('rc'), a1 = rc ? agg(rc) : null;
      R.tile('𝔼(y)', a0.E, { main: true }).tile('σ²(y)', a0.Vy, { main: true }).tile('Índice de mixtura de y', a0.I, { main: true });
      if (a1) R.tile(`σ²(y) con r = ${f(rc)}`, a1.Vy, { main: true }).tile(`Índice con r = ${f(rc)}`, a1.I);
      R.key('Ey', a0.E).key('Evy', a0.Ev).key('Vmy', a0.Vm).key('Vy', a0.Vy).key('Iy', a0.I);
      if (a1) R.key('Evy_r', a1.Ev).key('Vy_r', a1.Vy).key('Iy_r', a1.I);
      const cols = ['Concepto', 'Independientes', ...(a1 ? [`Correlación r = ${f(rc)}`] : [])];
      const rowv = (l, k) => [l, a0[k], ...(a1 ? [a1[k]] : [])];
      R.table('Coste agregado y = S₁ + … + S<sub>N</sub>', cols, [rowv('Esperanza 𝔼(y)', 'E'), rowv('Media de varianzas 𝔼(σ²(y|N))', 'Ev'), rowv('Varianza de medias σ²(𝔼(y|N))', 'Vm'), rowv('Varianza σ²(y)', 'Vy'), rowv('Índice de mixtura', 'I'), rowv('Desviación σ(y)', 'sd'),
        ['Ratio media/desviación', a0.E / a0.sd, ...(a1 ? [a1.E / a1.sd] : [])], ['Ratio desviación/media', a0.sd / a0.E, ...(a1 ? [a1.sd / a1.E] : [])]]);
      R.step('Frecuencia', Nb.ex + eq(`𝔼(N) = ${vv(EN)}, σ²(N) = ${vv(VN)}, 𝔼(N(N − 1)) = σ²(N) + 𝔼(N)² − 𝔼(N) = ${vv(ENN)}`));
      R.step('Coste agregado (ec. 26)', eq(`𝔼(y) = 𝔼(N)𝔼(S) = ${f(EN)} × ${f(ES)} = ${vv(a0.E)}`) + eq(`Media de varianzas = 𝔼(N)σ²(S) = ${f(EN)} × ${f(VS)} = ${vv(a0.Ev)}`) +
        eq(`Varianza de medias = 𝔼(S)²σ²(N) = ${f(ES)}² × ${f(VN)} = ${vv(a0.Vm)}`) + eq(`σ²(y) = ${vv(a0.Vy)}; &nbsp; I = ${vv(a0.I)}`) +
        (a1 ? eq(`Con correlación r = ${f(rc)}: media de varianzas = ${f(EN)} × ${f(VS)} + ${f(rc)} × ${f(VS)} × ${f(ENN)} = ${vv(a1.Ev)}; σ²(y) = ${vv(a1.Vy)}; I = ${vv(a1.I)}`) : ''));
      R.uses(Nb.fam === 'poisson' ? 'pois' : Nb.fam === 'binneg' ? 'nb24' : null, 'comp26');
      R.sec('Coste agregado').ans('Coste agregado.', `${Nb.ex}<br>El coste anual es y = S₁ + … + S<sub>N</sub>. Condicionando al número de siniestros, 𝔼(y|N) = N𝔼(S) y σ²(y|N) = Nσ²(S), así que` +
        eq(`𝔼(y) = 𝔼(N)𝔼(S) = ${f(EN)} × ${f(ES)} = ${vv(a0.E)}<br>Media de las varianzas = 𝔼(N)σ²(S) = ${f(EN)} × ${f(VS)} = ${vv(a0.Ev)}<br>Varianza de las medias = 𝔼(S)²σ²(N) = ${f(ES)}² × ${f(VN)} = ${vv(a0.Vm)}<br>σ²(y) = ${f(a0.Ev)} + ${f(a0.Vm)} = ${vv(a0.Vy)} ⇒ σ(y) = ${vv(a0.sd)}`) + `El índice de mixtura es I = ${f(a0.Vm)}/${f(a0.Ev)} = ${vv(a0.I)}.`);
      if (a1) {
        R.uses('corrS');
        R.sec('Severidades correlacionadas').ans('Severidades correlacionadas.', `Si dos severidades del mismo año tienen correlación ${f(rc)}, σ²(S₁ + … + S<sub>n</sub>) = nσ²(S) + n(n − 1)·${f(rc)}·σ²(S), y la media de las varianzas pasa a ser ${f(EN)} × ${f(VS)} + ${f(rc)} × ${f(VS)} × 𝔼(N(N − 1)) = ${vv(a1.Ev)} (𝔼(N(N − 1)) = 𝔼(N²) − 𝔼(N) = σ²(N) + 𝔼(N)² − 𝔼(N) = ${f(VN)} + ${f(EN)}² − ${f(EN)} = ${f(ENN)}). La varianza de las medias no cambia, así que σ²(y) = ${vv(a1.Vy)}, σ(y) = ${vv(a1.sd)} y el índice de mixtura baja a ${vv(a1.I)}: la correlación aumenta el riesgo.`);
      }
      return R;
    },
    examples: [
      { id: 'mc-ej2', label: 'Macro de simulación «Ejemplo_2» · N ∈ {0, 1, 2}, exponenciales de media 100 correlacionadas (cópula normal con 0,1)', values: { sm: 'una', SE: '100', Ssd: '100', N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,5; 0,3; 0,2', rc: '0,0844' },
        expect: [{ k: 'Ey', l: 'Coste esperado', v: 70.15901549678787, src: 'Monte Carlo, 100.000 simulaciones' }, { k: 'Vy_r', l: 'Varianza (σ = 115,94)', v: 115.94182127298576 ** 2, src: 'Monte Carlo' }],
        note: 'La macro correlaciona las dos severidades con una normal bivariante de correlación 0,1 y después las pasa a exponenciales; entre las exponenciales la correlación lineal resultante es ≈ 0,0844, que es la que se pone aquí. El VaR y el CVaR con severidades correlacionadas sólo se obtienen simulando (la macro da VaR₈₀ = 133,45 y CVaR₈₀ = 262,46; una simulación de 4 millones da 133,19 y 262,54).' },{
      id: 'oct20-mix', label: 'Clase 20 oct. 2026 · severidad leve/grave, N ∈ {0, 1, 2}, correlación 0,2',
      values: { sm: 'tipos', sev: [{ nom: 'Leve', p: '0,99', E: '10', sd: '100' }, { nom: 'Grave', p: '0,01', E: '1000', sd: '1.000.000' }], N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,7; 0,2; 0,1', rc: '0,2' },
      expect: [{ k: 'ES', l: '𝔼(S)', v: 19.9, src: 'hoja Oct_20_II' }, { k: 'VmS', l: 'Varianza de medias de S', v: 9702.99 }, { k: 'IS', l: 'Índice de mixtura de S', v: 9702.99 / 10000009900 }, { k: 'Ey', l: '𝔼(y)', v: 7.96 }, { k: 'Vy', l: 'σ²(y)', v: 0.4 * (9702.99 + 10000009900) + 19.9 * 19.9 * 0.44 }, { k: 'Vy_r', l: 'σ²(y) con r = 0,2', v: (9702.99 + 10000009900) * (0.2 + 0.1 * 2.4) + 19.9 * 19.9 * 0.44 }],
      note: 'Hoja de clase (no es de examen). En la hoja la desviación del siniestro grave es 1.000.000 (así se usa en «Media Varianzas»); si en un enunciado te dan la varianza, escribe su raíz.'
    }]
  });

  /* ═════════ T3 · Mixtura paramétrica ═════════ */
  const sq = c => (c < 0 ? `(${f(c)})` : f(c)) + '²';
  const COND = {
    poisson: { lab: 'Poisson(Λ)', c: () => [1, 0], d: () => [0, 1, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = Λ' },
    exponencial: { lab: 'Exponencial de media Λ', c: () => [1, 0], d: () => [1, 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = Λ²' },
    normal: { lab: 'Normal N(Λ; σ₀)', c: () => [1, 0], d: V => [0, 0, V.n('s0') ** 2], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = σ₀²' },
    binomial: { lab: 'Binomial(n; Λ)', c: V => [V.n('nb'), 0], d: V => [-V.n('nb'), V.n('nb'), 0], txt: '𝔼(y|Λ) = nΛ, σ²(y|Λ) = nΛ(1 − Λ)' },
    binneg: { lab: 'BN(α; θ = 1/(1+Λ))', c: V => [V.n('ab'), 0], d: V => [V.n('ab'), V.n('ab'), 0], txt: '𝔼(y|Λ) = αΛ, σ²(y|Λ) = α(Λ + Λ²)' },
    gamma: { lab: 'Gamma(α₀; β = Λ)', c: V => [V.n('ag'), 0], d: V => [V.n('ag'), 0, 0], txt: '𝔼(y|Λ) = α₀Λ, σ²(y|Λ) = α₀Λ²' },
    poissonk: { lab: 'Poisson(k·Λ) (k = exposición o nº de años)', c: V => [V.n('kp'), 0], d: V => [0, V.n('kp'), 0], txt: '𝔼(y|Λ) = kΛ, σ²(y|Λ) = kΛ' },
    bnmed: { lab: 'BN(α; π = α/(α + Λ)) de media Λ', c: () => [1, 0], d: V => [1 / V.n('ab'), 1, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = Λ + Λ²/α' },
    gammamed: { lab: 'Gamma de media Λ y forma α₀ conocida', c: () => [1, 0], d: V => [1 / V.n('ag'), 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = Λ²/α₀' },
    lognormalcv: { lab: 'Log-normal de media Λ y coeficiente de variación cv conocido', c: () => [1, 0], d: V => [V.n('cv') ** 2, 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = cv²·Λ²' },
    lognormals: { lab: 'Log-normal de media Λ y s (desviación de log y) conocida', c: () => [1, 0], d: V => [Math.expm1(V.n('sl') ** 2), 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = (e^{s²} − 1)·Λ²' },
    normalcv: { lab: 'Normal de media Λ y desviación c·Λ (proporcional a la media)', c: () => [1, 0], d: V => [V.n('cn') ** 2, 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = c²Λ²' },
    unif0: { lab: 'Uniforme U(0; 2Λ) (media Λ)', c: () => [1, 0], d: () => [1 / 3, 0, 0], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = Λ²/3' },
    unifa: { lab: 'Uniforme U(Λ − a; Λ + a) con a conocida', c: () => [1, 0], d: V => [0, 0, V.n('ua') ** 2 / 3], txt: '𝔼(y|Λ) = Λ, σ²(y|Λ) = a²/3' },
    p0: { lab: 'N con IP(N = 0) = Λ y el resto (1 − Λ) repartido entre los demás valores en proporciones fijas', mq: V => { const xs = V.list('p0x'), ws = V.list('p0w'); if (xs.length !== ws.length) throw new Error('Pon un peso por cada valor de N.'); const W = ws.reduce((a, b) => a + b, 0); return { xs, q: ws.map(w => w / W), m: xs.reduce((a, x, i) => a + x * ws[i] / W, 0), m2: xs.reduce((a, x, i) => a + x * x * ws[i] / W, 0) }; },
      c: V => { const q = COND.p0.mq(V); return [-q.m, q.m]; }, d: V => { const q = COND.p0.mq(V); return [-q.m * q.m, 2 * q.m * q.m - q.m2, q.m2 - q.m * q.m]; },
      txt: 'con m = Σ n·qₙ y m₂ = Σ n²·qₙ (qₙ = reparto de IP(N > 0)): 𝔼(N|Λ) = (1 − Λ)m, 𝔼(N²|Λ) = (1 − Λ)m₂ y σ²(N|Λ) = (1 − Λ)m₂ − (1 − Λ)²m²' },
    general: { lab: 'General: 𝔼(y|Λ) = c₁Λ + c₀, σ²(y|Λ) = d₂Λ² + d₁Λ + d₀', c: V => [V.n('c1'), V.n('c0')], d: V => [V.n('d2'), V.n('d1'), V.n('d0')], txt: 'según los coeficientes indicados' }
  };
  UI.tool({
    id: 't3-mixtura', tema: 3, title: 'Mixtura con parámetro aleatorio Λ',
    short: 'Media, varianza e índice de mixtura de y cuando y|Λ tiene una distribución conocida.',
    cuando: '«y|λ es … y λ sigue …»: calcular 𝔼(y), σ²(y) e índice de mixtura (heterogeneidad de la cartera).',
    que: 'La población es heterogénea: cada asegurado tiene un parámetro Λ distinto. Con el teorema de las probabilidades totales (ec. 27) se integra esa heterogeneidad: la media de y es la media de las medias condicionadas y la varianza se reparte en «varianza dentro» 𝔼(σ²(y|Λ)) y «varianza entre» σ²(𝔼(y|Λ)). Su cociente es el índice de mixtura I (ec. 28).',
    groups: [
      {
        title: 'Distribución condicionada y|Λ', fields: [
          { id: 'cond', type: 'sel', label: 'y|Λ', def: 'exponencial', opts: Object.entries(COND).map(([k, o]) => [k, o.lab]), wide: true },
          { id: 's0', type: 'num', label: 'σ₀', def: '1', show: v => v.cond === 'normal' },
          { id: 'nb', type: 'num', label: 'n', def: '10', show: v => v.cond === 'binomial' },
          { id: 'ab', type: 'num', label: 'α', def: '1', show: v => v.cond === 'binneg' || v.cond === 'bnmed' },
          { id: 'kp', type: 'num', label: 'k', def: '1', show: v => v.cond === 'poissonk' },
          { id: 'p0x', type: 'text', label: 'Valores de N distintos de 0 (separados por «;»)', def: '1; 2', show: v => v.cond === 'p0' },
          { id: 'p0w', type: 'text', label: 'Cómo se reparte 1 − Λ entre ellos (pesos; «1; 1» = a partes iguales)', def: '1; 1', show: v => v.cond === 'p0' },
          { id: 'cv', type: 'num', label: 'cv = σ/𝔼', def: '0,5', show: v => v.cond === 'lognormalcv' },
          { id: 'sl', type: 'num', label: 's', def: '0,5', show: v => v.cond === 'lognormals' },
          { id: 'cn', type: 'num', label: 'c', def: '0,1', show: v => v.cond === 'normalcv' },
          { id: 'ua', type: 'num', label: 'a', def: '10', show: v => v.cond === 'unifa' },
          { id: 'ag', type: 'num', label: 'α₀', def: '1', show: v => v.cond === 'gamma' || v.cond === 'gammamed' },
          { id: 'c1', type: 'num', label: 'c₁', def: '1', show: v => v.cond === 'general' }, { id: 'c0', type: 'num', label: 'c₀', def: '0', show: v => v.cond === 'general' },
          { id: 'd2', type: 'num', label: 'd₂', def: '0', show: v => v.cond === 'general' }, { id: 'd1', type: 'num', label: 'd₁', def: '1', show: v => v.cond === 'general' }, { id: 'd0', type: 'num', label: 'd₀', def: '0', show: v => v.cond === 'general' }
        ]
      },
      { title: 'Distribución del parámetro Λ', fields: P.famFields('L_', P.CF, [...new Set(['gamma', 'exponencial', 'normal', 'uniforme', 'beta', 'lognormal', ...P.CF_POS, 'discreta', 'constante'])], 'normal', { L_normal_p_m: '100', L_normal_p_s: '10' }) },
      { title: 'Apartados adicionales', optional: true, openIf: v => v.apSim, fields: [{ id: 'apSim', type: 'check', label: 'Describir cómo se simularía y (Monte Carlo)', def: false, wide: true, tag: '1/16 exámenes' }] },
      { title: 'Con σ(y) dada en el enunciado (p. ej. simulada)', optional: true, openIf: v => v.sdy, fields: [{ id: 'sdy', type: 'num', label: 'σ(y) conocida (p. ej. simulada)', def: '', ph: 'opcional', help: 'Si el enunciado da σ(y), el índice se calcula también con ese dato', wide: true }] },
      {
        title: 'Credibilidad de Bühlmann (bonus-malus)', optional: true, openIf: v => v.bh || v.bobs || v.btg, fields: [
          { id: 'bobs', type: 'text', label: 'Observaciones del asegurado', def: '', ph: 'p. ej. 0; 0; 0 (o vacío y usa h y la media)', wide: true },
          { id: 'bh', type: 'num', label: 'o bien: nº de datos h', def: '', ph: 'p. ej. 10' }, { id: 'bxb', type: 'num', label: 'y su media muestral', def: '', ph: '0 si no hubo siniestros' },
          { id: 'btg', type: 'num', label: 'Descuento objetivo (años sin siniestros)', def: '', ph: 'p. ej. 20 %', help: 'Cuántos años sin siniestros hacen falta para ese descuento', wide: true }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      const C = COND[V.s('cond')];
      const Lb = P.buildFam(V, 'L_', P.CF), Lam = Lb.D;
      const EL = Lam.mean, VL = Lam.var, EL2 = VL + EL * EL;
      const [c1, c0] = C.c(V), [d2, d1, d0] = C.d(V);
      const Ey = c1 * EL + c0, Ev = d2 * EL2 + d1 * EL + d0, Ve = c1 * c1 * VL, Vy = Ev + Ve, I = Ve / Ev;
      R.tile('𝔼(y)', Ey, { main: true }).tile('σ²(y)', Vy, { main: true }).tile('σ(y)', Math.sqrt(Vy)).tile('Índice de mixtura I', I, { main: true }).tile('1/I = h̃ (Bühlmann)', 1 / I, { hint: 'media de varianzas entre varianza de medias' });
      R.key('Iinv', 1 / I);
      R.key('E', Ey).key('V', Vy).key('sd', Math.sqrt(Vy)).key('I', I);
      R.step('Planteamiento', `y|Λ: ${C.lab} ⇒ ${C.txt}.<br>Λ: ${Lb.ex}` + eq(`𝔼(Λ) = ${vv(EL)}, &nbsp; σ²(Λ) = ${vv(VL)}, &nbsp; 𝔼(Λ²) = σ²(Λ) + 𝔼(Λ)² = ${vv(EL2)}`));
      R.step('Esperanza (ec. 27)', eq(`𝔼(y) = 𝔼(𝔼(y|Λ)) = ${c1 !== 1 ? f(c1) + '·' : ''}𝔼(Λ)${c0 ? ' + ' + f(c0) : ''} = ${vv(Ey)}`));
      R.step('Varianza (ec. 27)', eq(`𝔼(σ²(y|Λ)) = ${[d2 ? f(d2) + '·𝔼(Λ²)' : '', d1 ? f(d1) + '·𝔼(Λ)' : '', d0 ? f(d0) : ''].filter(Boolean).join(' + ') || '0'} = ${vv(Ev)}`) +
        eq(`σ²(𝔼(y|Λ)) = ${c1 !== 1 ? sq(c1) + '·' : ''}σ²(Λ) = ${vv(Ve)}`) + eq(`σ²(y) = 𝔼(σ²(y|Λ)) + σ²(𝔼(y|Λ)) = ${f(Ev)} + ${f(Ve)} = ${vv(Vy)} ⇒ σ(y) = ${vv(Math.sqrt(Vy))}`));
      R.step('Índice de mixtura (ec. 28)', eq(`I = σ²(𝔼(y|Λ))/𝔼(σ²(y|Λ)) = ${f(Ve)}/${f(Ev)} = ${vv(I)}`) +
        `Algunos enunciados llaman «índice de mixtura» al cociente inverso, media de varianzas entre varianza de medias: 1/I = ${f(Ev)}/${f(Ve)} = ${vv(1 / I)} (es el h̃ de la credibilidad de Bühlmann). ` +
        `Cuanto menor es I, más homogénea es la población (las medias condicionadas apenas varían) y menos necesario es un sistema <i>bonus–malus</i>. I no tiene unidades.`);
      R.uses('mixt27');
      if (V.s('cond') === 'p0') { const q = COND.p0.mq(V); R.ans('Momentos condicionados.', `Para un Λ fijo, IP(N = 0) = Λ e IP(N = n) = (1 − Λ)·qₙ para ${q.xs.map((x, i) => `n = ${f(x)} (q = ${f(q.q[i])})`).join(', ')}. Así` + eq(`𝔼(N|Λ) = (1 − Λ)·Σ n·qₙ = (1 − Λ)·${f(q.m)} = ${f(q.m)} − ${f(q.m)}Λ<br>𝔼(N²|Λ) = (1 − Λ)·Σ n²·qₙ = (1 − Λ)·${f(q.m2)}<br>σ²(N|Λ) = 𝔼(N²|Λ) − 𝔼(N|Λ)² = (1 − Λ)·${f(q.m2)} − (1 − Λ)²·${f(q.m)}² = ${f(-q.m * q.m)}Λ² + ${f(2 * q.m * q.m - q.m2)}Λ + ${f(q.m2 - q.m * q.m)}`)); }
      R.ans('Planteamiento.', `y es una mixtura: condicionado a Λ, y|Λ es ${C.lab}, de modo que ${C.txt}; y Λ es ${Lb.ex}<br>Necesitamos los momentos de Λ:` + eq(`𝔼(Λ) = ${vv(EL)}; &nbsp; σ²(Λ) = ${vv(VL)}; &nbsp; 𝔼(Λ²) = σ²(Λ) + 𝔼(Λ)² = ${f(VL)} + ${f(EL)}² = ${vv(EL2)}`));
      R.ans('Esperanza.', `Por la ley de la esperanza total,` + eq(`𝔼(y) = 𝔼(𝔼(y|Λ)) = ${c1 !== 1 ? f(c1) + '·' : ''}𝔼(Λ)${c0 ? ' + ' + f(c0) : ''} = ${c1 !== 1 || c0 ? `${c1 !== 1 ? f(c1) + ' × ' : ''}${f(EL)}${c0 ? ' + ' + f(c0) : ''} = ` : ''}${vv(Ey)}`));
      R.ans('Varianza.', `Por la ley de la varianza total, σ²(y) = 𝔼(σ²(y|Λ)) + σ²(𝔼(y|Λ)) (media de las varianzas + varianza de las medias):` +
        eq(`𝔼(σ²(y|Λ)) = ${[d2 ? (d2 !== 1 ? f(d2) + '·' : '') + '𝔼(Λ²)' : '', d1 ? (d1 !== 1 ? f(d1) + '·' : '') + '𝔼(Λ)' : '', d0 ? f(d0) : ''].filter(Boolean).join(' + ') || '0'} = ${[d2 ? (d2 !== 1 ? f(d2) + ' × ' : '') + f(EL2) : '', d1 ? (d1 !== 1 ? f(d1) + ' × ' : '') + f(EL) : '', d0 ? f(d0) : ''].filter(Boolean).join(' + ') || '0'}${(d2 && d2 !== 1) || (d1 && d1 !== 1) || [d2, d1, d0].filter(Boolean).length > 1 ? ' = ' + vv(Ev) : ''}`) +
        eq(`σ²(𝔼(y|Λ)) = ${c1 !== 1 ? sq(c1) + '·' : ''}σ²(Λ) = ${c1 !== 1 ? sq(c1) + ' × ' + f(VL) + ' = ' : ''}${vv(Ve)}`) +
        eq(`σ²(y) = ${f(Ev)} + ${f(Ve)} = ${vv(Vy)} ⇒ σ(y) = ${vv(Math.sqrt(Vy))}`));
      R.uses('mixt28');
      R.ans('Índice de mixtura.', `Según la ec. 28 del curso, I = σ²(𝔼(y|Λ))/𝔼(σ²(y|Λ)) = ${f(Ve)}/${f(Ev)} = ${vv(I)}. Si el enunciado lo define al revés, como <b>media de las varianzas entre varianza de las medias</b>, es el inverso: 𝔼(σ²(y|Λ))/σ²(𝔼(y|Λ)) = ${f(Ev)}/${f(Ve)} = ${vv(1 / I)}, que es justo el h̃ de Bühlmann; usa la definición del enunciado. ${I < 0.1 ? 'Es pequeño: la cartera es bastante homogénea.' : 'Indica una heterogeneidad apreciable entre asegurados, que justifica un sistema <i>bonus–malus</i>.'}`);
      if (V.b('apSim')) R.sec('Simulación').ans('Simulación (si la piden).', `Para simular y: (1) se genera un valor λ de Λ (${Lb.ex.split(':')[0].replace(/<[^>]+>/g, '').replace(/^y ∼/, 'Λ ∼').replace(/\.$/, '')}) — p. ej. por inversión, λ = F<sub>Λ</sub><sup>−1</sup>(u) con u ∼ U(0, 1)${Lb.fam === 'normal' ? ', descartando valores no positivos' : ''}; (2) dado λ, se genera y|λ (${C.lab}), p. ej. también por inversión con otro uniforme independiente; (3) se repite M veces (p. ej. M = 100.000) y se estiman 𝔼(y) y σ(y) con la media y la desviación muestrales, y el índice de mixtura con I = σ²(𝔼(y|Λ))/(σ̂²(y) − σ²(𝔼(y|Λ))).`);
      if (V.s('cond') === 'poisson' && Lb.fam === 'gamma') R.note(`Poisson–Gamma: N ∼ BN(α = ${f(Lam.al)}; θ = 1/(1+β) = ${f(1 / (1 + Lam.be))}) y el índice de mixtura es β = ${f(Lam.be)} (ec. 29).`);
      if (Lb.fam === 'normal' && Lam.cdf(0) > 1e-6) R.warn(`Λ normal toma valores negativos con probabilidad ${f(Lam.cdf(0))}; el cálculo usa sólo sus momentos.`);
      const sdy = V.nOpt('sdy');
      if (sdy !== null) {
        const Ev2 = sdy * sdy - Ve, I2 = Ve / Ev2;
        R.tile('I con la σ(y) dada', I2, { main: true }); R.key('I2', I2);
        R.sec('Con la desviación del enunciado').ans('Con la desviación del enunciado.', `Como σ²(y) = ${f(sdy)}² = 𝔼(σ²(y|Λ)) + σ²(𝔼(y|Λ)) y σ²(𝔼(y|Λ)) = ${f(Ve)}, el índice de mixtura vale I = ${f(Ve)}/(${f(sdy)}² − ${f(Ve)}) = ${vv(I2)}.`);
        R.step('Índice con la σ(y) del enunciado', eq(`𝔼(σ²(y|Λ)) = σ²(y) − σ²(𝔼(y|Λ)) = ${f(sdy)}² − ${f(Ve)} = ${f(Ev2)} ⇒ I = ${f(Ve)}/${f(Ev2)} = ${vv(I2)}`) +
          `La diferencia con el valor exacto (${f(I)}) se debe a que la σ(y) dada procede de una simulación.`);
      }
      const bob = V.list('bobs', { opt: true }), bh = V.nOpt('bh'), btg = V.nOpt('btg');
      if (bob.length || bh !== null || btg !== null) {
        const h = bob.length || bh || 0, xb = bob.length ? bob.reduce((a, b) => a + b, 0) / bob.length : (V.nOpt('bxb') || 0);
        const EvB = sdy !== null ? sdy * sdy - Ve : Ev;
        if (h > 0) P.buhlmann(R, { E: Ey, Ev: EvB, Ve, h, xb, sym: 'y', target: btg, evTxt: sdy !== null ? `σ²(y) del enunciado − varianza de medias = ${f(sdy)}² − ${f(Ve)}` : null });
        if (h > 0 && V.s('cond') === 'p0' && Lb.fam === 'beta') {
          const obsL = V.list('bobs', { opt: true }) || [], w0 = obsL.filter(x => Math.abs(x) < 1e-12).length, u = Lam.a ?? Lam.u, v = Lam.b ?? Lam.v;
          if (obsL.length && u > 0 && v > 0) {
            const q = COND.p0.mq(V), pPost = (u + w0) / (u + v + obsL.length), Ebay = (1 - pPost) * q.m, rb = (Ey - Ebay) / Ey, zb = h / (h + EvB / Ve), Eb = zb * xb + (1 - zb) * Ey, rbu = (Ey - Eb) / Ey;
            R.key('EbayP0', Ebay);
            R.sec('¿Por qué Bühlmann no da lo mismo?').ans('Comparación con Bayes.', `Con Bayes (beta conjugada), Λ = IP(N = 0) pasa a Beta(${f(u)} + ${w0}; ${f(v)} + ${obsL.length - w0}) = Beta(${f(u + w0)}; ${f(v + obsL.length - w0)}) y 𝔼(N | datos) = (1 − 𝔼(Λ | datos))·${f(q.m)} = ${vv(Ebay)}: ${rb >= 0 ? 'una reducción' : 'un recargo'} del ${(Math.abs(rb) * 100).toFixed(2).replace('.', ',')} %. Con Bühlmann sale ${f(Eb)}, ${rbu >= 0 ? 'una reducción' : 'un recargo'} del ${(Math.abs(rbu) * 100).toFixed(2).replace('.', ',')} %. No coinciden porque Bayes solo usa <b>cuántos años hubo sin siniestros</b> (${w0} de ${obsL.length}), mientras que Bühlmann usa la <b>media muestral</b> x̄ = ${f(xb)}, que además depende de si los años con siniestro tuvieron 1 o 2. La media a posteriori de Bayes no es una función lineal de x̄, así que la aproximación lineal de Bühlmann no es exacta.`);
          }
        }
        else if (btg !== null && !(h > 0)) { const ht = EvB / Ve, X = btg >= 1 ? btg / 100 : btg, hx = ht * X / (1 - X); R.tile(`Años para un descuento del ${pct(X)}`, String(Math.ceil(hx - 1e-9))); R.key('hTarget', hx); R.uses('buhl'); R.sec('Años sin siniestros para un descuento').ans(`Años sin siniestros para un descuento del ${pct(X)}.`, `Por Bühlmann, sin siniestros 𝔼 a posteriori = 𝔼(y)/(Ih + 1) con I = ${f(1 / ht)}. La reducción hI/(hI + 1) ≥ ${f(X)} exige h ≥ (1/I)(1/(1 − ${f(X)}) − 1) = ${vv(hx)}, es decir, ${Math.ceil(hx - 1e-9)} años.`); }
        if (sdy !== null) R.note('Bühlmann se ha calculado con la σ(y) dada en el enunciado.');
      }
      return R;
    },
    examples: [
      { id: 'e20-4c', label: 'Enero 2020 · Ej. 4c · N ∈ {0, 1, 2} con p = IP(N = 0) ∼ Beta(1; 1)', values: { cond: 'p0', p0x: '1; 2', p0w: '1; 1', L_fam: 'beta', L_beta_mode: 'p', L_beta_p_u: '1', L_beta_p_v: '1', bobs: '2; 2; 2; 0' },
        expect: [{ k: 'E', l: '𝔼(N)', v: 0.75 }, { k: 'V', l: 'σ²(N)', v: 0.6875 }, { k: 'Iinv', l: '«Índice» = media de varianzas / varianza de medias', v: 2.666666667 }, { k: 'Eb', l: '𝔼(N|2, 2, 2, 0) por Bühlmann', v: 1.2, src: 'cálculo' }],
        note: '𝔼(N|p) = (3/2)(1 − p) = 1,5 − 1,5p y σ²(N|p) = (5/2)(1 − p) − (9/4)(1 − p)² = 0,25 + 2p − 2,25p². El examen llama «índice de mixtura» al cociente inverso del de la ec. (28).' },
      {
        id: 'j25-4', label: 'Junio 2025 · Ej. 4 · y|λ exponencial, λ ∼ N(100; 10); Bühlmann tras diez años sin siniestros',
        values: { apSim: true, cond: 'exponencial', L_fam: 'normal', L_normal_p_m: '100', L_normal_p_s: '10', sdy: '100,47', bh: '10', bxb: '0' },
        expect: [{ k: 'E', l: '𝔼(y)', v: 100 }, { k: 'I2', l: 'Índice I (con σ(y) = 100,47)', v: 0.010005782, src: 'σ(y) por Monte Carlo' }, { k: 'ht', l: 'h̃ = 1/I', v: 99.942209, src: 'solución' }]
      },
      {
        id: 'nov10-buhl', label: 'Clase 10 nov. 2026 · y|Λ exponencial, Λ ∼ N(100; 10): diez años sin siniestros y años para un 20 %',
        values: { cond: 'exponencial', L_fam: 'normal', L_normal_p_m: '100', L_normal_p_s: '10', bh: '10', bxb: '0', btg: '20%' },
        expect: [{ k: 'I', l: 'I', v: 0.00990099 }, { k: 'Eb', l: '𝔼 a posteriori', v: 90.99099099 }, { k: 'redB', l: 'Reducción', v: 0.09009009 }, { k: 'hTarget', l: 'h para un 20 %', v: 25.25 }]
      },
      {
        id: 'e26-2c', label: 'Enero 2026 · Ej. 2c · N|λ BN(1; 1/(1+λ)), λ exponencial de media 2; Bühlmann con 0, 2, 2, 0',
        values: { cond: 'binneg', ab: '1', L_fam: 'exponencial', L_exponencial_p_b: '2', bobs: '0; 2; 2; 0' },
        expect: [{ k: 'I', l: 'Índice de mixtura I', v: 0.4, src: 'fórmula cerrada' }, { k: 'Eb', l: '𝔼 a posteriori (Bühlmann)', v: 1.076923077, src: 'solución (errata)' }, { k: 'redB', l: 'Reducción', v: 0.461538462, src: 'solución (errata)' }],
        note: '<b>Errata en la solución oficial del apartado c):</b> con I = 0,4, h̃ = 2,5 y media muestral (0 + 2 + 2 + 0)/4 = 1, su propia fórmula 1/(1 + 4I)·𝔼(λ) + 4I/(1 + 4I)·1 da 0,3846 × 2 + 0,6154 × 1 = 1,3846 (reducción del 30,77 %), no 1,0769 (que saldría con una media muestral de 0,5).'
      },
      { id: 'j24-4', label: 'Junio 2024 · Ej. 4 · N|λ Poisson, λ ∼ Gamma(5; 0,1)', values: { cond: 'poisson', L_fam: 'gamma', L_gamma_mode: 'p', L_gamma_p_a: '5', L_gamma_p_b: '0,1' }, expect: [{ k: 'I', l: 'Índice de mixtura (= β)', v: 0.1 }] }
    ]
  });

  /* ═════════ T3 · Mixtura de tipos ═════════ */
  UI.tool({
    id: 't3-tipos', tema: 3, title: 'Mixtura de tipos de asegurados',
    short: 'Varios tipos con distinta distribución de N: distribución conjunta, índice de mixtura, CVaR y prima.',
    cuando: '«Los dos tipos de asegurados son los del cuadro…»: distribución del asegurado genérico, su riesgo y su prima. Opcionalmente actualiza los pesos con Bayes tras observar siniestros.',
    que: 'Mezcla las distribuciones de los tipos de asegurado con sus pesos (teorema de las probabilidades totales) para obtener la distribución del asegurado genérico, su media, su CVaR y su prima. Si hay observaciones, el teorema de Bayes actualiza los pesos y se compara la prima del asegurado observado con la del genérico.',
    groups: [
      {
        title: 'Tipos', fields: [
          { id: 'vals', type: 'text', label: 'Valores de N (separados por «;»)', def: '0; 1; 2; 3', wide: true },
          { id: 'tipos', type: 'rows', label: 'Cada tipo: peso en la cartera y probabilidades de cada valor', cols: [{ id: 'w', label: 'Peso (prob. o % del tipo)', w: '22%' }, { id: 'p', label: 'Probabilidades (separadas por «;»)', type: 'text' }], def: [{ w: '0,5', p: '0,5; 0,3; 0,2; 0' }, { w: '0,5', p: '0,3; 0,4; 0,2; 0,1' }] }
        ]
      },
      {
        title: 'Severidad', fields: [
          { id: 'sevc', type: 'num', label: 'Severidad constante (y = c·N)', def: '1', help: '1 si sólo interesa N (lo habitual en bonus-malus); 1000 si «la severidad será siempre 1000»', wide: true }
        ]
      },
      {
        title: 'Apartado · Riesgo y prima con una medida de riesgo (solo si el enunciado la da)', optional: true, openIf: v => v.rpOn, tag: 'si lo piden', fields: [
          { id: 'rpOn', type: 'check', label: 'El enunciado da una medida de riesgo o un principio de prima distinto del PPVE', def: false, wide: true, help: 'Sin marcar se usa el principio del valor esperado (PPVE): la prima es proporcional a 𝔼 y no se calcula ninguna medida de riesgo' },
          ...P.withShow(P.measFields('m_', { type: 'CVaR', lvl: '86' }), v => v.rpOn),
          { id: 'A', type: 'num', label: 'a (de 𝔼)', def: '1,1', show: v => v.rpOn }, { id: 'B', type: 'num', label: 'b (de ρ)', def: '0,1', show: v => v.rpOn }
        ]
      },
      {
        title: 'Apartado · Asegurado observado: Bayes y Bühlmann', optional: true, open: true, fields: [
          { id: 'obs', type: 'text', label: 'Observaciones de un asegurado', def: '', ph: 'p. ej. 0; 0 (dos años sin siniestros)', help: 'Valores observados de N (o del coste, si los valores de la tabla son costes). Activa Bayes y Bühlmann', wide: true },
          { id: 'buOn', type: 'check', label: 'Calcular también con la credibilidad de Bühlmann (solo si el enunciado lo pide; por defecto se usa Bayes, que es el exacto)', def: false, wide: true, tag: 'si lo piden' }
        ]
      },
      {
        title: 'Apartados adicionales', optional: true, openIf: v => v.apCuadro || v.apPorque, fields: [
          { id: 'apCuadro', type: 'check', label: 'Cuadro por grupo: coste esperado, desviación y riesgo de cada grupo', def: false, wide: true, tag: '2/16 exámenes' },
          { id: 'apPorque', type: 'check', label: '¿Por qué no coinciden Bayes y Bühlmann?', def: false, wide: true, tag: 'clase', show: v => v.buOn }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      const xs = V.list('vals'); const tipos = (V.raw.tipos || []).map((r, i) => {
        const blank = String(r.w ?? '').trim() === '', w = blank ? 1 : T.parseNum(r.w); if (!(w >= 0)) throw new Error(`Peso no válido en el tipo ${i + 1}.`);
        const ps = String(r.p || '').split(/[;|]+/).map(s => s.trim()).filter(Boolean).map(T.parseNum);
        if (ps.length !== xs.length || ps.some(isNaN)) throw new Error(`El tipo ${i + 1} debe tener ${xs.length} probabilidades.`);
        const nP = P.normP(ps, `el tipo ${i + 1}`);
        return { w, w0: w, ps: nP.ps, note: nP.note };
      });
      tipos.forEach(t => { if (t.note) R.warn(t.note.trim()); });
      if ((V.raw.tipos || []).some(r => String(r.w ?? '').trim() === '')) R.warn('Hay tipos sin peso: se ha tomado el mismo peso para todos los que no lo tienen. Si el enunciado da la «probabilidad» o el «porcentaje» de cada tipo, ponlo en «Peso».');
      const cS = V.n('sevc'), ys = xs.map(x => x * cS), yl = cS === 1 && xs.every(x => Number.isInteger(x) && x >= 0 && x <= 30) ? 'N' : 'y', yDef = cS === 1 ? (yl === 'N' ? 'y = N' : 'y') : `y = ${f(cS)}·N`;
      if (!tipos.length) throw new Error('Añade al menos un tipo.');
      const sw = tipos.reduce((a, t) => a + t.w, 0); tipos.forEach(t => t.w /= sw);
      tipos.forEach(t => { t.E = t.ps.reduce((a, p, i) => a + p * xs[i], 0); t.V = t.ps.reduce((a, p, i) => a + p * (xs[i] - t.E) ** 2, 0); });
      const rpOn = V.b('rpOn'), sp = P.buildMeas(V, 'm_'), A = rpOn ? V.n('A') : 1, B = rpOn ? V.n('B') : 0;
      R.step('Media y varianza de cada tipo', eq(tipos.map((t, i) => `Tipo ${i + 1}: 𝔼(N|tipo) = ${t.ps.map((p, j) => `${f(p)} × ${f(xs[j])}`).join(' + ')} = ${vv(t.E)}, &nbsp; σ² = ${f(t.V)}`).join('<br>')));
      const analyse = (ws, title) => {
        const pm = xs.map((_, j) => tipos.reduce((a, t, i) => a + ws[i] * t.ps[j], 0));
        const D = T.discreteTable(ys, pm);
        const Ev = tipos.reduce((a, t, i) => a + ws[i] * t.V, 0), EE = tipos.reduce((a, t, i) => a + ws[i] * t.E, 0), Ve = tipos.reduce((a, t, i) => a + ws[i] * (t.E - EE) ** 2, 0);
        const rho = T.risk(D, sp), Pi = A * D.mean + B * rho;
        R.step(title, `Teorema de las probabilidades totales:` + eq(xs.map((x, j) => `IP(${yl} = ${f(ys[j])}) = ${tipos.map((t, i) => `${f(ws[i])} × ${f(t.ps[j])}`).join(' + ')} = ${vv(pm[j])}`).join('<br>')) +
          eq(`𝔼(${yl}) = ${vv(D.mean)}, &nbsp; σ²(${yl}) = ${f(D.var)}, &nbsp; I = σ²(𝔼(N|tipo))/𝔼(σ²(N|tipo)) = ${f(Ve)}/${f(Ev)} = ${vv(Ve / Ev)}`) +
          eq(P.genExplain(sp, D, rho, 'discreta')) + eq(`Π = ${f(A)} × ${f(D.mean)} + ${f(B)} × ${f(rho)} = ${vv(Pi)}`));
        return { D, rho, Pi, I: Ve / Ev };
      };
      // Cuadro por tipo (pólizas, coste esperado, desviación, riesgo)
      const per = tipos.map(t => { const Dt = T.discreteTable(ys, t.ps); return { Dt, rho: T.risk(Dt, sp) }; });
      R.table(`Cuadro por tipo de asegurado (y = ${cS === 1 ? 'N' : f(cS) + '·N'})`, ['Tipo', 'Pólizas / peso', 'Coste esperado', 'Desviación', rn(sp)], tipos.map((t, i) => [String(i + 1), t.w0, per[i].Dt.mean, per[i].Dt.sd, per[i].rho]), { top: true });
      per.forEach((x, i) => R.key('Et' + (i + 1), x.Dt.mean).key('sdt' + (i + 1), x.Dt.sd).key('rt' + (i + 1), x.rho));
      R.step('Coste de cada tipo', `Para cada tipo, ${yDef} toma los valores ${ys.map(y => f(y)).join(', ')}:` + eq(tipos.map((t, i) => `Tipo ${i + 1}: 𝔼(y) = ${f(per[i].Dt.mean)}, σ(y) = ${f(per[i].Dt.sd)}, ${rn(sp)} = ${vv(per[i].rho)}`).join('<br>')));
      if (V.b('apCuadro')) R.sec('Cuadro por grupo').ans('Cuadro por tipo.', `Para cada grupo, ${yDef} toma los valores ${ys.map(y => f(y)).join(', ')} con las probabilidades del grupo, así que 𝔼(y|G) = Σ y·IP(y|G) y σ(y|G) = √(Σ y²·IP(y|G) − 𝔼(y|G)²):` +
        eq(tipos.map((t, i) => { const E2 = t.ps.reduce((a, p, j) => a + p * ys[j] * ys[j], 0); return `G${i + 1}: 𝔼 = ${t.ps.map((p, j) => `${f(ys[j])} × ${f(p)}`).join(' + ')} = ${vv(per[i].Dt.mean)}; &nbsp; σ = √(${f(E2)} − ${f(per[i].Dt.mean)}²) = ${vv(per[i].Dt.sd)}; &nbsp; ${rn(sp)} = ${vv(per[i].rho)}`; }).join('<br>')) +
        `(el riesgo de cada grupo lo leo en su distribución acumulada: ${sp.type === 'VaR' ? `el VaR es el primer valor de y con F(y) ≥ ${f(1 - sp.mu)}` : sp.type === 'CVaR' ? `el CVaR es la media de y en el ${T.fmtPctLevel(sp.mu)} de peores casos, es decir, VaR + Σ(y − VaR)·IP(y)/μ sobre los valores por encima del VaR` : 'aplico la definición de la medida a los valores y probabilidades del grupo'}). ` +
        `Con ${Math.abs(tipos.reduce((a, t) => a + (+String(t.w0).replace(',', '.') || 0), 0) - 1) < 1e-9 ? 'el peso' : 'el número de pólizas'} de cada grupo, el cuadro de la cartera queda:<div class="tbl-wrap"><table class="t"><tr><th>Grupo</th><th>${Math.abs(tipos.reduce((a, t) => a + (+String(t.w0).replace(',', '.') || 0), 0) - 1) < 1e-9 ? 'Peso' : 'Pólizas'}</th><th>Coste esperado</th><th>Desviación</th><th>Riesgo ${rn(sp)}</th></tr>${tipos.map((t, i) => `<tr><td>G${i + 1}</td><td class="n">${f(t.w0)}</td><td class="n">${f(per[i].Dt.mean)}</td><td class="n">${f(per[i].Dt.sd)}</td><td class="n">${f(per[i].rho)}</td></tr>`).join('')}</table></div>`);
      if (V.b('apCuadro')) R.action('Llevar este cuadro a «Recargos»', 't8-recargos', Object.assign({ src: 'tabla', cart: tipos.map((t, i) => ({ n: String(t.w0).replace('.', ','), E: String(per[i].Dt.mean).replace('.', ','), s: String(per[i].Dt.sd).replace('.', ','), r: String(per[i].rho).replace('.', ',') })), m_rho: sp.type }, sp.mu !== undefined && (sp.type === 'VaR' || sp.type === 'CVaR') ? { m_lvl: String(Math.round((1 - sp.mu) * 1e6) / 1e4).replace('.', ',') } : {}), 'Si después piden los recargos de esta cartera:');
      const g = analyse(tipos.map(t => t.w), 'Asegurado genérico');
      R.tile('𝔼(N) genérico', g.D.mean, { main: true }); if (rpOn) R.tile(rn(sp, '−y') + ' genérico', g.rho, { main: true }).tile('Prima genérica', g.Pi); R.tile('Índice de mixtura', g.I);
      R.key('E', g.D.mean).key('rho', g.rho).key('prima', g.Pi).key('I', g.I);
      R.uses('tpt', 'mixt28'); if (rpOn) R.uses(MK(sp.type), 'prima66');
      const ansTipo = (q, ws, quien) => { const pm = xs.map((_, jj) => tipos.reduce((a, t, i) => a + ws[i] * t.ps[jj], 0));
        return `${quien === 'nuestro asegurado' ? 'Para nuestro asegurado se repite el cálculo con las probabilidades a posteriori de cada grupo' : 'Para un asegurado genérico no se sabe a qué grupo pertenece, así que, por el teorema de las probabilidades totales'}, IP(${yl} = ${yl === 'N' ? 'n' : 'x'}) = Σ IP(G)·IP(${yl} = ${yl === 'N' ? 'n' : 'x'} | G), con IP(G) = ${ws.map(w => f(w)).join(', ')}:` +
          eq(xs.map((x, j) => `IP(${yl} = ${f(ys[j])}) = ${tipos.map((t, i) => `${f(ws[i])} × ${f(t.ps[j])}`).join(' + ')} = ${vv(pm[j])}`).join('<br>')) +
          eq(`𝔼(${yl}) = ${ys.map((y, j) => `${f(y)} × ${f(pm[j])}`).join(' + ')} = ${vv(q.D.mean)}`) +
          (B !== 0 ? eq(`${P.genExplain(sp, q.D, q.rho, 'discreta').replace(/ \(ec\. [\d, ]+\)/g, '').replace(/ \(media de y en el [\s\S]*\)$/, '')}`) + eq(`Π = ${f(A)}·𝔼(${yl}) + ${f(B)}·${rn(sp)} = ${f(A)} × ${f(q.D.mean)} + ${f(B)} × ${f(q.rho)} = ${vv(q.Pi)}`) : A !== 1 ? eq(`Π = ${f(A)}·𝔼(${yl}) = ${f(A)} × ${f(q.D.mean)} = ${vv(q.Pi)}`) : ''); };
      R.sec('Asegurado genérico (a priori)').ans('Asegurado genérico.', ansTipo(g, tipos.map(t => t.w), 'un asegurado genérico'));
      const obs = V.list('obs', { opt: true });
      if (obs.length) {
        const lik = tipos.map(t => obs.reduce((a, o) => { const j = xs.findIndex(x => Math.abs(x - o) < 1e-12); if (j < 0) throw new Error(`El valor observado ${f(o)} no está entre los valores de N.`); return a * t.ps[j]; }, 1));
        const den = tipos.reduce((a, t, i) => a + t.w * lik[i], 0);
        const post = tipos.map((t, i) => t.w * lik[i] / den);
        R.step('Pesos a posteriori (teorema de Bayes)', eq(post.map((p, i) => `IP(tipo ${i + 1} | obs.) = ${f(tipos[i].w)} × ${f(lik[i])}/${f(den)} = ${vv(p)}`).join('<br>')));
        const q = analyse(post, 'Asegurado observado (pesos a posteriori)');
        const redE = (g.D.mean - q.D.mean) / g.D.mean, redP = (g.Pi - q.Pi) / g.Pi;
        R.tile('𝔼(N) a posteriori', q.D.mean).tile(rn(sp, '−y') + ' a posteriori', q.rho).tile(redE >= 0 ? 'Reducción con PPVE' : 'Recargo con PPVE', Math.abs(redE), { pct: 1 }).tile(redP >= 0 ? 'Reducción con Π' : 'Recargo con Π', Math.abs(redP), { pct: 1 });
        R.uses('bayes'); R.key('post1', post[0]).key('rhoPost', q.rho).key('primaPost', q.Pi).key('redE', redE).key('redP', redP);
        R.sec('Asegurado observado (a posteriori)').ans('Probabilidades a posteriori.', `Del asegurado se observan (${obs.map(o => f(o)).join(', ')}). Suponiendo independencia entre años, la verosimilitud de cada grupo es el producto de las probabilidades de cada observación:` +
          eq(tipos.map((t, i) => `IP(obs. | G${i + 1}) = ${obs.length > 1 ? obs.map(o => f(t.ps[xs.findIndex(x => Math.abs(x - o) < 1e-12)])).join(' × ') + ' = ' : ''}${f(lik[i])}`).join('<br>')) +
          `y por el teorema de Bayes, IP(G | obs.) = IP(obs. | G)·IP(G)/Σ IP(obs. | Gᵢ)·IP(Gᵢ), con denominador ${tipos.map((t, i) => `${f(lik[i])} × ${f(t.w)}`).join(' + ')} = ${f(den)}:` +
          eq(post.map((p, i) => `IP(G${i + 1} | obs.) = ${f(lik[i])} × ${f(tipos[i].w)}/${f(den)} = ${vv(p)}`).join('<br>')) + `Los datos hacen más probables los grupos que mejor los explican.`);
        R.ans('Asegurado observado.', ansTipo(q, post, 'nuestro asegurado'));
        R.ans('Reducción / recargo.', `Bajo el PPVE la prima es proporcional a la esperanza, así que el porcentaje de ${redE >= 0 ? 'reducción' : 'recargo'} es` + eq(redE >= 0 ? `(𝔼 a priori − 𝔼 a posteriori)/𝔼 a priori = (${f(g.D.mean)} − ${f(q.D.mean)})/${f(g.D.mean)} = ${vv(redE)} ≈ ${pct(redE)}` : `(𝔼 a posteriori − 𝔼 a priori)/𝔼 a priori = (${f(q.D.mean)} − ${f(g.D.mean)})/${f(g.D.mean)} = ${vv(-redE)} ≈ ${pct(-redE)}`) +
          (A !== 1 || B !== 0 ? `Con el principio Π = ${f(A)}·𝔼 + ${f(B)}·${rn(sp)}, el de ${redP >= 0 ? 'reducción' : 'recargo'} es ${redP >= 0 ? `(${f(g.Pi)} − ${f(q.Pi)})/${f(g.Pi)} = ${vv(redP)}` : `(${f(q.Pi)} − ${f(g.Pi)})/${f(g.Pi)} = ${vv(-redP)}`} ≈ ${pct(Math.abs(redP))}.` : '') + (Math.abs(redE) < 1e-12 ? '' : `<br><b>Conclusión:</b> se debe <b>${redE > 0 ? 'reducir' : 'recargar'}</b> la prima un ${(Math.abs(redE) * 100).toFixed(2).replace('.', ',')} % bajo el PPVE${A !== 1 || B !== 0 ? ` (un ${(Math.abs(redP) * 100).toFixed(2).replace('.', ',')} % con el principio Π = ${f(A)}𝔼 + ${f(B)}${rn(sp)}; usa el que pida el enunciado)` : ''}, porque tras las observaciones son más probables los grupos con ${redE > 0 ? 'menos' : 'más'} siniestralidad (𝔼 pasa de ${f(g.D.mean)} a ${f(q.D.mean)}).`));
        R.step('Recargo / reducción', eq(`PPVE: (${f(g.D.mean)} − ${f(q.D.mean)})/${f(g.D.mean)} = ${vv(redE)} (${pct(redE)})`) + eq(`Principio Π: (${f(g.Pi)} − ${f(q.Pi)})/${f(g.Pi)} = ${vv(redP)} (${pct(redP)})`) + 'Positivo = reducción; negativo = recargo.');
        if (obs.length > 1) { // Bayes paso a paso, como en las soluciones del profesor
          let w = tipos.map(t => t.w); const rowsB = [];
          obs.forEach((o, k) => { const j = xs.findIndex(x => Math.abs(x - o) < 1e-12); const den2 = tipos.reduce((a, t, i) => a + w[i] * t.ps[j], 0); w = tipos.map((t, i) => w[i] * t.ps[j] / den2); rowsB.push([`Tras ${f(o)} (${k + 1}ª)`, ...w]); });
          R.table('Teorema de Bayes aplicado observación a observación', ['Observación', ...tipos.map((_, i) => `IP(tipo ${i + 1})`)], rowsB);
        }
        if (V.b('buOn')) {
          const Evy = tipos.reduce((a, t) => a + t.w * t.V, 0) * cS * cS, EE = tipos.reduce((a, t) => a + t.w * t.E, 0), Vey = tipos.reduce((a, t) => a + t.w * (t.E - EE) ** 2, 0) * cS * cS;
          const xb = obs.reduce((a, b) => a + b, 0) / obs.length * cS;
          R.sec('Credibilidad de Bühlmann').ans('Momentos para Bühlmann.', `Para cada grupo se calculan su media y su varianza, 𝔼(${yl}|G) = Σ ${yl === 'N' ? 'n' : 'y'}·IP(${yl === 'N' ? 'n' : 'y'}|G) y σ²(${yl}|G) = Σ ${yl === 'N' ? 'n' : 'y'}²·IP(${yl === 'N' ? 'n' : 'y'}|G) − 𝔼(${yl}|G)²:` + eq(tipos.map((t, i) => `G${i + 1}: 𝔼 = ${f(t.E * cS)}, &nbsp; σ² = ${f(t.V * cS * cS)} &nbsp; (peso ${f(t.w)})`).join('<br>')) + `Condicionando al grupo:` + eq(`Media de varianzas: 𝔼(σ²(${yl}|G)) = Σ IP(G)·σ²(${yl}|G) = ${tipos.map(t => `${f(t.w)} × ${f(t.V * cS * cS)}`).join(' + ')} = ${vv(Evy)}`) + eq(`Varianza de medias: σ²(𝔼(${yl}|G)) = Σ IP(G)·(𝔼(${yl}|G) − 𝔼)² = ${tipos.map(t => `${f(t.w)} × (${f(t.E * cS)} − ${f(EE * cS)})²`).join(' + ')} = ${vv(Vey)}`));
          const B = P.buhlmann(R, { E: g.D.mean, Ev: Evy, Ve: Vey, h: obs.length, xb, sym: yl === 'N' ? 'N' : 'y', par: 'G', quien: 'este asegurado', noSec: true });
          if (V.b('apPorque')) R.ans('¿Por qué no coinciden Bayes y Bühlmann?', `Por Bayes (exacto) el ${redE >= 0 ? 'descuento' : 'recargo'} es ${pct(Math.abs(redE))} y por Bühlmann ${pct(Math.abs(B.red))}. Bühlmann aproxima 𝔼(Λ|datos) por una recta en la media muestral (ec. 111): exige que el error tenga covarianza nula con la muestra, y la covarianza nula no implica independencia, así que 𝔼(ε|datos) no es exactamente cero. Sólo hay coincidencia exacta en casos como Gamma–Poisson, Beta–Binomial o con normalidad; aquí la respuesta exacta es la bayesiana y la de Bühlmann es una aproximación.`);
        }
      }
      return R;
    },
    examples: [
      { id: 'p28', label: 'Propuesto 28 · dos grupos (40 % / 60 %), N ∈ {0, 1, 2}, dos años sin siniestros', values: { rpOn: true, vals: '0; 1; 2', tipos: [{ w: '0,4', p: '0,5; 0,3; 0,2' }, { w: '0,6', p: '0,4; 0,3; 0,3' }], obs: '0; 0', sevc: '1', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0', buOn: true } },
      { id: 'e22-4a', label: 'Enero 2022 · Ej. 4a · dos grupos, dos años sin siniestros', values: { rpOn: true, apCuadro: true,  vals: '0; 1; 2', tipos: [{ w: '0,5', p: '0,5; 0,4; 0,1' }, { w: '0,5', p: '0,4; 0,3; 0,3' }], obs: '0; 0', sevc: '1', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0' },
        expect: [{ k: 'post1', l: 'IP(G1 | 0, 0)', v: 0.609756098 }, { k: 'redE', l: 'Reducción PPVE', v: 0.043902439 }] },
      { id: 'e19-34', label: 'Enero 2019 · Ej. 3-4 · tres grupos, severidad 1000, VaR 85 %, tres años sin siniestros', values: { rpOn: true, apCuadro: true,  vals: '0; 1; 2', tipos: [{ w: '30000', p: '0,5; 0,4; 0,1' }, { w: '30000', p: '0,4; 0,4; 0,2' }, { w: '40000', p: '0,4; 0,3; 0,3' }], obs: '0; 0; 0', sevc: '1000', m_rho: 'VaR', m_lvl: '85', A: '1', B: '0' },
        expect: [{ k: 'Et1', l: '𝔼(y|G1)', v: 600 }, { k: 'sdt1', l: 'σ(y|G1)', v: 663.3249581 }, { k: 'rt1', l: 'VaR<sub>85%</sub>(y|G1)', v: 1000 }, { k: 'rt2', l: 'VaR<sub>85%</sub>(y|G2)', v: 2000 }, { k: 'rt3', l: 'VaR<sub>85%</sub>(y|G3)', v: 2000 }, { k: 'post1', l: 'IP(G1 | 0, 0, 0)', v: 0.455650061 }, { k: 'redE', l: 'Reducción PPVE', v: 0.05408867, src: 'errata: debe ser 5,13 %' }],
        note: '<b>Errata en la solución oficial:</b> con sus propias cifras, (0,78 − 0,739975699)/0,78 = 0,0513 ≈ 5,13 %, no 5,41 %. La media a posteriori 0,739975699 y las probabilidades a posteriori sí coinciden.' },
      { id: 'bu-ej1', label: 'Clase · Bühlmann frente a Bayes · grupos A (80 %) y B, una observación Λ = 2', values: { rpOn: true, buOn: true, apPorque: true,  vals: '0; 1; 2; 3', tipos: [{ w: '0,8', p: '0,5; 0,3; 0,2; 0' }, { w: '0,2', p: '0,3; 0,3; 0,3; 0,1' }], obs: '2', buOn: true, sevc: '1', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0' },
        expect: [{ k: 'post1', l: 'IP(A | Λ = 2)', v: 0.727272727 }, { k: 'redE', l: 'Bayes: recargo (negativo)', v: -0.045454545 }, { k: 'ht', l: 'h̃', v: 17 }, { k: 'redB', l: 'Bühlmann: recargo (negativo)', v: -0.083333333 }] },
      { id: 'bu-ej2', label: 'Clase · Bühlmann frente a Bayes · grupos A/B/C con valores del coste, y = 1000, 3000, 3000, 2000; Π = 1,1𝔼 + 0,09VaR99', values: { rpOn: true, buOn: true, apCuadro: true, apPorque: true,  vals: '1000; 1500; 2000; 3000', tipos: [{ w: '0,5', p: '0,1; 0,3; 0,4; 0,2' }, { w: '0,4', p: '0,2; 0,3; 0,4; 0,1' }, { w: '0,1', p: '0,4; 0,3; 0,3; 0' }], obs: '1000; 3000; 3000; 2000', buOn: true, sevc: '1', m_rho: 'VaR', m_lvl: '99', A: '1,1', B: '0,09' },
        expect: [{ k: 'ht', l: 'h̃', v: 13.63070539 }, { k: 'z', l: 'z', v: 0.226876912 }, { k: 'Eb', l: '𝔼 Bühlmann', v: 1917.557072 }, { k: 'redB', l: 'Bühlmann: recargo (negativo)', v: -0.053602787 }, { k: 'post1', l: 'IP(A | datos)', v: 0.714285714 }, { k: 'redE', l: 'Bayes: recargo (negativo)', v: -0.040031397 }, { k: 'prima', l: 'Prima a priori', v: 2272 }, { k: 'primaPost', l: 'Prima a posteriori', v: 2352.142857 }, { k: 'redP', l: 'Recargo con Π (negativo)', v: -0.035274145 }] },
      { id: 'e15-4', label: 'Enero 2015 · Ej. 4 · tres tipos k (30/30/40 %), datos 0, 1, 0, 2, 0: Bühlmann y Bayes', values: { buOn: true, apPorque: true,  vals: '0; 1; 2; 3', tipos: [{ w: '0,3', p: '0,1; 0,2; 0,3; 0,4' }, { w: '0,3', p: '0,15; 0,25; 0,3; 0,3' }, { w: '0,4', p: '0,2; 0,2; 0,3; 0,3' }], obs: '0; 1; 0; 2; 0', buOn: true, sevc: '1' } },
      { id: 'e14-4b', label: 'Enero 2014 · Ej. 4b · dos distribuciones del coste (50/50), y = 100, 150, 100: Bühlmann', values: { buOn: true, vals: '100; 150; 200', tipos: [{ w: '0,5', p: '0,8; 0,2; 0' }, { w: '0,5', p: '0,5; 0,3; 0,2' }], obs: '100; 150; 100', buOn: true, sevc: '1', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0' }, note: 'El peso de la muestra en función de h es z = h/(h + h̃), con el h̃ que da la calculadora.' },
      { id: 'e17-4a', label: 'Enero 2017 · Ej. 4a-b · cuatro grupos, observaciones N = 3 y N = 2: Bayes y Bühlmann', values: { buOn: true, apPorque: true, vals: '0; 1; 2; 3; 4', tipos: [{ w: '50', p: '0,5; 0,2; 0,2; 0,1; 0' }, { w: '30', p: '0,4; 0,2; 0,2; 0,1; 0,1' }, { w: '15', p: '0,3; 0,2; 0,2; 0,2; 0,1' }, { w: '5', p: '0,1; 0,2; 0,2; 0,2; 0,3' }], obs: '3; 2', sevc: '1' } },{
      id: 'j23-3', label: 'Junio 2023 · Ej. 3 · dos tipos, dos años sin siniestros',
      values: { rpOn: true, apCuadro: true, vals: '0; 1; 2; 3', tipos: [{ w: '0,5', p: '0,5; 0,3; 0,2; 0' }, { w: '0,5', p: '0,3; 0,4; 0,2; 0,1' }], obs: '0; 0', m_rho: 'CVaR', m_lvl: '86', A: '1,1', B: '0,1' },
      expect: [{ k: 'post1', l: 'IP(tipo I | 0, 0)', v: 0.735294118 }, { k: 'redE', l: 'Reducción PPVE', v: 0.104575163 }, { k: 'rho', l: 'CVaR<sub>86%</sub> genérico', v: 2.357142857 }, { k: 'rhoPost', l: 'CVaR<sub>86%</sub> particular', v: 2.18907563 }, { k: 'prima', l: 'Prima genérica', v: 1.225714286 }, { k: 'primaPost', l: 'Prima particular', v: 1.105378151 }, { k: 'redP', l: 'Reducción con Π', v: 0.098176333 }]
    }]
  });

  /* ═════════ T4 · Medidas de riesgo ═════════ */
  UI.tool({
    id: 't4-medidas', tema: 4, title: 'Calculadora de medidas de riesgo', tag: 'normal, log-normal, cartera…',
    short: 'VaR, CVaR, Wang, SW, DPT, expectil, entrópica… de una normal, una cartera, una compuesta o una discreta; y la prima.',
    cuando: 'te piden ρ(−y) o ρ<sub>(0,1)</sub> (p. ej. «la SW₁ de la normal estándar», «el expectil 𝔈₀,₃»), o una prima Π = a𝔼(y) + bρ(−y).',
    que: 'Calcula el riesgo ρ(−y) de la siniestralidad y (y es una pérdida, como en los exámenes). Si y es normal —por ejemplo una cartera de pólizas independientes— basta con el riesgo de la normal estándar: ρ(−y) = m + ρ<sub>(0,1)</sub>·s (ec. 44). En otro caso se usa la definición de cada medida sobre la distribución de y.',
    groups: [
      { title: 'Siniestralidad y', fields: P.srcFields('y_', ['cont', 'cartera', 'compuesta', 'discreta', 'qfun'], 'cont') },
      {
        title: 'Medidas', fields: [
          { id: 'meds', type: 'rows', label: 'Una fila por medida. Parámetro: nivel en % (VaR, CVaR), a (Wang, SW, DPT…), μ (expectil, entrópica) o la fórmula de g(t) (p. ej. 1-(1-t)^6, log(3t+1)/log(4), t^0,25)', cols: [{ id: 't', label: 'Medida', type: 'sel', opts: P.MEAS.map(m => [m[0], m[0] === 'SigmaE' ? 'ρσ' : m[0] === 'Entropica' ? 'Entrópica' : m[0] === 'SPow' ? 'g(t)=tᵃ' : m[0] === 'GDist' ? 'Distorsión con g(t)' : m[0] === 'GSpec' ? 'Espectral con g(t)' : m[0]]), def: 'CVaR', w: '46%' }, { id: 'p', label: 'Parámetro (o g(t))', type: 'text' }], def: [{ t: 'VaR', p: '95' }, { t: 'CVaR', p: '95' }, { t: 'SW', p: '1' }, { t: 'Expectil', p: '0,3' }] }
        ]
      },
      {
        title: 'Riesgos de un stop-loss (y − U)⁺', optional: true, openIf: v => v.slU, fields: [
          { id: 'slU', type: 'num', label: 'Deducible / prioridad U', def: '', ph: 'vacío = riesgos de y', help: 'Calcula las medidas del riesgo cedido (y − U)⁺ (lo que paga un stop-loss de prioridad U)', wide: true }
        ]
      },
      { title: 'Apartados adicionales', optional: true, openIf: v => v.apCvMu || v.apPelve, fields: [
        { id: 'apCvMu', type: 'check', label: 'CVaR en función de μ y su sensibilidad (derivada)', def: false, wide: true, tag: '1/16 exámenes' },
        { id: 'apPelve', type: 'check', label: 'PELVE: nivel ν con VaR₁₋ν = CVaR₁₋μ (y si depende de los parámetros)', def: false, wide: true, tag: 'propuesto' }] },
      { title: 'Cota del CVaR a partir de un expectil conocido', optional: true, openIf: v => v.ecOn, tag: 'clase · propuesto', fields: [
        { id: 'ecOn', type: 'check', label: 'Acotar el CVaR con el valor de un expectil (ec. 56)', def: false, wide: true },
        { id: 'ecMu', type: 'num', label: 'Parámetro del expectil μ', def: '0,4', show: v => v.ecOn, help: '0 < μ < 1/2' },
        { id: 'ecVal', type: 'num', label: 'Valor del expectil 𝔈μ', def: '0', show: v => v.ecOn },
        { id: 'ecE', type: 'text', label: 'Valores de 𝔼 a estudiar', def: '-1; 0; 1', show: v => v.ecOn, help: 'Separados por «;»' },
        { id: 'ecConv', type: 'sel', label: 'Convenio del enunciado', def: 'gan', show: v => v.ecOn, opts: [['gan', 'ρ(y): y es un riesgo/resultado (𝔈μ(y), CVaR(y))'], ['perd', 'ρ(−y): y es una pérdida (𝔈μ(−y), CVaR(−y))']] },
        { id: 'ecLv', type: 'text', label: 'Niveles de confianza 1 − ν para la tabla (%)', def: '90; 95; 99', show: v => v.ecOn }
      ] },
      {
        title: 'Prima (opcional)', optional: true, openIf: v => v.pr, fields: [
          { id: 'pr', type: 'check', label: 'Calcular Π(y) = a·𝔼(y) + b·ρ(−y)', def: false },
          { id: 'A', type: 'num', label: 'a', def: '1,05', show: v => v.pr }, { id: 'B', type: 'num', label: 'b', def: '0,1', show: v => v.pr },
          { id: 'prow', type: 'num', label: 'ρ = medida de la fila nº', def: '1', show: v => v.pr }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      let src = P.buildSrc(V, 'y_'), D = src.D;
      const slU = V.nOpt('slU');
      if (slU !== null) {
        const y0 = src;
        D = T.transformDist(y0.D, { a0: 0, layers: [{ a: 1, U: slU }] });
        src = { D, normal: false, kind: 'stoploss', y0, U: slU, m: D.mean, s: D.sd,
          ex: `${y0.ex}<br>Se pide el riesgo del stop-loss z = (y − ${f(slU)})<sup>+</sup> (lo que paga la reaseguradora con deducible ${f(slU)}):` +
            eq(P.slFormula(y0, slU)) + eq(`IP(z = 0) = IP(y ≤ ${f(slU)}) = ${vv(y0.D.cdf(slU))}; &nbsp; σ(z) = ${vv(D.sd)}`) +
            `z es función no decreciente de y, luego VaR<sub>1−t</sub>(−z) = (VaR<sub>1−t</sub>(−y) − U)<sup>+</sup> para todo t: las medidas de distorsión y espectrales se obtienen integrando esos VaR con su función de pesos.` };
      }
      const specs = (V.raw.meds || []).map((r, i) => {
        if (r.t === 'WCVaR') { // «80:0,5; 90:0,5»
          const pr = String(r.p || '').split(/[;|]+/).map(x => x.trim()).filter(Boolean).map(x => x.split(':').map(T.parseNum));
          if (!pr.length || pr.some(x => x.length !== 2 || x.some(isNaN))) throw new Error(`Fila ${i + 1}: escribe el WCVaR como «80:0,5; 90:0,5» (nivel:peso).`);
          return { type: 'WCVaR', mus: pr.map(x => P.specOf('CVaR', x[0]).mu), ks: pr.map(x => x[1]) };
        }
        if (P.usesG(r.t)) return P.gSpec(r.t, String(r.p || '').trim() || '1-(1-t)^6');
        const par = r.t === 'SigmaE' ? NaN : T.parseNum(r.p); return P.specOf(r.t, par, 'la fila ' + (i + 1));
      });
      if (!specs.length) throw new Error('Añade al menos una medida.');
      R.step('Distribución de y', src.ex);
      const vals = specs.map(sp => T.risk(D, sp));
      const rows = specs.map((sp, i) => src.normal ? [String(i + 1), rn(sp), sp.type === 'Entropica' ? '—' : T.rhoStd(sp), vals[i], sp.type === 'Entropica' ? '—' : T.fmtPctLevel(T.Phi(T.rhoStd(sp)))] : [String(i + 1), rn(sp), vals[i]]);
      R.table('Resultados', src.normal ? ['#', 'Medida', 'ρ<sub>(0,1)</sub>', 'ρ(−y)', 'Nivel de VaR equivalente Φ(ρ<sub>(0,1)</sub>)'] : ['#', 'Medida', 'ρ(−y)'], rows, { top: true });
      specs.forEach((sp, i) => R.key('r' + (i + 1), vals[i]).key('s' + (i + 1), src.normal && sp.type !== 'Entropica' ? T.rhoStd(sp) : null));
      R.tile('𝔼(y)', D.mean).tile('σ(y)', D.sd);
      let cvAns = null;
      specs.slice(0, 4).forEach((sp, i) => R.tile(rn(sp), vals[i], { main: true }));
      if (src.normal) {
        R.step('Riesgo de una normal (ec. 44)', `Todas estas medidas (salvo la entrópica) son invariantes por traslaciones y homogéneas, luego` + eq(`ρ(−y) = m + ρ<sub>(0,1)</sub>·s = ${f(src.m)} + ρ<sub>(0,1)</sub> × ${f(src.s)}`) + 'donde ρ<sub>(0,1)</sub> es el riesgo de la N(0,1).');
        specs.forEach((sp, i) => R.step(rn(sp), sp.type === 'Entropica' ? eq(`ℰ<sub>μ</sub>(−y) = m + μs²/2 = ${f(src.m)} + ${f(sp.mu)} × ${f(src.s)}²/2 = ${vv(vals[i])}`) :
          eq(P.std01Explain(sp)) + (src.m !== 0 || src.s !== 1 ? eq(`${rn(sp)} = ${f(src.m)} + ${f(T.rhoStd(sp))} × ${f(src.s)} = ${vv(vals[i])}`) : '')));
        const cv = specs.filter(sp => sp.type === 'CVaR');
        if (cv.length) {
          const sens = mu => { const z = T.PhiInv(mu); return src.s * (-z * mu - T.phi(z)) / (mu * mu); };
          R.step('CVaR en función de μ y su sensibilidad', eq(`CVaR<sub>1−μ</sub>(−y) = m + s·φ(Φ<sup>−1</sup>(μ))/μ = ${f(src.m)} + ${f(src.s)}·φ(Φ<sup>−1</sup>(μ))/μ`) +
            eq(`∂CVaR<sub>1−μ</sub>(−y)/∂μ = −s·(μΦ<sup>−1</sup>(μ) + φ(Φ<sup>−1</sup>(μ)))/μ² < 0`) +
            eq(cv.map(sp => `μ = ${f(sp.mu)}: ∂CVaR/∂μ = ${vv(sens(sp.mu))}`).join('<br>')) + 'El CVaR decrece al aumentar μ (al bajar el nivel de confianza 1 − μ); la sensibilidad es mayor cuanto menor es μ.');
          cvAns = () => V.b('apCvMu') && R.sec('CVaR en función de μ').ans('CVaR en función de μ y sensibilidad.', `Para la normal, CVaR<sub>1−μ</sub>(−y) = m + s·φ(Φ<sup>−1</sup>(μ))/μ = ${f(src.m)} + ${f(src.s)}·φ(Φ<sup>−1</sup>(μ))/μ. Derivando respecto de μ (usando que dΦ<sup>−1</sup>(μ)/dμ = 1/φ(Φ<sup>−1</sup>(μ)) y φ′(z) = −zφ(z)):` + eq(`∂CVaR<sub>1−μ</sub>(−y)/∂μ = −s·(μΦ<sup>−1</sup>(μ) + φ(Φ<sup>−1</sup>(μ)))/μ²`) + eq(cv.map(sp => { const z = T.PhiInv(sp.mu); return `μ = ${f(sp.mu)}: −${f(src.s)} × (${f(sp.mu)} × (${f(z)}) + ${f(T.phi(z))})/${f(sp.mu)}² = ${vv(sens(sp.mu))}`; }).join('<br>')) + `La derivada es negativa: al aumentar μ (bajar el nivel de confianza) el CVaR disminuye, y la sensibilidad es mayor cuanto menor es μ, es decir, en las colas más extremas.`);
        }
        if (cv.length) R.table('PELVE: CVaR<sub>1−μ</sub> = VaR<sub>1−ν</sub> en el mundo normal (§4.3.1)', ['CVaR', 'ν = Φ(−φ(Φ<sup>−1</sup>(μ))/μ)', 'Nivel equivalente del VaR'], cv.map(sp => { const nu = T.Phi(-T.phi(T.PhiInv(sp.mu)) / sp.mu); return [rn(sp), nu, T.fmtPctLevel(1 - nu)]; }));
      } else specs.forEach((sp, i) => R.step(rn(sp), eq(src.y0 && src.y0.normal && sp.type === 'CVaR' ? P.layerFormula(src.y0, sp, src.U, vals[i]) : P.genExplain(sp, D, vals[i], src.kind))));
      const ex = specs.find(sp => sp.type === 'Expectil'), cvs = specs.filter(sp => sp.type === 'CVaR');
      if (ex && cvs.length && ex.mu < 0.5) {
        const z = T.risk(D, ex);
        R.table(`Cota (56) del CVaR mediante el expectil 𝔈<sub>${f(ex.mu)}</sub>`, ['CVaR', 'Cota: 𝔈 + μ(𝔈 − 𝔼(y))/(ν(1 − 2μ))', 'Valor real'], cvs.map(sp => [rn(sp), z + ex.mu * (z - D.mean) / (sp.mu * (1 - 2 * ex.mu)), T.risk(D, sp)]));
      }
      if (V.s('y_src') === 'cartera') R.uses('tcl61'); else if (V.s('y_src') === 'compuesta') R.uses('comp26');
      if (src.normal) R.uses('norm44');
      if (src.y0) R.uses(src.y0.normal ? 'slN' : null);
      if (src.normal) R.ans('Distribución.', `${src.ex} ${src.m !== 0 || src.s !== 1 ? `Todas las medidas pedidas${specs.some(sp => sp.type === 'Entropica') ? ' (salvo la entrópica)' : ''} son invariantes por traslaciones y homogéneas, así que para y = m + sỹ, con ỹ ∼ N(0,1), basta calcular el riesgo de la normal estándar: ρ(−y) = m + s·ρ(−ỹ).` : ''}`);
      else R.ans('Distribución.', src.ex);
      // Medidas con pesos que explotan en la cola: aviso de posible divergencia
      const div = specs.map((sp, i) => {
        if (!['GDist', 'GSpec', 'SDPT', 'SW', 'SPow'].includes(sp.type) || src.normal) return false;
        const tl = 1e-7, gp = sp.type === 'GDist' || sp.type === 'GSpec' ? (sp.g(2 * tl) - sp.g(tl)) / tl : sp.type === 'SDPT' ? sp.a * Math.pow(1 - tl, sp.a - 1) : sp.type === 'SPow' ? sp.a * Math.pow(tl, sp.a - 1) : Math.exp(-sp.a * T.PhiInv(tl) - sp.a * sp.a / 2);
        const tail = tl * gp * (sp.type === 'GDist' ? D.VaR(tl) : D.CVaR(tl));
        if (isFinite(tail) && Math.abs(tail) > 2e-3 * Math.max(1, Math.abs(vals[i]))) R.warn(`${rn(sp)}: el peso g′(t) es grande cerca de t = 0 y la cola de y es pesada; la integral puede ser infinita (el valor numérico ${f(vals[i])} no sería fiable). Compruébalo con la cola: t·g′(t)·${sp.type === 'GDist' ? 'VaR' : 'CVaR'}<sub>1−t</sub> no tiende a 0.`);
        return isFinite(tail) && Math.abs(tail) > 2e-3 * Math.max(1, Math.abs(vals[i]));
      });
      const isSL = src.kind === 'stoploss', zl = sp => isSL ? rn(sp, '−z') : rn(sp);
      const slTxt = (sp, i) => { if (sp.type === 'VaR') { const vy = src.y0.D.VaR(sp.mu); return `Como z es función no decreciente de y, ${zl(sp)} = (${rn(sp)} − U)<sup>+</sup> = (${f(vy)} − ${f(src.U)})<sup>+</sup> = ${vv(vals[i])}`; }
        if (sp.type === 'CVaR' && src.y0.normal) return P.layerFormula(src.y0, sp, src.U, vals[i]);
        return P.genExplain(sp, D, vals[i], src.kind).replace(/\(−y\)/g, '(−z)').replace(/ \(ec\. [\d, ]+\)/g, ''); };
      if (!src.Xfree) specs.forEach((sp, i) => R.ans(`${zl(sp)}.`, div[i] ? `${rn(sp)} = ∫₀¹ ${sp.type === 'GDist' || sp.type === 'DPT' ? 'VaR' : 'CVaR'}<sub>1−t</sub>(−y)·g′(t) dt = +∞: cerca de t = 0 el peso g′(t) crece más deprisa de lo que la cola de y permite (t·g′(t)·${sp.type === 'GDist' ? 'VaR' : 'CVaR'}<sub>1−t</sub>(−y) no tiende a 0), así que la integral diverge y la medida no está definida (es infinita) para este riesgo.` : isSL ? slTxt(sp, i) + '.' : src.normal && sp.type !== 'Entropica'
        ? `${P.std01Explain(sp)}.${P.usesG(sp.type) && src.m === 0 && src.s === 1 ? ` Para una normal cualquiera N(m; s), por invariancia por traslaciones y homogeneidad: ${rn(sp)} = m + ${f(T.rhoStd(sp))}·s.` : ''}${src.m !== 0 || src.s !== 1 ? eq(`${rn(sp)} = m + s·ρ(−ỹ) = ${f(src.m)} + ${f(src.s)} × ${f(T.rhoStd(sp))} = ${vv(vals[i])}`) : ''}`
        : src.normal ? eq(`ℰ<sub>μ</sub>(−y) = (1/μ)·log 𝔼(e<sup>μy</sup>) = m + μs²/2 = ${f(src.m)} + ${f(sp.mu)} × ${f(src.s)}²/2 = ${vv(vals[i])}`)
        : eq(src.y0 && src.y0.normal && sp.type === 'CVaR' ? P.layerFormula(src.y0, sp, src.U, vals[i]) : P.genExplain(sp, D, vals[i], src.kind))));
      if (cvAns) cvAns();
      // VaR dado como fórmula de un factor X
      if (src.Xfree) {
        const lin = specs.map(sp => { const r0 = T.risk(src.mk(0), sp), r1 = T.risk(src.mk(1), sp), r2 = T.risk(src.mk(2), sp); return { r0, b: r1 - r0, ok: Math.abs(r2 - 2 * r1 + r0) <= 1e-6 * (1 + Math.abs(r2)) }; });
        const gtx = sp => sp.type === 'Media' ? '1' : sp.type === 'DPT' ? `${f(sp.a)}(1 − μ)<sup>${f(sp.a - 1)}</sup>` : sp.type === 'GDist' ? `g′(μ), g(t) = ${sp.gtxt}` : null;
        R.sec('Medidas en función de X').ans('En función de X.', `Las medidas de distorsión son lineales en la función VaR: ρ<sub>g</sub>(−y|X) = ∫₀¹ VaR<sub>1−μ</sub>(−y|X)·g′(μ) dμ. ${lin.every(l => l.ok) ? `Como VaR<sub>1−μ</sub>(−y|X) = ${src.qtxt} es de la forma A(μ) + B(μ)·X, cada medida queda ρ = ∫₀¹ A(μ)g′(μ) dμ + X·∫₀¹ B(μ)g′(μ) dμ:` : 'La dependencia en X no es lineal; se dan valores para varios X:'}` +
          (specs.some(sp => sp.type === 'Media') ? '' : eq(`𝔼(y|X) = ∫₀¹ (${src.qtxt}) dμ = ${(() => { const r0 = T.risk(src.mk(0), { type: 'Media' }), r1 = T.risk(src.mk(1), { type: 'Media' }); return `${f(r0)} + ${f(r1 - r0)}·X`; })()}`)) +
          specs.map((sp, i) => lin[i].ok ? eq(`${rn(sp, '−y|X')} = ${gtx(sp) ? `∫₀¹ (${src.qtxt})·${gtx(sp)} dμ = ` : ''}${f(lin[i].r0)} ${lin[i].b < 0 ? '− ' + f(-lin[i].b) : '+ ' + f(lin[i].b)}·X`) : eq(`${rn(sp, '−y|X')}: ${[0, 1, 2, 5].map(x => `X = ${x}: ${f(T.risk(src.mk(x), sp))}`).join('; ')}`)).join('') +
          `Por ejemplo, ${rn(specs[0], '−y|X')} es una función ${lin[0].b >= 0 ? 'creciente' : 'decreciente'} de X: cada unidad de X añade ${f(Math.abs(lin[0].b))} al riesgo.`);
        specs.forEach((sp, i) => R.key('r' + (i + 1) + '_X', lin[i].b));
      }
      // PELVE
      if (V.b('apPelve')) {
        const cvs = specs.filter(sp => sp.type === 'CVaR');
        if (!cvs.length) R.warn('Para el PELVE añade alguna fila CVaR.');
        else {
          const ln = src.kind === 'lognormal', sl = ln ? Math.sqrt(Math.log(1 + D.var / (D.mean * D.mean))) : 0;
          R.sec('PELVE').ans('PELVE.', `Buscamos el nivel ν con VaR<sub>1−ν</sub>(−y) = CVaR<sub>1−μ</sub>(−y), es decir, ν = 1 − F(CVaR<sub>1−μ</sub>(−y)) = IP(y > CVaR<sub>1−μ</sub>(−y)).` +
            (src.normal ? ` Para la normal, como ambos son m + s·(algo de la N(0,1)), se igualan Φ<sup>−1</sup>(1 − ν) = φ(Φ<sup>−1</sup>(μ))/μ: ν = Φ(−φ(Φ<sup>−1</sup>(μ))/μ), que no depende ni de m ni de s; por eso en el mundo normal existe un único PELVE para cada μ.` :
              ln ? ` Para la log-normal (parámetros m y s): VaR<sub>1−ν</sub>(−y) = e<sup>m + sΦ<sup>−1</sup>(1−ν)</sup> y CVaR<sub>1−μ</sub>(−y) = (e<sup>m+s²/2</sup>/μ)·[1 − Φ(Φ<sup>−1</sup>(1 − μ) − s)]. Igualando y tomando logaritmos, m se va pero s no:` + eq(`Φ<sup>−1</sup>(1 − ν) = s/2 + (1/s)·log([1 − Φ(Φ<sup>−1</sup>(1 − μ) − s)]/μ), &nbsp; s = √log(1 + σ²/𝔼²) = ${f(sl)}`) + 'La relación depende de s, es decir, del coeficiente de variación σ/𝔼: no hay un PELVE común a todas las log-normales (al contrario que en las normales).' : '') +
            eq(cvs.map(sp => { const c = T.risk(D, sp), nu = 1 - D.cdf(c); return `${rn(sp)} = ${f(c)} ⇒ ν = 1 − F(${f(c)})${D.fam === 'lognormal' ? ` = 1 − Φ((log ${f(c)} − m)/s) = 1 − Φ(${f((Math.log(c) - D.mu) / D.sg, 6)})` : ''} = ${vv(nu)} (VaR al ${T.fmtPctLevel(1 - nu)})`; }).join('<br>')) +
            (ln ? 'Con otra s (otro coeficiente de variación) el ν cambia: ' + cvs.map(sp => rn(sp) + ': ' + [0.25, 0.5, 1].map(ss => { const z = T.PhiInv(1 - sp.mu), q = ss / 2 + Math.log((1 - T.Phi(z - ss)) / sp.mu) / ss; return `s = ${f(ss)}: ν = ${f(1 - T.Phi(q))}`; }).join('; ')).join(' · ') + '.' : ''));
          cvs.forEach((sp, i) => R.key('pelve' + (i + 1), 1 - D.cdf(T.risk(D, sp))));
        }
      }
      // Cota del CVaR con un expectil conocido (ec. 56)
      if (V.b('ecOn')) {
        const mu = V.n('ecMu'), e = V.n('ecVal'), gan = V.s('ecConv') === 'gan', Es = V.list('ecE'), lv = V.list('ecLv').map(l => l > 1 ? l / 100 : l);
        if (!(mu > 0 && mu < 0.5)) throw new Error('El expectil de la cota debe tener 0 < μ < 1/2.');
        const c = mu / (1 - 2 * mu), arg = gan ? 'y' : '−y', Et = gan ? '𝔼(−y)' : '𝔼(y)', sgE = gan ? -1 : 1;
        const bound = (E, nu) => e + c * (e - sgE * E) / nu;
        R.sec('Cota del CVaR con un expectil').ans('Cota del CVaR.', `Para 0 < μ < 1/2 el expectil y el CVaR están ligados por (ec. 56)` + eq(`CVaR<sub>1−ν</sub>(${arg}) ≤ 𝔈<sub>μ</sub>(${arg}) + μ(𝔈<sub>μ</sub>(${arg}) − ${Et})/(ν(1 − 2μ))`) +
          `${gan ? 'Aquí la medida se aplica a y directamente, así que el papel de 𝔼(y) de la ecuación lo juega 𝔼(−y) = −𝔼(y). ' : ''}Con 𝔈<sub>${f(mu)}</sub>(${arg}) = ${f(e)} y μ/(1 − 2μ) = ${f(mu)}/${f(1 - 2 * mu)} = ${f(c)}:` +
          eq(`CVaR<sub>1−ν</sub>(${arg}) ≤ ${f(e)} + ${f(c)}·(${f(e)} ${gan ? '+' : '−'} 𝔼(y))/ν`) + 'válida para cualquier nivel 1 − ν. Particularizando:' +
          eq(Es.map(E => { const nm = c * (e - sgE * E); return `𝔼(y) = ${f(E)}: CVaR<sub>1−ν</sub>(${arg}) ≤ ${e !== 0 ? f(e) + (nm < 0 ? ' − ' : ' + ') + f(Math.abs(nm)) : (nm < 0 ? '−' + f(-nm) : f(nm))}/ν${lv.length ? ' ⇒ ' + lv.map(l => `${T.fmtPctLevel(l)}: ${f(bound(E, 1 - l))}`).join('; ') : ''}`; }).join('<br>')) +
          `En cada caso la cota es de la forma ${f(e)} + b/ν: si b > 0 se dispara al subir el nivel de confianza (ν → 0), si b < 0 baja, y si b = 0 es constante. Para ν fijo, ${gan ? 'crece' : 'decrece'} al aumentar 𝔼(y): un riesgo con más ${gan ? 'beneficio esperado' : 'pérdida esperada'} y el mismo expectil tiene la cola más pesada en el lado de las pérdidas${gan ? '' : ' menos cargada'}.`);
        Es.forEach((E, i) => R.key('cota' + (i + 1), c * (e - sgE * E)));
      }
      if (V.b('pr')) {
        const A = V.n('A'), B = V.n('B'), k = Math.round(V.n('prow'));
        if (!(k >= 1 && k <= specs.length)) throw new Error('El nº de fila de la prima no existe.');
        const Pi = A * D.mean + B * vals[k - 1];
        R.tiles.unshift({ l: 'Prima Π(y)', v: Pi, main: true });
        R.key('prima', Pi); R.uses('prima66');
        R.step('Prima', eq(`Π(y) = ${f(A)}·𝔼(y) + ${f(B)}·${rn(specs[k - 1])} = ${f(A)} × ${f(D.mean)} + ${f(B)} × ${f(vals[k - 1])} = ${vv(Pi)}`));
        R.ans('Prima.', `Con el principio dado,` + eq(`Π(y) = ${f(A)}·𝔼(y) + ${f(B)}·${rn(specs[k - 1])} = ${f(A)} × ${f(D.mean)} + ${f(B)} × ${f(vals[k - 1])} = ${vv(Pi)}`));
      }
      if (specs.some(sp => sp.type === 'SW' || sp.type === 'SDPT')) R.note('Las medidas espectrales (SW, SDPT) se calculan integrando numéricamente: es el valor exacto. Si el enunciado da un valor simulado de ρ(0,1), puedes usarlo en «Recargos» (campo «ρ(0,1) a usar»).');
      return R;
    },
    examples: [
      { id: 'p11', label: 'Propuesto 11 · CVaR 92 % de una log-normal (80; 40)', values: { y_src: 'cont', y_c_fam: 'lognormal', y_c_lognormal_mode: 'mom', y_c_lognormal_mom_E: '80', y_c_lognormal_mom_sd: '40', meds: [{ t: 'CVaR', p: '92' }] } },
      { id: 'p7', label: 'Propuesto 7 · distorsiones con g(t) dada (normal en función de m y s)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'GDist', p: '1-(1-t)^6' }, { t: 'GDist', p: 'Phi(PhiInv(t)+1)' }, { t: 'GDist', p: 'log(3t+1)/log(4)' }, { t: 'GDist', p: 't^0,25' }, { t: 'GDist', p: '(1-exp(-t))/(1-1/e)' }] }, expect: [{ k: 'r1', l: 'DPT₆ de la N(0,1)', v: 1.267206 }, { k: 'r2', l: 'W₁ de la N(0,1)', v: 1 }] },
      { id: 'p8', label: 'Propuesto 8 · espectrales con g(t) dada (normal)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'GSpec', p: '1-(1-t)^6' }, { t: 'GSpec', p: 'Phi(PhiInv(t)+1)' }, { t: 'GSpec', p: 'log(3t+1)/log(4)' }, { t: 'GSpec', p: 't^0,25' }, { t: 'GSpec', p: '(1-exp(-t))/(1-1/e)' }] }, expect: [{ k: 'r1', l: 'SDPT₆ de la N(0,1)', v: 1.763312 }, { k: 'r2', l: 'SW₁ de la N(0,1)', v: 1.603621 }] },
      { id: 'p8b', label: 'Propuesto 8 ii · espectrales con g(t) dada (Pareto)', values: { y_src: 'cont', y_c_fam: 'pareto', meds: [{ t: 'GSpec', p: '1-(1-t)^6' }, { t: 'GSpec', p: 'Phi(PhiInv(t)+1)' }, { t: 'GSpec', p: 'log(3t+1)/log(4)' }, { t: 'GSpec', p: 't^0,25' }, { t: 'GSpec', p: '(1-exp(-t))/(1-1/e)' }] } },
      { id: 'p10', label: 'Propuesto 10 · cota del CVaR con 𝔈₀,₄(y) = 0', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'CVaR', p: '95' }], ecOn: true, ecMu: '0,4', ecVal: '0', ecE: '-1; 0; 1', ecConv: 'gan' }, expect: [{ k: 'cota1', l: 'numerador con 𝔼 = −1', v: -2 }, { k: 'cota3', l: 'numerador con 𝔼 = 1', v: 2 }] },
      { id: 'p14', label: 'Propuesto 14 · PELVE de una log-normal', values: { y_src: 'cont', y_c_fam: 'lognormal', y_c_lognormal_mode: 'mom', y_c_lognormal_mom_E: '1000', y_c_lognormal_mom_sd: '500', meds: [{ t: 'CVaR', p: '95' }, { t: 'CVaR', p: '99' }], apPelve: true } },
      { id: 'p34', label: 'Propuesto 34 · VaR dada en función de μ y X: 𝔼 y DPT₄', values: { y_src: 'qfun', y_qf: '1 - mu + (2 - mu)X', y_qX: '', meds: [{ t: 'Media', p: '' }, { t: 'DPT', p: '4' }] }, expect: [{ k: 'r1_X', l: 'pendiente de 𝔼 en X', v: 1.5 }, { k: 'r2_X', l: 'pendiente de DPT₄ en X', v: 1.8 }, { k: 'r2', l: 'DPT₄ con X = 0', v: 0.8 }] },
      { id: 'e14-2a', label: 'Enero 2014 · Ej. 2a · distribución de la cartera, CVaR en función de μ y sensibilidad', values: { apCvMu: true, y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2000', E: '100', s: '900' }, { n: '3000', E: '150', s: '1200' }, { n: '2000', E: '100', s: '800' }, { n: '1000', E: '150', s: '1200' }, { n: '1000', E: '200', s: '1400' }], meds: [{ t: 'CVaR', p: '70' }, { t: 'CVaR', p: '95' }, { t: 'CVaR', p: '99' }] } },
      { id: 'e16-2a', label: 'Enero 2016 · Ej. 2a-b · distribución de la cartera y SW₁', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2000', E: '100', s: '900' }, { n: '3000', E: '150', s: '1200' }, { n: '4000', E: '100', s: '800' }, { n: '3000', E: '150', s: '1200' }, { n: '2000', E: '200', s: '1400' }], meds: [{ t: 'SW', p: '1' }] } },
      { id: 'e15-3a', label: 'Enero 2015 · Ej. 3a · SW₁ de la cartera', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '800' }, { n: '2000', E: '100', s: '700' }, { n: '3000', E: '150', s: '1000' }, { n: '4000', E: '100', s: '600' }, { n: '5000', E: '250', s: '1100' }], meds: [{ t: 'SW', p: '1' }] } },
      { id: 'e19-2a', label: 'Enero 2019 · Ej. 2a · CVaR 95 % de la N(0,1) y de la cartera', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '3000' }], meds: [{ t: 'CVaR', p: '95' }] }, expect: [{ k: 's1', l: 'CVaR<sub>95%</sub>(−ỹ)', v: 2.064381357, src: 'Monte Carlo (Ej_2a_1)' }, { k: 'r1', l: 'CVaR<sub>95%</sub>(−y)', v: 1979154.3 }] },
      { id: 'e20-2a', label: 'Enero 2020 · Ej. 2a · SW₁ de la cartera', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '3000' }], meds: [{ t: 'SW', p: '1' }] }, expect: [{ k: 'r1', l: 'SW<sub>1</sub>(−y)', v: 1883369.11, src: 'con 1,603621301 simulado' }] },
      { id: 'e18-2a', label: 'Enero 2018 · Ej. 2a · SW₂ de la cartera', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '2000' }], meds: [{ t: 'SW', p: '2' }] }, expect: [{ k: 'r1', l: 'SW<sub>2</sub>(−y)', v: 1960647.987, src: 'macro' }] },
      { id: 'e17-2a', label: 'Enero 2017 · Ej. 2a · SW₁ de la cartera (5 tipos de póliza)', values: { y_src: 'cartera', y_cart: [{ n: '10000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '900' }, { n: '10000', E: '150', s: '1200' }, { n: '4000', E: '150', s: '1100' }, { n: '30000', E: '200', s: '1400' }], meds: [{ t: 'SW', p: '1' }] } },
      { id: 'e25-2a', label: 'Enero 2025 · Ej. 2a · CVaR 90 % de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'CVaR', p: '90' }] }, expect: [{ k: 'r1', l: 'CVaR<sub>90%</sub>(−ỹ)', v: 1.755428339, src: 'fórmula cerrada (Ej_2a_1)' }], note: 'El valor exacto φ(Φ⁻¹(0,1))/0,1 es 1,754983319; el del examen tiene un pequeño error de redondeo.' },
      { id: 'e26-1a', label: 'Enero 2026 · Ej. 1a · CVaR 95 % de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'CVaR', p: '95' }] }, expect: [{ k: 'r1', l: 'CVaR<sub>95%</sub>(−ỹ)', v: 2.062712808, src: 'fórmula cerrada' }] },
      { id: 'e23-2a', label: 'Enero 2023 / Junio 2025 · SW₁ de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'SW', p: '1' }] }, expect: [{ k: 'r1', l: 'SW<sub>1</sub>(−ỹ)', v: 1.603621301, src: 'Monte Carlo (Ej_2a0)' }] },
      { id: 'e24-2a', label: 'Enero 2024 · Ej. 2a · SDPT₁ de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'SDPT', p: '1' }] }, expect: [{ k: 'r1', l: 'SDPT<sub>1</sub>(−ỹ)', v: 0.906229677, src: 'Monte Carlo, 50.000 sim. (Ej_2a1)' }] },
      { id: 'j26-1a', label: 'Junio 2026 · Ej. 1a · expectil 𝔈₀,₃ de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'Expectil', p: '0,3' }] }, expect: [{ k: 'r1', l: '𝔈<sub>0,3</sub>(−ỹ)', v: 0.337403898, src: 'interpolación en tabla simulada' }], note: 'El examen interpola en la tabla de la macro «I2_ExpectilN01» (100.000 simulaciones), que da 0,337404647 para μ = 0,299894279 y 0,337139093 para μ = 0,300035142. El valor exacto de 𝔈₀,₃ es 0,3371198815.' },
      { id: 'e25-2c', label: 'Enero 2025 · Ej. 2c · expectil 𝔈₀,₃ de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'Expectil', p: '0,3' }] }, expect: [{ k: 'r1', l: '𝔈<sub>0,3</sub>(−ỹ)', v: 0.337139093, src: 'Excel Ej_2c_1' }], note: 'Es la fila μ = 0,300035142 de la tabla simulada de la macro «I2_ExpectilN01»; el valor exacto para μ = 0,3 es 0,3371198815.' },
      { id: 'j25-1b', label: 'Junio 2025 · Ej. 1b · Π = 1,05𝔼(y) + 0,1𝔈₀,₁₅(−y), N(11,5569; 3,0278)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '11,55693385', y_c_normal_p_s: '3,027783536', meds: [{ t: 'Expectil', p: '0,15' }], pr: true, A: '1,05', B: '0,1', prow: '1' }, expect: [{ k: 'r1', l: '𝔈<sub>0,15</sub>(−y)', v: 13.62906221, src: 'macro Jun_Ej_1' }, { k: 'prima', l: 'Π(y)', v: 13.49768676 }] },
      { id: 'j24-1', label: 'Junio 2024 · Ej. 1-2 · ρ = 2∫μ CVaR dμ y SW₁ de la N(0,1)', values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '0', y_c_normal_p_s: '1', meds: [{ t: 'SPow', p: '2' }, { t: 'SW', p: '1' }] } },
      { id: 'e23-3c', label: 'Enero 2023 · Ej. 3c · cartera de 1.000 pólizas de cada modalidad (sin franquicia, franquicia 40, máximo 120)', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '173,2050808' }, { n: '1000', E: '67,03200460', s: '133,7897252' }, { n: '1000', E: '69,88057881', s: '107,8459548' }], meds: [{ t: 'CVaR', p: '90' }], pr: true, A: '1', B: '0,02', prow: '1' },
        note: '𝔼 y σ de cada modalidad salen del «Coste agregado» (ejemplos Enero 2023 Ej. 3 i–iii): (i) 𝔼 = 100, σ = √30.000; (ii) franquicia 40: 𝔼 = 100e<sup>−0,4</sup>; (iii) máximo 120: 𝔼 = 100(1 − e<sup>−1,2</sup>). Por el TCL, la cartera es aproximadamente normal.' },
      { id: 'oct6-sl', label: 'Clase 6 oct. 2026 · riesgos del stop-loss (y − 165.000)⁺ de la cartera (macro Riesgos_SL)', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '5', s: '10' }, { n: '5000', E: '8', s: '12' }, { n: '10000', E: '12', s: '25' }], slU: '165.000', meds: [{ t: 'VaR', p: '95' }, { t: 'CVaR', p: '95' }, { t: 'Wang', p: '1' }, { t: 'SW', p: '1' }, { t: 'DPT', p: '2' }, { t: 'SDPT', p: '2' }] },
        expect: [{ k: 'r2', l: 'CVaR<sub>95%</sub>(−(y − U)<sup>+</sup>)', v: 5483.593023, src: 'Monte Carlo, 30.000 sim.' }],
        note: 'La macro «Sub Riesgos_SL» simula y (normal, uniforme, log-normal o Erlang por media y desviación), calcula (y − U)<sup>+</sup> y estima VaR, CVaR, Wang, SW, DPT y SDPT con 1.000 puntos. Aquí el cálculo es exacto. Ojo: en la macro la uniforme usa a = 2𝔼 − σ√3, b = 2𝔼 + σ√3, que tiene media 2𝔼 (errata); lo correcto es a = 𝔼 − σ√3, b = 𝔼 + σ√3 (modo «media y desviación» de la uniforme).' },
      { id: 'e24-cart', label: 'Enero 2024 · Ej. 2a · SDPT₁ de la cartera (2.000/5.000/3.000 pólizas)', values: { y_src: 'cartera', y_cart: [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }], meds: [{ t: 'SDPT', p: '1' }] }, expect: [{ k: 'r1', l: 'SDPT<sub>1</sub>(−y)', v: 2650602.49, src: 'con la SDPT₁ simulada' }] }
    ]
  });

  /* ═════════ T4 · Normal: hallar m y s ═════════ */
  const eqFields = (k, d) => [
    { id: `e${k}A`, type: 'num', label: 'a (de 𝔼(y))', def: d.A }, { id: `e${k}B`, type: 'num', label: 'b (de ρ(−y))', def: d.B },
    ...P.measFields(`e${k}_`, Object.assign({ type: d.t }, d.lvl ? { lvl: d.lvl } : {}, d.mu ? { mu: d.mu } : {})),
    ...(d.P !== undefined ? [{ id: `e${k}P`, type: 'num', label: 'Valor de la prima Π', def: d.P }] : [])
  ];
  // Familias para «hallar los parámetros a partir de dos primas»
  //  ls: posición–escala, y = m + s·Z (sistema lineal); sc: escala × forma, y = c·Z_θ (cociente de primas → θ); 1p: un parámetro de escala
  const FIT = {
    normal: { k: 'ls', nm: 'una normal', lab: 'Normal N(m; s)', Z: () => T.normal(0, 1), zTxt: 'ỹ ∼ N(0,1)', mk: (m, s) => T.normal(m, s), par: (m, s) => `m = ${f(m)}, s = ${f(s)}`, res: (m, s) => `y ∼ N(${f(m)}; ${f(s)})` },
    uniforme: { k: 'ls', nm: 'una uniforme', lab: 'Uniforme U(a; b)', Z: () => T.uniform(0, 1), zTxt: 'Z ∼ U(0, 1), con a = m y b = m + s', mk: (m, s) => T.uniform(m, m + s), par: (m, s) => `a = m = ${f(m)}, b = m + s = ${f(m + s)}`, res: (m, s) => `y ∼ U(${f(m)}; ${f(m + s)})` },
    gumbel: { k: 'ls', nm: 'una Gumbel', lab: 'Gumbel (μ; β)', Z: () => T.gumbel(0, 1), zTxt: 'Z ∼ Gumbel(0; 1), con μ = m y β = s', mk: (m, s) => T.gumbel(m, s), par: (m, s) => `μ = ${f(m)}, β = ${f(s)}`, res: (m, s) => `y ∼ Gumbel(${f(m)}; ${f(s)})` },
    student: { k: 'ls', nm: 'una t de Student', lab: 't de Student (desplazamiento m, escala s)', nu: true, Z: V => T.student(V.n('nu', { pos: 1 }), 0, 1), zTxt: 'Z ∼ t de Student estándar', mk: (m, s, V) => T.student(V.n('nu', { pos: 1 }), m, s), par: (m, s) => `m = ${f(m)}, s = ${f(s)}`, res: (m, s, V) => `y = ${f(m)} + ${f(s)}·t(${f(V.n('nu'))})` },
    lognormal: { k: 'sc', nm: 'una log-normal', hint: ' (para la log-normal, 𝔼(Z) = e<sup>s²/2</sup>, VaR<sub>1−μ</sub>(−Z) = e<sup>sΦ<sup>−1</sup>(1−μ)</sup> y CVaR<sub>1−μ</sub>(−Z) = e<sup>s²/2</sup>Φ(s − Φ<sup>−1</sup>(1−μ))/μ)', lab: 'Log-normal (m; s del logaritmo)', th: 's', lo: 0.005, hi: 4, mkZ: th => T.lognormal(0, th), mk: (c, th) => T.lognormal(Math.log(c), th), cTxt: 'e<sup>m</sup>', zTxt: th => `y = e<sup>m</sup>·Z con Z = e<sup>sε</sup>, ε ∼ N(0,1)`, par: (c, th) => `s = ${f(th)}, m = log(${f(c)}) = ${f(Math.log(c))}`, res: (c, th, D) => `y = e<sup>z</sup> con z ∼ N(${f(Math.log(c))}; ${f(th)}): 𝔼(y) = ${f(D.mean)}, σ(y) = ${f(D.sd)}` },
    gamma: { k: 'sc', nm: 'una gamma', hint: ' (𝔼(Z) = α; los percentiles de la Gamma(α; 1) los calculo con =INV.GAMMA(p;α;1))', lab: 'Gamma (α; β)', th: 'α', lo: 0.03, hi: 400, log: true, mkZ: th => T.gammaD(th, 1), mk: (c, th) => T.gammaD(th, c), cTxt: 'β', zTxt: () => 'y = β·Z con Z ∼ Gamma(α; 1)', par: (c, th) => `α = ${f(th)}, β = ${f(c)}`, res: (c, th, D) => `y ∼ Gamma(${f(th)}; ${f(c)}): 𝔼(y) = αβ = ${f(D.mean)}, σ(y) = ${f(D.sd)}` },
    pareto: { k: 'sc', nm: 'una Pareto', lab: 'Pareto (α; β)', th: 'α', lo: 1.02, hi: 200, log: true, mkZ: th => T.pareto(th, 1), mk: (c, th) => T.pareto(th, c), cTxt: 'β', zTxt: () => 'y = β·Z con Z ∼ Pareto(α; 1)', par: (c, th) => `α = ${f(th)}, β = ${f(c)}`, res: (c, th, D) => `y ∼ Pareto(${f(th)}; ${f(c)}): 𝔼(y) = β/(α − 1) = ${f(D.mean)}` },
    weibull: { k: 'sc', nm: 'una Weibull', lab: 'Weibull (forma α; escala β)', th: 'α', lo: 0.15, hi: 30, log: true, mkZ: th => T.weibull(0, th, 1), mk: (c, th) => T.weibull(0, th, c), cTxt: 'β', zTxt: () => 'y = β·Z con Z ∼ Weibull(α; 1)', par: (c, th) => `α = ${f(th)}, β = ${f(c)}`, res: (c, th, D) => `y ∼ Weibull(α = ${f(th)}; β = ${f(c)}): 𝔼(y) = ${f(D.mean)}, σ(y) = ${f(D.sd)}` },
    exponencial: { k: '1p', nm: 'una exponencial', lab: 'Exponencial (media β)', mkZ: () => T.gammaD(1, 1), mk: c => T.gammaD(1, c), cTxt: 'β', zTxt: () => 'Z ∼ Exp(1), de modo que y = β·Z', par: c => `β = ${f(c)}`, res: (c, th, D) => `y ∼ Exp(media ${f(c)})` }
  };
  UI.tool({
    id: 't4-normal', tema: 4, title: 'Hallar la distribución a partir de dos primas',
    short: 'Normal (m, s) u otra distribución (log-normal, gamma, Pareto, Weibull, uniforme, Gumbel, t, exponencial): sus parámetros salen de dos principios de prima conocidos; después, cualquier otra prima.',
    cuando: '«La indemnización sigue una normal (o log-normal, gamma…). Bajo Π(y) = … se obtiene una prima de … y bajo Π̃(y) = … la prima es …. Determine sus parámetros».',
    que: 'Si la familia es de posición–escala (y = m + sZ: normal, uniforme, Gumbel, t), toda medida invariante por traslaciones y homogénea cumple ρ(−y) = m + s·ρ(−Z) y cada prima es una ecuación lineal en (m, s). Si es de escala × forma (y = c·Z<sub>θ</sub>: log-normal, gamma, Pareto, Weibull), cada prima es c por una función de θ, así que el cociente de las dos primas sólo depende de θ: se despeja θ numéricamente y después c. La exponencial sólo tiene un parámetro: basta una prima.',
    groups: [
      { title: 'Distribución de y', fields: [
        { id: 'fam', type: 'sel', label: 'Familia', def: 'normal', opts: Object.entries(FIT).map(([k, v]) => [k, v.lab]), wide: true },
        { id: 'nu', type: 'num', label: 'Grados de libertad de la t', def: '5', show: v => v.fam === 'student' }
      ] },
      { title: 'Primera prima: Π₁ = a·𝔼(y) + b·ρ₁(−y)', fields: eqFields(1, { A: '1,05', B: '0,1', t: 'VaR', lvl: '90', P: '11,88' }) },
      { title: 'Segunda prima: Π₂ = a·𝔼(y) + b·ρ₂(−y)', fields: eqFields(2, { A: '1,05', B: '0,1', t: 'VaR', lvl: '95', P: '11,99' }) },
      { title: 'Prima a calcular después (opcional)', optional: true, open: true, fields: [{ id: 'e3on', type: 'check', label: 'Calcular otra prima con la distribución obtenida', def: true }, ...P.withShow(eqFields(3, { A: '1,05', B: '0,1', t: 'Expectil', mu: '0,15' }), v => v.e3on)] }
    ],
    solve(V, { result }) {
      const R = result();
      const fam = V.s('fam') || 'normal', F = FIT[fam];
      const eqs = [1, 2].map(k => { const sp = P.buildMeas(V, `e${k}_`); if (sp.type === 'Entropica') throw new Error('La medida entrópica no es homogénea: no se puede usar aquí.'); return { k, A: V.n(`e${k}A`), B: V.n(`e${k}B`), sp, P: V.n(`e${k}P`) }; });
      
      let D, m, s, c, th;
      if (F.k === 'ls') {
        const Z = F.Z(V), EZ = Z.mean;
        eqs.forEach(e => { e.r = T.risk(Z, e.sp); e.cm = e.A + e.B; e.cs = e.A * EZ + e.B * e.r; });
        const [a, b] = eqs, det = a.cm * b.cs - b.cm * a.cs;
        if (Math.abs(det) < 1e-14) throw new Error('El sistema no tiene solución única (las dos primas no son independientes).');
        s = (a.cm * b.P - b.cm * a.P) / det; m = (a.P - a.cs * s) / a.cm;
        if (!(s > 0)) throw new Error(`Sale s = ${f(s)} ≤ 0: con estos datos no hay ${F.nm} compatible.`);
        D = F.mk(m, s, V);
        R.tile('m', m, { main: true }).tile('s', s, { main: true }); R.key('m', m).key('s', s);
        const Lz = fam === 'normal' ? 'ỹ' : 'Z';
        const zr = e => fam === 'normal' ? P.std01Explain(e.sp) : `${rn(e.sp).replace('(−y)', '(−Z)')} = ${vv(e.r)}`;
        const chk = eqs.map(e => e.A * D.mean + e.B * T.risk(D, e.sp));
        R.ans('Planteamiento.', `Sea y ${fam === 'normal' ? '∼ N(m; s)' : 'de ' + F.nm.replace('una ', '') + ' familia'}. Podemos escribir y = m + s${Lz} con ${F.zTxt}; como la esperanza es lineal y las medidas son invariantes por traslaciones y homogéneas, 𝔼(y) = m${EZ ? ` + ${f(EZ)}s` : ''} y ρ(−y) = m + s·ρ(−${Lz}).<br>Los riesgos de ${fam === 'normal' ? 'la normal estándar' : 'Z'} que necesitamos son ${eqs.map(zr).join(' y ')}.<br>Sustituyendo en las dos primas queda un sistema lineal en m y s:` +
          eq(eqs.map(e => `${EZ ? `${f(e.A)}(m + ${f(EZ)}s)` : `${f(e.A)}m`} + ${f(e.B)}(m + ${f(e.r)}s) = ${f(e.P)} ⇒ ${f(e.cm)}m + ${f(e.cs)}s = ${f(e.P)}`).join('<br>')));
        const same = Math.abs(a.cm - b.cm) < 1e-12;
        R.ans('Resolución.', (same ? `Restando la primera ecuación de la segunda:` + eq(`(${f(b.cs)} − ${f(a.cs)})s = ${f(b.P)} − ${f(a.P)} ⇒ s = ${f(b.P - a.P)}/${f(b.cs - a.cs)} = ${vv(s)}`)
            : `Por la regla de Cramer:` + eq(`s = (${f(a.cm)} × ${f(b.P)} − ${f(b.cm)} × ${f(a.P)})/(${f(a.cm)} × ${f(b.cs)} − ${f(b.cm)} × ${f(a.cs)}) = ${vv(s)}`)) +
          `y despejando m de la primera:` + eq(`m = (${f(a.P)} − ${f(a.cs)} × ${f(s)})/${f(a.cm)} = ${vv(m)}`) +
          `Por tanto ${F.res(m, s, V)}${fam !== 'normal' ? ` (${F.par(m, s)})` : ''}. Comprobación: sustituyendo ${fam === 'normal' ? 'm y s' : 'estos valores'} en Π₁ y Π₂ se recuperan ${f(chk[0])} y ${f(chk[1])}.`);
      } else {
        const g = (e, Z) => e.A * Z.mean + e.B * T.risk(Z, e.sp);
        if (F.k === '1p') {
          const Z = F.mkZ(), [a, b] = eqs; a.g = g(a, Z); b.g = g(b, Z); c = a.P / a.g; D = F.mk(c); const ok = Math.abs(b.g * c - b.P) < 1e-6 * Math.max(1, b.P);
          R.tile(F.cTxt, c, { main: true }); R.key('c', c);
          R.ans('Planteamiento.', `La exponencial sólo tiene un parámetro, su media β: y = βZ con Z ∼ Exp(1). Como la esperanza y la medida son homogéneas, Π = β(a𝔼(Z) + bρ(−Z)), con 𝔼(Z) = 1 y ${rn(a.sp).replace('(−y)', '(−Z)')} = ${f(T.risk(Z, a.sp))}. Por tanto` +
            eq(`Π₁ = β(${f(a.A)} × 1 + ${f(a.B)} × ${f(T.risk(Z, a.sp))}) = ${f(a.g)}β = ${f(a.P)} ⇒ β = ${f(a.P)}/${f(a.g)} = ${vv(c)}`) +
            `Con un solo parámetro basta la primera prima. Comprobación: con β = ${f(c)} la segunda prima sería ${f(b.g)} × ${f(c)} = ${f(b.g * c)}, ${ok ? 'que coincide con Π₂.' : `y no ${f(b.P)}: las dos primas no son compatibles con una exponencial.`}`);
        } else {
          const r0 = eqs[0].P / eqs[1].P, ratio = t => { const Z = F.mkZ(t); return g(eqs[0], Z) / g(eqs[1], Z); };
          const N = 240, grid = Array.from({ length: N + 1 }, (_, i) => F.log ? F.lo * Math.pow(F.hi / F.lo, i / N) : F.lo + (F.hi - F.lo) * i / N);
          const vals = grid.map(t => { try { return ratio(t) - r0; } catch (e) { return NaN; } });
          const roots = [];
          for (let i = 1; i <= N; i++) if (isFinite(vals[i - 1]) && isFinite(vals[i]) && vals[i - 1] * vals[i] <= 0) {
            let lo = grid[i - 1], hi = grid[i], flo = vals[i - 1];
            for (let it = 0; it < 100; it++) { const md = (lo + hi) / 2, fm = ratio(md) - r0; if (fm * flo <= 0) hi = md; else { lo = md; flo = fm; } }
            roots.push((lo + hi) / 2);
          }
          if (!roots.length) throw new Error(`No hay ningún ${F.th} que reproduzca el cociente Π₁/Π₂ = ${f(r0)} con ${F.nm}: revisa los datos o prueba otra familia.`);
          const okR = r => fam === 'pareto' ? r > 2 : fam === 'lognormal' ? r <= 2 : r >= 0.5;
          th = roots.length > 1 && roots.some(okR) ? roots.find(okR) : roots[0]; const Z = F.mkZ(th); eqs.forEach(e => { e.EZ = Z.mean; e.rZ = T.risk(Z, e.sp); e.g = e.A * e.EZ + e.B * e.rZ; });
          c = eqs[0].P / eqs[0].g; D = F.mk(c, th);
          R.tile(F.th, th, { main: true }).tile(F.cTxt, c, { main: true }); R.key('th', th).key('c', c);
          const chk = eqs.map(e => e.A * D.mean + e.B * T.risk(D, e.sp));
          R.ans('Planteamiento.', `Sea y ${F.nm.replace('una ', 'una ')} . `.replace(' . ', '. ').replace(/^Sea y /, 'Sea y ') + `Podemos escribir ${F.zTxt(th)}: ${F.cTxt} es un parámetro de escala y ${F.th} de forma. Como la esperanza y las medidas son homogéneas, 𝔼(y) = ${F.cTxt}·𝔼(Z) y ρ(−y) = ${F.cTxt}·ρ(−Z), así que cada prima es` +
            eq(`Π = ${F.cTxt}·(a𝔼(Z) + bρ(−Z)) = ${F.cTxt}·g(${F.th})`) +
            `Dividiendo las dos primas la escala se va y queda una ecuación sólo en ${F.th}:` + eq(`g₁(${F.th})/g₂(${F.th}) = Π₁/Π₂ = ${f(eqs[0].P)}/${f(eqs[1].P)} = ${f(r0)}`));
          R.ans('Resolución.', `Esta ecuación no se puede despejar a mano; resolviéndola numéricamente, ${F.th} = ${vv(th)}${roots.length > 1 ? ` (la ecuación tiene más soluciones: ${roots.filter(r => r !== th).map(r => f(r)).join(', ')}; ${okR(th) ? (fam === 'pareto' ? 'tomo la de varianza finita, α > 2' : fam === 'lognormal' ? 'tomo la de s razonable, s ≤ 2' : 'tomo la de forma razonable, ' + F.th + ' ≥ 0,5') + '; todas reproducen las dos primas' : 'tomo la primera'})` : ''}. Para ese valor${F.hint || ''}, 𝔼(Z) = ${f(eqs[0].EZ)}, ${eqs.map(e => `${rn(e.sp).replace('(−y)', '(−Z)')} = ${f(e.rZ)}`).join(' y ')}, luego` +
            eq(eqs.map(e => `g${e.k === 1 ? '₁' : '₂'} = ${f(e.A)} × ${f(e.EZ)} + ${f(e.B)} × ${f(e.rZ)} = ${f(e.g)}`).join('<br>')) +
            `y la escala sale de la primera prima:` + eq(`${F.cTxt} = Π₁/g₁ = ${f(eqs[0].P)}/${f(eqs[0].g)} = ${vv(c)}`) +
            `Por tanto ${F.par(c, th)}, es decir, ${F.res(c, th, D)}. Comprobación: sustituyendo estos valores en Π₁ y Π₂ se recuperan ${f(chk[0])} y ${f(chk[1])}.`);
        }
      }
      R.tile('𝔼(y)', D.mean).tile('σ(y)', D.sd);
      if (V.b('e3on')) {
        const sp = P.buildMeas(V, 'e3_'), A = V.n('e3A'), B = V.n('e3B'), rho = T.risk(D, sp), Pi = A * D.mean + B * rho;
        R.tile(rn(sp), rho).tile('Nueva prima', Pi, { main: true }); R.key('rho3', rho).key('P3', Pi);
        const how = fam === 'normal' ? `para la normal estándar ${P.std01Explain(sp)}, así que` + eq(`${rn(sp)} = m + s·ρ(−ỹ) = ${f(m)} + ${f(s)} × ${f(T.rhoStd(sp))} = ${vv(rho)}`)
          : F.k === 'ls' ? `Para Z, ${rn(sp).replace('(−y)', '(−Z)')} = ${f(T.risk(F.Z(V), sp))}, así que` + eq(`${rn(sp)} = m + s·ρ(−Z) = ${f(m)} + ${f(s)} × ${f(T.risk(F.Z(V), sp))} = ${vv(rho)}`)
          : `por la homogeneidad` + eq(`${rn(sp)} = ${F.cTxt}·ρ(−Z) = ${f(c)} × ${f(T.risk(F.k === '1p' ? F.mkZ() : F.mkZ(th), sp))} = ${vv(rho)}`);
        R.sec('Nueva prima').ans('Nueva prima.', `Con la distribución obtenida, 𝔼(y) = ${f(D.mean)} y ${how}Por tanto` + eq(`Π(y) = ${f(A)}·𝔼(y) + ${f(B)}·${rn(sp)} = ${f(A)} × ${f(D.mean)} + ${f(B)} × ${f(rho)} = ${vv(Pi)}`));
      }
      return R;
    },
    examples: [{ id: 'j25-1', label: 'Junio 2025 · Ej. 1 · normal: VaR 90 % y VaR 95 % ⇒ m, s; después 𝔈₀,₁₅', values: { fam: 'normal' }, expect: [{ k: 'm', l: 'm', v: 9.993020806, src: 'resolviendo el sistema del enunciado' }, { k: 's', l: 's', v: 3.027783536 }] },
      { id: 'fit-ln', label: 'Variante · log-normal con las mismas dos primas (VaR 90 % y VaR 95 %)', values: { fam: 'lognormal' } },
      { id: 'fit-ga', label: 'Variante · gamma con Π₁ = 1,05𝔼 + 0,1CVaR₉₀ = 1.200 y Π₂ = 1,05𝔼 + 0,1CVaR₉₉ = 1.300', values: { fam: 'gamma', e1_rho: 'CVaR', e1_lvl: '90', e1P: '1.200', e2_rho: 'CVaR', e2_lvl: '99', e2P: '1.300' } },
      { id: 'fit-ex', label: 'Variante · exponencial: una prima basta (la segunda comprueba)', values: { fam: 'exponencial', e1P: '120', e2P: '125' } }]
  });

  /* ═════════ T4 · Parámetro para un riesgo objetivo ═════════ */
  UI.tool({
    id: 't4-param', tema: 4, title: 'Parámetro de la medida para un riesgo objetivo',
    short: 'Hallar μ (CVaR, expectil…) o a (Wang, SW…) para que el riesgo o el recargo tome un valor dado.',
    cuando: '«Determine μ para que, si se cambia 𝔈₀,₃ por 𝔈μ, el recargo de seguridad máximo sea del 10 %» o «qué nivel de confianza da un riesgo de …».',
    que: 'Traduce el objetivo (un recargo, un valor del riesgo…) a un valor del riesgo de la normal estándar ρ<sub>(0,1)</sub> y busca el parámetro de la medida (μ o a) que lo produce. El examen lo hace interpolando en una tabla simulada; aquí se resuelve exactamente.',
    groups: [
      {
        title: 'Normal N(m; s)', fields: [
          { id: 'm', type: 'num', label: 'm = 𝔼(y)', def: '1.700.000' }, { id: 's', type: 'num', label: 's = σ(y)', def: '114.411,5379' }
        ]
      },
      {
        title: 'Medida y objetivo', fields: [
          { id: 'fam', type: 'sel', label: 'Parámetro a buscar', def: 'Expectil', opts: [['Expectil', 'μ del expectil 𝔈μ'], ['CVaR', 'nivel del CVaR'], ['VaR', 'nivel del VaR'], ['Wang', 'a de Wₐ'], ['SW', 'a de SWₐ'], ['DPT', 'a de DPTₐ'], ['SDPT', 'a de SDPTₐ'], ['Entropica', 'μ de la entrópica']], wide: true },
          { id: 'obj', type: 'sel', label: 'El objetivo es', def: 'rec', opts: [['rec', 'recargo de seguridad máximo k (sin reservas): m(1+k) = ρ(−y)'], ['rho', 'un valor de ρ(−y)'], ['r01', 'un valor de ρ(0,1)']], wide: true },
          { id: 'val', type: 'num', label: 'Valor objetivo', def: '0,1', help: 'Recargo: 0,1 = 10 %' }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      const m = V.n('m'), s = V.n('s', { pos: 1 }), fam = V.s('fam'), obj = V.s('obj'), val = V.n('val');
      let target, txt;
      if (obj === 'rec') { target = val * m / s; txt = `El recargo de seguridad máximo k anula el riesgo con k₂ = 0 (tema 8): m(1 + k) = m + ρ<sub>(0,1)</sub>s ⇒ ρ<sub>(0,1)</sub> = k·m/s = ${f(val)} × ${f(m)}/${f(s)} = ${vv(target)}`; }
      else if (obj === 'rho') { target = (val - m) / s; txt = `ρ(−y) = m + ρ<sub>(0,1)</sub>s ⇒ ρ<sub>(0,1)</sub> = (${f(val)} − ${f(m)})/${f(s)} = ${vv(target)}`; }
      else { target = val; txt = `ρ<sub>(0,1)</sub> = ${vv(target)}`; }
      R.step('Riesgo objetivo de la N(0,1)', eq(txt));
      R.uses('norm44', MK(fam)); if (obj === 'rec') R.uses('k73');
      let par, spF, how;
      if (fam === 'Entropica') {
        const rhoT = m + target * s; par = 2 * (rhoT - m) / (s * s); spF = { type: fam, mu: par };
        how = `ℰ<sub>μ</sub>(−y) = m + μs²/2 ⇒ μ = 2(ρ − m)/s² = ${vv(par)}`;
      } else if (fam === 'VaR') {
        const mu = T.Phi(-target); par = 1 - mu; spF = { type: fam, mu };
        how = `Φ<sup>−1</sup>(1 − μ) = ${f(target)} ⇒ 1 − μ = Φ(${f(target)}) = ${vv(par)}`;
      } else if (fam === 'CVaR' || fam === 'Expectil') {
        const top = fam === 'Expectil' ? 0.5 : 1 - 1e-15;
        const g = lm => T.rhoStd({ type: fam, mu: Math.exp(lm) }) - target;
        if (!(target > T.rhoStd({ type: fam, mu: top }))) throw new Error(`No hay solución: con ${fam} el riesgo de la N(0,1) es al menos ${f(T.rhoStd({ type: fam, mu: top }))}.`);
        const lm = T.bisect(lm2 => -g(lm2), Math.log(1e-14), Math.log(top), 1e-15, 300);
        const mu = Math.exp(lm); spF = { type: fam, mu }; par = fam === 'CVaR' ? 1 - mu : mu;
        how = fam === 'CVaR' ? `CVaR<sub>1−μ</sub>(−ỹ) = φ(Φ<sup>−1</sup>(μ))/μ = ${f(target)}. Como el CVaR crece al disminuir μ, se resuelve numéricamente: μ = ${vv(mu)}, es decir, nivel de confianza 1 − μ = ${vv(1 - mu)}` : `El expectil 𝔈<sub>μ</sub>(−ỹ) es el z que cumple z = ((1 − 2μ)/μ)(φ(z) − z(1 − Φ(z))); aquí z = ${f(target)} es conocido y se despeja μ: ((1 − 2μ)/μ) = z/(φ(z) − z(1 − Φ(z))) = ${f(target)}/${f(T.phi(target) - target * (1 - T.Phi(target)))} = ${f(target / (T.phi(target) - target * (1 - T.Phi(target))))} ⇒ μ = 1/(${f(target / (T.phi(target) - target * (1 - T.Phi(target))))} + 2) = ${vv(mu)}`;
      } else {
        const g = a => T.rhoStd({ type: fam, a }) - target;
        const a0 = fam === 'Wang' ? target : T.solveIncreasing(g, 1, 0.5);
        par = a0; spF = { type: fam, a: a0 };
        how = fam === 'Wang' ? `W<sub>a</sub>(−ỹ) = a ⇒ a = ${vv(a0)}` : `Se resuelve numéricamente ρ<sub>(0,1)</sub>(a) = ${f(target)} ⇒ a = ${vv(a0)}`;
      }
      R.tile('Parámetro', par, { main: true }); R.key('par', par);
      if (spF.mu !== undefined && fam !== 'VaR' && fam !== 'CVaR') R.key('mu', spF.mu);
      R.step('Despeje del parámetro', eq(how));
      const chk0 = T.risk(T.normal(m, s), spF);
      R.ans('Planteamiento.', obj === 'rec' ? `Sin reservas, la prima es Π = ρ(−y) y el recargo de seguridad máximo (k₂ = 0) cumple m(1 + k) = Π. Como y ∼ N(m; s) y la medida es invariante por traslaciones y homogénea, ρ(−y) = m + s·ρ(−ỹ), con ỹ ∼ N(0,1). Por tanto` + eq(`m(1 + k) = m + s·ρ(−ỹ) ⇒ ρ(−ỹ) = k·m/s = ${f(val)} × ${f(m)}/${f(s)} = ${vv(target)}`) + `Hay que buscar el parámetro de la medida para el que el riesgo de la normal estándar vale ${f(target)}.`
        : obj === 'rho' ? `Como y ∼ N(m; s), ρ(−y) = m + s·ρ(−ỹ), así que` + eq(`ρ(−ỹ) = (ρ(−y) − m)/s = (${f(val)} − ${f(m)})/${f(s)} = ${vv(target)}`) : `Se busca el parámetro para el que ρ(−ỹ) = ${vv(target)}.`);
      R.ans('Despeje del parámetro.', eq(how) + `Comprobación: ${rn(spF)} = ${f(chk0)}${obj === 'rec' ? `, y el recargo de seguridad máximo es ${f(chk0)}/${f(m)} − 1 = ${vv(chk0 / m - 1)}` : ''}.`);
      const chk = T.risk(T.normal(m, s), spF);
      R.tile(`Comprobación ${rn(spF)}`, chk);
      R.step('Comprobación', eq(`${rn(spF)} = ${vv(chk)}${obj === 'rec' ? `; recargo = ${rn(spF)}/m − 1 = ${vv(chk / m - 1)}` : ''}`));
      R.note('En el examen este parámetro se obtiene interpolando en una tabla simulada; aquí se resuelve exactamente, por lo que puede diferir en la 4ª–5ª cifra.');
      return R;
    },
    examples: [{ id: 'j26-1b', label: 'Junio 2026 · Ej. 1b · μ del expectil para recargo de seguridad del 10 %', values: { m: '1.700.000', s: '114.411,5379', fam: 'Expectil', obj: 'rec', val: '0,1' }, expect: [{ k: 'mu', l: 'μ', v: 0.019591682, src: 'interpolación lineal' }] }]
  });

  /* ═════════ T4 · λ-cuantil (Λ-VaR) ═════════ */
  UI.tool({
    id: 't4-lambda', tema: 4, title: 'λ-cuantil (landa-cuantil)', tag: 'suelto · Ene 2025',
    short: 'Q<sub>λ</sub>(y) con una función λ escalonada: dónde corta F a λ, y cuándo coincide con un VaR.',
    cuando: '«Considere la función λ(x) = … Q<sub>λ</sub> es el landa-cuantil basado en λ. Determine condiciones de F que garantizan VaR<sub>99%</sub>(y) = Q<sub>λ</sub>(y)».',
    que: 'El λ-cuantil generaliza el VaR permitiendo que el nivel dependa del valor: Q<sub>λ</sub>(y) es el punto en el que la función de distribución F de y alcanza a λ. Si F es continua y estrictamente creciente, F(Q<sub>λ</sub>(y)) = λ(Q<sub>λ</sub>(y)) (salvo que el corte caiga justo en un salto de λ), mientras que F(VaR<sub>1−μ</sub>(y)) = μ. Por eso Q<sub>λ</sub> sólo puede coincidir con VaR<sub>1−μ</sub> si μ es uno de los valores que toma λ, y en el tramo adecuado.',
    groups: [
      {
        title: 'Función λ escalonada', fields: [
          { id: 'lamHow', type: 'info', html: 'Copia la λ del enunciado <b>tramo a tramo, de izquierda a derecha</b>: en cada fila, el x donde <b>empieza</b> el tramo y el valor de λ en él. El primer tramo empieza en −∞. Ejemplo: «λ(x) = 0,01 si x &lt; 2; 0,05 si 2 ≤ x» → fila 1: <code>−∞</code> y <code>0,01</code>; fila 2: <code>2</code> y <code>0,05</code>. Con tres valores, añade una tercera fila. Fíjate en el signo del umbral (−2 no es lo mismo que 2).', wide: true },
          { id: 'lam', type: 'rows', label: 'Tramos de λ', cols: [{ id: 'desde', label: 'El tramo empieza en x =', type: 'text' }, { id: 'val', label: 'λ vale' }], def: [{ desde: '−∞', val: '0,01' }, { desde: '2', val: '0,05' }], wide: true },
          { id: 'lamPrev', type: 'info', wide: true, html: v => { const rs = (v.lam || []).map((r, i) => { const t = String(r.desde || '').trim(); const a = (i === 0 && /^[−-]?\s*(∞|inf)/i.test(t)) || t === '' ? -Infinity : T.parseNum(t); return { a, v: String(r.val || '').trim() }; }).sort((x, y) => x.a - y.a);
            if (!rs.length) return ''; if (rs.some(r => isNaN(r.a))) return '<b>Así queda λ:</b> revisa los umbrales (escribe números como 2 o −2; el primero, −∞).';
            return '<b>Así queda λ:</b> ' + rs.map((r, i) => { const b = i + 1 < rs.length ? rs[i + 1].a : Infinity; const lo = isFinite(r.a) ? T.fmt(r.a) + ' ≤ ' : '', hi = isFinite(b) ? ' &lt; ' + T.fmt(b) : ''; return `λ(x) = ${r.v || '?'} si ${lo}x${hi}`; }).join('; ') + '. Compruébalo con el enunciado.'; } },
          { id: 'niv', type: 'text', label: 'Niveles del VaR a estudiar (%)', def: '99; 90', help: 'p. ej. 99; 95; 90', wide: true }
        ]
      },
      { title: 'Distribución F de y (opcional, para calcular Q<sub>λ</sub>)', optional: true, openIf: v => v.dOn, fields: [{ id: 'dOn', type: 'check', label: 'Calcular Q<sub>λ</sub> con una distribución concreta', def: false, wide: true }, ...P.withShow(P.famFields('d_', P.CF, P.CF_ALL, 'normal'), v => v.dOn)] }
    ],
    solve(V, { result }) {
      const R = result();
      const segs = (V.raw.lam || []).map((r, i) => {
        const t = String(r.desde || '').trim(); const a = (i === 0 && /^[−-]?\s*(∞|inf)/i.test(t)) || t === '' ? -Infinity : T.parseNum(t);
        const v = T.parseNum(r.val); if (isNaN(a) || !(v > 0 && v < 1)) throw new Error(`Revisa el tramo ${i + 1} de λ.`); return { a, v };
      }).sort((x, y) => x.a - y.a);
      if (!segs.length) throw new Error('Añade al menos un tramo de λ.');
      segs.forEach((g, i) => { g.b = i + 1 < segs.length ? segs[i + 1].a : Infinity; });
      const xs = x => (isFinite(x) ? f(x) : (x < 0 ? '−∞' : '+∞'));
      const tramo = g => `${isFinite(g.a) ? xs(g.a) + ' ≤ ' : ''}x${isFinite(g.b) ? ' < ' + xs(g.b) : ''}`;
      R.step('Función λ', eq(segs.map(g => `λ(x) = ${f(g.v)} si ${tramo(g)}`).join('<br>')));
      R.uses('lam42');
      const incr = segs.every((g, i) => i === 0 || g.v >= segs[i - 1].v);
      const qn = j => `q<sub>${j + 1}</sub>`;
      const justif = incr ? `Como F es continua y creciente y λ es escalonada creciente, dentro de cada tramo F(x) > λ(x) equivale a x > ${qn(0).replace('1', 'j')} = F<sup>−1</sup>(valor de λ en ese tramo). Así:` +
        eq(segs.map((g, j) => {
          const prevC = segs.slice(0, j).map((p, k) => `${qn(k)} ≥ ${xs(p.b)}`).join(' y ');
          const here = isFinite(g.b) ? `${qn(j)} = F<sup>−1</sup>(${f(g.v)}) < ${xs(g.b)}` : `${qn(j)} = F<sup>−1</sup>(${f(g.v)})`;
          const pos = j > 0 ? ` (y entonces ${qn(j)} > ${xs(g.a)}, porque F(${xs(g.a)}) ≤ ${f(segs[j - 1].v)}${segs[j - 1].v < g.v ? ' < ' + f(g.v) : ''})` : '';
          return isFinite(g.b) ? `${j === 0 ? 'si' : 'si ' + prevC + ' y'} ${here} ⇒ Q<sub>λ</sub>(y) = ${qn(j)}${pos}` : `${j === 0 ? 'siempre' : 'si ' + prevC} ⇒ Q<sub>λ</sub>(y) = ${qn(j)} = F<sup>−1</sup>(${f(g.v)})${pos}`;
        }).join('<br>')) +
        `El corte nunca cae en un salto: al llegar a un umbral, F está por debajo del valor anterior de λ y, por tanto, también del nuevo, que es mayor. En todos los casos F(Q<sub>λ</sub>(y)) ∈ {${segs.map(g => f(g.v)).join('; ')}}.`
        : `Como F es continua y estrictamente creciente, dentro de cada tramo F alcanza a λ en F<sup>−1</sup>(valor de λ), y Q<sub>λ</sub>(y) es el primero de esos cortes. Ojo: aquí λ baja en algún umbral, así que el corte puede caer justo en ese salto (si F ya supera allí el nuevo valor de λ); entonces Q<sub>λ</sub>(y) es el umbral y F(Q<sub>λ</sub>) no es ningún valor de λ.`;
      R.ans('Planteamiento.', `Por definición, el λ-cuantil es Q<sub>λ</sub>(y) = inf{x : F(x) > λ(x)}, mientras que VaR<sub>1−μ</sub>(y) = inf{x : F(x) > μ} es el caso con λ constante. Aquí λ toma los valores ${segs.map(g => `${f(g.v)} (si ${tramo(g)})`).join(' y ')}. ${justif} Por otro lado, F(VaR<sub>1−μ</sub>(y)) = μ. Por tanto, Q<sub>λ</sub>(y) = VaR<sub>1−μ</sub>(y) si y sólo si F(Q<sub>λ</sub>(y)) = μ.`);
      const lv = V.list('niv', { opt: true });
      lv.forEach(L => {
        const lvl = L >= 1 ? L / 100 : L, mu = Math.round((1 - lvl) * 1e12) / 1e12, js = segs.map((g, j) => j).filter(j => Math.abs(segs[j].v - mu) < 1e-12);
        const nm = `VaR<sub>${T.fmtPctLevel(lvl)}</sub>(y)`;
        if (!js.length) { R.tile(`¿${nm} = Q<sub>λ</sub>?`, 'Imposible', { main: true, hint: `λ nunca vale ${f(mu)}` }); R.sec(`¿${nm} = Q<sub>λ</sub>(y)?`).ans(`¿${nm} = Q<sub>λ</sub>(y)?`, `Debería ser F(Q<sub>λ</sub>(y)) = ${f(mu)}, pero ${incr ? `acabamos de ver que F(Q<sub>λ</sub>(y)) solo puede valer ${segs.map(g => f(g.v)).join(' o ')}` : `λ nunca toma el valor ${f(mu)} (sólo ${segs.map(g => f(g.v)).join(' y ')})`}. Por tanto, la igualdad ${nm} = Q<sub>λ</sub>(y) es imposible, cualquiera que sea F.`); return; }
        const conds = js.map(j => {
          const g = segs[j], prev = segs.slice(0, j);
          const le = new Map(), gt = new Map();   // cotas de F en cada punto (se queda la más restrictiva)
          const addLe = (x, v) => le.set(x, le.has(x) ? Math.min(le.get(x), v) : v);
          prev.forEach(p => addLe(p.b, p.v));
          if (isFinite(g.a)) addLe(g.a, mu);
          if (isFinite(g.b)) gt.set(g.b, mu);
          const c = [...[...le].map(([x, v]) => `F(${xs(x)}) ≤ ${f(v)}`), ...[...gt].map(([x, v]) => `F(${xs(x)}) > ${f(v)}`)];
          return { tr: tramo(g), txt: c.length ? c.join(' y ') : 'ninguna condición adicional' };
        });
        R.tile(`¿${nm} = Q<sub>λ</sub>?`, 'Posible', { main: true, hint: 'si ' + conds.map(c => c.txt).join(' o ') });
        R.sec(`¿${nm} = Q<sub>λ</sub>(y)?`).ans(`¿${nm} = Q<sub>λ</sub>(y)?`, `Hace falta F(Q<sub>λ</sub>(y)) = ${f(mu)}, es decir, que F alcance a λ en el tramo en el que λ vale ${f(mu)} (${conds.map(c => c.tr).join(' o ')}): F<sup>−1</sup>(${f(mu)}) debe caer en ese tramo y F no debe haber alcanzado antes a λ. La condición es ${conds.map(c => c.txt).join(', o bien, ')}.${conds.length === 1 && segs.indexOf(segs[js[0]]) === 0 && isFinite(segs[0].b) ? ` Equivalentemente, F<sup>−1</sup>(${f(mu)}) < ${xs(segs[0].b)}, o sea, el percentil ${T.fmtPctLevel(mu)} de y es menor que ${xs(segs[0].b)}.` : ''}`);
      });
      if (V.b('dOn')) {
        const b = P.buildFam(V, 'd_', P.CF), D = b.D;
        let Q = null, how = '';
        for (const g of segs) {
          const Fa = isFinite(g.a) ? D.cdf(g.a) : 0, Fb = isFinite(g.b) ? D.cdf(g.b) : 1;
          if (Fa > g.v) { Q = g.a; how = `en el salto de λ en x = ${f(g.a)} (F(${f(g.a)}) = ${f(Fa)} ya supera ${f(g.v)})`; break; }
          if (Fb > g.v) { Q = D.q(g.v); how = `en el tramo ${tramo(g)}: F(x) = ${f(g.v)} ⇒ x = F<sup>−1</sup>(${f(g.v)})`; break; }
        }
        if (Q === null) throw new Error('Con esa distribución F nunca alcanza a λ.');
        R.tile('Q<sub>λ</sub>(y)', Q, { main: true }).tile('F(Q<sub>λ</sub>)', D.cdf(Q)); R.key('Q', Q);
        lv.forEach(L => { const lvl = L >= 1 ? L / 100 : L; R.tile(`VaR<sub>${T.fmtPctLevel(lvl)}</sub>(y) = F<sup>−1</sup>(${f(1 - lvl)})`, D.q(1 - lvl)); });
        R.sec('Con una distribución concreta').ans('Con la distribución dada.', `${b.ex} F alcanza a λ ${how}, así que Q<sub>λ</sub>(y) = ${vv(Q)} con F(Q<sub>λ</sub>) = ${vv(D.cdf(Q))}. ${lv.map(L => { const lvl = L >= 1 ? L / 100 : L, va = D.q(1 - lvl); return `VaR<sub>${T.fmtPctLevel(lvl)}</sub>(y) = F<sup>−1</sup>(${f(1 - lvl)}) = ${f(va)}${Math.abs(va - Q) < 1e-9 * Math.max(1, Math.abs(Q)) ? ', que coincide con Q<sub>λ</sub>' : ', distinto de Q<sub>λ</sub>'}`; }).join('; ')}.`);
      }
      return R;
    },
    examples: [
      { id: 'p9', label: 'Propuesto 9 · λ = 0,005 / 0,01 / 0,05 con saltos en −2 y −1; VaR 99,5 %, 99 % y 95 %', values: { lam: [{ desde: '−∞', val: '0,005' }, { desde: '−2', val: '0,01' }, { desde: '−1', val: '0,05' }], niv: '99,5; 99; 95' } },
      { id: 'e25-1', label: 'Enero 2025 · Ej. 1 · λ = 0,01 si x < −2 y 0,05 si −2 ≤ x (umbral −2, negativo); VaR 99 % y VaR 90 %', values: { lam: [{ desde: '−∞', val: '0,01' }, { desde: '−2', val: '0,05' }], niv: '99; 90' }, note: 'Solución oficial: a) Q<sub>λ</sub>(y) = VaR<sub>99%</sub>(y) si y sólo si F(Q<sub>λ</sub>(y)) = 0,01 (es decir, F(−2) > 0,01); b) imposible, porque λ nunca vale 0,1. Abre «Distribución F» para verlo con un ejemplo numérico.' },
      { id: 'e25-1n', label: 'Enero 2025 · Ej. 1 con un ejemplo: y ∼ N(0; 1)', values: { lam: [{ desde: '−∞', val: '0,01' }, { desde: '−2', val: '0,05' }], niv: '99; 95; 90', dOn: true, d_fam: 'normal', d_normal_p_m: '0', d_normal_p_s: '1' }, expect: [{ k: 'Q', l: 'Q<sub>λ</sub> = F<sup>−1</sup>(0,01)', v: -2.326347874, src: 'cálculo' }] }
    ]
  });

  /* ═════════ T5 · Reaseguro ═════════ */
  function treatyAnalysis(src, sp, tr0, tipo, k1r, k2r, R0, idx, R, spR0) {
    const spR = spR0 || sp, otraR = !!spR0;
    const D = src.D, EY = D.mean, rhoY = src.rhoY ?? T.risk(D, sp);
    if (tr0.fixedC) tipo = 'c';
    const yr = tipo === 'r' ? tr0 : T.plComplement(tr0), yc = tipo === 'r' ? T.plComplement(tr0) : tr0;
    const slopes = T.plSlopes(yc);
    const como = slopes.every(s => s.slope >= -1e-12 && s.slope <= 1 + 1e-12);
    const C = T.transformDist(D, yc), Rr = T.transformDist(D, yr);
    const Eyc = C.mean, rhoc = T.risk(C, sp), rhocR = otraR ? T.risk(C, spR) : rhoc, Pr = (1 + k1r) * Eyc + k2r * rhocR, net = Pr - rhoc;
    const Eyr = EY - Eyc, rhor = T.risk(Rr, sp), prima = rhoY - R0 + net;
    const add = T.comonotoneAdditive(sp) && como;
    const lab = `y<sub>c</sub> = ${T.treatyToString(yc)}`;
    let h = eq(`${lab}<br>y<sub>r</sub> = y − y<sub>c</sub> = ${T.treatyToString(yr)}`);
    h += `<div class="tbl-wrap"><table class="t"><tr><th>Tramo de y</th><th>Pendiente de y<sub>c</sub></th><th>Pendiente de y<sub>r</sub></th></tr>${slopes.map(s => `<tr><td>${f(s.from)} ≤ y${isFinite(s.to) ? ' < ' + f(s.to) : ''}</td><td class="n">${f(s.slope)}</td><td class="n">${f(1 - s.slope)}</td></tr>`).join('')}</table></div>`;
    h += como ? `<span class="okb">✓ Comonotonía:</span> todas las pendientes están entre 0 y 1, luego y, y<sub>c</sub> e y<sub>r</sub> son comonótonos (sin riesgo moral, §5.4).` : `<span class="badb">✗ No comonótono:</span> alguna pendiente sale de [0, 1].`;
    R.step(`Tratado ${idx}: estructura`, h);
    let e = `𝔼(y<sub>c</sub>) = ${[Math.abs(yc.a0) > 1e-15 ? `${f(yc.a0)}·𝔼(y)` : '', ...yc.layers.map(l => `${l.a < 0 ? '− ' + f(-l.a) : f(l.a)}·𝔼((y − ${f(l.U)})<sup>+</sup>)`)].filter(Boolean).join(' + ').replace(/\+ −/g, '−')}`;
    const c1 = x => x.replace(/(= |\+ |− )1·/g, '$1').replace(/ = 1 × [\d.,−]+(?= = )/g, '');
    e = c1(eq(e + ` = ${[Math.abs(yc.a0) > 1e-15 ? `${f(yc.a0)} × ${f(EY)}` : '', ...yc.layers.map(l => `${l.a < 0 ? '− ' + f(-l.a) : f(l.a)} × ${f(D.SL(l.U))}`)].filter(Boolean).join(' + ').replace(/\+ −/g, '−')} = ${vv(Eyc)}`)) + (yc.layers.length ? (src.normal ? 'donde, para y normal,' : 'donde') : '') + yc.layers.map(l => eq(P.slFormula(src, l.U))).join('');
    R.step(`Tratado ${idx}: siniestralidad cedida esperada`, e);
    if (add) {
      const parts = yc.layers.map(l => ({ l, v: T.layerRisk(D, sp, l.U) }));
      let t = P.comonoLine(yc, sp) +
        eq(`${rn(sp, '−y<sub>c</sub>')} = ${[Math.abs(yc.a0) > 1e-15 ? `${f(yc.a0)}·${rn(sp)}` : '', ...parts.map(p => `${p.l.a < 0 ? '− ' + f(-p.l.a) : f(p.l.a)}·${rn(sp, '−(y − ' + f(p.l.U) + ')<sup>+</sup>')}`)].filter(Boolean).join(' + ').replace(/\+ −/g, '−')} = ${vv(rhoc)}`) +
        (Math.abs(yc.a0) > 1e-15 ? eq(`${rn(sp)} = ${f(rhoY)}`) : '') + parts.map(p => eq(P.layerFormula(src, sp, p.l.U, p.v))).join('');
      R.step(`Tratado ${idx}: riesgo cedido`, t);
    } else R.step(`Tratado ${idx}: riesgo cedido`, eq(`${rn(sp, '−y<sub>c</sub>')} = ${vv(rhoc)}`) + (T.comonotoneAdditive(sp) ? '' : `(${rn(sp)} no es comonótona aditiva: se calcula directamente sobre la distribución de y<sub>c</sub>).`));
    const comps = [...(Math.abs(yc.a0) > 1e-15 ? [{ a: yc.a0, U: null }] : []), ...yc.layers.map(l => ({ a: l.a, U: l.U }))];
    let addAns = null;
    if (add && comps.length > 1) {
      const pc = comps.map(c => {
        const E1 = c.U === null ? EY : D.SL(c.U), r1 = c.U === null ? rhoY : T.layerRisk(D, sp, c.U);
        const r1R = otraR ? (c.U === null ? T.risk(D, spR) : T.layerRisk(D, spR, c.U)) : r1;
        return { c, E1, r1, P: c.a * ((1 + k1r) * E1 + k2r * r1R) };
      });
      const nm = c => c.U === null ? 'y' : `(y − ${f(c.U)})<sup>+</sup>`;
      R.table(`Tratado ${idx}: precio de cada componente del reaseguro`, ['Componente', 'Peso aᵢ', '𝔼', rn(sp, '−·'), 'Precio aᵢ[(1+k₁)𝔼 + k₂ρ]'], pc.map(x => [nm(x.c), x.c.a, x.E1, x.r1, x.P]));
      const sumP = pc.reduce((a, x) => a + x.P, 0);
      R.step(`Tratado ${idx}: el precio es la suma de los precios de las componentes`, `La esperanza es lineal y ${rn(sp)} es comonótona aditiva y homogénea; como y, (y − U)<sup>+</sup>… son funciones crecientes de y (comonótonas), ` +
        eq(`Π<sub>r</sub>(y<sub>c</sub>) = ${pc.map(x => `${f(x.c.a)}·Π<sub>r</sub>(${nm(x.c)})`).join(' + ').replace(/\+ −/g, '−')} = ${pc.map(x => f(x.P)).join(' + ')} = ${vv(sumP)}`));
      addAns = () => R.ans(`${idx > 1 || R.__multi ? `Tratado ${idx}. ` : ''}Aditividad del precio.`, `El principio Π<sub>r</sub>(z) = (1 + k₁)𝔼(z) + k₂ρ(−z) es aditivo para riesgos comonótonos y homogéneo: la esperanza es lineal y ${rn(sp)} es comonótona aditiva (${sp.type === 'VaR' || sp.type === 'Wang' || sp.type === 'DPT' ? 'es una medida de distorsión' : 'es espectral'}). Las componentes ${pc.map(x => nm(x.c)).join(', ')} son funciones no decrecientes de y, luego comonótonas, y por tanto el precio de y<sub>c</sub> es la suma de los precios: ${pc.map(x => `${f(x.c.a)} × Π<sub>r</sub>(${nm(x.c)}) = ${f(x.P)}`).join('; ')}, que suman ${vv(sumP)} = Π<sub>r</sub>.`);
    }
    const plr = C.sf(Pr);
    R.step(`Tratado ${idx}: probabilidad de pérdidas para la reaseguradora`, eq(`IP(y<sub>c</sub> > Π<sub>r</sub>) = IP(y<sub>c</sub> > ${f(Pr)}) = ${vv(plr)}`) + (src.normal ? 'Como y<sub>c</sub> es función creciente de y, equivale a IP(y > y<sub>c</sub><sup>−1</sup>(Π<sub>r</sub>)).' : ''));
    R.__plr = (R.__plr || []).concat([plr]);
    if (!R.__solo) R.step(`Tratado ${idx}: prima del reaseguro y prima de la cartera`,
      (otraR ? eq(`La reaseguradora mide el riesgo con ${rn(spR, '−y<sub>c</sub>')} = ${vv(rhocR)}`) : '') +
      eq(`Π<sub>r</sub> = (1 + ${f(k1r)})·𝔼(y<sub>c</sub>)${k2r ? ` + ${f(k2r)}·${rn(spR, '−y<sub>c</sub>')}` : ''} = ${f(1 + k1r)} × ${f(Eyc)}${k2r ? ` + ${f(k2r)} × ${f(rhocR)}` : ''} = ${vv(Pr)}`) +
      eq(`Coste neto del reaseguro: Π<sub>r</sub> − ${rn(sp, '−y<sub>c</sub>')} = ${f(Pr)} − ${f(rhoc)} = ${vv(net)}`) +
      eq(`Prima de la cartera = ${rn(sp)}${R0 ? ' − R₀' : ''} + (Π<sub>r</sub> − ${rn(sp, '−y<sub>c</sub>')}) = ${f(rhoY)}${R0 ? ' − ' + f(R0) : ''} ${net < 0 ? '−' : '+'} ${f(Math.abs(net))} = ${vv(prima)}`) +
      (add ? `Equivalentemente: ${rn(sp, '−y<sub>r</sub>')} + Π<sub>r</sub>${R0 ? ' − R₀' : ''} = ${f(rhor)} + ${f(Pr)}${R0 ? ' − ' + f(R0) : ''} = ${f(rhor + Pr - R0)}.` : '') +
      eq(`Recargos máximos de la cartera (avance del tema 8): seguridad (k₂ = 0) = Π/𝔼(y) − 1 = ${vv(prima / EY - 1)}; riesgo (k₁ = 0) = (Π − 𝔼(y))/${rn(sp)} = ${vv((prima - EY) / rhoY)}; riesgo (k₁ = −1) = Π/${rn(sp)} = ${vv(prima / rhoY)}`));
    {
      const pre = idx > 1 || R.__multi ? `Tratado ${idx}. ` : '';
      R.sec((R.__secPre || '') + (R.__multi ? `Tratado ${idx}: comonotonía` : 'Comonotonía'));
      R.uses('rea58', 'comono');
      R.ans(pre + 'Comonotonía (requerimientos del reaseguro).', P.comonoAns(yc, yr, tipo).html);
      let t = `Su esperanza, por la linealidad de la esperanza, es` + c1(e);
      if (add) {
        const parts = yc.layers.map(l => ({ l, v: T.layerRisk(D, sp, l.U) }));
        t += P.comonoLine(yc, sp) +
          eq(`${rn(sp, '−y<sub>c</sub>')} = ${[Math.abs(yc.a0) > 1e-15 ? `${f(yc.a0)}${rn(sp)}` : '', ...parts.map(p => `${p.l.a < 0 ? '− ' + (p.l.a === -1 ? '' : f(-p.l.a) + '·') : (p.l.a === 1 ? '' : f(p.l.a) + '·')}${rn(sp, '−(y − ' + f(p.l.U) + ')<sup>+</sup>')}`)].filter(Boolean).join(' + ').replace(/\+ −/g, '−')} = ${[Math.abs(yc.a0) > 1e-15 ? `${f(yc.a0)} × ${f(rhoY)}` : '', ...parts.map(p => `${p.l.a < 0 ? '− ' + f(-p.l.a) : f(p.l.a)} × ${f(p.v)}`)].filter(Boolean).join(' + ').replace(/\+ −/g, '−')} = ${vv(rhoc)}`) +
          parts.map(p => eq(P.layerFormula(src, sp, p.l.U, p.v))).join('');
      } else if (sp.type === 'Expectil') { const cc = (1 - 2 * sp.mu) / sp.mu, sl = C.SL(rhoc);
        t += `${rn(sp)} no es comonótona aditiva, así que el riesgo cedido no es la suma de los riesgos de sus partes y se calcula directamente sobre la distribución de y<sub>c</sub>: el expectil es el valor z que cumple` + eq(`z = 𝔼(y<sub>c</sub>) + ((1 − 2μ)/μ)·𝔼((y<sub>c</sub> − z)<sup>+</sup>) = ${f(Eyc)} + ${f(cc)}·𝔼((y<sub>c</sub> − z)<sup>+</sup>)`) + `Resolviendo numéricamente, ${rn(sp, '−y<sub>c</sub>')} = z = ${vv(rhoc)} (comprobación: ${f(Eyc)} + ${f(cc)} × ${f(sl)} = ${f(Eyc + cc * sl)}).`;
      } else t += `${T.comonotoneAdditive(sp) ? 'El tratado no es comonótono' : rn(sp) + ' no es comonótona aditiva'}, así que el riesgo cedido se calcula directamente sobre la distribución de y<sub>c</sub>:` + eq(P.genExplain(sp, C, rhoc, 'otra').replace(/\(−y\)/g, '(−y<sub>c</sub>)').replace(/ \(ec\. [\d, ]+\)/g, ''));
      R.sec((R.__secPre || '') + (R.__multi ? `Tratado ${idx}: ${R.__solo ? 'riesgo' : 'precio y recargos'}` : (R.__solo ? 'Riesgo del tratado' : 'Precio del reaseguro y recargos')));
      R.ans(pre + 'Riesgo cedido.', c1(t));
      if (R.__solo) return { Eyc, rhoc, Pr: NaN, net: NaN, Eyr, rhor, prima: NaN, como, segMax: NaN, rMax0: NaN, rMax1: NaN, lab };
      R.uses('prima71');
      R.ans(pre + 'Primas.', `${otraR ? (spR.type === 'VaR' && slopes.every(x => x.slope >= 0) ? `La reaseguradora mide el riesgo con el VaR. Como y<sub>c</sub> es una función no decreciente de y, su VaR es la función aplicada al VaR de y: VaR(−y) = ${f(D.VaR(spR.mu))}, así que ${rn(spR, '−y<sub>c</sub>')} = y<sub>c</sub>(${f(D.VaR(spR.mu))}) = ${vv(rhocR)}. ` : `La reaseguradora mide el riesgo con ${rn(spR, '−y<sub>c</sub>')} = ${vv(rhocR)} (calculado sobre la distribución de y<sub>c</sub>). `) : ''}El precio del reaseguro es` + eq(`Π<sub>r</sub> = (1 + k₁ʳ)𝔼(y<sub>c</sub>) + k₂ʳ${rn(spR, '−y<sub>c</sub>')} = ${f(1 + k1r)} × ${f(Eyc)} + ${f(k2r)} × ${f(rhocR)} = ${vv(Pr)}`) +
        `La cedente sigue cubriendo el riesgo retenido y paga el reaseguro, así que la prima de la cartera pasa a ser` +
        eq(`Π = ${rn(sp)} − R₀ + (Π<sub>r</sub> − ${rn(sp, '−y<sub>c</sub>')}) = ${f(rhoY)}${R0 ? ' − ' + f(R0) : ' − 0'} + (${f(Pr)} − ${f(rhoc)}) = ${vv(prima)}`) +
        `${add ? `(Equivalentemente, ${rn(sp, '−y<sub>r</sub>')} + Π<sub>r</sub>${R0 ? ' − R₀' : ''} = ${f(rhor)} + ${f(Pr)}${R0 ? ' − ' + f(R0) : ''}, porque por comonotonía ${rn(sp, '−y<sub>r</sub>')} = ${rn(sp)} − ${rn(sp, '−y<sub>c</sub>')}.) ` : ''}${net < 0 ? `Como Π<sub>r</sub> < ${rn(sp, '−y<sub>c</sub>')}, el reaseguro abarata la prima de la cartera (de ${f(rhoY - R0)} a ${f(prima)}): conviene a la cedente.` : `Como Π<sub>r</sub> ≥ ${rn(sp, '−y<sub>c</sub>')}, el reaseguro encarece la prima de la cartera (de ${f(rhoY - R0)} a ${f(prima)}): no conviene a la cedente.`}`);
      if (addAns && R.__ap.adit) { R.uses('aditiv'); addAns(); }
      let ptxt = eq(`IP(y<sub>c</sub> > Π<sub>r</sub>) = IP(y<sub>c</sub> > ${f(Pr)}) = ${vv(plr)}`);
      if (src.normal && slopes.every(x => x.slope >= 0)) {
        const iv = P.invTreaty(yc, Pr), ys = iv.y;
        ptxt = `Como y<sub>c</sub> es no decreciente en y, y<sub>c</sub> > Π<sub>r</sub> equivale a y > y*, donde y<sub>c</sub>(y*) = Π<sub>r</sub> = ${f(Pr)}. ` + iv.txt + (isFinite(ys) ? eq(`IP(y<sub>c</sub> > Π<sub>r</sub>) = IP(y > ${f(ys)}) = 1 − Φ((${f(ys)} − ${f(src.m)})/${f(src.s)}) = 1 − Φ(${f((ys - src.m) / src.s, 6)}) ${plr < 1e-12 ? '≈ 0' : '= ' + vv(plr)}`) : '');
      }
      if (R.__ap.perd) R.ans(pre + 'Pérdidas de la reaseguradora.', `La reaseguradora pierde dinero si lo que paga supera lo que cobra. ` + ptxt);
      if (R.__ap.rec) R.ans(pre + 'Recargos máximos.', `Escribiendo la prima como Π = (1 + k₁)𝔼(y) + k₂${rn(sp)}:<br>• Recargo de seguridad máximo (k₂ = 0): k₁ = Π/𝔼(y) − 1 = ${f(prima)}/${f(EY)} − 1 = ${vv(prima / EY - 1)}.<br>• Recargo por riesgo máximo (k₁ = 0): k₂ = (Π − 𝔼(y))/${rn(sp)} = (${f(prima)} − ${f(EY)})/${f(rhoY)} = ${vv((prima - EY) / rhoY)}.<br>• Con k₁ = −1 (prima proporcional al riesgo): k₂ = Π/${rn(sp)} = ${f(prima)}/${f(rhoY)} = ${vv(prima / rhoY)}.`);
    }
    return { Eyc, rhoc, Pr, net, Eyr, rhor, prima, como, segMax: prima / EY - 1, rMax0: (prima - EY) / rhoY, rMax1: prima / rhoY, lab };
  }
  /* Reaseguro con uno o varios tratados (comparación, solo riesgo, dos carteras, precio por capas).
     Se usa desde «Recargos». o = { src, sp, spR, R0, k1, k2, trs: [{e, t}], solo, adit, perd, rec, ds: {rows, U1, U2}, inline } */
  P.reaMulti = function (R, o) {
      const { src, sp, R0, k1, k2 } = o, D = src.D, trs = o.trs.filter(r => String(r.e || '').trim());
      if (!trs.length) throw new Error('Escribe al menos un tratado.');
      const EY = D.mean, rhoY = src.rhoY ?? T.risk(D, sp);
      if (!o.inline) R.step('Siniestralidad de la cartera', src.ex + (src.normal ? eq(P.std01Explain(sp)) + eq(`${rn(sp)} = ${f(src.m)} + ${f(T.rhoStd(sp))} × ${f(src.s)} = ${vv(rhoY)}`) : eq(P.genExplain(sp, D, rhoY, src.kind))) +
        `Sin reaseguro, la prima de la cartera (ec. 71) es ${rn(sp)}${R0 ? ' − R₀' : ''} = ${vv(rhoY - R0)}.`);
      R.key('rhoY', rhoY).key('E', EY);
      if (src.normal) R.uses('norm44', 'norm45'); R.uses(MK(sp.type));
      R.__secPre = o.secPre || ''; R.__solo = !!o.solo; R.__multi = trs.length > 1; R.__ap = { adit: !!o.adit, perd: !!o.perd, rec: o.rec !== false };
      if (!o.inline) R.sec('Cartera sin reaseguro');
      if (!o.inline) R.ans('Cartera.', src.ex + (src.normal ? ` Para la normal estándar ỹ ∼ N(0,1), ${P.std01Explain(sp)}. Como la medida es invariante por traslaciones y homogénea,` + eq(`${rn(sp)} = m + s·ρ(N(0,1)) = ${f(src.m)} + ${f(T.rhoStd(sp))} × ${f(src.s)} = ${vv(rhoY)}`) : eq(P.genExplain(sp, D, rhoY, src.kind))) +
        (R.__solo ? '' : `Sin reaseguro, la prima de la cartera es Π = ${rn(sp)} − R₀ = ${f(rhoY)} − ${f(R0)} = ${vv(rhoY - R0)}.`));
      const res = trs.map((t, i) => {
        let tr; try { tr = T.parseTreaty(P.subE(t.e, src.D.mean).s); } catch (e) { throw new Error(`Tratado ${i + 1}: ${e.message}`); }
        return treatyAnalysis(src, sp, tr, t.t || 'c', k1, k2, R0, i + 1, R, o.spR || null);
      });
      if (o.ds) {
        if (!src.normal) throw new Error('El apartado de dos carteras necesita que la primera sea una cartera normal (tabla de pólizas o normal).');
        const rows2 = o.ds.rows; if (!rows2.length) throw new Error('Escribe la segunda cartera.');
        const m1 = src.m, s1 = src.s, m2 = rows2.reduce((x, r) => x + r.n * r.E, 0), v2 = rows2.reduce((x, r) => x + r.n * r.s * r.s, 0), s2 = Math.sqrt(v2);
        const U1 = o.ds.U1 ?? m1, U2 = o.ds.U2 ?? m2;
        const mS = m1 + m2, sS = Math.sqrt(s1 * s1 + v2), US = U1 + U2;
        const DS = T.normal(mS, sS), rc = T.layerRisk(DS, sp, US), Ec = DS.SL(US);
        const A = T.transformDist(T.normal(m1, s1), { a0: 0, layers: [{ a: 1, U: U1 }] }).disc(), B = T.transformDist(T.normal(m2, s2), { a0: 0, layers: [{ a: 1, U: U2 }] }).disc();
        const rA = T.layerRisk(T.normal(m1, s1), sp, U1), rB = T.layerRisk(T.normal(m2, s2), sp, U2);
        const N = 60000, hh = (A.max + B.max) / N, bin = Dd => { const z = new Float64Array(N + 2); for (let i = 0; i < Dd.n; i++) z[Math.min(N + 1, Math.round(Dd.xs[i] / hh))] += Dd.ps[i]; return z; };
        const a = bin(A), bb = bin(B), ia = [], ib = []; for (let i = 0; i < a.length; i++) { if (a[i] > 0) ia.push(i); if (bb[i] > 0) ib.push(i); }
        const g = new Float64Array(N + 2); for (const i of ia) for (const j of ib) { const k = i + j; if (k <= N + 1) g[k] += a[i] * bb[j]; }
        const xs = [], ps = []; for (let k = 0; k < g.length; k++) if (g[k] > 0) { xs.push(k * hh); ps.push(g[k]); }
        const SD = T.makeDisc(xs, ps), rd = T.risk(SD, sp), Ed = A.mean + B.mean;
        const RN = x => rn(sp, x);
        R.key('dsRc', rc).key('dsRd', rd).key('dsRA', rA).key('dsRB', rB);
        R.tile(RN('−(y + ỹ − ' + f(US) + ')<sup>+</sup>'), rc, { main: true }).tile(RN('−((y − U₁)<sup>+</sup> + (ỹ − U₂)<sup>+</sup>)'), rd, { main: true });
        R.sec('Dos carteras: stop-loss global').ans('Distribución de la cartera conjunta.', `La segunda cartera es también normal por el TCL:` +
          eq(`𝔼(ỹ) = ${rows2.map(r => `${f(r.n)}·${f(r.E)}`).join(' + ')} = ${vv(m2)}; &nbsp; σ²(ỹ) = ${rows2.map(r => `${f(r.n)}·${f(r.s)}²`).join(' + ')} = ${f(v2)} ⇒ σ(ỹ) = ${vv(s2)}`) +
          `Como y e ỹ son independientes, y + ỹ es normal con media la suma de las medias y varianza la suma de las varianzas:` +
          eq(`𝔼(y + ỹ) = ${f(m1)} + ${f(m2)} = ${vv(mS)}; &nbsp; σ²(y + ỹ) = ${f(s1 * s1)} + ${f(v2)} = ${f(sS * sS)} ⇒ σ = ${vv(sS)}`))
          .ans('Riesgo del stop-loss global.', `${Math.abs(US - mS) < 1e-6 * mS ? `La prioridad ${f(US)} es la media de y + ỹ, así que (y + ỹ − ${f(US)})<sup>+</sup> = σ·Z<sup>+</sup> con Z ∼ N(0,1) y, por homogeneidad,` + eq(`${RN('−(y + ỹ − ' + f(US) + ')<sup>+</sup>')} = σ·${RN('−Z<sup>+</sup>')} = ${f(sS)} × ${f(rc / sS, 8)} = ${vv(rc)}`) : eq(`${RN('−(y + ỹ − ' + f(US) + ')<sup>+</sup>')} = ${vv(rc)}`)}(su esperanza es ${f(Ec)}).`);
        R.sec('Dos carteras: stop-loss por separado').ans('Riesgo de la suma de los dos stop-loss.', `Ahora el riesgo es z = (y − ${f(U1)})<sup>+</sup> + (ỹ − ${f(U2)})<sup>+</sup>. Cada sumando, por separado, tiene${Math.abs(U1 - m1) < 1e-6 * m1 && Math.abs(U2 - m2) < 1e-6 * m2 ? ' (las prioridades son las medias, así que cada uno es σᵢ·Z<sup>+</sup>)' : ''}` +
          eq(`${RN('−(y − ' + f(U1) + ')<sup>+</sup>')} = ${vv(rA)}; &nbsp; ${RN('−(ỹ − ' + f(U2) + ')<sup>+</sup>')} = ${vv(rB)}`) +
          `pero los dos sumandos son <b>independientes, no comonótonos</b>, así que el riesgo de la suma no es la suma de los riesgos. Hay que obtener la distribución de z (convolución de las dos distribuciones, cada una con un átomo en 0: IP(y ≤ ${f(U1)}) = ${f(T.Phi((U1 - m1) / s1))} e IP(ỹ ≤ ${f(U2)}) = ${f(T.Phi((U2 - m2) / s2))}; o por simulación) y aplicarle la medida:` +
          eq(`𝔼(z) = ${f(A.mean)} + ${f(B.mean)} = ${vv(Ed)}; &nbsp; ${RN('−z')} = ${vv(rd)}`) + `(integral numérica sobre la distribución convolucionada).`)
          .ans('¿Se pueden comparar?', `Sí. Para cualesquiera u, v, (u + v)<sup>+</sup> ≤ u<sup>+</sup> + v<sup>+</sup>, así que con u = y − ${f(U1)} y v = ỹ − ${f(U2)}:` +
          eq(`(y + ỹ − ${f(US)})<sup>+</sup> ≤ (y − ${f(U1)})<sup>+</sup> + (ỹ − ${f(U2)})<sup>+</sup> &nbsp; en todos los casos`) +
          `y como ${rn(sp).replace('(−y)', '')} es monótona (un riesgo mayor en todos los escenarios tiene mayor riesgo), el del apartado c) es menor o igual. Por otra parte, la medida es subaditiva, lo que da una cota superior:` +
          eq(`${f(rc)} = ${RN('−(y + ỹ − ' + f(US) + ')<sup>+</sup>')} ≤ ${RN('−z')} = ${f(rd)} ≤ ${f(rA)} + ${f(rB)} = ${f(rA + rB)}`) +
          `Intuición: con un único stop-loss sobre la cartera conjunta, los años en que una cartera va mal y la otra bien se compensan y no se cede nada; con dos stop-loss separados, la reaseguradora paga cada exceso aunque la otra cartera esté por debajo de su media. Por eso el riesgo cedido es mayor con dos contratos (${f(rd)} frente a ${f(rc)}), y menor que la suma de los dos riesgos por separado porque los sumandos son independientes y diversifican.`);
      }
      if (R.__solo) {
        res.forEach((x, i) => { const sf = res.length > 1 ? String(i + 1) : ''; R.tile(`𝔼(y<sub>c</sub>)${sf ? ' ' + sf : ''}`, x.Eyc).tile(rn(sp, '−y<sub>c</sub>') + (sf ? ' ' + sf : ''), x.rhoc, { main: true }); R.key('Eyc' + sf, x.Eyc).key('rhoc' + sf, x.rhoc); });
        return R;
      }
      if (res.length === 1) {
        const x = res[0];
        R.tile('𝔼(y<sub>c</sub>)', x.Eyc).tile(rn(sp, '−y<sub>c</sub>'), x.rhoc).tile('Prima del reaseguro Π<sub>r</sub>', x.Pr).tile(rn(sp, '−y<sub>r</sub>') + ' (retenido)', x.rhor)
          .tile('Prima de la cartera', x.prima, { main: true }).tile('Sin reaseguro', rhoY - R0).tile('Recargo de seguridad máx.', x.segMax, { main: true }).tile('Recargo por riesgo máx. (k₁ = 0)', x.rMax0);
      } else {
        R.tile(rn(sp) + ' sin reaseguro', rhoY);
        const best = res.reduce((b, x, i) => x.prima < res[b].prima ? i : b, 0);
        R.tile('Tratado más eficiente para la cedente', `Nº ${best + 1}`, { main: true, hint: 'el que da la prima de cartera más baja' });
      }
      // Apreciación final: reasegurar o no (corta, para cerrar el ejercicio)
      {
        const P0 = rhoY - R0, pc = x => (Math.abs(x) * 100).toFixed(1).replace('.', ',') + ' %';
        const info = res.map((x, i) => ({ i, x, ah: P0 - x.prima, ef: x.Eyc > 0 ? (P0 - x.prima) / x.Eyc : 0 }));
        const best = info.reduce((b, z) => z.x.prima < b.x.prima ? z : b), worst = info.reduce((b, z) => z.x.prima > b.x.prima ? z : b);
        const effB = info.reduce((b, z) => z.ef > b.ef ? z : b);
        const kind = x => { const t = x.lab; return /\(y − [^)]*\)/.test(t) ? (/\d,?\d*y(?![^<]*\))/.test(t.replace(/\(y − [^)]*\)<sup>\+<\/sup>/g, '')) ? 'mixto' : 'stop-loss') : 'cuota-parte'; };
        R.sec((R.__secPre || '') + 'Apreciación');
        if (res.length === 1) {
          const z = info[0];
          R.ans('¿Reasegurar o no?', z.ah > 0
            ? `<b>Conviene reasegurar.</b> La prima de la cartera baja de ${f(P0)} a ${vv(z.x.prima)} (un ${pc(z.ah / P0)} menos), porque la reaseguradora cobra Π<sub>r</sub> = ${f(z.x.Pr)}, menos que el riesgo que asume, ${rn(sp, '−y<sub>c</sub>')} = ${f(z.x.rhoc)}.`
            : `<b>No conviene reasegurar.</b> La prima de la cartera sube de ${f(P0)} a ${vv(z.x.prima)} (un ${pc(z.ah / P0)} más), porque la reaseguradora cobra Π<sub>r</sub> = ${f(z.x.Pr)}, más que el riesgo que asume, ${rn(sp, '−y<sub>c</sub>')} = ${f(z.x.rhoc)}.`);
        } else {
          R.ans('¿Reasegurar o no? ¿Con qué tratado?', `Sin reaseguro la prima de la cartera es ${f(P0)}. Con cada tratado:<br>` +
            info.map(z => `• Tratado ${z.i + 1} (${kind(z.x)}): prima ${f(z.x.prima)}, ${z.ah >= 0 ? 'ahorro' : 'sobrecoste'} de ${f(Math.abs(z.ah))} (${pc(z.ah / P0)}), cediendo ${f(z.x.Eyc)} de coste esperado ⇒ ${f(z.ef, 4)} de ahorro por euro cedido`).join('<br>') + '<br>' +
            `<b>Apreciación:</b> ${info.every(z => z.ah > 0) ? 'reasegurar conviene con cualquiera de los tratados.' : info.some(z => z.ah > 0) ? 'reasegurar solo conviene con algunos tratados.' : 'ningún tratado compensa: es mejor no reasegurar.'} ` +
            `La prima más baja la da el tratado ${best.i + 1} (${kind(best.x)}); ${effB.i === best.i ? 'además es el más eficiente por euro cedido.' : `pero el más eficiente por euro cedido es el ${effB.i + 1} (${kind(effB.x)}), que consigue el ${pc(effB.ah / best.ah)} de esa rebaja cediendo solo ${f(effB.x.Eyc)} frente a ${f(best.x.Eyc)}.`} ` +
            `${worst.i !== best.i ? `El peor es el ${worst.i + 1} (${kind(worst.x)}).` : ''} El reaseguro no proporcional protege la cola, que es lo que penaliza la medida de riesgo; la parte proporcional solo compensa si la reaseguradora cobra poco recargo.`);
          R.key('bestT', best.i + 1).key('effT', effB.i + 1);
        }
      }
      if (res.length === 1) R.tile('IP(pérdida de la reaseguradora)', R.__plr[0]);
      (R.__plr || []).forEach((x, i) => R.key('plr' + (res.length > 1 ? String(i + 1) : ''), x));
      if (o.inline && res.length === 1) { const x = res[0]; R.key('primaRe', x.prima).key('PR', x.Pr).key('k1Re', x.segMax).key('k2Re', x.rMax0).key('k2m1Re', x.rMax1).key('rho', rhoY); }
      res.forEach((x, i) => { const s = res.length > 1 ? String(i + 1) : ''; R.key('Eyc' + s, x.Eyc).key('rhoc' + s, x.rhoc).key('Pr' + s, x.Pr).key('prima' + s, x.prima).key('rhor' + s, x.rhor).key('seg' + s, x.segMax).key('r0' + s, x.rMax0).key('r1' + s, x.rMax1); });
      R.table('Comparación', ['Tratado', '𝔼(y<sub>c</sub>)', rn(sp, '−y<sub>c</sub>'), 'Π<sub>r</sub>', 'Prima de la cartera', 'Ahorro frente a no reasegurar'],
        [['Sin reaseguro', 0, 0, 0, rhoY - R0, 0], ...res.map((x, i) => [`${i + 1}. ${x.lab}${x.como ? '' : ' ⚠'}`, x.Eyc, x.rhoc, x.Pr, x.prima, rhoY - R0 - x.prima])],
        { top: true, hl: i => { if (i === 0) return false; const mn = Math.min(...res.map(x => x.prima)); return Math.abs(res[i - 1].prima - mn) < 1e-9; } });
      if (src.normal) R.note('Las capas (y − U)⁺ de una normal se calculan con fórmulas cerradas (y para medidas espectrales con integración numérica); el examen a veces las simula, de ahí pequeñas diferencias.');
      return R;
  };
  P.T5EX = [
      { id: 'p18', label: 'Propuesto 18 · log-normal (1000; 300), stop-loss U = 1000, k₁ = 8 %, k₂ = 10 % con VaR 95 %', values: { y_src: 'cont', y_c_fam: 'lognormal', y_c_lognormal_mode: 'mom', y_c_lognormal_mom_E: '1000', y_c_lognormal_mom_sd: '300', m_rho: 'VaR', m_lvl: '95', R0: '0', trs: [{ e: '(y - 1000)+', t: 'c' }], k1: '0,08', k2: '0,1' } },
      { id: 'p16', label: 'Propuesto 16 · y_r por tramos (0,8 / 0,4 / 0,7 en 40.000 y 60.000), SW₃, k₁ = k₂ = 8 %, cartera del 15', values: { apAdit: true, y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '500', E: '80', s: '900' }, { n: '2000', E: '150', s: '1200' }, { n: '600', E: '100', s: '600' }], m_rho: 'SW', m_a: '3', R0: '0', trs: [{ e: 'tramos: 0:0,2; 40.000:0,6; 60.000:0,3', t: 'c' }], k1: '0,08', k2: '0,08' } },
      { id: 'e15-5', label: 'Enero 2015 · Ej. 5 · tramos 0,1 / 0,5 / 0,6, y ∼ N(1800; 600), Π = 1,1𝔼 + 0,05VaR70', values: { apAdit: true, apPerd: true, y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '1800', y_c_normal_p_s: '600', m_rho: 'VaR', m_lvl: '70', R0: '0', trs: [{ e: 'tramos: 0:0,1; 1000:0,5; 2000:0,6', t: 'c' }], k1: '0,1', k2: '0,05' } },
      { id: 'e14-5', label: 'Enero 2014 · Ej. 5 · tramos 0,2 / 0,3 / 0,4, y ∼ N(1500; 500), Π = 1,1𝔼 + 0,1VaR70', values: { apAdit: true, apPerd: true, y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '1500', y_c_normal_p_s: '500', m_rho: 'VaR', m_lvl: '70', R0: '0', trs: [{ e: 'tramos: 0:0,2; 1000:0,3; 2000:0,4', t: 'c' }], k1: '0,1', k2: '0,1' } },
      { id: 'e16-2cd', label: 'Enero 2016 · Ej. 2c-d · 0,7y − 0,2(y − 2.000.000)+, SW₁, k₁ = k₂ = 2 %', values: { apPerd: true, apRec: true, y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2000', E: '100', s: '900' }, { n: '3000', E: '150', s: '1200' }, { n: '4000', E: '100', s: '800' }, { n: '3000', E: '150', s: '1200' }, { n: '2000', E: '200', s: '1400' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,7y − 0,2(y − 2.000.000)+', t: 'c' }], k1: '0,02', k2: '0,02' } },
      { id: 'e15-3b', label: 'Enero 2015 · Ej. 3b · cuota-parte con retención del 80 %, SW₁, k₁ = 4 %, k₂ = 2 %', values: { apPerd: true, apRec: true, y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '800' }, { n: '2000', E: '100', s: '700' }, { n: '3000', E: '150', s: '1000' }, { n: '4000', E: '100', s: '600' }, { n: '5000', E: '250', s: '1100' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,2y', t: 'c' }], k1: '0,04', k2: '0,02' } },
      { id: 'e14-2d', label: 'Enero 2014 · Ej. 2d · cuota-parte con retención del 80 %, CVaR 70 %, k₁ = k₂ = 2 %', values: { apPerd: true, apRec: true, y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2000', E: '100', s: '900' }, { n: '3000', E: '150', s: '1200' }, { n: '2000', E: '100', s: '800' }, { n: '1000', E: '150', s: '1200' }, { n: '1000', E: '200', s: '1400' }], m_rho: 'CVaR', m_lvl: '70', R0: '0', trs: [{ e: '0,2y', t: 'c' }], k1: '0,02', k2: '0,02' } },
      { id: 'e22-2b', label: 'Enero 2022 · Ej. 2b · stop-loss (y − 1.550.000)+, CVaR 99 %, k₁ = k₂ = 1 %', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '3000' }], m_rho: 'CVaR', m_lvl: '99', R0: '0', trs: [{ e: '(y − 1.550.000)+', t: 'c' }], k1: '0,01', k2: '0,01' } },
      { id: 'e20-2bc', label: 'Enero 2020 · Ej. 2b-c · 0,1y + 0,5(y − 1.700.000)+, SW₁, k₂ = 4 %', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '3000' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,1y + 0,5(y − 1.700.000)+', t: 'c' }], k1: '0', k2: '0,04' },
        expect: [{ k: 'rhoY', l: 'SW<sub>1</sub>(−y)', v: 1883369.11, src: 'con SW₁(N(0,1)) simulada' }, { k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 169032.2937, src: 'Monte Carlo' }, { k: 'rhoc', l: 'SW<sub>1</sub>(−y<sub>c</sub>)', v: 285271.2768 }, { k: 'Pr', l: 'Π(y<sub>c</sub>)', v: 180443.1448 }, { k: 'prima', l: 'Nueva prima', v: 1778540.978 }, { k: 'seg', l: 'k₁ máximo', v: 0.147445792 }, { k: 'r0', l: 'k₂ máximo', v: 0.121346887 }] },
      { id: 'e19-2b', label: 'Enero 2019 · Ej. 2b · 0,5(y − 1.600.000)+, CVaR 95 %, k₂ = 4 %', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '3000' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', trs: [{ e: '0,5(y − 1.600.000)+', t: 'c' }], k1: '0', k2: '0,04' },
        expect: [{ k: 'rhoY', l: 'CVaR<sub>95%</sub>(−y)', v: 1979154.3, src: 'con 2,064381357 simulado' }, { k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 30014.95928 }, { k: 'rhoc', l: 'CVaR<sub>95%</sub>(−y<sub>c</sub>)', v: 189362.618 }, { k: 'Pr', l: 'Precio del reaseguro', v: 37589.464 }, { k: 'prima', l: 'Prima de la cartera', v: 1827381.146 }, { k: 'r0', l: 'k₂ (k₁ = 0)', v: 0.140151349 }, { k: 'seg', l: 'k₁ (k₂ = 0)', v: 0.178955578 }] },
      { id: 'e18-2b', label: 'Enero 2018 · Ej. 2b · 0,7y − 0,4(y − 1,6M)+ − 0,3(y − 1,9M)+, SW₂, k₂ = 10 %', values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '950' }, { n: '4000', E: '150', s: '1800' }, { n: '3000', E: '200', s: '2000' }], m_rho: 'SW', m_a: '2', R0: '0', trs: [{ e: '0,7y − 0,4(y − 1.600.000)+ − 0,3(y − 1.900.000)+', t: 'c' }], k1: '0', k2: '0,1' },
        expect: [{ k: 'rhoY', l: 'SW<sub>2</sub>(−y)', v: 1960647.987, src: 'macro' }, { k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 1067152.45 }, { k: 'rhoc', l: 'SW<sub>2</sub>(−y<sub>c</sub>)', v: 1217804.614 }, { k: 'Pr', l: 'Precio del reaseguro', v: 1188932.911 }, { k: 'r0', l: 'k₂ (k₁ = 0)', v: 0.194719443 }, { k: 'seg', l: 'k₁ (k₂ = 0)', v: 0.24630728 }] },
      { id: 'e17-2b', label: 'Enero 2017 · Ej. 2b · 0,7y − 0,4(y − 9.000.000)+, SW₁, k₂ = 90 %', values: { y_src: 'cartera', y_cart: [{ n: '10000', E: '100', s: '1000' }, { n: '2500', E: '100', s: '900' }, { n: '10000', E: '150', s: '1200' }, { n: '4000', E: '150', s: '1100' }, { n: '30000', E: '200', s: '1400' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,7y − 0,4(y − 9.000.000)+', t: 'c' }], k1: '0', k2: '0,9' } },
      {
        id: 'e26-1', label: 'Enero 2026 · Ej. 1b-c · y_r = 0,9y − 0,5(y − 1.700.000)+, CVaR 95 %, PPVE 10 %',
        values: { y_src: 'cartera', y_cart: [{ n: '4000', E: '100', s: '1000' }, { n: '5000', E: '80', s: '900' }, { n: '2000', E: '150', s: '1200' }, { n: '6000', E: '100', s: '600' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', trs: [{ e: '0,9y − 0,5(y − 1.700.000)+', t: 'r' }], k1: '0,1', k2: '0' },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 192821.7999, src: 'fórmula cerrada' }, { k: 'rhoc', l: 'CVaR<sub>95%</sub>(−y<sub>c</sub>)', v: 311598.8868 }, { k: 'Pr', l: 'Π<sub>r</sub>', v: 212103.9799 }, { k: 'prima', l: 'Prima de la cartera', v: 1836503.238 }, { k: 'seg', l: 'Recargo de seguridad máx.', v: 0.080296022 }, { k: 'r1', l: 'Recargo por riesgo máx. (k₁ = −1)', v: 0.948607953 }, { k: 'r0', l: 'Recargo por riesgo (k₁ = 0)', v: 0.070507938 }]
      },
      {
        id: 'e25-2b', label: 'Enero 2025 · Ej. 2b · tramos 0,2 / 0,6 desde 425.000, CVaR 90 %, PPVE 10 %',
        values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '500', E: '80', s: '900' }, { n: '2000', E: '150', s: '1200' }, { n: '600', E: '100', s: '600' }], m_rho: 'CVaR', m_lvl: '90', R0: '0', trs: [{ e: 'tramos: 0:0,2; 425.000:0,6', t: 'c' }], k1: '0,1', k2: '0' },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 131517.5318, src: 'Monte Carlo, 10.000 sim.' }, { k: 'rhoc', l: 'CVaR<sub>90%</sub>(−y<sub>c</sub>)', v: 200297.6517, src: 'Monte Carlo' }, { k: 'prima', l: 'Prima de la cartera', v: 562142.4297 }, { k: 'seg', l: 'Recargo de seguridad máx.', v: 0.124284859 }, { k: 'r0', l: 'Recargo por riesgo máx. (k₁ = 0)', v: 0.100591401 }]
      },
      {
        id: 'e24-2b', label: 'Enero 2024 · Ej. 2b · 0,8y − 0,7(y − 2.450.000)+, SDPT₁, k₁ = k₂ = 1 %',
        values: { y_src: 'cartera', y_cart: [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }], m_rho: 'SDPT', m_a: '1', R0: '0', trs: [{ e: '0,8y − 0,7(y − 2.450.000)+', t: 'c' }], k1: '0,01', k2: '0,01' },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 1897908.579, src: 'Monte Carlo' }, { k: 'rhoc', l: 'SDPT<sub>1</sub>(−y<sub>c</sub>)', v: 1969925.897, src: 'Monte Carlo' }, { k: 'Pr', l: 'Π<sub>r</sub>', v: 1936586.924 }, { k: 'prima', l: 'Coste global tras reaseguro', v: 2617263.518 }, { k: 'seg', l: 'Recargo de seguridad máx.', v: 0.068270823 }, { k: 'r0', l: 'Recargo por riesgo máx.', v: 0.063103962 }]
      },
      {
        id: 'e24-2d', label: 'Enero 2024 · Ej. 2c-d · stop-loss global (y + ỹ − 3.950.000)⁺ frente a (y − 2.450.000)⁺ + (ỹ − 1.500.000)⁺, SDPT₁',
        values: { y_src: 'cartera', y_cart: [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }], m_rho: 'SDPT', m_a: '1', R0: '0', trs: [{ e: '(y − 2.450.000)+', t: 'c' }], soloR: true, dsOn: true, ds_cart: [{ n: '2.000', E: '250', s: '1.000' }, { n: '4.000', E: '250', s: '2.000' }], dsU1: '2.450.000', dsU2: '1.500.000' },
        expect: [{ k: 'dsRc', l: 'SDPT₁ del stop-loss global', v: 251192.3656 }]
      },
      {
        id: 'e24-2c', label: 'Enero 2024 · Ej. 2c · SDPT₁(−(y + ỹ − 3.950.000)+) con las dos carteras',
        values: { y_src: 'cartera', y_cart: [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }, { n: '2.000', E: '250', s: '1.000' }, { n: '4.000', E: '250', s: '2.000' }], m_rho: 'SDPT', m_a: '1', R0: '0', trs: [{ e: '(y − 3.950.000)+', t: 'c' }], k1: '0', k2: '0', soloR: true }
      },
      {
        id: 'e23-2b', label: 'Enero 2023 · Ej. 2b · compara 0,3y, (y − 1.600.000)+ y el mixto, SW₁',
        values: { y_src: 'cartera', y_cart: [{ n: '2000', E: '150', s: '1000' }, { n: '5000', E: '150', s: '2000' }, { n: '3000', E: '200', s: '3000' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,3y', t: 'c' }, { e: '(y − 1.600.000)+', t: 'c' }, { e: '0,3y + 0,7(y − 1.600.000)+', t: 'c' }], k1: '0,01', k2: '0,01' },
        expect: [{ k: 'rhoc2', l: 'SW<sub>1</sub> cedida (stop-loss)', v: 398968.4237, src: 'Monte Carlo (Ej_2b_StopLoss0)' }],
        note: 'La solución oficial (apartado c) concluye que el stop-loss puro es el más eficiente y que añadir cuota-parte empeora a la cedente. Con valores exactos y estos recargos (k₁ = k₂ = 1 %), el mixto sale ligeramente mejor (1.709.463 frente a 1.719.298), porque la propia cuota-parte ya abarata la prima: la reaseguradora cobra 1,01𝔼 + 0,01·SW₁, menos que la SW₁ cedida. Si en el examen te piden comentar, explica este efecto y cita las cifras que uses.'
      },
      {
        id: 'j25-2b', label: 'Junio 2025 · Ej. 2b · stop-loss (y − 500.000)+, SW₁, PPVE 10 %',
        values: { y_src: 'cartera', y_cart: [{ n: '1000', E: '100', s: '1000' }, { n: '500', E: '80', s: '900' }, { n: '2000', E: '150', s: '1200' }, { n: '600', E: '100', s: '600' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '(y − 500.000)+', t: 'c' }], k1: '0,1', k2: '0' },
        expect: [{ k: 'rhoY', l: 'SW<sub>1</sub>(−y) = prima sin reaseguro', v: 607586.1392, src: 'con SW₁(N(0,1)) simulada' }, { k: 'rhoc', l: 'SW<sub>1</sub>(−y<sub>c</sub>)', v: 106253.6199, src: 'Monte Carlo' }, { k: 'prima', l: 'Prima de la cartera', v: 530781.3035 }]
      },
      {
        id: 'j23-2c', label: 'Junio 2023 · Ej. 2c · capa (y − 950.000)+ − (y − 1.150.000)+, CVaR 94 %, 1,02𝔼',
        values: { y_src: 'cont', y_c_fam: 'normal', y_c_normal_p_m: '1.100.000', y_c_normal_p_s: '21.621,74831', m_rho: 'CVaR', m_lvl: '94', R0: '0', trs: [{ e: '(y − 950.000)+ − (y − 1.150.000)+', t: 'c' }], k1: '0,02', k2: '0' },
        expect: [{ k: 'rhoY', l: 'CVaR<sub>94%</sub>(−y)', v: 1142927.457 }, { k: 'rhor', l: 'Riesgo retenido', v: 951388.4048, src: 'capas simuladas' }, { k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 149698.3965, src: 'simulado' }, { k: 'Pr', l: 'Prima del reaseguro 1,02𝔼(y<sub>c</sub>)', v: 1.02 * 149698.3965, src: 'corregida' }, { k: 'prima', l: 'Prima del seguro directo', v: 951388.4048 + 1.02 * 149698.3965, src: 'corregida' }],
        note: '<b>Errata en la solución oficial:</b> escribe «1,02 × (149.764,5943 − 66,19781827) = 149.698,3965», pero ese producto vale 152.692,36 (olvida el 1,02); por eso su prima del seguro directo (1.101.086,80) es menor de lo debido: con el 1,02 sale 1.104.080,76. Además 𝔼((y − 950.000)<sup>+</sup>) es exactamente 150.000 (la solución lo simula: 149.764,59).'
      },
      {
        id: 'j24-2c', label: 'Junio 2024 · Ej. 2c · 0,9y − 0,6(y − 2.450.000)+, SW₁',
        values: { y_src: 'cartera', y_cart: [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }], m_rho: 'SW', m_a: '1', R0: '0', trs: [{ e: '0,9y − 0,6(y − 2.450.000)+', t: 'c' }], k1: '0', k2: '0' },
        note: 'El enunciado deja el precio π de la reaseguradora como incógnita: con k₁ = k₂ = 0 obtienes 𝔼(y<sub>c</sub>) y SW₁(−y<sub>c</sub>); la prima de la cartera es SW₁(−y) + π − SW₁(−y<sub>c</sub>).'
      }
    ];

  /* ═════════ Reaseguro óptimo (se usa desde «Recargos») ═════════
     o = { src (normal: D, m, s), sp, spR, own, rhoY, R0, k1, k2 (recargos de la reaseguradora), cp, U1, U2, n, inline, c } */
  P.reaOptimo = function (R, o) {
      const { src, sp, R0, k1, k2, cp, own } = o, D = src.D, spR = own ? o.spR : sp, rhoY = o.rhoY;
      const sec = x => R.sec(o.inline ? 'Reaseguro óptimo · ' + x : x);
      if (o.inline) sec(cp ? 'retención r' : 'prioridad U');
      let U1 = o.U1, U2 = o.U2; const n = cp ? 11 : Math.max(3, Math.min(400, Math.round(o.n || 41)));
      if (U1 === null) U1 = Math.max(0, D.mean - 3 * D.sd);
      if (U2 === null) U2 = D.VaR(0.001);
      const pts = [], kk = [];
      for (let i = 0; i < n; i++) {
        const U = cp ? 1 - i / (n - 1) : U1 + (U2 - U1) * i / (n - 1);
        const C = cp ? T.transformDist(D, { a0: 1 - U, layers: [] }) : T.transformDist(D, { a0: 0, layers: [{ a: 1, U }] });
        const E = C.mean, rc = T.risk(C, sp), rR = own ? T.risk(C, spR) : rc, Pr = (1 + k1) * E + k2 * rR, prima = rhoY - R0 + Pr - rc;
        pts.push(own ? [U, E, rc, rR, Pr, prima] : [U, E, rc, Pr, prima]);
        kk.push({ k1: prima / D.mean - 1, k2: (prima - D.mean) / rhoY });
      }
      const PI = own ? 5 : 4;
      const bi = pts.reduce((b, p, i) => p[PI] < pts[b][PI] - 1e-9 * Math.abs(pts[b][PI]) ? i : b, 0);
      R.tile('U óptima (en la rejilla)', pts[bi][0], { main: true }).tile('Prima mínima de la cartera', pts[bi][PI], { main: true }).tile('Prima sin reaseguro', rhoY - R0);
      R.key('Uopt', pts[bi][0]).key('pmin', pts[bi][PI]);
      R.uses('rea58', MK(sp.type), 'prima71'); if (src.normal) R.uses('slN');
      const Uo = pts[bi][0], Co = T.transformDist(D, { a0: 0, layers: [{ a: 1, U: Uo }] }), Eo = pts[bi][1], ro = pts[bi][2], rRo = own ? pts[bi][3] : pts[bi][2], Pro = pts[bi][PI - 1];
      if (cp) {
        const r = pts[bi][0], last = pts.length - 1;
        R.tile('Retención r óptima', r, { main: true }).tile('Prima mínima de la cartera', pts[bi][PI], { main: true });
        R.key('ropt', r).key('pmin', pts[bi][PI]);
        const rY = rhoY, rRY = own ? T.risk(D, spR) : rhoY, slope = (1 + k1) * D.mean + k2 * rRY - rY;
        R.ans('Planteamiento.', `${o.inline ? '' : src.ex}Con un cuota-parte de retención r la cedente se queda y<sub>r</sub> = r·y y cede y<sub>c</sub> = (1 − r)·y. Como las medidas son homogéneas, todo es proporcional a (1 − r):` +
          eq(`𝔼(y<sub>c</sub>) = (1 − r)·${f(D.mean)}, &nbsp; ${rn(sp, '−y<sub>c</sub>')} = (1 − r)·${f(rY)}${own ? `, &nbsp; ${rn(spR, '−y<sub>c</sub>')} = (1 − r)·${f(rRY)}` : ''}`) +
          eq(`Π<sub>r</sub> = (1 + k₁ʳ)𝔼(y<sub>c</sub>) + k₂ʳ${rn(spR, '−y<sub>c</sub>')} = (1 − r)·(${f(1 + k1)} × ${f(D.mean)} + ${f(k2)} × ${f(rRY)}) = (1 − r)·${f((1 + k1) * D.mean + k2 * rRY)}`) +
          `La prima de la cartera es lo que la cedente necesita para su propio riesgo más el precio del reaseguro:` +
          eq(`Π(r) = r·${sp.type === 'WCVaR' ? '(' + rn(sp) + ')' : rn(sp)} − R₀ + Π<sub>r</sub> = ${f(rY - R0)} + (1 − r)·(${f((1 + k1) * D.mean + k2 * rRY)} − ${f(rY)}) = ${f(rY - R0)} ${slope < 0 ? '−' : '+'} ${f(Math.abs(slope))}·(1 − r)`));
        sec('Recargos según la retención').ans('Recargos en función de r.', `Con la prima Π(r) de la cartera, los recargos extremos son k₁,máx = Π(r)/𝔼(y) − 1 y k₂,máx = (Π(r) − 𝔼(y))/${sp.type === 'WCVaR' ? '(' + rn(sp) + ')' : rn(sp)}:` +
          eq(pts.filter((_, i) => i % 2 === 0 || i === bi).map((p, j) => { const i = pts.indexOf(p); return `r = ${f(p[0])}: Π = ${f(p[PI])}, k₁,máx = ${f(kk[i].k1)}, k₂,máx = ${f(kk[i].k2)}, k₂(k₁ = −1) = ${f(p[PI] / rhoY)}`; }).join('<br>')) +
          `Al ceder más (r menor) los recargos ${slope < 0 ? 'bajan' : 'suben'}, porque cada euro cedido cuesta ${f((1 + k1) * D.mean + k2 * rRY)}/${f(rY)} = ${f(((1 + k1) * D.mean + k2 * rRY) / rY)} euros de riesgo ahorrado.`);
        sec('Retención óptima').ans('Retención óptima.', `Π(r) es lineal en r, así que el óptimo está en un extremo: ${slope < 0 ? `como el reaseguro es más barato que el riesgo que elimina (${f((1 + k1) * D.mean + k2 * rRY)} < ${f(rY)}), a la cedente le conviene ceder todo, r* = 0 (en la práctica, la menor retención que permita la normativa o el contrato)` : slope > 0 ? `como el reaseguro cuesta más que el riesgo que elimina (${f((1 + k1) * D.mean + k2 * rRY)} > ${f(rY)}), no conviene ceder nada: r* = 1 (sin reaseguro)` : 'el reaseguro cuesta exactamente lo que ahorra: cualquier r da la misma prima'}. ${own ? 'Ojo: la reaseguradora mide el riesgo con su propia medida, por eso su precio no tiene por qué coincidir con el ahorro de la cedente.' : ''} Un stop-loss, en cambio, no es lineal y suele tener un óptimo interior (barrido de U en este mismo apartado).`);
        if (o.inline) R.key('k1Opt', kk[bi].k1).key('k2Opt', kk[bi].k2);
        R.table('Barrido de la retención r', ['r', '𝔼(y<sub>c</sub>)', rn(sp, '−y<sub>c</sub>'), ...(own ? [rn(spR, '−y<sub>c</sub>')] : []), 'Π<sub>r</sub>', 'Prima de la cartera'], pts, { hl: i => i === bi });
        return R;
      }
      R.ans('Planteamiento.', `${o.inline ? '' : src.ex}${src.normal && !o.inline ? `Para la normal estándar, ${P.std01Explain(sp)}, así que ${rn(sp)} = m + s·ρ(−ỹ) = ${f(src.m)} + ${f(src.s)} × ${f(T.rhoStd(sp))} = ${f(rhoY)}. ` : ''}Sin reaseguro la prima de la cartera es ${rn(sp)} − R₀ = ${vv(rhoY - R0)}. Con un stop-loss de prioridad U la cedente cede y<sub>c</sub> = (y − U)<sup>+</sup> y la prima de la cartera pasa a ser` + eq(`Π(U) = ${rn(sp)} − R₀ + Π<sub>r</sub>(U) − ${rn(sp, '−(y − U)<sup>+</sup>')}, &nbsp; Π<sub>r</sub>(U) = (1 + k₁ʳ)𝔼((y − U)<sup>+</sup>) + k₂ʳ${rn(sp, '−(y − U)<sup>+</sup>')}`) +
        `Desde el punto de vista de la cedente, la U óptima es la que hace mínima Π(U). El procedimiento es calcular, para una prioridad U concreta, 𝔼((y − U)<sup>+</sup>), el riesgo cedido, el precio del reaseguro y la prima de la cartera, y repetirlo para una gama amplia de valores de U (aquí ${n} valores entre ${f(U1)} y ${f(U2)}).`);
      // Afinado: búsqueda de sección áurea entre los vecinos del mínimo de la rejilla
      const primaAt = U => { const C = T.transformDist(D, { a0: 0, layers: [{ a: 1, U }] }), E = C.mean, rc = T.risk(C, sp), rR = own ? T.risk(C, spR) : rc; return rhoY - R0 + (1 + k1) * E + k2 * rR - rc; };
      let lo = pts[Math.max(0, bi - 1)][0], hi = pts[Math.min(n - 1, bi + 1)][0];
      const gr = (Math.sqrt(5) - 1) / 2;
      for (let it = 0; it < 60 && hi - lo > 1e-9 * Math.max(1, Math.abs(hi)); it++) { const c1 = hi - gr * (hi - lo), c2 = lo + gr * (hi - lo); if (primaAt(c1) <= primaAt(c2)) hi = c2; else lo = c1; }
      const Us = (lo + hi) / 2, Ps = primaAt(Us), Cs = T.transformDist(D, { a0: 0, layers: [{ a: 1, U: Us }] }), Es = Cs.mean, rs = T.risk(Cs, sp), rRs = own ? T.risk(Cs, spR) : rs, Prs = (1 + k1) * Es + k2 * rRs;
      R.key('Uopt', Us).key('pmin', Ps);
      R.tiles = R.tiles.filter(t => !/U óptima|Prima mínima/.test(t.l)); R.tile('U* óptima', Us, { main: true }).tile('Prima mínima de la cartera', Ps, { main: true });
      const cv = !own && sp.type === 'CVaR', Sstar = (1 - k2) / (1 + k1);
      sec('Algoritmo').ans('Algoritmo para la prioridad óptima.', `Para cada prioridad U, la prima de la cartera con el stop-loss es Π(U) = ${rn(sp)} − R₀ + Π<sub>r</sub>(U) − ${rn(sp, '−(y − U)<sup>+</sup>')}, con Π<sub>r</sub>(U) = (1 + k₁ʳ)𝔼((y − U)<sup>+</sup>) + k₂ʳ${rn(spR, '−(y − U)<sup>+</sup>')}. El algoritmo:<br>` +
        `• Paso 1: elegir una rejilla de valores de U (aquí ${n} valores entre ${f(U1)} y ${f(U2)}).<br>` +
        `• Paso 2: para cada U, calcular 𝔼((y − U)<sup>+</sup>)${src.normal ? ' con la fórmula cerrada de la normal' : ''} y ${rn(sp, '−(y − U)<sup>+</sup>')}${cv ? ` (mientras U ≤ VaR, CVaR(−(y − U)<sup>+</sup>) = CVaR(−y) − U)` : ''}.<br>` +
        `• Paso 3: calcular Π<sub>r</sub>(U) y Π(U).<br>` +
        `• Paso 4: quedarse con la U de menor Π(U) y repetir con una rejilla más fina alrededor de ella hasta la precisión deseada.<br>` +
        `• Paso 5: comprobar que el mínimo no está en un extremo del rango (si lo está, ampliarlo).`)
        .ans('Valores del barrido.', eq(pts.filter((_, i) => i === bi || i % Math.max(1, Math.round(n / 6)) === 0).map(p => `U = ${f(p[0])}: Π(U) = ${f(p[PI])}`).join('<br>')) + `El mínimo de la rejilla está en U = ${f(Uo)}; afinando entre sus vecinos ${f(pts[Math.max(0, bi - 1)][0])} y ${f(pts[Math.min(n - 1, bi + 1)][0])} se llega a U* ≈ ${vv(Us)}.`);
      if (cv) {
        const Ucf = D.q(1 - Sstar), ok = Sstar >= sp.mu;
        R.ans('Condición de primer orden (CVaR).', `Derivando Π(U): d𝔼((y − U)<sup>+</sup>)/dU = −IP(y > U) y, mientras U ≤ VaR, d${rn(sp, '−(y − U)<sup>+</sup>')}/dU = −1. Por tanto` +
          eq(`Π′(U) = −(1 + k₁ʳ)·IP(y > U) + (1 − k₂ʳ) = 0 ⇒ IP(y > U*) = (1 − k₂ʳ)/(1 + k₁ʳ) = ${f(1 - k2)}/${f(1 + k1)} = ${f(Sstar, 8)}`) +
          (ok ? (src.normal ? eq(`U* = m + s·Φ<sup>−1</sup>(1 − ${f(Sstar, 8)}) = ${f(src.m)} + ${f(src.s)} × (${f(T.PhiInv(1 - Sstar), 8)}) = ${vv(Ucf)}`) : eq(`U* = F<sup>−1</sup>(${f(1 - Sstar, 8)}) = ${vv(Ucf)}`)) + `que coincide con la búsqueda numérica.` : `Como ${f(Sstar, 6)} < μ = ${f(sp.mu)}, esa condición no se alcanza con U ≤ VaR: el óptimo sale de la búsqueda numérica.`));
      }
      sec('Prioridad óptima').ans('Cálculo en el óptimo.', `Para U* = ${f(Us)}:` + (src.normal ? eq(P.slFormula(src, Us)) + eq(P.layerFormula(src, sp, Us, rs)) : eq(`𝔼((y − ${f(Us)})<sup>+</sup>) = ${vv(Es)}; &nbsp; ${rn(sp, '−(y − ' + f(Us) + ')<sup>+</sup>')} = ${vv(rs)}`)) +
        (own ? eq(`${rn(spR, '−(y − ' + f(Us) + ')<sup>+</sup>')} = ${vv(rRs)} (medida de la reaseguradora)`) : '') + eq(`Π<sub>r</sub> = ${f(1 + k1)} × ${f(Es)} + ${f(k2)} × ${f(rRs)} = ${vv(Prs)}`) + eq(`Π(U*) = ${f(rhoY)}${R0 ? ' − ' + f(R0) : ''} + ${f(Prs)} − ${f(rs)} = ${vv(Ps)}`) +
        `${bi === 0 || bi === n - 1 ? 'El mínimo está en un extremo del rango: conviene ampliarlo. ' : ''}`)
        .ans('Apreciación.', `Con la prioridad óptima U* ≈ ${f(Us)} la prima de la cartera baja de ${f(rhoY - R0)} a ${vv(Ps)} (un ${((rhoY - R0 - Ps) / (rhoY - R0) * 100).toFixed(1).replace('.', ',')} % menos). Con prioridades más bajas se cede demasiado coste esperado y el recargo de la reaseguradora pesa más; con prioridades más altas se cede poca cola y apenas baja el riesgo.`);
      if (o.inline) {
        const ka = Ps / D.mean - 1, kb = (Ps - D.mean) / rhoY, kc = Ps / rhoY;
        R.key('k1Opt', ka).key('k2Opt', kb);
        R.ans('Recargos en el óptimo.', `Con la prima de la cartera Π(U*) = ${f(Ps)}:<br>• k₂ = 0 ⇒ k₁,máx = Π/𝔼(y) − 1 = ${f(Ps)}/${f(D.mean)} − 1 = ${vv(ka)}<br>• k₁ = 0 ⇒ k₂,máx = (Π − 𝔼(y))/${rn(sp)} = (${f(Ps)} − ${f(D.mean)})/${f(rhoY)} = ${vv(kb)}${o.c ? `; por póliza, ${f(kb)} × ${f(o.c)} = ${vv(kb * o.c)}` : ''}<br>• k₁ = −1 ⇒ k₂ = Π/${rn(sp)} = ${vv(kc)}${o.c ? `; por póliza, ${vv(kc * o.c)}` : ''}`);
      }
      R.step('Procedimiento', `Para cada prioridad U se repite el cálculo del reaseguro y<sub>c</sub> = (y − U)<sup>+</sup>: 𝔼(y<sub>c</sub>), ${rn(sp, '−y<sub>c</sub>')}, Π<sub>r</sub> = (1 + k₁)𝔼(y<sub>c</sub>) + k₂${rn(sp, '−y<sub>c</sub>')} y la prima de la cartera ${rn(sp)} − R₀ + Π<sub>r</sub> − ${rn(sp, '−y<sub>c</sub>')}. La U óptima es la que da la prima mínima (vista de la cedente).` + eq(`U* ≈ ${vv(pts[bi][0])}; &nbsp; prima mínima = ${vv(pts[bi][PI])}`) + (bi === 0 || bi === n - 1 ? '<div class="warn">El mínimo está en un extremo del rango: amplía el rango de U.</div>' : 'Afina el resultado estrechando el rango de U alrededor del óptimo.'));
      R.table('Barrido de U', ['U', '𝔼((y − U)<sup>+</sup>)', rn(sp, '−y<sub>c</sub>'), ...(own ? [rn(spR, '−y<sub>c</sub>')] : []), 'Π<sub>r</sub>', 'Prima de la cartera'], pts, { hl: i => i === bi });
      return R;
  };
})();
