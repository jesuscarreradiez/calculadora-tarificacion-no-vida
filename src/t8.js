/* ════════════════════════════════════════════════════════════════
   TEMA 8 — Métodos de tarificación: recargos de la cartera y de cada
   póliza, efecto del reaseguro (§8.3) y de la cartera de valores (§8.4)
   ════════════════════════════════════════════════════════════════ */
'use strict';
(function () {
  const T = TNV, f = T.fmt, eq = UI.eq, vv = UI.v, rn = P.rn;
  const pct = x => T.fmtPct(x);

  UI.tema({
    n: 8, short: 'Recargos', title: 'Métodos de tarificación: recargos', color: 'var(--t8)',
    desc: 'Principio Π(y) = (1 + k₁)𝔼(y) + k₂ρ(−y): recargos máximos y mínimos de seguridad y riesgo de la cartera y de cada póliza, y cómo cambian con un reaseguro o invirtiendo las primas.',
    formulas: [
      ['Prima de la cartera (71)', 'Π = ρ(−y) − R₀'],
      ['Relación de recargos (73)', 'k₂ = 1 − R₀/ρ(−y) − (𝔼(y)/ρ(−y))(1 + k₁)'],
      ['Normal (74)', 'ρ(−y) = m + ρ<sub>(0,1)</sub>s'],
      ['Con reaseguro (78)', 'k̃₂ = (ρ(−y<sub>r</sub>) + Π<sub>R</sub>)/ρ(−y) − R₀/ρ(−y) − (𝔼(y)/ρ(−y))(1 + k̃₁)'],
      ['Conviene reasegurar (76)', 'Π<sub>R</sub> < ρ(−y) − ρ(−y<sub>r</sub>) = ρ(−y<sub>c</sub>)'],
      ['Cada póliza (88)', 'k₁ igual; k₂<sup>(p)</sup> = k₂·ρ(−y)/Σρ(−yᵢ)'],
      ['Cartera de valores (80–83)', 'B = A<sup>−1</sup>𝔼(r − r₀)/ρ<sub>(0,1)</sub>; M = 1/√(1 − BᵗAB); x = Mσ(y)B/Π; Π* = Π + ρ(R)/(1 + r₀)'],
      ['Riesgo con inversión (79)', 'ρ(R) = −R₀ − Π + 𝔼(y) + Π(−r₀x₀ − 𝔼(r)x + ρ<sub>(0,1)</sub>√(xᵗAx + σ²(y)/Π²))']
    ]
  });

  // ── álgebra lineal pequeña ──
  function inv(M) {
    const n = M.length, A = M.map((r, i) => [...r, ...M.map((_, j) => (i === j ? 1 : 0))]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-15) throw new Error('La matriz de covarianzas no es invertible.');
      [A[c], A[p]] = [A[p], A[c]];
      const d = A[c][c]; for (let j = 0; j < 2 * n; j++) A[c][j] /= d;
      for (let r = 0; r < n; r++) if (r !== c) { const k = A[r][c]; for (let j = 0; j < 2 * n; j++) A[r][j] -= k * A[c][j]; }
    }
    return A.map(r => r.slice(n));
  }
  const mv = (M, x) => M.map(r => r.reduce((a, v, j) => a + v * x[j], 0));
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

  const C_J25 = [{ n: '1000', E: '100', s: '1000', r: '1500' }, { n: '500', E: '80', s: '900', r: '1000' }, { n: '2000', E: '150', s: '1200', r: '1500' }, { n: '600', E: '100', s: '600', r: '1000' }];

  UI.tool({
    id: 't8-recargos', tema: 8, title: 'Recargos de la cartera y de cada póliza', tag: 'Ej. 2 de casi todos los exámenes',
    short: 'Prima global, recargos máximos y mínimos de seguridad y riesgo, recargos y primas por póliza; con reaseguro y con inversión de las primas.',
    cuando: '«Calcule los recargos máximo y mínimo de seguridad y riesgo para esta cartera… y para cada una de las pólizas, así como la prima correspondiente». También para «vuelva a calcular los recargos si hay un reaseguro…» y «si lo recaudado se diversifica entre un activo sin riesgo y…».',
    que: 'La cartera de pólizas independientes es normal (teoría del riesgo individual). Sin reservas, la prima que anula el riesgo es Π = ρ(−y) (ec. 71) y los recargos cumplen la relación lineal (73): con k₂ = 0 sale el recargo de seguridad máximo y con k₁ = 0 el recargo por riesgo máximo. Cada póliza conserva k₁ y multiplica k₂ por ρ(−y)/Σρ(−yᵢ) (ec. 88). El reaseguro desplaza la relación en (Π<sub>R</sub> − ρ(−y<sub>c</sub>))/ρ(−y) y la inversión de las primas reduce la prima en ρ(R)/(1 + r₀).',
    groups: [
      {
        title: 'Cartera', fields: [
          { id: 'src', type: 'sel', label: 'Datos', def: 'tabla', opts: [['tabla', 'Tabla de pólizas (nº, coste, desviación, riesgo)'], ['normal', 'Siniestralidad normal N(m; s) dada en el enunciado (p. ej. «y ∼ N(1.800; 600)», Enero 2014 y 2015 Ej. 5)'], ['dist', 'Otra distribución de y (log-normal, gamma…): para reaseguro']], wide: true },
          ...P.withShow(P.famFields('yd_', P.CF, P.CF_POS, 'lognormal'), v => v.src === 'dist'),
          { id: 'cart', type: 'rows', label: 'Pólizas independientes', cols: [{ id: 'n', label: 'Nº' }, { id: 'E', label: 'Coste esp.' }, { id: 's', label: 'Desviación' }, { id: 'r', label: 'Riesgo', opt: true }], def: C_J25, show: v => v.src === 'tabla', help: '«Riesgo» = ρ(−yᵢ) de cada póliza (sirve para repartir k₂ entre las pólizas).' },
          { id: 'm', type: 'num', label: 'm = 𝔼(y)', def: '15', show: v => v.src === 'normal' },
          { id: 's', type: 'num', label: 's = σ(y)', def: '2,5', show: v => v.src === 'normal' },
          { id: 'sumR', type: 'num', label: 'Σ riesgos de las pólizas', def: '30', show: v => v.src === 'normal', help: 'Opcional: para los recargos por póliza' }
        ]
      },
      {
        title: 'Medida de riesgo y recargos', fields: [
          ...P.measFields('m_', { type: 'SW', a: '1' }),
          { id: 'R0', type: 'num', label: 'Reservas iniciales R₀', def: '0' },
          { id: 'apMu', type: 'check', label: 'Además: la medida (VaR o CVaR) en función de μ y su sensibilidad frente a μ', def: false, wide: true, tag: '1/16 exámenes', show: v => v.m_rho === 'CVaR' || v.m_rho === 'VaR' },
          { id: 'r01o', type: 'num', label: 'ρ(0,1) a usar (opcional)', def: '', ph: 'exacto', help: 'Sólo si el enunciado da un valor de ρ(0,1) (p. ej. simulado)' },
        ]
      },
      {
        title: 'Recargos con k₁ o k₂ fijado y reparto mixto', optional: true, openIf: v => v.k1 || v.k2 || v.k2f || v.wE, fields: [
          { id: 'k1', type: 'num', label: 'k₁ fijado', def: '', ph: 'p. ej. 10 %', help: 'Calcula el k₂ que le corresponde' },
          { id: 'k2', type: 'num', label: 'o bien k₂ fijado', def: '', ph: 'p. ej. 0,005', help: 'Calcula el k₁ que le corresponde' },
          { id: 'k2f', type: 'num', label: 'o bien k₂ = fracción de su máximo', def: '', ph: 'p. ej. 0,5 (la mitad)', help: '«k₂ igual a la mitad de su valor máximo posible» ⇒ 0,5' },
          { id: 'wE', type: 'num', label: 'Reparto mixto: peso del coste esperado', def: '', ph: 'p. ej. 0,75', help: 'Πᵢ = w·Π·𝔼(yᵢ)/𝔼(y) + (1 − w)·Π·ρ(−yᵢ)/Σρ(−yᵢ)' }
        ]
      },
      {
        title: 'Parámetro desconocido de la medida (nivel, mu o a)', optional: true, openIf: v => v.parOn, fields: [
          { id: 'parOn', type: 'check', label: 'Determinar el parámetro de la medida para que se cumpla un objetivo', def: false, wide: true },
          { id: 'parInfo', type: 'info', html: 'P. ej. «determine μ para que, si se cambia 𝔈₀,₃ por 𝔈<sub>μ</sub>, el recargo de seguridad máximo sea del 10 %». Se busca el parámetro (μ, nivel o a) de la medida elegida arriba; el valor escrito allí se sigue usando en el resto de apartados.', show: v => v.parOn },
          { id: 'parObj', type: 'sel', label: 'Objetivo', def: 'k1', opts: [['k1', 'recargo de seguridad máximo de la cartera (k₂ = 0)'], ['k2', 'recargo por riesgo máximo de la cartera (k₁ = 0)'], ['P', 'prima de la cartera'], ['rho', 'riesgo ρ(−y) de la cartera']], wide: true, show: v => v.parOn },
          { id: 'parVal', type: 'num', label: 'Valor objetivo', def: '10%', help: '10 % ⇒ 10% o 0,1', show: v => v.parOn }
        ]
      },
      {
        title: 'Reaseguro: tratado y comonotonía (§8.3)', optional: true, openIf: v => v.reOn, fields: [
          { id: 'reOn', type: 'check', label: 'Hay reaseguro', def: false },
          { id: 're', type: 'text', label: 'Tratado (cópialo tal cual del enunciado)', def: '0,5(y − 1.600.000)+', wide: true, show: v => v.reOn, help: 'Ej.: retención 80 % (o 0,2y: cuota-parte con retención del 80 %) · (y − U)+ · 0,9y − 0,5(y − 1.700.000)+ · tramos: 0:0,2; 425.000:0,6' },
          { id: 'reX', type: 'rows', label: 'Otros tratados a comparar con el anterior (opcional)', cols: [{ id: 'e', label: 'Expresión', type: 'text', w: '68%' }, { id: 't', label: 'Es', type: 'sel', opts: [['c', 'cedido y_c'], ['r', 'retenido y_r']], def: 'c' }], def: [], show: v => v.reOn, help: '«Compare los reaseguros…»: añade una fila por cada tratado más; sale un cuadro comparativo y la apreciación.' },
          { id: 'soloR', type: 'check', label: 'Solo se pide el riesgo del tratado: 𝔼(y_c) y ρ(−y_c), sin precio ni prima', def: false, wide: true, show: v => v.reOn },
          { id: 'reT', type: 'sel', label: 'La expresión del enunciado es', def: 'c', opts: [['c', 'el riesgo cedido y_c'], ['r', 'el riesgo retenido y_r']], show: v => v.reOn },
          { id: 'reInfo', type: 'info', html: 'Con esto sale el apartado de <b>comonotonía</b> (pendientes por tramos en [0, 1]). Para los recargos con reaseguro, rellena el grupo siguiente.' }
        ]
      },
      {
        title: 'Reaseguro: precio y recargos con reaseguro', optional: true, openIf: v => v.reOn, fields: [
          { id: 'reInfo2', type: 'info', html: 'Principio de la reaseguradora: Π<sub>R</sub> = (1 + k₁ʳ)𝔼(y<sub>c</sub>) + k₂ʳρ(−y<sub>c</sub>). «PPVE con recargo del 10 %» ⇒ k₁ʳ = 0,1 y k₂ʳ = 0. (Necesita «Hay reaseguro» marcado arriba.)' },
          { id: 'piSym', type: 'check', label: 'El precio π de la reaseguradora no se da: resolver en función de π', def: false, wide: true, show: v => v.reOn, tag: '1/16 exámenes' },
          { id: 'k1r', type: 'num', label: 'k₁ʳ de la reaseguradora', def: '0', show: v => (v.reOn && !v.piSym) || v.optOn },
          { id: 'k2r', type: 'num', label: 'k₂ʳ de la reaseguradora', def: '0,04', show: v => (v.reOn && !v.piSym) || v.optOn },
          { id: 'mrOn', type: 'check', label: 'La reaseguradora usa otra medida (p. ej. 1,01𝔼 + 0,01·VaR₉₅)', def: false, wide: true, show: v => v.reOn || v.optOn },
          ...P.withShow(P.measFields('mr_', { type: 'VaR', lvl: '95' }, 'Medida de la reaseguradora'), v => (v.reOn || v.optOn) && v.mrOn)
        ]
      },
      {
        title: 'Stop-loss sobre dos carteras independientes: global o por separado', optional: true, openIf: v => v.dsOn, tag: '1/16 exámenes', fields: [
          { id: 'dsOn', type: 'check', label: 'Comparar ρ(−(y + ỹ − U₁ − U₂)⁺) con ρ(−((y − U₁)⁺ + (ỹ − U₂)⁺)) (necesita «Hay reaseguro» con el stop-loss de la primera cartera)', def: false, wide: true },
          { id: 'ds_cart', type: 'rows', label: 'Segunda cartera ỹ (independiente de la primera): nº de pólizas, coste esperado y desviación', cols: [{ id: 'n', label: 'Nº pólizas' }, { id: 'E', label: 'Coste esperado' }, { id: 's', label: 'Desviación' }], def: [{ n: '2.000', E: '250', s: '1.000' }, { n: '4.000', E: '250', s: '2.000' }], show: v => v.dsOn },
          { id: 'dsU1', type: 'num', label: 'Prioridad U₁ de la primera cartera', def: '', ph: 'vacío = su media', show: v => v.dsOn },
          { id: 'dsU2', type: 'num', label: 'Prioridad U₂ de la segunda cartera', def: '', ph: 'vacío = su media', show: v => v.dsOn }
        ]
      },
      {
        title: 'Reaseguro óptimo: prioridad U del stop-loss o retención r del cuota-parte', optional: true, openIf: v => v.optOn, tag: '2/16 exámenes · propuesto', fields: [
          { id: 'optOn', type: 'check', label: 'Buscar el tratado óptimo por barrido (usa los recargos de la reaseguradora de arriba)', def: false, wide: true },
          { id: 'optTipo', type: 'sel', label: 'Tratado a optimizar', def: 'sl', wide: true, show: v => v.optOn, opts: [['sl', 'Stop-loss (y − U)⁺: prioridad U óptima («k óptimo»)'], ['cp', 'Cuota-parte y_c = (1 − r)·y: retención r óptima']] },
          { id: 'optU1', type: 'num', label: 'U desde', def: '', ph: 'automático', show: v => v.optOn && v.optTipo !== 'cp' },
          { id: 'optU2', type: 'num', label: 'U hasta', def: '', ph: 'automático', show: v => v.optOn && v.optTipo !== 'cp' },
          { id: 'optN', type: 'num', label: 'Nº de puntos de la rejilla', def: '41', show: v => v.optOn && v.optTipo !== 'cp' }
        ]
      },
      {
        title: 'Apartados adicionales', optional: true, openIf: v => v.apCuadro || v.apPerdRe || v.apSensR0 || v.apAdit, fields: [
          { id: 'apCuadro', type: 'check', label: 'Cuadro de primas por póliza con las combinaciones de recargos (k₂ = 0, k₁ = −1, k₁ = 0)', def: false, wide: true, tag: 'clase' },
          { id: 'apSensR0', type: 'check', label: 'Sensibilidad de primas y recargos frente a las reservas iniciales R₀ (tasas marginales)', def: false, wide: true, tag: 'propuesto' },
          { id: 'apAdit', type: 'check', label: 'Precio del reaseguro como suma de los precios de sus capas (aditividad)', def: false, wide: true, tag: '2/16 exámenes (2014, 2015)', show: v => v.reOn },
          { id: 'apPerdRe', type: 'check', label: 'Probabilidad de que la reaseguradora pierda dinero', def: false, wide: true, tag: 'exámenes antiguos', show: v => v.reOn }
        ]
      },
      {
        title: 'Inversión de las primas (§8.4)', optional: true, openIf: v => v.invOn, fields: [
          { id: 'invOn', type: 'check', label: 'Se invierte lo recaudado', def: false },
          { id: 'r0', type: 'num', label: 'Rentabilidad sin riesgo r₀', def: '0', show: v => v.invOn, help: '0,5 % ⇒ 0,005' },
          { id: 'act', type: 'rows', label: 'Activos arriesgados (normales)', cols: [{ id: 'mu', label: 'Rentab. esperada' }, { id: 'sd', label: 'Desviación' }], def: [{ mu: '4%', sd: '10%' }, { mu: '5%', sd: '12%' }], show: v => v.invOn },
          { id: 'corr', type: 'text', label: 'Correlaciones', def: '1-2: 0,5', wide: true, show: v => v.invOn, help: 'Formato «1-2: 0,8; 1-3: 0». Las no indicadas son 0 (independientes). Con un solo activo arriesgado (p. ej. un índice bursátil) se ignora.' },
          { id: 'iter', type: 'check', label: 'Repetir el cálculo con la nueva prima hasta riesgo nulo', def: false, show: v => v.invOn }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result();
      const sp = P.buildMeas(V, 'm_');
      if (sp.type === 'Entropica') throw new Error('La medida entrópica no es homogénea: no sirve para este principio de prima.');
      const R0 = V.n('R0');
      // ── siniestralidad de la cartera ──
      let m, s, sumR = null, rows = null;
      if (V.s('src') === 'tabla') {
        rows = V.rows('cart'); if (!rows.length) throw new Error('La tabla de pólizas está vacía.');
        m = rows.reduce((a, r) => a + r.n * r.E, 0); s = Math.sqrt(rows.reduce((a, r) => a + r.n * r.s * r.s, 0));
        if (rows.every(r => r.r !== null && isFinite(r.r))) sumR = rows.reduce((a, r) => a + r.n * r.r, 0);
      } else if (V.s('src') === 'dist') { var Fy = P.buildFam(V, 'yd_', P.CF); m = Fy.D.mean; s = Fy.D.sd; }
      else { m = V.n('m'); s = V.n('s', { pos: 1 }); sumR = V.nOpt('sumR'); }
      const isN = !Fy || Fy.fam === 'normal';
      if (!isN && (V.b('invOn') || V.b('parOn') || V.b('optOn'))) throw new Error('Con una y no normal solo están disponibles los recargos y el reaseguro (la inversión, el parámetro de la medida y el reaseguro óptimo usan la normal).');
      const r01o = isN ? V.nOpt('r01o') : null, D = isN ? T.normal(m, s) : Fy.D, rho = isN ? m + (r01o !== null ? r01o : T.rhoStd(sp)) * s : T.risk(D, sp), r01 = (rho - m) / s, P0 = rho - R0;
      const LR = U => r01o !== null && isN && (sp.type === 'CVaR' || sp.type === 'VaR') && D.VaR(sp.mu) >= U ? rho - U : T.layerRisk(D, sp, U);
      const ratio = m / rho;
      const ext = (Pp) => ({ k1: (Pp - m) / m, k2: (Pp - m) / rho, k2m1: Pp / rho });
      const e0 = ext(P0 + 0); // con R0 la prima es ρ − R0
      let c = sumR ? rho / sumR : null;
      if (c && c > 1) { R.warn(`Σ nᵢρ(−yᵢ) = ${f(sumR)} es menor que ρ(−y) = ${f(rho)}: con estos datos el riesgo no es subaditivo, así que no se reparte k₂ entre las pólizas.`); c = null; }
      const lvl = RN => RN;
      R.tile('Prima de la cartera Π', P0, { main: true }).tile(rn(sp), rho).tile('Recargo de seguridad máx. (k₂ = 0)', e0.k1, { main: true }).tile('Recargo por riesgo máx. (k₁ = 0)', e0.k2, { main: true }).tile('Ratio de sustitución 𝔼(y)/ρ(−y)', ratio);
      if (c) R.tile('Factor por póliza ρ(−y)/Σρ(−yᵢ)', c);
      if (e0.k1 < 0 || e0.k2 < 0) R.warn('Algún recargo extremo sale negativo (la prima no supera la siniestralidad esperada); en ese caso el recargo correspondiente se toma como 0.');
      R.key('rho', rho).key('prima', P0).key('k1max', e0.k1).key('k2max', e0.k2).key('k2m1', e0.k2m1).key('ratio', ratio).key('c', c).key('m', m).key('s', s);
      if (T.profPi()) R.note('Modo «2π ≈ 6,28» activado: se usa 2π ≈ 6,28 en la densidad normal.');
      // Paso 1–3
      R.step('Siniestralidad de la cartera', rows ? `Pólizas independientes ⇒ normal (teoría del riesgo individual, ec. 61):` + eq(`m = Σ nᵢ𝔼(yᵢ) = ${rows.map(r => `${f(r.n)}·${f(r.E)}`).join(' + ')} = ${vv(m)}<br>s = √(Σ nᵢσ²(yᵢ)) = √(${rows.map(r => `${f(r.n)}·${f(r.s)}²`).join(' + ')}) = ${vv(s)}`) : eq(`y ∼ N(${f(m)}; ${f(s)})`));
      if (isN) R.step('Riesgo y prima de la cartera', (r01o !== null ? eq(`ρ<sub>(0,1)</sub> = ${vv(r01)} (valor indicado; el exacto sería ${f(T.rhoStd(sp))})`) : eq(P.std01Explain(sp))) + eq(`${rn(sp)} = m + ρ<sub>(0,1)</sub>s = ${f(m)} + ${f(r01)} × ${f(s)} = ${vv(rho)}`) + eq(`Π = ${rn(sp)} − R₀ = ${vv(P0)}`));
      const relTxt = (shift) => `k₂ = ${R0 ? `1 − ${f(R0)}/${f(rho)}` : '1'}${shift ? (shift < 0 ? ' − ' : ' + ') + f(Math.abs(shift)) : ''} − ${f(ratio)}(1 + k₁)`;
      R.step('Relación entre recargos (ec. 73)', eq(`k₂ = 1 − R₀/${rn(sp)} − (𝔼(y)/${rn(sp)})(1 + k₁) ⇒ ${relTxt(0)}`) +
        eq(`k₂ = 0 ⇒ k₁ = Π/𝔼(y) − 1 = ${vv(e0.k1)} &nbsp;&nbsp; k₁ = 0 ⇒ k₂ = (Π − 𝔼(y))/${rn(sp)} = ${vv(e0.k2)} &nbsp;&nbsp; (k₁ = −1 ⇒ k₂ = ${f(e0.k2m1)})`) +
        `Los recargos válidos son los pares (k₁, k₂) de esa recta con k₁ entre 0 y ${f(e0.k1)} y k₂ entre 0 y ${f(e0.k2)}. La ratio de sustitución es ${f(ratio)}: cada punto de k₁ equivale a ${f(ratio)} puntos de k₂.`);
      const Rn = rn(sp), r01txt = !isN ? '' : r01o !== null ? `${Rn.replace('(−y)', '(−ỹ)')} = ${vv(r01)} (valor dado en el enunciado)` : P.std01Explain(sp);
      R.sec(V.b('reOn') || V.b('invOn') ? 'Recargos sin reaseguro' : 'Recargos de la cartera y de cada póliza');
      if (rows) R.ans('Distribución de la cartera.', `La cartera tiene ${f(rows.reduce((a, r) => a + r.n, 0))} pólizas independientes. Por la teoría del riesgo individual, la siniestralidad total y = Σ yⱼ tiene como media la suma de las medias y, por la independencia, como varianza la suma de las varianzas:` +
        eq(`𝔼(y) = Σ nᵢ𝔼(yᵢ) = ${rows.map(r => `${f(r.n)} × ${f(r.E)}`).join(' + ')} = ${vv(m)}`) +
        eq(`σ²(y) = Σ nᵢσ²(yᵢ) = ${rows.map(r => `${f(r.n)} × ${f(r.s)}²`).join(' + ')} = ${f(s * s)} ⇒ σ(y) = √${f(s * s)} = ${vv(s)}`) +
        `Al ser la suma de muchas pólizas independientes, por el teorema central del límite y ≈ N(${f(m)}; ${f(s)}).`);
      else if (!isN) R.ans('Distribución de la cartera.', Fy.ex);
      else R.ans('Distribución de la cartera.', `La siniestralidad de la cartera es normal, y ∼ N(m; s) con m = ${f(m)} y s = ${f(s)}.`);
      if (!isN) R.ans('Riesgo de la cartera.', `y no es normal, así que el riesgo se calcula con la definición de la medida sobre la distribución de y:` + eq(P.genExplain(sp, D, rho, Fy.fam)));
      else R.ans('Riesgo de la cartera.', `Como y = m + sỹ con ỹ ∼ N(0,1) y la medida es invariante por traslaciones y homogénea, ρ(−y) = m + s·ρ(−ỹ), con ${r01txt}. Por tanto` + eq(`${Rn} = ${f(m)} + ${f(r01)} × ${f(s)} = ${vv(rho)}`));
      R.ans('Prima de la cartera.', `La prima es la mínima que anula el riesgo de la compañía, ρ(Π + R₀ − y) = 0, es decir,` + eq(`Π = ${Rn} − R₀ = ${f(rho)} − ${f(R0)} = ${vv(P0)}`));
      R.ans('Recargos máximos y mínimos de la cartera.', `Escribiendo la prima como Π = (1 + k₁)𝔼(y) + k₂${Rn} y despejando k₂:` +
        eq(`k₂ = 1 − R₀/${Rn} − (𝔼(y)/${Rn})(1 + k₁) = ${R0 ? `1 − ${f(R0)}/${f(rho)}` : '1'} − (${f(m)}/${f(rho)})(1 + k₁) ⇒ ${relTxt(0)}`) +
        `De ahí salen los recargos extremos (los mínimos son 0):<br>• Recargo de seguridad máximo (k₂ = 0): k₁ = Π/𝔼(y) − 1 = ${f(P0)}/${f(m)} − 1 = ${vv(e0.k1)}.<br>• Recargo por riesgo máximo (k₁ = 0): k₂ = (Π − 𝔼(y))/${Rn} = (${f(P0)} − ${f(m)})/${f(rho)} = ${vv(e0.k2)}.<br>• Recta en k₁ = −1 (sin coste esperado en la prima, todo se reparte por riesgo): k₂ = Π/${Rn} = ${f(P0)}/${f(rho)} = ${vv(e0.k2m1)}${c ? `; para cada póliza, k₂ = ${f(e0.k2m1)} × ${f(c)} = ${vv(e0.k2m1 * c)}` : ''}.<br>Comprobación: los dos dan la misma prima, ${f(m)} × (1 + ${f(e0.k1)}) = ${f(m)} + ${f(e0.k2)} × ${f(rho)} = ${f(P0)}.`);
      if (V.b('apMu') && isN && (sp.type === 'CVaR' || sp.type === 'VaR')) {
        const mu = sp.mu, z = T.PhiInv(mu), cv = sp.type === 'CVaR';
        const d = cv ? -s * (mu * z + T.phi(z)) / (mu * mu) : -s / T.phi(z);
        R.key('dRhoMu', d);
        R.sec('Medida en función del nivel de confianza').ans(`${cv ? 'CVaR' : 'VaR'} en función de μ y sensibilidad.`, cv
          ? `Para la normal y = m + sỹ, CVaR<sub>1−μ</sub>(−ỹ) = φ(Φ<sup>−1</sup>(μ))/μ, así que` + eq(`CVaR<sub>1−μ</sub>(−y) = m + s·φ(Φ<sup>−1</sup>(μ))/μ = ${f(m)} + ${f(s)}·φ(Φ<sup>−1</sup>(μ))/μ`) +
            `Derivando respecto de μ (con dΦ<sup>−1</sup>(μ)/dμ = 1/φ(Φ<sup>−1</sup>(μ)) y φ′(z) = −zφ(z)):` + eq(`∂CVaR<sub>1−μ</sub>(−y)/∂μ = −s·(μΦ<sup>−1</sup>(μ) + φ(Φ<sup>−1</sup>(μ)))/μ²`) +
            eq(`Con μ = ${f(mu)}: −${f(s)} × (${f(mu)} × (${f(z)}) + ${f(T.phi(z))})/${f(mu)}² = ${vv(d)}`) +
            `La derivada es negativa: al aumentar μ (bajar el nivel de confianza) el CVaR disminuye, y la sensibilidad es mayor cuanto menor es μ, es decir, en las colas más extremas.`
          : `Para la normal, VaR<sub>1−μ</sub>(−y) = m + s·Φ<sup>−1</sup>(1 − μ) = ${f(m)} + ${f(s)}·Φ<sup>−1</sup>(1 − μ). Derivando:` + eq(`∂VaR<sub>1−μ</sub>(−y)/∂μ = −s/φ(Φ<sup>−1</sup>(μ)) = −${f(s)}/φ(${f(z)}) = ${vv(d)}`) +
            `Negativa: al bajar el nivel de confianza el VaR baja, y más deprisa cuanto más extrema es la cola.`);
      }
      let k1g = V.nOpt('k1');
      const k2in = V.nOpt('k2'), k2fr = V.nOpt('k2f');
      if (k1g !== null || k2in !== null || k2fr !== null) R.sec('Recargos con k₁ o k₂ fijado');
      if (k1g === null && (k2in !== null || k2fr !== null)) {   // k₂ dado (o fracción de su máximo) ⇒ k₁ de la relación lineal
        const k2g = k2in !== null ? k2in : k2fr * e0.k2;
        k1g = (1 - R0 / rho - k2g) / ratio - 1;
        R.tile(`k₁ para k₂ = ${f(k2g)}`, k1g); R.key('k2fix', k2g).key('k1g', k1g);
        R.ans(`Recargos con k₂ = ${k2in !== null ? f(k2g) : f(k2fr) + ' × su máximo'}.`, `${k2in !== null ? `Se fija k₂ = ${vv(k2g)}.` : `k₂ = ${f(k2fr)} × k₂,máx = ${f(k2fr)} × ${f(e0.k2)} = ${vv(k2g)}.`} Despejando k₁ de la relación entre recargos:` + eq(`k₁ = (1${R0 ? ' − R₀/' + Rn : ''} − k₂)/(𝔼(y)/${Rn}) − 1 = (1${R0 ? ' − ' + f(R0 / rho) : ''} − ${f(k2g)})/${f(ratio)} − 1 = ${vv(k1g)}`) +
          `${c && rows ? `Para cada póliza el recargo de seguridad es el mismo y el de riesgo se multiplica por el coeficiente reductor ${f(c)}: k₂ = ${f(k2g)} × ${f(c)} = ${vv(k2g * c)}, así que` + eq(`Πᵢ = (1 + ${f(k1g)})𝔼(yᵢ) + ${f(k2g * c)}·ρ(−yᵢ) ⇒ ${rows.map((r, i) => `Π${i + 1} = ${f(1 + k1g)} × ${f(r.E)} + ${f(k2g * c)} × ${f(r.r)} = ${vv((1 + k1g) * r.E + k2g * c * r.r)}`).join('<br>')}`) : ''}`);
      } else if (k1g !== null) {
        const k2g = 1 - R0 / rho - ratio * (1 + k1g);
        R.tile(`k₂ para k₁ = ${pct(k1g)}`, k2g); R.key('k2g', k2g);
        R.step(`k₂ correspondiente a k₁ = ${f(k1g)}`, eq(`k₂ = ${relTxt(0).replace('k₂ = ', '')} con k₁ = ${f(k1g)} ⇒ k₂ = ${vv(k2g)}`) + (c ? eq(`Por póliza: k₂<sup>(p)</sup> = ${f(k2g)} × ${f(c)} = ${vv(k2g * c)}`) : ''));
        R.ans(`Recargos con k₁ = ${pct(k1g)}.`, `Sustituyendo k₁ = ${f(k1g)} en la relación entre recargos:` + eq(`k₂ = ${R0 ? `1 − ${f(R0)}/${f(rho)}` : '1'} − ${f(ratio)} × (1 + ${f(k1g)}) = ${vv(k2g)}`) + (c ? `y para cada póliza k₂ = ${f(k2g)} × ${f(c)} = ${vv(k2g * c)}.` : ''));
        if (c) R.key('k2gp', k2g * c);
      }
      // ── por póliza ──
      // Las cuatro combinaciones habituales de recargos (como en las hojas del profesor):
      // (k₁ máx; 0), (−1; k₂), (0; k₂ máx) y (k₁ fijado; k₂). k₂ = (Π − (1 + k₁)𝔼(y))/ρ(−y); por póliza × c.
      const combos = Pp => {
        const k2of = k1 => (Pp - (1 + k1) * m) / rho;
        const cs = [{ lab: 'Seguridad máx. (k₂ = 0)', k1: Pp / m - 1 }, { lab: 'k₁ = −1', k1: -1 }, { lab: 'Riesgo máx. (k₁ = 0)', k1: 0 }];
        if (k1g !== null) cs.push({ lab: `k₁ = ${f(k1g)}`, k1: k1g });
        cs.forEach(x => { x.k2 = k2of(x.k1); x.k2p = c ? x.k2 * c : null; });
        cs[0].k2 = 0; if (c) cs[0].k2p = 0;
        return cs;
      };
      const polTable = (title, Pp, tag) => {
        const cs = combos(Pp);
        R.table(`${title}: recargos de la cartera${c ? ' y de cada póliza' : ''}`, ['Combinación', 'k₁', 'k₂ cartera', ...(c ? ['k₂ por póliza = k₂·' + f(c, 6)] : []), 'Prima cartera (1 + k₁)𝔼 + k₂ρ'],
          cs.map(x => [x.lab, x.k1, x.k2, ...(c ? [x.k2p] : []), (1 + x.k1) * m + x.k2 * rho]));
        if (!rows || !c) return;
        const pr = (x, r) => (1 + x.k1) * r.E + x.k2p * r.r;
        const wE = V.nOpt('wE'), mix = r => wE * Pp * r.E / m + (1 - wE) * Pp * r.r / sumR;
        R.table(`${title}: prima de cada póliza`, ['Pólizas nᵢ', '𝔼(yᵢ)', 'ρ(−yᵢ)', ...cs.map(x => `(${f(x.k1, 6)}; ${f(x.k2p, 6)})`), 'Proporcional al riesgo (86)', ...(wE !== null ? [`Mixto ${f(wE)}·coste + ${f(1 - wE)}·riesgo`] : [])],
          [...rows.map(r => [f(r.n), r.E, r.r, ...cs.map(x => pr(x, r)), Pp * r.r / sumR, ...(wE !== null ? [mix(r)] : [])]),
            ['<b>Σ nᵢ·Πᵢ</b>', '', '', ...cs.map(x => rows.reduce((a, r) => a + r.n * pr(x, r), 0)), Pp, ...(wE !== null ? [Pp] : [])]]);
        if (wE !== null) {
          rows.forEach((r, i) => R.key(`${tag}mix_${i + 1}`, mix(r)));
          R.ans(`${title}: reparto mixto.`, `Repartiendo la prima ${f(Pp)} un ${pct(wE)} según el coste esperado (k₂ = 0) y un ${pct(1 - wE)} según el riesgo (k₁ = −1):` +
            eq(`Πᵢ = ${f(wE)}·Π·𝔼(yᵢ)/𝔼(y) + ${f(1 - wE)}·Π·ρ(−yᵢ)/Σρ(−yᵢ) ⇒ ${rows.map((r, i) => `Π${i + 1} = ${f(wE)} × ${f(Pp * r.E / m)} + ${f(1 - wE)} × ${f(Pp * r.r / sumR)} = ${vv(mix(r))}`).join('<br>')}`) + `La suma Σ nᵢΠᵢ vuelve a ser ${f(Pp)}.`);
        }
        cs.forEach((x, k) => rows.forEach((r, i) => R.key(`${tag}c${k + 1}_${i + 1}`, pr(x, r))));
        if (V.b('apCuadro')) R.ans(`${title}: cuadro de primas por póliza.`, `Para cada combinación de recargos de la recta, la prima de cada tipo es Πᵢ = (1 + k₁)𝔼(yᵢ) + k₂ρ(−yᵢ), con k₂ ya multiplicado por ${f(c)} (con k₁ = −1 la prima se reparte en proporción al riesgo de cada póliza):` +
          eq(cs.map(x => `${x.lab}: (k₁; k₂) = (${f(x.k1)}; ${f(x.k2p)}) ⇒ ${rows.map((r, i) => `Π${i + 1} = ${f(pr(x, r))}`).join(', ')}; Σ nᵢΠᵢ = ${f(rows.reduce((a, r) => a + r.n * pr(x, r), 0))}`).join('<br>')) +
          `En todos los casos la suma de las primas de las pólizas reproduce la prima de la cartera, ${vv(Pp)}.`);
      };
      if (c) {
        const k2p = e0.k2 * c;
        R.key('k2p', k2p);
        R.tile('Recargo por riesgo máx. por póliza', k2p);
        R.step('Recargos de cada póliza (ec. 88)', `El recargo de seguridad es el mismo para todas las pólizas; el recargo por riesgo se multiplica por la ratio de riesgo no eliminada por la diversificación:` +
          eq(`ρ(−y)/Σ nᵢρ(−yᵢ) = ${f(rho)}/${rows ? rows.map(r => `${f(r.n)}·${f(r.r)}`).join(' + ') : f(sumR)} = ${f(rho)}/${f(sumR)} = ${vv(c)}`) +
          eq(`Pólizas: (k₁; k₂) = (${vv(e0.k1)}; 0) y (0; ${f(e0.k2)} × ${f(c)}) = (0; ${vv(k2p)}); ratio de sustitución por póliza ${f(ratio)} × ${f(c)} = ${f(ratio * c)}`));
        R.sec('Recargos de cada póliza').ans('Recargos de cada póliza.', `El recargo de seguridad máximo de cada póliza es el mismo, k₁ = ${vv(e0.k1)}. El de riesgo hay que reducirlo, porque al juntar las pólizas el riesgo se diversifica; se multiplica por el coeficiente reductor` +
          eq(`ρ(−y)/Σ nᵢρ(−yᵢ) = ${f(rho)}/(${rows ? rows.map(r => `${f(r.n)} × ${f(r.r)}`).join(' + ') : f(sumR)}) = ${f(rho)}/${f(sumR)} = ${vv(c)}`) +
          `así que el recargo por riesgo máximo de cada póliza es k₂ = ${f(e0.k2)} × ${f(c)} = ${vv(k2p)}.${rows ? ` Las primas de cada tipo son Πᵢ = (1 + k₁)𝔼(yᵢ) con k₂ = 0, o Πᵢ = 𝔼(yᵢ) + k₂ρ(−yᵢ) con k₁ = 0:` + eq(rows.map((r, i) => `Tipo ${i + 1}: Π = ${f(1 + e0.k1)} × ${f(r.E)} = ${vv((1 + e0.k1) * r.E)} &nbsp; o &nbsp; Π = ${f(r.E)} + ${f(k2p)} × ${f(r.r)} = ${vv(r.E + k2p * r.r)}`).join('<br>')) + `Con k₁ = −1 la prima se reparte en proporción al riesgo: k₂ = ${f(e0.k2m1)} × ${f(c)} = ${vv(e0.k2m1 * c)} y Πᵢ = k₂·ρ(−yᵢ):` + eq(rows.map((r, i) => `Tipo ${i + 1}: Π = ${f(e0.k2m1 * c)} × ${f(r.r)} = ${vv(e0.k2m1 * c * r.r)}`).join('<br>')) + `Comprobación: en los tres casos Σ nᵢΠᵢ = ${f(P0)}, la prima de la cartera.` : ''}`);
        if (rows) rows.forEach((r, i) => R.key('pk1_' + (i + 1), (1 + e0.k1) * r.E).key('pk2_' + (i + 1), r.E + k2p * r.r));
      } else R.note('Para repartir los recargos entre las pólizas hace falta el riesgo ρ(−yᵢ) de cada una (columna «Riesgo»).');
      polTable('Sin reaseguro', P0, '');
      if (V.b('apSensR0')) {
        const Rlim = rho - m, RnS = sp.type === 'WCVaR' ? 'ρ(−y)' : Rn;
        R.key('dk1dR0', -1 / m).key('dk2dR0', -1 / rho);
        R.sec('Sensibilidad frente a R₀').ans('Sensibilidad frente a las reservas iniciales.', `${sp.type === 'WCVaR' ? `Llamamos ρ(−y) = ${Rn} = ${f(rho)}. ` : ''}Todas las magnitudes dependen de R₀ de forma lineal, así que sus tasas marginales son constantes. La prima de la cartera es Π = ${RnS} − R₀, luego` +
          eq(`∂Π/∂R₀ = −1`) + `cada euro de reservas iniciales rebaja un euro la prima global. Para los recargos extremos:` +
          eq(`k₁,máx = (${RnS} − R₀)/𝔼(y) − 1 ⇒ ∂k₁,máx/∂R₀ = −1/𝔼(y) = −1/${f(m)} = ${vv(-1 / m)}`) +
          eq(`k₂,máx = (${RnS} − R₀ − 𝔼(y))/${RnS} ⇒ ∂k₂,máx/∂R₀ = −1/${RnS} = −1/${f(rho)} = ${vv(-1 / rho)}`) +
          (rows && c ? `Por póliza, la rebaja se reparte según el criterio elegido: con k₂ = 0, Πᵢ = (1 + k₁)𝔼(yᵢ) y ∂Πᵢ/∂R₀ = −𝔼(yᵢ)/𝔼(y); con el reparto proporcional al riesgo (o con k₁ = 0), ∂Πᵢ/∂R₀ = −ρ(−yᵢ)/Σ nⱼρ(−yⱼ):` +
            eq(rows.map((r, i) => `Tipo ${i + 1}: −${f(r.E)}/${f(m)} = ${f(-r.E / m)} &nbsp;·&nbsp; −${f(r.r)}/${f(sumR)} = ${f(-r.r / sumR)}`).join('<br>')) : '') +
          `Las reservas actúan como un colchón que sustituye a los recargos: con R₀ = ${RnS} − 𝔼(y) = ${f(Rlim)} los dos recargos se anulan y la prima es la pura; a partir de ahí, más reservas no pueden rebajar la prima por debajo de 𝔼(y) (recargos negativos).`);
      }

      // ── parámetro desconocido de la medida ──
      if (V.b('parOn')) {
        const ob = V.s('parObj'), X = V.n('parVal');
        if (sp.type === 'Entropica' || sp.type === 'SigmaE' || sp.type === 'WCVaR') throw new Error('Para buscar el parámetro elige una medida con un solo parámetro (VaR, CVaR, expectil, Wang, SW, DPT, SDPT…).');
        let rT, objTxt;
        if (ob === 'k1') { rT = (X * m + R0) / s; objTxt = `El recargo de seguridad máximo es el de k₂ = 0: m(1 + k₁) = Π = m + s·ρ(−ỹ) − R₀. Con k₁ = ${f(X)}:` + eq(`ρ(−ỹ) = (k₁·m + R₀)/s = (${f(X)} × ${f(m)} + ${f(R0)})/${f(s)} = ${vv(rT)}`); }
        else if (ob === 'k2') { if (!(X < 1)) throw new Error('El recargo por riesgo debe ser menor que 1.'); rT = ((m + R0) / (1 - X) - m) / s; objTxt = `El recargo por riesgo máximo es el de k₁ = 0: m + k₂ρ(−y) = ρ(−y) − R₀, luego ρ(−y) = (m + R₀)/(1 − k₂). Con k₂ = ${f(X)}:` + eq(`ρ(−y) = (${f(m)} + ${f(R0)})/(1 − ${f(X)}) = ${f((m + R0) / (1 - X))} ⇒ ρ(−ỹ) = (ρ(−y) − m)/s = ${vv(rT)}`); }
        else if (ob === 'P') { rT = (X + R0 - m) / s; objTxt = `La prima de la cartera es Π = m + s·ρ(−ỹ) − R₀, así que` + eq(`ρ(−ỹ) = (Π + R₀ − m)/s = (${f(X)} + ${f(R0)} − ${f(m)})/${f(s)} = ${vv(rT)}`); }
        else { rT = (X - m) / s; objTxt = `Como ρ(−y) = m + s·ρ(−ỹ),` + eq(`ρ(−ỹ) = (ρ(−y) − m)/s = (${f(X)} − ${f(m)})/${f(s)} = ${vv(rT)}`); }
        const t = sp.type, byMu = ['VaR', 'CVaR', 'Expectil'].includes(t);
        let spF, how;
        if (t === 'VaR') { const mu = T.Phi(-rT); spF = { type: t, mu }; how = `VaR<sub>1−μ</sub>(−ỹ) = Φ<sup>−1</sup>(1 − μ) = ${f(rT)} ⇒ 1 − μ = Φ(${f(rT)}) = ${vv(1 - mu)}, es decir, μ = ${vv(mu)}`; }
        else if (t === 'Wang') { spF = { type: t, a: rT }; how = `W<sub>a</sub>(−ỹ) = a ⇒ a = ${vv(rT)}`; }
        else if (t === 'Expectil') {
          const sl = T.phi(rT) - rT * (1 - T.Phi(rT)), c = rT / sl, mu = 1 / (c + 2);
          if (!(rT > 0)) throw new Error('El expectil de la N(0,1) es positivo para μ < 0,5: el objetivo exige un ρ(−ỹ) mayor que 0.');
          spF = { type: t, mu }; how = `El expectil 𝔈<sub>μ</sub>(−ỹ) = z cumple z = ((1 − 2μ)/μ)(φ(z) − z(1 − Φ(z))). Aquí z = ${f(rT)} es conocido, así que se despeja μ:` +
            eq(`(1 − 2μ)/μ = z/(φ(z) − z(1 − Φ(z))) = ${f(rT)}/(${f(T.phi(rT))} − ${f(rT)} × ${f(1 - T.Phi(rT))}) = ${f(rT)}/${f(sl)} = ${f(c)}`) + eq(`1/μ − 2 = ${f(c)} ⇒ μ = 1/(${f(c)} + 2) = ${vv(mu)}`);
        } else if (t === 'CVaR') {
          const g = lm => T.rhoStd({ type: t, mu: Math.exp(lm) }) - rT;
          if (!(rT > 0)) throw new Error('El CVaR de la N(0,1) es positivo: el objetivo exige un ρ(−ỹ) mayor que 0.');
          const mu = Math.exp(T.bisect(lm => -g(lm), Math.log(1e-14), Math.log(1 - 1e-12), 1e-15, 300)); spF = { type: t, mu };
          how = `Hay que resolver CVaR<sub>1−μ</sub>(−ỹ) = φ(Φ<sup>−1</sup>(μ))/μ = ${f(rT)}. Como el CVaR crece al bajar μ, se resuelve numéricamente: μ = ${vv(mu)}, es decir, nivel 1 − μ = ${vv(1 - mu)} (comprobación: φ(${f(T.PhiInv(mu))})/${f(mu)} = ${f(T.rhoStd(spF))})`;
        } else {
          const a = T.solveIncreasing(x => T.rhoStd({ type: t, a: x }) - rT, 1, 0.5); spF = { type: t, a };
          how = `Hay que encontrar a tal que ${rn({ type: t, a: 1 }).replace(/<sub>1<\/sub>/, '<sub>a</sub>').replace('(−y)', '(−ỹ)')} = ${f(rT)}. Como crece con a, se resuelve numéricamente: a = ${vv(a)} (comprobación: ${f(T.rhoStd(spF))})`;
        }
        const par = byMu ? (t === 'VaR' || t === 'CVaR' ? 1 - spF.mu : spF.mu) : spF.a;
        const rhoN = m + T.rhoStd(spF) * s, PN = rhoN - R0;
        R.tile(t === 'VaR' || t === 'CVaR' ? 'Nivel 1 − μ buscado' : byMu ? 'μ buscado' : 'a buscado', par, { main: true }); R.key('par', par); if (byMu) R.key('mu', spF.mu);
        R.sec('Parámetro de la medida');
        R.ans(`Parámetro de la medida.`, `Con la misma cartera (y ≈ N(${f(m)}; ${f(s)})), la medida ${rn(spF).replace(/<sub>[^<]*<\/sub>/, t === 'Expectil' ? '<sub>μ</sub>' : '<sub>1−μ</sub>')} cumple ρ(−y) = m + s·ρ(−ỹ). Primero se traduce el objetivo a un valor de ρ(−ỹ). ${objTxt}Después se busca el parámetro. ${how}${how.endsWith('</div>') ? '' : '.'}` +
          `${how.endsWith('</div>') ? '' : '<br>'}Comprobación: con ${rn(spF)}, ρ(−y) = ${f(m)} + ${f(T.rhoStd(spF))} × ${f(s)} = ${f(rhoN)}, la prima es ${f(PN)}${ob === 'k1' ? ` y el recargo de seguridad máximo ${f(PN)}/${f(m)} − 1 = ${f(PN / m - 1)}` : ob === 'k2' ? ` y el recargo por riesgo máximo (${f(PN)} − ${f(m)})/${f(rhoN)} = ${f((PN - m) / rhoN)}` : ''}.`);
      }

      // ── reaseguro ──
      const reX = (V.raw.reX || []).filter(r => String(r.e || '').trim());
      const multi = V.b('reOn') && (reX.length || V.b('soloR') || V.b('dsOn') || V.b('apAdit') || !isN);
      if (multi) {
        P.reaMulti(R, { src: { D, normal: isN, m, s, ex: '', kind: isN ? 'normal' : Fy.fam, rhoY: rho }, sp, spR: V.b('mrOn') ? P.buildMeas(V, 'mr_') : null, R0, k1: V.n('k1r'), k2: V.n('k2r'), trs: [{ e: V.s('re'), t: V.s('reT') }, ...reX], solo: V.b('soloR'), adit: V.b('apAdit'), perd: V.b('apPerdRe'), rec: true, inline: true, ds: V.b('dsOn') ? { rows: V.rows('ds_cart'), U1: V.nOpt('dsU1'), U2: V.nOpt('dsU2') } : null });
      }
      if (V.b('reOn') && !multi) {
        const sE = P.subE(V.s('re'), m); let tr; try { tr = T.parseTreaty(sE.s); } catch (e) { throw new Error('Reaseguro: ' + e.message); }
        if (sE.used) R.note(`Umbral en función de la media: ${T.fmt(sE.used.k)}·𝔼(y) = ${T.fmt(sE.used.k)} × ${T.fmt(m)} = ${T.fmt(sE.used.U)}.`);
        const yc = V.s('reT') === 'r' && !tr.fixedC ? T.plComplement(tr) : tr, yr = T.plComplement(yc);
        const k1r = V.n('k1r'), k2r = V.n('k2r');
        const C = T.transformDist(D, yc), Rr = T.transformDist(D, yr);
        // Con medida comonótona aditiva y tratado comonótono: ρ(−y_c) = a₀ρ(−y) + Σ aᵢρ(−(y − Uᵢ)⁺), usando el ρ(0,1) indicado para la parte proporcional
        const addv = T.comonotoneAdditive(sp) && T.plSlopes(yc).every(x => x.slope >= -1e-12 && x.slope <= 1 + 1e-12);
        const rhoc = addv ? yc.a0 * rho + yc.layers.reduce((a, l) => a + l.a * LR(l.U), 0) : T.risk(C, sp);
        const spR = V.b('mrOn') ? P.buildMeas(V, 'mr_') : sp, otraR = V.b('mrOn');
        const rhocR = otraR ? T.risk(C, spR) : rhoc;
        const Eyc = C.mean, PR = (1 + k1r) * Eyc + k2r * rhocR, rhor = addv ? rho - rhoc : T.risk(Rr, sp);
        if (otraR) R.key('rhocR', rhocR);
        const shift = (PR - rhoc) / rho, Pt = P0 + PR - rhoc, e1 = ext(Pt);
        const conv = PR < rhoc;
        if (!V.b('piSym')) {
        R.tile('Precio del reaseguro Π<sub>R</sub>', PR).tile('Prima de la cartera con reaseguro', Pt, { main: true }).tile('k₁ máx. con reaseguro', e1.k1).tile('k₂ máx. con reaseguro', e1.k2);
        R.key('rhor', rhor).key('Eyc', Eyc).key('rhoc', rhoc).key('PR', PR).key('primaRe', Pt).key('k1Re', e1.k1).key('k2Re', e1.k2).key('shift', shift);
        R.step('Reaseguro: riesgo cedido y precio', eq(`y<sub>c</sub> = ${T.treatyToString(yc)}; &nbsp; y<sub>r</sub> = ${T.treatyToString(yr)}`) +
          yc.layers.map(l => eq(P.slFormula({ D, normal: isN, m, s }, l.U))).join('') +
          eq(`𝔼(y<sub>c</sub>) = ${vv(Eyc)}; &nbsp; ${rn(sp, '−y<sub>c</sub>')} = ${vv(rhoc)}`) +
          (otraR ? eq(`La reaseguradora usa ${rn(spR, '−y<sub>c</sub>')} = ${vv(rhocR)}`) : '') +
          eq(`Π<sub>R</sub> = (1 + ${f(k1r)})·${f(Eyc)} + ${f(k2r)}·${f(rhocR)} = ${vv(PR)}`));
        R.step('Nueva relación de recargos (ec. 78)', eq(`(Π<sub>R</sub> − ${rn(sp, '−y<sub>c</sub>')})/${rn(sp)} = (${f(PR)} − ${f(rhoc)})/${f(rho)} = ${vv(shift)}`) +
          eq(relTxt(shift)) + eq(`k₂ = 0 ⇒ k₁ = ${vv(e1.k1)}; &nbsp; k₁ = 0 ⇒ k₂ = ${vv(e1.k2)}; &nbsp; k₁ = −1 ⇒ k₂ = ${vv(e1.k2m1)}; &nbsp; prima de la cartera = ${f(rho)} ${PR - rhoc < 0 ? '−' : '+'} ${f(Math.abs(PR - rhoc))} = ${vv(Pt)}`) +
          (conv ? '<span class="okb">El reaseguro conviene</span> (ec. 77): Π<sub>R</sub> < ρ(−y<sub>c</sub>), así que la prima baja.' : '<span class="badb">El reaseguro no conviene</span>: Π<sub>R</sub> ≥ ρ(−y<sub>c</sub>), la prima sube.'));
        }
        const src = { D, normal: isN, m, s }, ycs = T.treatyToString(yc), lay = yc.layers;
        const sj = arr => arr.filter(Boolean).join(' + ').replace(/\+ −/g, '− ').replace(/\+ -/g, '− ');
        const cfn = a => a < 0 ? '−' + f(-a) : f(a);
        const cf = a => Math.abs(Math.abs(a) - 1) < 1e-12 ? (a < 0 ? '−' : '') : (a < 0 ? '−' + f(-a) : f(a)) + '·';
        const CM = P.comonoAns(yc, yr, V.s('reT'));
        R.sec('Reaseguro: comonotonía');
        R.ans('Requerimientos del reaseguro.', CM.html);
        R.tile('Comonotonía', CM.ok ? 'Sí ✓' : 'No ✗', { hint: 'pendientes de y<sub>c</sub> e y<sub>r</sub> en [0, 1]' }); R.key('comono', CM.ok ? 1 : 0);
        R.table('Pendientes por tramos', ['Tramo de y', 'Pendiente de y<sub>c</sub>', 'Pendiente de y<sub>r</sub>', '¿En [0, 1]?'], CM.sl.map(x => [`${x.from > 0 ? f(x.from) + ' ≤ ' : ''}y${isFinite(x.to) ? ' < ' + f(x.to) : ''}`, x.slope, 1 - x.slope, x.slope >= -1e-12 && x.slope <= 1 + 1e-12 ? 'Sí' : 'No']));
        R.sec('Recargos con reaseguro');
        const EycTxt = `𝔼(y<sub>c</sub>) = ${sj([yc.a0 ? `${cf(yc.a0)}𝔼(y)` : '', ...lay.map(l => `${cf(l.a)}𝔼((y − ${f(l.U)})<sup>+</sup>)`)])} = ${sj([yc.a0 ? `${cfn(yc.a0)} × ${f(m)}` : '', ...lay.map(l => `${cfn(l.a)} × ${f(D.SL(l.U))}`)])} = ${vv(Eyc)}`.replace(/ = 1 × [\d.,−]+(?= = )/, '');
        const rhocTxt = addv ? P.comonoLine(yc, sp) + eq(`${rn(sp, '−y<sub>c</sub>')} = ${sj([yc.a0 ? `${cf(yc.a0)}${Rn}` : '', ...lay.map(l => `${cf(l.a)}${rn(sp, '−(y − ' + f(l.U) + ')<sup>+</sup>')}`)])} = ${sj([yc.a0 ? `${cfn(yc.a0)} × ${f(rho)}` : '', ...lay.map(l => `${cfn(l.a)} × ${f(LR(l.U))}`)])} = ${vv(rhoc)}`.replace(/ = 1 × [\d.,−]+(?= = )/, '')) + lay.map(l => eq(P.layerFormula(src, sp, l.U, LR(l.U), r01o !== null ? rho : null))).join('')
          : sp.type === 'Expectil' ? (() => { const cc = (1 - 2 * sp.mu) / sp.mu, sl = C.SL(rhoc); return `${Rn} no es comonótona aditiva, así que el riesgo cedido no es la suma de los riesgos de sus partes y se calcula directamente sobre la distribución de y<sub>c</sub>: el expectil es el valor z que cumple` + eq(`z = 𝔼(y<sub>c</sub>) + ((1 − 2μ)/μ)·𝔼((y<sub>c</sub> − z)<sup>+</sup>) = ${f(Eyc)} + ${f(cc)}·𝔼((y<sub>c</sub> − z)<sup>+</sup>)`) + `Resolviendo numéricamente, ${rn(sp, '−y<sub>c</sub>')} = z = ${vv(rhoc)} (comprobación: ${f(Eyc)} + ${f(cc)} × ${f(sl)} = ${f(Eyc + cc * sl)}).`; })()
          : `${Rn} no es comonótona aditiva, así que se calcula directamente sobre la distribución de y<sub>c</sub>:` + eq(P.genExplain(sp, C, rhoc, 'otra').replace(/\(−y\)/g, '(−y<sub>c</sub>)').replace(/ \(ec\. [\d, ]+\)/g, ''));
        R.ans('Riesgo cedido.', `${sE.used ? `El umbral del stop-loss es un ${T.fmt((sE.used.k - 1) * 100)} % por encima del coste esperado: U = ${T.fmt(sE.used.k)}·𝔼(y) = ${T.fmt(sE.used.k)} × ${f(m)} = ${f(sE.used.U)}. ` : ''}Como se ha visto, el riesgo cedido es y<sub>c</sub> = ${ycs}. Su esperanza es` + eq(EycTxt) +
          (lay.length ? `donde, para y normal,` + lay.map(l => eq(P.slFormula(src, l.U))).join('') : '') + rhocTxt);
        if (V.b('piSym')) {
          const base = rho - R0 - rhoc, A1 = base / m - 1, A2 = (base - m) / rho, A3 = base / rho;
          const lin = (a, pt) => `${f(a)} + ${pt}`;
          const RnC = rn(sp, '−y<sub>c</sub>');
          R.key('piBase', base).key('piK1a', A1).key('piK2a', A2).key('piK2m1a', A3);
          R.ans('Prima con reaseguro en función de π.', `La reaseguradora cobra un precio π por asumir y<sub>c</sub>. La cedente deja de soportar el riesgo cedido ${RnC} = ${f(rhoc)} y a cambio paga π, así que la prima de la cartera es` +
            eq(`Π(π) = ${Rn} − R₀ − ${RnC} + π = ${f(rho)}${R0 ? ' − ' + f(R0) : ''} − ${f(rhoc)} + π = ${f(base)} + π`) +
            `Con π ≤ ${RnC} = ${f(rhoc)} (lo que supone el enunciado) el reaseguro conviene: Π(π) ≤ ${f(rho - R0)}, la prima sin reaseguro. Un precio razonable no baja de la prima pura de lo cedido, 𝔼(y<sub>c</sub>) = ${f(Eyc)}, así que π ∈ [${f(Eyc)}; ${f(rhoc)}] y Π ∈ [${f(base + Eyc)}; ${f(base + rhoc)}].`)
          .ans('Recargos de la cartera en función de π.', `Igualando Π(π) = (1 + k₁)𝔼(y) + k₂${Rn}:` +
            eq(`k₂ = 0 ⇒ k₁,máx = Π(π)/𝔼(y) − 1 = (${f(base)} + π)/${f(m)} − 1 = ${lin(A1, `π/${f(m)}`)}`) +
            eq(`k₁ = 0 ⇒ k₂,máx = (Π(π) − 𝔼(y))/${Rn} = (${f(base)} + π − ${f(m)})/${f(rho)} = ${lin(A2, `π/${f(rho)}`)}`) +
            eq(`k₁ = −1 ⇒ k₂ = Π(π)/${Rn} = ${lin(A3, `π/${f(rho)}`)}`) +
            `Los mínimos son 0. Para π entre ${f(Eyc)} y ${f(rhoc)}: k₁,máx ∈ [${f(A1 + Eyc / m)}; ${f(A1 + rhoc / m)}] y k₂,máx ∈ [${f(A2 + Eyc / rho)}; ${f(A2 + rhoc / rho)}]. Cuanto más barato el reaseguro, menores los recargos.`);
          if (c && rows) R.ans('Recargos y primas de cada póliza en función de π.', `El recargo de seguridad de cada póliza es el de la cartera; el de riesgo se multiplica por el coeficiente reductor ${Rn}/Σ nᵢρ(−yᵢ) = ${f(rho)}/${f(sumR)} = ${f(c)} (así π/${f(rho)} × ${f(c)} = π/${f(sumR)}):` +
            eq(`k₂,máx por póliza = ${f(c)} × (${lin(A2, `π/${f(rho)}`)}) = ${lin(A2 * c, `π/${f(sumR)}`)}<br>k₂ por póliza con k₁ = −1 = ${lin(A3 * c, `π/${f(sumR)}`)}`) + `Primas de cada tipo (Πᵢ = (1 + k₁)𝔼(yᵢ) + k₂ρ(−yᵢ)):` +
            eq(rows.map((r, i) => `Tipo ${i + 1}: k₂ = 0 ⇒ Π = (1 + k₁)·${f(r.E)} = ${lin((1 + A1) * r.E, `${f(r.E)}·π/${f(m)}`)}; &nbsp; k₁ = 0 ⇒ Π = ${f(r.E)} + k₂·${f(r.r)} = ${lin(r.E + A2 * c * r.r, `${f(r.r)}·π/${f(sumR)}`)}; &nbsp; k₁ = −1 ⇒ Π = ${lin(A3 * c * r.r, `${f(r.r)}·π/${f(sumR)}`)}`).join('<br>')) +
            `Comprobación: Σ nᵢΠᵢ = ${f(base)} + π en los tres casos.`);
        } else {
          R.ans('Precio del reaseguro.', `${otraR ? (spR.type === 'VaR' ? `La reaseguradora mide el riesgo con el VaR. Como y<sub>c</sub> es una función no decreciente de y, su VaR es la función aplicada al VaR de y: VaR(−y) = ${f(D.VaR(spR.mu))}, así que ${rn(spR, '−y<sub>c</sub>')} = y<sub>c</sub>(${f(D.VaR(spR.mu))}) = ${vv(rhocR)}. ` : `La reaseguradora mide el riesgo con ${rn(spR, '−y<sub>c</sub>')} = ${vv(rhocR)} (calculado sobre la distribución de y<sub>c</sub>). `) : ''}Con sus recargos k₁ʳ = ${f(k1r)} y k₂ʳ = ${f(k2r)}:` + eq(`Π<sub>R</sub> = (1 + k₁ʳ)𝔼(y<sub>c</sub>) + k₂ʳ${rn(spR, '−y<sub>c</sub>')} = ${f(1 + k1r)} × ${f(Eyc)} + ${f(k2r)} × ${f(rhocR)} = ${vv(PR)}`) +
            `${conv ? `Como Π<sub>R</sub> < ${rn(sp, '−y<sub>c</sub>')} (${f(PR)} < ${f(rhoc)}), el reaseguro conviene a la cedente: le cuesta menos que el riesgo del que se libra.` : `Como Π<sub>R</sub> ≥ ${rn(sp, '−y<sub>c</sub>')} (${f(PR)} ≥ ${f(rhoc)}), el reaseguro no conviene: cuesta más que el riesgo que cede.`}`);
          R.ans('Prima y recargos con reaseguro.', `Al comprar el reaseguro, la cedente deja de soportar el riesgo cedido ${rn(sp, '−y<sub>c</sub>')} y a cambio paga Π<sub>R</sub>, así que la prima de la cartera cambia en Π<sub>R</sub> − ${rn(sp, '−y<sub>c</sub>')}:` +
            eq(`Π = ${Rn} − R₀ + (Π<sub>R</sub> − ${rn(sp, '−y<sub>c</sub>')}) = ${f(rho)}${R0 ? ' − ' + f(R0) : ''} + (${f(PR)} − ${f(rhoc)}) = ${vv(Pt)}`) +
            (addv ? `(Equivalentemente, Π = ρ(−y<sub>r</sub>) + Π<sub>R</sub> − R₀, porque por comonotonía ρ(−y<sub>r</sub>) = ${Rn} − ${rn(sp, '−y<sub>c</sub>')}.) ` : '') +
            `La relación entre recargos se desplaza en (Π<sub>R</sub> − ${rn(sp, '−y<sub>c</sub>')})/${Rn} = (${f(PR)} − ${f(rhoc)})/${f(rho)} = ${f(shift)}:` + eq(relTxt(shift)) +
            `• k₂ = 0 ⇒ k₁,máx = Π/𝔼(y) − 1 = ${f(Pt)}/${f(m)} − 1 = ${vv(e1.k1)}<br>• k₁ = 0 ⇒ k₂,máx = (Π − 𝔼(y))/${Rn} = (${f(Pt)} − ${f(m)})/${f(rho)} = ${vv(e1.k2)}${c ? `; para cada póliza, k₂ = ${f(e1.k2)} × ${f(c)} = ${vv(e1.k2 * c)}` : ''}<br>• k₁ = −1 ⇒ k₂ = Π/${Rn} = ${f(Pt)}/${f(rho)} = ${vv(e1.k2m1)}${c ? `; para cada póliza, k₂ = ${f(e1.k2m1)} × ${f(c)} = ${vv(e1.k2m1 * c)}` : ''}.<br>${conv ? 'Ambos recargos bajan respecto de la situación sin reaseguro.' : 'Ambos recargos suben respecto de la situación sin reaseguro.'}`);
          R.key('k2m1Re', e1.k2m1); if (c) R.key('k2Rep', e1.k2 * c).key('k2m1Rep', e1.k2m1 * c);
          polTable('Con reaseguro', Pt, 're');
          R.sec('Apreciación').ans('¿Reasegurar o no?', conv
            ? `<b>Conviene reasegurar.</b> La prima de la cartera baja de ${f(P0)} a ${vv(Pt)} (un ${((P0 - Pt) / P0 * 100).toFixed(1).replace('.', ',')} % menos) y los recargos máximos pasan de k₁ = ${f(e0.k1)} y k₂ = ${f(e0.k2)} a k₁ = ${f(e1.k1)} y k₂ = ${f(e1.k2)}, porque la reaseguradora cobra Π<sub>R</sub> = ${f(PR)}, menos que el riesgo que se lleva, ${rn(sp, '−y<sub>c</sub>')} = ${f(rhoc)}.`
            : `<b>No conviene reasegurar.</b> La prima de la cartera sube de ${f(P0)} a ${vv(Pt)} (un ${((Pt - P0) / P0 * 100).toFixed(1).replace('.', ',')} % más), porque la reaseguradora cobra Π<sub>R</sub> = ${f(PR)}, más que el riesgo que se lleva, ${rn(sp, '−y<sub>c</sub>')} = ${f(rhoc)}.`);
          const plr = C.sf(PR); R.key('plr', plr);
          R.step('Probabilidad de pérdidas para la reaseguradora', eq(`IP(y<sub>c</sub> > Π<sub>R</sub>) = ${vv(plr)}`));
          const iv = P.invTreaty(yc, PR), ys = iv.y, zs = (ys - m) / s;
          if (V.b('apPerdRe')) R.ans('Pérdidas de la reaseguradora.', `La reaseguradora pierde dinero cuando lo que paga supera lo que cobra, y<sub>c</sub> > Π<sub>R</sub> = ${f(PR)}. Como y<sub>c</sub> = ${ycs} es creciente en y, esto equivale a y > y*, con y<sub>c</sub>(y*) = Π<sub>R</sub>. ` + iv.txt + (isFinite(ys) ? `Por tanto` + eq(`IP(y<sub>c</sub> > Π<sub>R</sub>) = IP(y > ${f(ys)}) = 1 − Φ((${f(ys)} − ${f(m)})/${f(s)}) = 1 − Φ(${f(zs, 6)}) ${plr < 1e-12 ? '≈ 0' : '= ' + vv(plr)}`) + (plr < 1e-6 ? 'Es prácticamente imposible que la reaseguradora pierda: cobra mucho más de lo que se espera que pague.' : '') : ''));
        }
      }

      // ── reaseguro óptimo (barrido) ──
      if (V.b('optOn')) {
        const D0 = T.normal(m, s);
        P.reaOptimo(R, { src: { D: D0, normal: true, m, s, ex: '', kind: 'normal' }, sp, spR: V.b('mrOn') ? P.buildMeas(V, 'mr_') : sp, own: V.b('mrOn'), rhoY: rho, R0, k1: V.n('k1r'), k2: V.n('k2r'), cp: V.s('optTipo') === 'cp', U1: V.nOpt('optU1') ?? Math.max(0, m - 3 * s), U2: V.nOpt('optU2') ?? D0.VaR(0.001), n: V.nOpt('optN') || 41, inline: true, c });
      }
      // ── inversión ──
      if (V.b('invOn')) {
        R.sec('Inversión de las primas');
        const r0 = V.n('r0'), act = V.rows('act');
        if (!act.length) throw new Error('Añade al menos un activo arriesgado.');
        const n = act.length, A = act.map((a, i) => act.map((b, j) => i === j ? a.sd * a.sd : 0));
        const cs = V.s('corr').trim();
        if (cs) for (const part of cs.split(/[;|]+/)) {
          const mm = part.trim().match(/^(\d+)\s*-\s*(\d+)\s*:\s*(.+)$/);
          if (!mm) throw new Error('Correlaciones: usa el formato «1-2: 0,5».');
          const i = +mm[1] - 1, j = +mm[2] - 1, rv = T.parseNum(mm[3]);
          if (isNaN(rv)) throw new Error('Correlación no válida: ' + part);
          if (!(i >= 0 && j >= 0 && i < n && j < n) || i === j) { if (n > 1) R.warn(`Se ignora la correlación «${part.trim()}»: no hay activo ${Math.max(i, j) + 1}.`); continue; }
          A[i][j] = A[j][i] = rv * act[i].sd * act[j].sd;
        }
        const ex = act.map(a => a.mu - r0), Ai = inv(A), B = mv(Ai, ex).map(v => v / r01);
        const BAB = dot(B, mv(A, B));
        if (!(BAB < 1)) throw new Error('BᵗAB ≥ 1: con estos activos el riesgo se puede hacer tan negativo como se quiera (revisa los datos).');
        const M = 1 / Math.sqrt(1 - BAB);
        const step = Pp => {
          const x = B.map(b => M * s / Pp * b), x0 = 1 - x.reduce((a, b) => a + b, 0);
          const Er = dot(act.map(a => a.mu), x);
          const rr = -R0 - Pp + m + Pp * (-r0 * x0 - Er + r01 * Math.sqrt(dot(x, mv(A, x)) + s * s / (Pp * Pp)));
          return { x, x0, rr, Pn: Pp + rr / (1 + r0) };
        };
        const it = [step(P0)];
        if (V.b('iter')) for (let k = 0; k < 30 && Math.abs(it[it.length - 1].rr) > 1e-9 * P0; k++) it.push(step(it[it.length - 1].Pn));
        const last = it[it.length - 1], first = it[0];
        const Pf = V.b('iter') ? last.Pn : first.Pn, e2 = ext(Pf);
        R.tile('Riesgo con la inversión ρ(R)', first.rr).tile('Nueva prima Π*', Pf, { main: true }).tile('k₁ máx. con inversión', e2.k1).tile('k₂ máx. con inversión', e2.k2);
        R.key('rhoR', first.rr).key('primaInv', Pf).key('k1Inv', e2.k1).key('k2Inv', e2.k2).key('x0', first.x0); first.x.forEach((v, i) => R.key('x' + (i + 1), v));
        if (c) R.key('k2Invp', e2.k2 * c);
        const wtxt = o => `x₀ = ${f(o.x0)} (sin riesgo)${o.x.map((v, i) => `, x${i + 1} = ${f(v)}`).join('')}`;
        R.step('Cartera de valores óptima (ec. 80–82)', eq(`A = matriz de covarianzas; 𝔼(r − r₀) = (${ex.map(v => f(v)).join('; ')})`) +
          eq(`B = (1/ρ<sub>(0,1)</sub>)A<sup>−1</sup>𝔼(r − r₀) = (${B.map(v => f(v)).join('; ')}); &nbsp; BᵗAB = ${f(BAB)}; &nbsp; M = 1/√(1 − BᵗAB) = ${vv(M)}`) +
          eq(`x = M·σ(y)/Π·B ⇒ ${wtxt(first)}`) +
          eq(`ρ(R) = −R₀ − Π + 𝔼(y) + Π(−r₀x₀ − 𝔼(r)x + ρ<sub>(0,1)</sub>√(xᵗAx + σ²(y)/Π²)) = ${vv(first.rr)}`) +
          eq(`Π* = Π + ρ(R)/(1 + r₀) = ${f(P0)} ${first.rr < 0 ? '−' : '+'} ${f(Math.abs(first.rr))}/${f(1 + r0)} = ${vv(first.Pn)}`) +
          (V.b('iter') ? `Repitiendo el cálculo con la nueva prima (${it.length} iteraciones) el riesgo global se anula: Π* = ${vv(last.Pn)}, ${wtxt(last)}.` : '') +
          eq(`Nuevos recargos: k₂ = 0 ⇒ k₁ = ${vv(e2.k1)}; &nbsp; k₁ = 0 ⇒ k₂ = ${vv(e2.k2)}${c ? ` (por póliza ${f(e2.k2 * c)})` : ''}; &nbsp; k₁ = −1 ⇒ k₂ = ${vv(e2.k2m1)}${c ? ` (por póliza ${f(e2.k2m1 * c)})` : ''}`));
        const Ai0 = mv(Ai, ex), sA = Ai0.reduce((a, b) => a + b, 0);
        R.table('Estrategia de inversión con la prima cobrada', ['Destino', 'Peso', 'Importe = Π·peso'],
          [...first.x.map((v, i) => [`Activo ${i + 1}`, v, P0 * v]), ['Activo sin riesgo', first.x0, P0 * first.x0], ['Total', 1, P0]]);
        const Am = A.map(r => '(' + r.map(v => f(v)).join('; ') + ')').join(', '), xs = first.x, xAx = dot(xs, mv(A, xs)), Erx = dot(act.map(a => a.mu), xs);
        R.ans('Inversión de las primas: cartera óptima.', `Lo recaudado se invierte en un activo sin riesgo (rentabilidad r₀ = ${f(r0)}) y en ${n === 1 ? `un activo arriesgado normal (p. ej. un índice bursátil) de media ${f(act[0].mu)} y desviación ${f(act[0].sd)}. Con un solo activo, A = σ² y la matriz de co` : `${n} activos arriesgados normales. Su matriz de co`}varianzas (σᵢσⱼρᵢⱼ) y sus rentabilidades en exceso sobre r₀ son` +
          eq(`A = [${Am}]; &nbsp; 𝔼(r − r₀) = (${ex.map(v => f(v)).join('; ')})`) +
          `La estrategia que minimiza el riesgo conjunto (actuarial y financiero) se obtiene con` +
          eq(`A<sup>−1</sup>𝔼(r − r₀) = (${Ai0.map(v => f(v)).join('; ')}) ⇒ B = A<sup>−1</sup>𝔼(r − r₀)/ρ<sub>(0,1)</sub> = (${B.map(v => f(v)).join('; ')})`) +
          eq(`BᵗAB = ${f(BAB)} ⇒ M = 1/√(1 − BᵗAB) = 1/√(1 − ${f(BAB)}) = ${vv(M)}`) +
          eq(`x = Mσ(y)B/Π = (${f(M)} × ${f(s)}/${f(P0)})·B ⇒ ${xs.map((v, i) => `x${i + 1} = ${f(v)}`).join('; ')}; &nbsp; x₀ = 1 − Σxᵢ = ${f(first.x0)}`) +
          `Es decir, se invierte un ${pct(first.x0)} de la prima en el activo sin riesgo y ${xs.map((v, i) => `un ${pct(v)} en el activo ${i + 1}`).join(' y ')}.`);
        R.ans('Inversión de las primas: nueva prima y recargos.', `Con esa estrategia, 𝔼(r)ᵗx = ${f(Erx)} y xᵗAx = ${f(xAx)}, y el riesgo global es` +
          eq(`ρ(R) = −R₀ − Π + 𝔼(y) + Π(−r₀x₀ − 𝔼(r)ᵗx + ρ<sub>(0,1)</sub>√(xᵗAx + σ²(y)/Π²))<br>= ${R0 ? '−' + f(R0) + ' ' : ''}− ${f(P0)} + ${f(m)} + ${f(P0)} × (−${f(r0)} × ${f(first.x0)} − ${f(Erx)} + ${f(r01)} × √(${f(xAx)} + ${f(s)}²/${f(P0)}²)) = ${vv(first.rr)}`) +
          `${first.rr < 0 ? 'El riesgo es negativo: invertir permite rebajar la prima.' : 'El riesgo es positivo: la prima debe subir.'}` + eq(`Π* = Π + ρ(R)/(1 + r₀) = ${f(P0)} ${first.rr < 0 ? '−' : '+'} ${f(Math.abs(first.rr))}/${f(1 + r0)} = ${vv(first.Pn)}`) +
          (V.b('iter') ? `Repitiendo el cálculo con la nueva prima hasta que el riesgo se anula (${it.length} iteraciones): Π* = ${vv(last.Pn)}.<br>` : '') +
          `Los nuevos recargos salen de (1 + k₁)𝔼(y) + k₂ρ(−y) = Π*: k₂ = 0 ⇒ k₁ = ${f(Pf)}/${f(m)} − 1 = ${vv(e2.k1)}; k₁ = 0 ⇒ k₂ = (${f(Pf)} − ${f(m)})/${f(rho)} = ${vv(e2.k2)}${c ? `; por póliza, k₂ = ${f(e2.k2)} × ${f(c)} = ${vv(e2.k2 * c)}` : ''}; k₁ = −1 ⇒ k₂ = Π*/ρ(−y) = ${f(Pf)}/${f(rho)} = ${vv(e2.k2m1)}${c ? `; por póliza, k₂ = ${f(e2.k2m1)} × ${f(c)} = ${vv(e2.k2m1 * c)}` : ''}.`);
        R.ans('Inversión de las primas: importes.', `La parte arriesgada se reparte como la cartera de mercado, proporcional a A<sup>−1</sup>𝔼(r − r₀): (${Ai0.map(v => f(v / sA)).join('; ')}). Con la prima cobrada Π = ${f(P0)} se invierte ${first.x.map((v, i) => `${f(P0 * v)} en el activo ${i + 1}`).join(', ')} y ${f(P0 * first.x0)} en el activo sin riesgo.`);
      }
      return R;
    },
    examples: (() => {
      const own = [
      { id: 'j25-2c', label: 'Junio 2025 · Ej. 2c · k óptimo del stop-loss con SW₁ y PPVE 10 %', values: { m_rho: 'SW', m_a: '1', R0: '0', k1r: '0,1', k2r: '0', optOn: true, optTipo: 'sl' } },
      { id: 'e22-2c', label: 'Enero 2022 · Ej. 2c · k óptimo del stop-loss (y − k)⁺ con CVaR 99 % y k₁ʳ = k₂ʳ = 1 %', values: { src: 'tabla', cart: [{ n: '1000', E: '100', s: '1000', r: '10000' }, { n: '2500', E: '100', s: '950', r: '9000' }, { n: '4000', E: '150', s: '1800', r: '20000' }, { n: '3000', E: '200', s: '3000', r: '35000' }], m_rho: 'CVaR', m_lvl: '99', R0: '0', k1r: '0,01', k2r: '0,01', optOn: true, optTipo: 'sl', optU1: '900.000', optU2: '1.800.000', optN: '91' },
        expect: [{ k: 'Uopt', l: 'k óptimo', v: 1100000, src: 'tanteo con 5 umbrales' }, { k: 'pmin', l: 'Prima mínima', v: 1565624.278 }] },
      { id: 'p17cp', label: 'Propuesto 17 i-ii · cartera del 15, cuota-parte: retención r óptima (aceptante SDPT₂, 5 %, 2 %)', values: { src: 'tabla', cart: [{ n: '1000', E: '100', s: '1000', r: '2000' }, { n: '500', E: '80', s: '900', r: '1500' }, { n: '2000', E: '150', s: '1200', r: '1600' }, { n: '600', E: '100', s: '600', r: '1000' }], m_rho: 'WCVaR', m_wl: '5; 90; 99', m_wk: '0,1; 0,3; 0,6', R0: '0', k1r: '0,05', k2r: '0,02', optOn: true, optTipo: 'cp', mrOn: true, mr_rho: 'SDPT', mr_a: '2' } },
      { id: 'p17sl', label: 'Propuesto 17 iii-iv · misma cartera, stop-loss: prioridad U óptima (aceptante SDPT₂)', values: { src: 'tabla', cart: [{ n: '1000', E: '100', s: '1000', r: '2000' }, { n: '500', E: '80', s: '900', r: '1500' }, { n: '2000', E: '150', s: '1200', r: '1600' }, { n: '600', E: '100', s: '600', r: '1000' }], m_rho: 'WCVaR', m_wl: '5; 90; 99', m_wk: '0,1; 0,3; 0,6', R0: '0', k1r: '0,05', k2r: '0,02', optOn: true, optTipo: 'sl', mrOn: true, mr_rho: 'SDPT', mr_a: '2' } },
      { id: 'p15', label: 'Propuesto 15 ii-iv · 4 tipos de póliza, WCVaR = 0,1CVaR₅ + 0,3CVaR₉₀ + 0,6CVaR₉₉: recargos, reparto y sensibilidad a R₀', values: { src: 'tabla', cart: [{ n: '1000', E: '100', s: '1000', r: '2000' }, { n: '500', E: '80', s: '900', r: '1500' }, { n: '2000', E: '150', s: '1200', r: '1600' }, { n: '600', E: '100', s: '600', r: '1000' }], m_rho: 'WCVaR', m_wl: '5; 90; 99', m_wk: '0,1; 0,3; 0,6', R0: '0', apCuadro: true, apSensR0: true } },
      { id: 'clase-reg-f', label: 'Ejercicio de clase (Regresiones) · f) · cartera 1.000/2.000/3.000 obtenida por regresión, CVaR 95 %, k₂ = mitad de su máximo', values: { src: 'tabla', cart: [{ n: '1000', E: '89,02927384', s: '44,43239478', r: '91,08072471' }, { n: '2000', E: '91,04420445', s: '29,58252562', r: '91,5141813' }, { n: '3000', E: '72,43175067', s: '34,45577213', r: '75,93643419' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k2f: '0,5' },
        expect: [{ k: 'm', l: 'Media de la cartera', v: 488412.9348 }, { k: 'prima', l: 'Prima (riesgo) de la cartera', v: 493982.1775, src: 'macro Ind' }, { k: 'k1max', l: 'k₁ máximo', v: 0.011402734 }, { k: 'k2max', l: 'k₂ máximo (cartera)', v: 0.011274177 }, { k: 'k2p', l: 'k₂ máximo (póliza)', v: 0.011095913 }, { k: 'c', l: 'Coeficiente reductor', v: 0.984188241 }, { k: 'k1g', l: 'k₁ con k₂ = máx/2', v: 0.005701367 }, { k: 'c4_1', l: 'Prima grupo 1', v: 90.04217426 }, { k: 'c4_2', l: 'Prima grupo 2', v: 92.07099753 }, { k: 'c4_3', l: 'Prima grupo 3', v: 73.26600266 }],
        note: 'La solución usa ρ(0,1) = CVaR₉₅(N(0,1)) = 2,06323586; el exacto, φ(1,6449)/0,05, es 2,0627128. Este cuadro sale del Caso 4 (botón «Llevar la cartera a Recargos»).' },
      { id: 'nov10-g', label: 'Clase 10 nov. 2026 · g) · 5.000 pólizas (𝔼 = 2,275; σ = 4,2892), CVaR 95 %', values: { src: 'tabla', m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '1,6448536269514715', k1: '', cart: [{ n: '5000', E: '2,275', s: '4,289157842747222', r: '15,819965325458567' }], reOn: false, invOn: false },
        expect: [{ k: 'rho', l: 'Prima de la cartera', v: 11873.86644, src: 'macro D' }, { k: 'k1max', l: 'Recargo de seguridad máx.', v: 0.0438563902 }, { k: 'k2max', l: 'Recargo por riesgo máx.', v: 0.0420138159 }, { k: 'c', l: 'Coeficiente de reducción', v: 0.1501124205 }], note: 'Ejercicio de clase del 10 nov. 2026 (no es de examen). La solución (macros D y F) usa ρ(0,1) = 1,6449, el del VaR<sub>95%</sub>, aunque pide CVaR<sub>95%</sub>; se pone ese valor en «ρ(0,1) a usar» para reproducirla. Para el CVaR correcto, borra ese campo.' },
      { id: 'nov10-h', label: 'Clase 10 nov. 2026 · h) · reaseguro 0,8Y − 0,4(Y − 11.000)⁺, reaseguradora 1,01𝔼 + 0,01·VaR₉₅', values: { src: 'tabla', m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '1,6448536269514715', k1: '', cart: [{ n: '5000', E: '2,275', s: '4,289157842747222', r: '15,819965325458567' }], reOn: true, re: '0,8y − 0,4(y − 11.000)+', reT: 'c', k1r: '0,01', k2r: '0,01', mrOn: true, mr_rho: 'VaR', mr_lvl: '95', invOn: false },
        expect: [{ k: 'primaRe', l: 'Nueva prima', v: 11895.78615, src: 'solución (con 𝔼, VaR y CVaR cedidos de la macro C)' }], note: 'Ejercicio de clase del 10 nov. 2026 (no es de examen). La solución (macros D y F) usa ρ(0,1) = 1,6449, el del VaR<sub>95%</sub>, aunque pide CVaR<sub>95%</sub>; se pone ese valor en «ρ(0,1) a usar» para reproducirla. Para el CVaR correcto, borra ese campo. La solución toma de la macro C 𝔼(y<sub>c</sub>) = 8.944,53, VaR = 8.997,99 y CVaR = 9.102,04; ese VaR no cuadra con VaR<sub>95%</sub>(−y<sub>c</sub>) = 0,8·VaR − 0,4·(VaR − 11.000) de la normal, de ahí la diferencia. En ambos casos el reaseguro no compensa.' },
      { id: 'nov10-i', label: 'Clase 10 nov. 2026 · i) · inversión en dos índices (5 %, 9 %) y (8 %, 12 %), correlación 0,2', values: { src: 'tabla', m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '1,6448536269514715', k1: '', cart: [{ n: '5000', E: '2,275', s: '4,289157842747222', r: '15,819965325458567' }], reOn: false, invOn: true, r0: '0', act: [{ mu: '5%', sd: '9%' }, { mu: '8%', sd: '12%' }], corr: '1-2: 0,2' },
        expect: [{ k: 'x0', l: 'Peso activo sin riesgo', v: 0.8278509123, src: 'macro F' }, { k: 'x1', l: 'Peso índice 1', v: 0.0866445739 }, { k: 'x2', l: 'Peso índice 2', v: 0.0855045137 }, { k: 'rhoR', l: 'Riesgo actuarial + financiero', v: -61.94045111 }, { k: 'primaInv', l: 'Nueva prima de la cartera', v: 11811.92599 }], note: 'Ejercicio de clase del 10 nov. 2026 (no es de examen). La solución (macros D y F) usa ρ(0,1) = 1,6449, el del VaR<sub>95%</sub>, aunque pide CVaR<sub>95%</sub>; se pone ese valor en «ρ(0,1) a usar» para reproducirla. Para el CVaR correcto, borra ese campo.' },
      { id: 'nov10-j', label: 'Clase 10 nov. 2026 · j) · la mitad con franquicia anual 5', values: { src: 'tabla', m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '1,6448536269514715', k1: '', cart: [{ n: '2500', E: '2,275', s: '4,289157842747222', r: '15,819965325458567' }, { n: '2500', E: '0,6368078762429434', s: '3,30753588354234', r: '10,81996532545859' }], reOn: false, invOn: false },
        expect: [{ k: 'rho', l: 'Prima de la cartera', v: 7724.973481, src: 'macro D' }, { k: 'k1max', l: 'Recargo de seguridad máx.', v: 0.0611927448 }, { k: 'c1_1', l: 'Prima póliza sin franquicia (k₂ = 0)', v: 2.414213494 }, { k: 'c1_2', l: 'Prima póliza con franquicia (k₂ = 0)', v: 0.6757758981 }, { k: 'c3_1', l: 'Prima póliza sin franquicia (k₁ = 0)', v: 2.38081204 }, { k: 'c3_2', l: 'Prima póliza con franquicia (k₁ = 0)', v: 0.7091773524 }], note: 'Ejercicio de clase del 10 nov. 2026 (no es de examen). La solución (macros D y F) usa ρ(0,1) = 1,6449, el del VaR<sub>95%</sub>, aunque pide CVaR<sub>95%</sub>; se pone ese valor en «ρ(0,1) a usar» para reproducirla. Para el CVaR correcto, borra ese campo.' },
      { id: 'oct20-p', label: 'Clase 20 oct. 2026 · 5.000/2.000/2.000/1.000 pólizas, CVaR 95 %, k₁ = 15 %, reparto 75 % coste / 25 % riesgo', values: { apCuadro: true, src: 'tabla', cart: [{ n: '5000', E: '5', s: '30', r: '200' }, { n: '2000', E: '8', s: '50', r: '400' }, { n: '2000', E: '10', s: '70', r: '800' }, { n: '1000', E: '20', s: '200', r: '1400' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k1: '0,15', wE: '0,75', reOn: false, invOn: false },
        expect: [{ k: 'rho', l: 'Prima de la cartera', v: 96888.25583, src: 'hoja Oct_20_I' }, { k: 'k1max', l: 'Recargo de seguridad', v: 0.1961513065 }, { k: 'k2max', l: 'k₂ (k₁ = 0)', v: 0.1639853633 }, { k: 'k2g', l: 'k₂ con k₁ = 0,15', v: 0.0385831678 }, { k: 'c', l: 'Precio unidad de riesgo ρ/Σρᵢ', v: 0.0201850533 }, { k: 'mix_1', l: 'Prima mixta póliza 1', v: 5.494820064 }, { k: 'mix_4', l: 'Prima mixta póliza 4', v: 25.00703825 }], note: 'Hoja de clase (no es de examen). Usa φ con 2π ≈ 6,28, por eso se pone ρ(0,1) = 2,06323586.' },
      { id: 'oct20-cp', label: 'Clase 20 oct. 2026 · cuota-parte 30 % cedido, PPVE 10 %', values: { apCuadro: true, src: 'tabla', cart: [{ n: '5000', E: '5', s: '30', r: '200' }, { n: '2000', E: '8', s: '50', r: '400' }, { n: '2000', E: '10', s: '70', r: '800' }, { n: '1000', E: '20', s: '200', r: '1400' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k1: '0,15', reOn: true, re: '0,3y', reT: 'c', k1r: '0,1', k2r: '0', invOn: false },
        expect: [{ k: 'PR', l: 'Prima del reaseguro', v: 26730 }, { k: 'primaRe', l: 'Nueva prima', v: 94551.77908 }, { k: 'k1Re', l: 'k₁ (k₂ = 0)', v: 0.1673059146 }, { k: 'k2Re', l: 'k₂ (k₁ = 0)', v: 0.1398701934 }], note: 'Hoja de clase (no es de examen). Usa φ con 2π ≈ 6,28, por eso se pone ρ(0,1) = 2,06323586.' },
      { id: 'oct20-sl', label: 'Clase 20 oct. 2026 · stop-loss (y − 81.000)⁺, PPVE 10 %', values: { apCuadro: true, src: 'tabla', cart: [{ n: '5000', E: '5', s: '30', r: '200' }, { n: '2000', E: '8', s: '50', r: '400' }, { n: '2000', E: '10', s: '70', r: '800' }, { n: '1000', E: '20', s: '200', r: '1400' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k1: '0,15', reOn: true, re: '(y − 81.000)+', reT: 'c', k1r: '0,1', k2r: '0', invOn: false },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>) = s/√6,28', v: 3072.893613 }, { k: 'rhoc', l: 'CVaR cedido', v: 15888.25583 }, { k: 'primaRe', l: 'Nueva prima', v: 84380.18297 }, { k: 'k1Re', l: 'k₁ (k₂ = 0)', v: 0.041730654 }, { k: 'k2Re', l: 'k₂ (k₁ = 0)', v: 0.0348874376 }],
        note: 'Hoja de clase (no es de examen). Usa φ con 2π ≈ 6,28, por eso se pone ρ(0,1) = 2,06323586. Para que 𝔼(y<sub>c</sub>) salga exactamente como en la hoja (s/√6,28) activa «Usar 2π ≈ 6,28»; con π exacto da s/√(2π) = 3.072,12.' },
      { id: 'oct20-mx', label: 'Clase 20 oct. 2026 · mixto 0,2y + 0,6(y − 81.000)⁺, PPVE 10 %', values: { apCuadro: true, src: 'tabla', cart: [{ n: '5000', E: '5', s: '30', r: '200' }, { n: '2000', E: '8', s: '50', r: '400' }, { n: '2000', E: '10', s: '70', r: '800' }, { n: '1000', E: '20', s: '200', r: '1400' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k1: '0,15', reOn: true, re: '0,2y + 0,6(y − 81.000)+', reT: 'c', k1r: '0,1', k2r: '0', invOn: false },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 18043.73617 }, { k: 'rhoc', l: 'Riesgo cedido', v: 28910.60466 }, { k: 'primaRe', l: 'Nueva prima', v: 87825.76095 }, { k: 'k1Re', l: 'k₁ (k₂ = 0)', v: 0.0842686537 }, { k: 'k2Re', l: 'k₂ (k₁ = 0)', v: 0.0704498279 }], note: 'Hoja de clase (no es de examen). Usa φ con 2π ≈ 6,28, por eso se pone ρ(0,1) = 2,06323586. Activa «Usar 2π ≈ 6,28» para la 𝔼 del stop-loss exacta de la hoja.' },
      { id: 'oct20-inv', label: 'Clase 20 oct. 2026 · mercado financiero: dos activos (2 %, 10 %) y (3 %, 11 %), correlación 0,4', values: { src: 'tabla', cart: [{ n: '5000', E: '5', s: '30', r: '200' }, { n: '2000', E: '8', s: '50', r: '400' }, { n: '2000', E: '10', s: '70', r: '800' }, { n: '1000', E: '20', s: '200', r: '1400' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '2,06323586', k1: '0,15', reOn: false, invOn: true, r0: '0', act: [{ mu: '2%', sd: '10%' }, { mu: '3%', sd: '11%' }], corr: '1-2: 0,4' },
        expect: [{ k: 'x1', l: 'Peso activo I', v: 0.04210895 }, { k: 'x2', l: 'Peso activo II', v: 0.08115544 }, { k: 'rhoR', l: 'Riesgo actuarial-financiero', v: -157.9507536 }, { k: 'primaInv', l: 'Nueva prima', v: 96730.30508 }, { k: 'k1Inv', l: 'k₁ (k₂ = 0)', v: 0.1942012972 }, { k: 'k2Inv', l: 'k₂ (k₁ = 0)', v: 0.162355127 }], note: 'Hoja de clase (no es de examen). Usa φ con 2π ≈ 6,28, por eso se pone ρ(0,1) = 2,06323586. La hoja también da la cartera de mercado (0,3416; 0,6584) y lo que se invierte en cada activo.' },
      { id: 'oct6-cp', label: 'Clase 6 oct. 2026 · cartera 1.000/5.000/10.000, CVaR 95 %, cuota-parte con retención del 60 % (PPVE 1 %)', values: { apCuadro: true, src: 'tabla', cart: [{ n: '1000', E: '5', s: '10', r: '100' }, { n: '5000', E: '8', s: '12', r: '200' }, { n: '10000', E: '12', s: '25', r: '280' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '', k1: '0,005', reOn: true, re: '0,4y', reT: 'c', k1r: '0,01', k2r: '0', invOn: false },
        expect: [{ k: 'rho', l: 'CVaR<sub>95%</sub>(−y) = prima', v: 170484.6444, src: 'hoja Octubre_6' }, { k: 'k1max', l: 'k₁ máx.', v: 0.033240269 }, { k: 'k2max', l: 'k₂ máx.', v: 0.0321708995 }, { k: 'k2g', l: 'k₂ con k₁ = 0,005', v: 0.027331754 }, { k: 'c', l: 'Coeficiente reductor ρ/Σρᵢ', v: 0.0437140114 }, { k: 'PR', l: 'Coste del reaseguro 1,01·0,4·𝔼(y)', v: 66660 }, { k: 'primaRe', l: 'Nueva prima', v: 168950.7866 }, { k: 'k1Re', l: 'k₁ máx. con reaseguro', v: 0.0239441613 }, { k: 'k2Re', l: 'k₂ máx. con reaseguro', v: 0.0231738561 }],
        note: 'Hoja de clase (no es de examen). Reproduce las cuatro combinaciones del profesor: (k₁ máx; 0), (−1; k₂), (0; k₂ máx) y (0,005; k₂), con las primas de cada póliza y su suma.' },
      { id: 'oct6-sl', label: 'Clase 6 oct. 2026 · misma cartera con stop-loss de deducible 165.000 (PPVE 1 %)', values: { apCuadro: true, src: 'tabla', cart: [{ n: '1000', E: '5', s: '10', r: '100' }, { n: '5000', E: '8', s: '12', r: '200' }, { n: '10000', E: '12', s: '25', r: '280' }], m_rho: 'CVaR', m_lvl: '95', R0: '0', r01o: '', k1: '0,005', reOn: true, re: '(y − 165.000)+', reT: 'c', k1r: '0,01', k2r: '0', invOn: false },
        expect: [{ k: 'Eyc', l: '𝔼(y<sub>c</sub>)', v: 1055.634204, src: 'simulado (macro Riesgos_SL)' }, { k: 'rhoc', l: 'CVaR<sub>95%</sub>(−y<sub>c</sub>)', v: 5483.593023, src: 'simulado' }, { k: 'primaRe', l: 'Nueva prima', v: 166067.2419, src: 'con los valores simulados' }],
        note: 'La hoja usa 𝔼(y<sub>c</sub>) y el CVaR cedido simulados con la macro «Riesgos_SL»; los valores exactos son 𝔼(y<sub>c</sub>) = s·φ(0) = 1.060,766 y CVaR = s·2,0627 = 5.484,644.' },
      { id: 'j25-2a', label: 'Junio 2025 · Ej. 2a · SW₁, cartera de 4 tipos', values: { r01o: '1,603621301' }, expect: [{ k: 'prima', l: 'Prima de la cartera', v: 607586.1392, src: 'SW₁(N(0,1)) simulada 1,6036' }, { k: 'pk1_1', l: 'Prima tipo I (k₁)', v: 121.5172278 }, { k: 'pk2_1', l: 'Prima tipo I (k₂)', v: 128.8177159 }, { k: 'pk1_3', l: 'Prima tipo III (k₁)', v: 182.2758418 }, { k: 'pk2_3', l: 'Prima tipo III (k₂)', v: 178.8177159 }] },
      {
        id: 'e19-2abc', label: 'Enero 2019 · Ej. 2 · CVaR 95 %, reaseguro 0,5(y − 1,6M)+, inversión', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '1800' }, { n: '2500', E: '100', s: '950', r: '1600' }, { n: '4000', E: '150', s: '1800', r: '2800' }, { n: '3000', E: '200', s: '3000', r: '4500' }], m_rho: 'CVaR', m_lvl: '95', r01o: '2,064381357', reOn: true, re: '0,5(y − 1.600.000)+', reT: 'c', k1r: '0', k2r: '0,04', invOn: true, r0: '0', act: [{ mu: '4%', sd: '10%' }, { mu: '5%', sd: '12%' }], corr: '1-2: 0,5' },
        expect: [{ k: 'rho', l: 'CVaR<sub>95%</sub>(−y)', v: 1979154.3, src: 'ρ(0,1) simulado 2,064381357' }, { k: 'ratio', l: 'Ratio 𝔼/ρ', v: 0.783162788 }, { k: 'c', l: 'Factor por póliza', v: 0.064890305 }, { k: 'PR', l: 'Precio del reaseguro', v: 37589.464 }, { k: 'k2Re', l: 'k₂ con reaseguro', v: 0.140151349 }, { k: 'k1Re', l: 'k₁ con reaseguro', v: 0.178955578 }, { k: 'rhoR', l: 'ρ(R) con inversión', v: -11357.94322 }, { k: 'k2Inv', l: 'k₂ con inversión', v: 0.211098425 }, { k: 'k1Inv', l: 'k₁ con inversión', v: 0.269546036 }]
      },
      {
        id: 'e20-2', label: 'Enero 2020 · Ej. 2 · SW₁, reaseguro 0,1y + 0,5(y − 1,7M)+, inversión', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '10000' }, { n: '2500', E: '100', s: '950', r: '9000' }, { n: '4000', E: '150', s: '1800', r: '20000' }, { n: '3000', E: '200', s: '3000', r: '35000' }], m_rho: 'SW', m_a: '1', r01o: '1,603621301', reOn: true, re: '0,1y + 0,5(y − 1.700.000)+', reT: 'c', k1r: '0', k2r: '0,04', invOn: true, r0: '0', act: [{ mu: '6%', sd: '10%' }, { mu: '7%', sd: '12%' }], corr: '1-2: 0,4' },
        expect: [{ k: 'rho', l: 'SW<sub>1</sub>(−y)', v: 1883369.11, src: 'SW₁ simulada' }, { k: 'c', l: 'Factor por póliza', v: 0.008659168 }, { k: 'primaRe', l: 'Prima con reaseguro', v: 1778540.978 }, { k: 'k1Re', l: 'k₁ con reaseguro', v: 0.147445792 }, { k: 'k2Re', l: 'k₂ con reaseguro', v: 0.121346887 }, { k: 'x0', l: 'x₀', v: 0.403986972 }, { k: 'x1', l: 'x₁', v: 0.334781786 }, { k: 'x2', l: 'x₂', v: 0.261231242 }, { k: 'rhoR', l: 'ρ(R)', v: -34182.63398 }, { k: 'primaInv', l: 'Prima con inversión', v: 1849186.476 }]
      },
      {
        id: 'e18-2', label: 'Enero 2018 · Ej. 2 · SW₂, reaseguro mixto, inversión en 3 activos', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '1800' }, { n: '2500', E: '100', s: '950', r: '1600' }, { n: '4000', E: '150', s: '1800', r: '2800' }, { n: '3000', E: '200', s: '2000', r: '3000' }], m_rho: 'SW', m_a: '2', r01o: '2,444668919', reOn: true, re: '0,7y − 0,4(y − 1.600.000)+ − 0,3(y − 1.900.000)+', reT: 'c', k1r: '0', k2r: '0,1', invOn: true, r0: '0,5%', act: [{ mu: '4%', sd: '14%' }, { mu: '5%', sd: '16%' }, { mu: '1,8%', sd: '12%' }], corr: '1-2: 0,8' },
        expect: [{ k: 'rho', l: 'SW<sub>2</sub>(−y)', v: 1960647.987 }, { k: 'PR', l: 'Precio del reaseguro', v: 1188932.911 }, { k: 'k2Re', l: 'k₂ con reaseguro', v: 0.194719443 }, { k: 'k1Re', l: 'k₁ con reaseguro', v: 0.24630728 }, { k: 'rhoR', l: 'ρ(R)', v: -12937.57273 }, { k: 'k2Inv', l: 'k₂ con inversión', v: 0.202846414 }, { k: 'k1Inv', l: 'k₁ con inversión', v: 0.256587364 }],
        note: 'La solución usa SW₂ de la N(0,1) simulado (2,444668919, frente al exacto 2,406553681); se pone en «ρ(0,1) a usar». Las capas (y − U)<sup>+</sup> también están simuladas en la solución, de ahí las pequeñas diferencias restantes.'
      },
      { id: 'e17-2', label: 'Enero 2017 · Ej. 2 · SW₁, 0,7y − 0,4(y − 9M)+ con k₂ʳ = 90 %, inversión', values: { apPerdRe: true, cart: [{ n: '10000', E: '100', s: '1000', r: '1500' }, { n: '2500', E: '100', s: '900', r: '1000' }, { n: '10000', E: '150', s: '1200', r: '1800' }, { n: '4000', E: '150', s: '1100', r: '1500' }, { n: '30000', E: '200', s: '1400', r: '2000' }], m_rho: 'SW', m_a: '1', reOn: true, re: '0,7y − 0,4(y − 9.000.000)+', reT: 'c', k1r: '0', k2r: '0,9', invOn: true, r0: '0,5%', act: [{ mu: '2%', sd: '5%' }, { mu: '3%', sd: '6%' }], corr: '1-2: 0,8' } },
      { id: 'e16-2', label: 'Enero 2016 · Ej. 2 · SW₁, 0,7y − 0,2(y − 2M)+ con k = 2 %, inversión', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '1500' }, { n: '2000', E: '100', s: '900', r: '1000' }, { n: '3000', E: '150', s: '1200', r: '1800' }, { n: '4000', E: '100', s: '800', r: '1200' }, { n: '3000', E: '150', s: '1200', r: '1600' }, { n: '2000', E: '200', s: '1400', r: '2000' }], m_rho: 'SW', m_a: '1', reOn: true, re: '0,7y − 0,2(y − 2.000.000)+', reT: 'c', k1r: '0,02', k2r: '0,02', invOn: true, r0: '0,5%', act: [{ mu: '2%', sd: '4%' }], corr: '' } },
      { id: 'e15-3', label: 'Enero 2015 · Ej. 3 · SW₁, cuota-parte 80 % retenido, inversión', values: { cart: [{ n: '1000', E: '100', s: '800', r: '1500' }, { n: '2000', E: '100', s: '700', r: '1000' }, { n: '3000', E: '150', s: '1000', r: '1600' }, { n: '4000', E: '100', s: '600', r: '1000' }, { n: '5000', E: '250', s: '1100', r: '1800' }], m_rho: 'SW', m_a: '1', reOn: true, re: '0,2y', reT: 'c', k1r: '0,04', k2r: '0,02', invOn: true, r0: '1%', act: [{ mu: '5%', sd: '10%' }], corr: '' } },
      { id: 'e14-2', label: 'Enero 2014 · Ej. 2 · CVaR 70 %, cuota-parte 80 % retenido', values: { apMu: true, cart: [{ n: '1000', E: '100', s: '1000', r: '1500' }, { n: '2000', E: '100', s: '900', r: '1000' }, { n: '3000', E: '150', s: '1200', r: '1600' }, { n: '2000', E: '100', s: '800', r: '1000' }, { n: '1000', E: '150', s: '1200', r: '1500' }, { n: '1000', E: '200', s: '1400', r: '1800' }], m_rho: 'CVaR', m_lvl: '70', reOn: true, re: '0,2y', reT: 'c', k1r: '0,02', k2r: '0,02' } },
      { id: 'e22-2', label: 'Enero 2022 · Ej. 2a-b · CVaR 99 %, stop-loss (y − 1.550.000)+', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '10000' }, { n: '2500', E: '100', s: '950', r: '9000' }, { n: '4000', E: '150', s: '1800', r: '20000' }, { n: '3000', E: '200', s: '3000', r: '35000' }], m_rho: 'CVaR', m_lvl: '99', reOn: true, re: '(y − 1.550.000)+', reT: 'c', k1r: '0,01', k2r: '0,01' } },
      { id: 'e23-2', label: 'Enero 2023 · Ej. 2a · SW₁', values: { cart: [{ n: '2000', E: '150', s: '1000', r: '10000' }, { n: '5000', E: '150', s: '2000', r: '20000' }, { n: '3000', E: '200', s: '3000', r: '40000' }], m_rho: 'SW', m_a: '1' } },
      { id: 'e24-2', label: 'Enero 2024 · Ej. 2a-b · SDPT₁, reaseguro 0,8y − 0,7(y − 2,45M)+', values: { cart: [{ n: '2000', E: '150', s: '1000', r: '10000' }, { n: '5000', E: '250', s: '2000', r: '20000' }, { n: '3000', E: '300', s: '3000', r: '40000' }], m_rho: 'SDPT', m_a: '1', r01o: '0,906229677', reOn: true, re: '0,8y − 0,7(y − 2.450.000)+', reT: 'c', k1r: '0,01', k2r: '0,01' }, expect: [{ k: 'k1Re', l: 'Recargo de seguridad máx. tras reaseguro', v: 0.068270823 }, { k: 'k2Re', l: 'Recargo por riesgo máx. tras reaseguro', v: 0.063103962 }] },
      { id: 'j24-2', label: 'Junio 2024 · Ej. 2a · SW₁ (b: cambia a ρ = 2∫μCVaR → g(t)=t², a = 2)', values: { cart: [{ n: '2000', E: '150', s: '1000', r: '10000' }, { n: '5000', E: '250', s: '2000', r: '20000' }, { n: '3000', E: '300', s: '3000', r: '40000' }], m_rho: 'SW', m_a: '1' } },
      { id: 'j24-2b', label: 'Junio 2024 · Ej. 2b · ρ = ∫₀¹ 2μ·CVaR₁₋μ dμ (espectral con g(t) = t²)', values: { cart: [{ n: '2000', E: '150', s: '1000', r: '10000' }, { n: '5000', E: '250', s: '2000', r: '20000' }, { n: '3000', E: '300', s: '3000', r: '40000' }], m_rho: 'SPow', m_a: '2', apCuadro: true } },
      { id: 'j24-2c-pi', label: 'Junio 2024 · Ej. 2c · y_c = 0,9y − 0,6(y − 2.450.000)⁺ con SW₁, en función del precio π', values: { cart: [{ n: '2000', E: '150', s: '1000', r: '10000' }, { n: '5000', E: '250', s: '2000', r: '20000' }, { n: '3000', E: '300', s: '3000', r: '40000' }], m_rho: 'SW', m_a: '1', reOn: true, re: '0,9y - 0,6(y - 2.450.000)+', reT: 'c', piSym: true } },
      { id: 'e26-1', label: 'Enero 2026 · Ej. 1 · CVaR 95 %, y_r = 0,9y − 0,5(y − 1,7M)+, PPVE 10 %', values: { cart: [{ n: '4000', E: '100', s: '1000', r: '1500' }, { n: '5000', E: '80', s: '900', r: '1000' }, { n: '2000', E: '150', s: '1200', r: '1500' }, { n: '6000', E: '100', s: '600', r: '1000' }], m_rho: 'CVaR', m_lvl: '95', reOn: true, re: '0,9y − 0,5(y − 1.700.000)+', reT: 'r', k1r: '0,1', k2r: '0' }, expect: [{ k: 'primaRe', l: 'Prima con reaseguro', v: 1836503.238, src: 'fórmula cerrada' }, { k: 'k1Re', l: 'Recargo de seguridad máx.', v: 0.080296022 }, { k: 'k2Re', l: 'Recargo por riesgo máx.', v: 0.070507938 }] },
      { id: 'j26-1b', label: 'Junio 2026 · Ej. 1a–b · expectil 𝔈₀,₃ y μ para un recargo de seguridad máximo del 10 %', values: { cart: [{ n: '4000', E: '100', s: '1000', r: '1500' }, { n: '5000', E: '80', s: '900', r: '1000' }, { n: '2000', E: '150', s: '1200', r: '1500' }, { n: '6000', E: '100', s: '600', r: '1000' }], m_rho: 'Expectil', m_mu: '0,3', parOn: true, parObj: 'k1', parVal: '10%' }, expect: [{ k: 'mu', l: 'μ', v: 0.019591682, src: 'interpolación en tabla simulada' }] },
      { id: 'j26-1', label: 'Junio 2026 · Ej. 1a · expectil 𝔈₀,₃', values: { cart: [{ n: '4000', E: '100', s: '1000', r: '1500' }, { n: '5000', E: '80', s: '900', r: '1000' }, { n: '2000', E: '150', s: '1200', r: '1500' }, { n: '6000', E: '100', s: '600', r: '1000' }], m_rho: 'Expectil', m_mu: '0,3' }, expect: [{ k: 'm', l: 'm', v: 1700000 }, { k: 's', l: 's', v: 114411.5379 }] },
      { id: 'e25-2', label: 'Enero 2025 · Ej. 2a-b · CVaR 90 %, tramos 0,2 / 0,6 desde 425.000, PPVE 10 %', values: { cart: [{ n: '1000', E: '100', s: '1000', r: '1500' }, { n: '500', E: '80', s: '900', r: '1000' }, { n: '2000', E: '150', s: '1200', r: '1500' }, { n: '600', E: '100', s: '600', r: '1000' }], m_rho: 'CVaR', m_lvl: '90', reOn: true, re: 'tramos: 0:0,2; 425.000:0,6', reT: 'c', k1r: '0,1', k2r: '0' }, expect: [{ k: 'rho', l: 'CVaR<sub>90%</sub>(−y)', v: 617770.7964, src: 'con ρ(0,1) = 1,755428339 (2π ≈ 6,28)' }] }
    ];
      const ids = new Set(own.map(e => e.id)), CART0 = [{ n: '2.000', E: '150', s: '1.000' }, { n: '5.000', E: '250', s: '2.000' }, { n: '3.000', E: '300', s: '3.000' }];
      const conv = ex => {
        const v = ex.values, o = { reOn: true };
        if (v.y_src === 'cont' && v.y_c_fam === 'normal') Object.assign(o, { src: 'normal', m: v.y_c_normal_p_m, s: v.y_c_normal_p_s });
        else if (v.y_src === 'cont') { o.src = 'dist'; for (const k in v) if (k.startsWith('y_c_')) o['yd_' + k.slice(4)] = v[k]; }
        else Object.assign(o, { src: 'tabla', cart: v.y_cart || CART0 });
        for (const k in v) if (/^(m_|mr_|ds)/.test(k) || ['R0', 'mrOn', 'apAdit', 'soloR'].includes(k)) o[k] = v[k];
        const trs = v.trs || []; if (trs[0]) { o.re = trs[0].e; o.reT = trs[0].t || 'c'; } o.reX = trs.slice(1);
        o.k1r = v.k1 !== undefined ? v.k1 : '0,01'; o.k2r = v.k2 !== undefined ? v.k2 : '0,01'; if (!v.m_rho) { o.m_rho = 'CVaR'; o.m_lvl = '95'; } if (v.apPerd) o.apPerdRe = true;
        const id = ids.has(ex.id) ? ex.id + '-re' : ex.id; ids.add(id);
        const MAP = { prima: 'primaRe', Pr: 'PR', seg: 'k1Re', r0: 'k2Re', r1: 'k2m1Re', rhoY: 'rho' };
        const expect = trs.length === 1 && ex.expect ? ex.expect.map(x => Object.assign({}, x, { k: MAP[x.k] || x.k })) : ex.expect;
        return Object.assign({}, ex, { id, values: o, expect });
      };
      return own.concat(P.T5EX.map(conv));
    })(),

  });
})();
