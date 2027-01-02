/* ════════════════════════════════════════════════════════════════
   TEMA 10 — Credibilidad y bonus-malus: Gamma–Poisson, Beta para
   probabilidades de N, Bühlmann por momentos y credibilidad clásica.
   (Bühlmann con grupos o con mixtura continua: herramientas del tema 3.)
   ════════════════════════════════════════════════════════════════ */
'use strict';
(function () {
  const T = TNV, f = T.fmt, eq = UI.eq, vv = UI.v, rn = P.rn;
  const pct = x => T.fmtPct(x);
  const redTxt = r => (r >= 0 ? 'reducción' : 'recargo');

  UI.tema({
    n: 10, short: 'Credibilidad', title: 'Credibilidad y bonus-malus', color: 'var(--t10)',
    desc: 'Bonus-malus: actualizar la prima de un asegurado con su propia experiencia. Credibilidad clásica, inferencia bayesiana (Gamma–Poisson, Beta–Binomial, variables discretas) y credibilidad de Bühlmann.',
    formulas: [
      ['Clásica (100)', 'z = (m/s)·θ√h/Φ<sup>−1</sup>((1 + β)/2) ≤ 1; variación z(X̄ − m)/m'],
      ['Gamma–Poisson (101–103)', 'α* = α + ΣNⱼ; β* = β/(1 + hβ); α*β* = zx̄ + (1 − z)αβ, z = hβ/(1 + hβ)'],
      ['Beta–Binomial (104–105)', 'u* = u + w; v* = v + h − w; 𝔼(p) = u*/(u* + v*)'],
      ['Discretas (108–109)', 'IP(Λᵢ|N = m) = p(m|Λᵢ)qᵢ/Σ p(m|Λₗ)qₗ; 𝔼(Λ|N) = Σ Λᵢ IP(Λᵢ|N)'],
      ['Bühlmann (114–116)', 'h̃ = 𝔼(σ²(Θ|Λ))/σ²(𝔼(Θ|Λ)) = 1/I; z = h/(h + h̃); 𝔼(Λ|datos) = zΘ̄ + (1 − z)𝔼(Λ)'],
      ['Bonus-malus (PPVE)', '% reducción = (𝔼 a priori − 𝔼 a posteriori)/𝔼 a priori']
    ]
  });

  const MODOS = [['gp', 'Gamma–Poisson: λ ∼ Gamma(α; β) y N|λ Poisson'], ['beta', 'Beta para IP(N = n) (y beta para IP(N ≤ k))'], ['buhl', 'Bühlmann a partir de los momentos (𝔼, media de varianzas, varianza de medias)'], ['clas', 'Credibilidad clásica (margen de error θ y nivel β)'], ['pfun', 'Beta sobre un parámetro p del que dependen varias probabilidades de N (propuesto)'], ['grp', 'Grupos dados por peso, media y desviación: Bühlmann y Bayes (propuesto)']];
  const isM = (...ms) => v => ms.includes(v.modo);
  const prOn = v => (v.modo === 'gp' || v.modo === 'beta') && v.prOn;

  // Prima Π = a𝔼(y) + bρ(−y) para una frecuencia y una severidad (distribución exacta; Monte Carlo opcional)
  function premium(freq, Sb, sp, A, B, mc) {
    const r = T.compound({ freq, sev: Sb.D, mc });
    const rho = T.risk(r.dist, sp), E = r.Ey, Pi = A * E + B * rho;
    let m = null; if (r.mcDist) { const rm = T.risk(r.mcDist, sp); m = { E: r.mcDist.mean, rho: rm, Pi: A * r.mcDist.mean + B * rm }; }
    return { E, rho, Pi, m };
  }
  function premiumBlock(R, V, fPri, fPost, txtPri, txtPost, alt) {
    const Sb = P.buildFam(V, 'S_', P.CF), sp = P.buildMeas(V, 'm_'), A = V.n('A'), B = V.n('B');
    const mc = V.b('mc') ? { n: Math.min(2e6, Math.round(V.n('mcn', { pos: 1 }))), seed: 12345 } : null;
    const a = premium(fPri, Sb, sp, A, B, mc), b = premium(fPost, Sb, sp, A, B, mc), red = (a.Pi - b.Pi) / a.Pi, RN = rn(sp);
    R.tile('Prima a priori', a.Pi, { main: true }).tile('Prima a posteriori', b.Pi, { main: true }).tile(`${red >= 0 ? 'Reducción' : 'Recargo'} con Π`, Math.abs(red), { pct: 1, main: true });
    R.key('primaPri', a.Pi).key('primaPost', b.Pi).key('rhoPri', a.rho).key('rhoPost', b.rho).key('redP', red);
    R.table('Prima a priori y a posteriori', ['', 'A priori', 'A posteriori'], [['Frecuencia', txtPri, txtPost], ['𝔼(N)', fPri.mean, fPost.mean], ['𝔼(y) = 𝔼(N)𝔼(S)', a.E, b.E], [RN, a.rho, b.rho], [`Π(y) = ${f(A)}𝔼(y) + ${f(B)}${RN}`, a.Pi, b.Pi],
      ...(mc ? [['Monte Carlo: ' + RN, a.m.rho, b.m.rho], ['Monte Carlo: Π(y)', a.m.Pi, b.m.Pi]] : [])], { top: true });
    R.uses('comp26', 'prima66');
    R.sec('Prima con severidad (a priori y a posteriori)').ans('Prima con severidad.', `Severidad: ${Sb.ex}<br>El coste anual y = S₁ + … + S<sub>N</sub> se calcula con la frecuencia a priori, ${txtPri}, y con la frecuencia a posteriori, ${txtPost}. En ambos casos 𝔼(y) = 𝔼(N)𝔼(S):` +
      eq(`A priori: 𝔼(y) = ${f(fPri.mean)} × ${f(Sb.D.mean)} = ${vv(a.E)}; &nbsp; a posteriori: 𝔼(y) = ${f(fPost.mean)} × ${f(Sb.D.mean)} = ${vv(b.E)}`) +
      `${RN} no tiene fórmula cerrada, así que lo obtengo de la distribución numérica de y (en la hoja de cálculo, discretizo la severidad y aplico Panjer${mc ? `; por ${f(mc.n)} simulaciones de Monte Carlo sale ${f(a.m.rho)} y ${f(b.m.rho)}` : ', o simulando por Monte Carlo'}): ${RN} = ${vv(a.rho)} a priori y ${vv(b.rho)} a posteriori. Las primas son` +
      eq(`Π a priori = ${f(A)} × ${f(a.E)} + ${f(B)} × ${f(a.rho)} = ${vv(a.Pi)}<br>Π a posteriori = ${f(A)} × ${f(b.E)} + ${f(B)} × ${f(b.rho)} = ${vv(b.Pi)}`) +
      `y el porcentaje de ${redTxt(red)} es (${f(a.Pi)} − ${f(b.Pi)})/${f(a.Pi)} = ${vv(Math.abs(red))} ≈ ${pct(Math.abs(red))}.`);
    if (alt) { const a2 = premium(alt.fPri, Sb, sp, A, B, null), b2 = premium(alt.fPost, Sb, sp, A, B, null), red2 = (a2.Pi - b2.Pi) / a2.Pi;
      R.key('primaPriAlt', a2.Pi).key('primaPostAlt', b2.Pi).key('redPAlt', red2);
      R.ans('¿Poisson con la media de λ o binomial negativa?', `${alt.bnMain ? `Aquí se ha tomado la frecuencia rigurosa: la distribución predictiva de N para un asegurado del que solo se conoce su grupo es la mixtura Poisson–Gamma, una binomial negativa, que recoge la incertidumbre sobre λ.` : `Aquí se ha tomado N ∼ Poisson con la media de λ (a priori ${f(fPri.mean)} y a posteriori ${f(fPost.mean)}), el criterio habitual de las soluciones oficiales.`} Con la otra elección (${alt.lab}) saldría:` +
        eq(`Π a priori = ${f(a2.Pi)}; &nbsp; Π a posteriori = ${f(b2.Pi)}; &nbsp; ${redTxt(red2)} = ${pct(Math.abs(red2))}`) +
        `La binomial negativa es la distribución predictiva exacta: tiene más varianza, así que da un riesgo y una prima algo mayores. Si el enunciado no dice cuál usar, indico en el examen la elección y esta justificación.`); }
    if (!mc) R.note('Si el enunciado pide simular, marca «Comprobar también por simulación de Monte Carlo»: el valor simulado difiere del exacto en la 3ª–4ª cifra.');
  }

  UI.tool({
    id: 't10-cred', tema: 10, title: 'Credibilidad y bonus-malus', tag: 'Gamma–Poisson, Beta, Bühlmann',
    short: 'Porcentaje de reducción o recargo tras observar al asegurado: distribuciones conjugadas, betas para las probabilidades de N, Bühlmann y credibilidad clásica; también con prima con CVaR.',
    cuando: '«λ es una gamma… N|λ Poisson… de un asegurado se tienen las realizaciones…», «IP(N = 0) es una beta…», «bajo credibilidad de Bühlmann…», «cuántos años sin siniestros para un descuento del …».',
    que: 'El bonus-malus actualiza la frecuencia (o el coste) esperada de un asegurado con su propia experiencia. Con distribuciones conjugadas la actualización es exacta (Gamma–Poisson, Beta–Binomial); Bühlmann da una ponderación lineal z·(media muestral) + (1 − z)·(media a priori). Bajo el PPVE el porcentaje de reducción/recargo es el cambio relativo de la esperanza; con otro principio de prima hay que componer la frecuencia a priori y a posteriori con la severidad.',
    groups: [
      { title: 'Tipo de ejercicio', fields: [{ id: 'modo', type: 'sel', label: 'Modelo', def: 'gp', opts: MODOS, wide: true }] },
      {
        title: 'Gamma–Poisson', fields: [
          { id: 'ga', type: 'num', label: 'α de la gamma', def: '1', show: isM('gp') }, { id: 'gb', type: 'num', label: 'β de la gamma', def: '2', show: isM('gp'), help: '𝔼(λ) = αβ, σ²(λ) = αβ²' }
        ]
      },
      {
        title: 'Beta para las probabilidades de N', fields: [
          { id: 'noPri', type: 'check', label: 'No se da la distribución de N (sólo hay beta para IP(N = 0))', def: false, wide: true, show: isM('beta') },
          ...P.withShow(P.famFields('N_', P.FR, Object.keys(P.FR), 'poisson', { N_poisson_p_lam: '1' }, 'Distribución a priori de N'), v => v.modo === 'beta' && !v.noPri),
          { id: 'bt', type: 'rows', label: 'Una fila por probabilidad IP(N = n) con distribución beta', cols: [{ id: 'n', label: 'n' }, { id: 'u', label: 'u' }, { id: 'v', label: 'v' }], def: [{ n: '0', u: '1', v: '1' }], show: isM('beta'), help: 'Admite expresiones: 2*exp(-1)/(1-exp(-1))' },
          { id: 'uAuto', type: 'check', label: 'Calcular u para que no haya contradicción con N: u = v·IP(N = n)/(1 − IP(N = n))', def: false, wide: true, show: v => v.modo === 'beta' && !v.noPri },
          { id: 'grp', type: 'check', label: 'Además: una sola beta para IP(N ≤ k), con k el mayor n de la tabla (apartados tipo «sólo distingue N ≤ 3»)', def: false, wide: true, show: v => v.modo === 'beta' && !v.noPri }
        ]
      },
      {
        title: 'Bühlmann: momentos de la población', fields: [
          { id: 'bSrc', type: 'sel', label: '¿Qué da el enunciado?', def: 'mod', wide: true, show: isM('buhl'), opts: [['mod', 'El modelo: distribución de N|θ (o y|θ) y de θ (o 𝔼(θ) y 𝔼(θ²)) — la calculadora saca los momentos'], ['mom', 'Directamente los momentos (media, varianza de medias, media de varianzas)']] },
          { id: 'bCond', type: 'sel', label: 'Distribución condicionada N|θ (o y|θ)', def: 'bn1', wide: true, show: v => v.modo === 'buhl' && v.bSrc !== 'mom', opts: [['dada', 'No se da: solo 𝔼(y|θ) = θ y la media de varianzas 𝔼(σ²(y|θ)) del enunciado'], ['poisson', 'Poisson de media θ (varianza θ)'], ['bn1', 'Binomial negativa BN(α = 1; π = 1/(1 + θ)) (media θ, varianza θ + θ²)'], ['bnA', 'Binomial negativa BN(α; π = α/(α + θ)) (media θ, varianza θ + θ²/α)'], ['exp', 'Exponencial de media θ (varianza θ²)'], ['gammaA', 'Gamma de media θ y forma α₀ conocida (varianza θ²/α₀)'], ['lncv', 'Log-normal de media θ y coeficiente de variación cv conocido (varianza cv²θ²)'], ['poissonk', 'Poisson(k·θ) (k = exposición)'], ['normal', 'Normal N(θ; σ) con σ conocida (varianza σ²)']] },
          { id: 'bCg', type: 'num', label: 'α₀ (forma)', def: '2', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'gammaA' },
          { id: 'bCv', type: 'num', label: 'cv', def: '0,5', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'lncv' },
          { id: 'bCk', type: 'num', label: 'k', def: '1', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'poissonk' },
          { id: 'bEvG', type: 'num', label: 'Media de varianzas 𝔼(σ²(y|θ)) (dada)', def: '256', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'dada' },
          { id: 'bCa', type: 'num', label: 'α de la binomial negativa', def: '2', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'bnA' },
          { id: 'bCs', type: 'num', label: 'σ de la normal', def: '10', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bCond === 'normal' },
          { id: 'bTh', type: 'sel', label: 'θ (el parámetro aleatorio)', def: 'gamma', wide: true, show: v => v.modo === 'buhl' && v.bSrc !== 'mom', opts: [['gamma', 'Gamma(α; β) (exponencial de media β si α = 1)'], ['unif', 'Uniforme U(a; b)'], ['lnorm', 'Log-normal de media y desviación dadas'], ['norm', 'Normal N(m; s)'], ['mom', 'Solo sus momentos: 𝔼(θ) y 𝔼(θ²) (o σ²(θ))']] },
          { id: 'bUa', type: 'num', label: 'a', def: '0', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'unif' }, { id: 'bUb', type: 'num', label: 'b', def: '4', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'unif' },
          { id: 'bLm', type: 'num', label: 'Media de θ', def: '2', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && (v.bTh === 'lnorm' || v.bTh === 'norm') }, { id: 'bLs', type: 'num', label: 'Desviación de θ', def: '1', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && (v.bTh === 'lnorm' || v.bTh === 'norm') },
          { id: 'bTa', type: 'num', label: 'α de la gamma de θ', def: '1', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'gamma' },
          { id: 'bTb', type: 'num', label: 'β de la gamma de θ', def: '2', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'gamma' },
          { id: 'bTE', type: 'num', label: '𝔼(θ)', def: '2', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'mom' },
          { id: 'bTE2', type: 'num', label: '𝔼(θ²)', def: '8', ph: 'o deja vacío y da σ²(θ)', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'mom' },
          { id: 'bTV', type: 'num', label: 'o bien σ²(θ)', def: '', ph: 'opcional', show: v => v.modo === 'buhl' && v.bSrc !== 'mom' && v.bTh === 'mom' },
          { id: 'bE', type: 'num', label: '𝔼 a priori: 𝔼(Λ) = 𝔼(y)', def: '40', show: v => v.modo === 'buhl' && v.bSrc === 'mom' },
          { id: 'bVm', type: 'num', label: 'Varianza de medias σ²(𝔼(y|Λ))', def: '320', show: v => v.modo === 'buhl' && v.bSrc === 'mom', help: 'Si 𝔼(y|Λ) = Λ, es σ²(Λ)' },
          { id: 'bEv', type: 'num', label: 'Media de varianzas 𝔼(σ²(y|Λ))', def: '256', show: v => v.modo === 'buhl' && v.bSrc === 'mom' },
          { id: 'bI', type: 'num', label: 'o bien: índice de mixtura I', def: '', ph: 'opcional (sustituye a las dos anteriores)', show: v => v.modo === 'buhl' && v.bSrc === 'mom' }
        ]
      },
      {
        title: 'Credibilidad clásica', fields: [
          { id: 'cm', type: 'num', label: 'm (media poblacional)', def: '1', show: isM('clas') }, { id: 'cs', type: 'num', label: 's (desviación)', def: '1', show: isM('clas') },
          { id: 'cth', type: 'num', label: 'Margen de error θ', def: '0,05', show: isM('clas') }, { id: 'cbe', type: 'num', label: 'Nivel de confianza β', def: '0,9', show: isM('clas') }
        ]
      },
      {
        title: 'Beta sobre un parámetro p', fields: [
          { id: 'pfx', type: 'rows', label: 'Distribución de N: IP(N = n) como número o fórmula de p', cols: [{ id: 'n', label: 'n', w: '20%' }, { id: 'pr', label: 'IP(N = n)', type: 'text' }], def: [{ n: '0', pr: '0,2' }, { n: '1', pr: '0,3' }, { n: '2', pr: 'p' }, { n: '3', pr: '0,5 - p' }], show: isM('pfun'), help: 'Escribe p para la probabilidad desconocida' },
          { id: 'pu', type: 'num', label: 'u de la beta de p', def: '10', show: isM('pfun') }, { id: 'pv', type: 'num', label: 'v de la beta de p', def: '40', show: isM('pfun') }
        ]
      },
      {
        title: 'Grupos de asegurados', fields: [
          { id: 'gx', type: 'rows', label: 'Un grupo por fila: peso (frecuencia relativa), media y desviación de y', cols: [{ id: 'w', label: 'Peso' }, { id: 'm', label: 'Media' }, { id: 'sd', label: 'Desviación' }], def: [{ w: '20%', m: '100', sd: '1000' }, { w: '50%', m: '150', sd: '1000' }, { w: '30%', m: '200', sd: '1500' }], show: isM('grp') },
          { id: 'gBay', type: 'check', label: 'Además: Bayes con una distribución para y en cada grupo y prima Π = a𝔼 + bρ', def: false, wide: true, show: isM('grp') },
          { id: 'gFam', type: 'sel', label: 'Distribución de y en cada grupo', def: 'lognormal', opts: [['lognormal', 'Log-normal'], ['gamma', 'Gamma'], ['normal', 'Normal']], show: v => v.modo === 'grp' && v.gBay },
          ...P.withShow(P.measFields('g_', { type: 'CVaR', lvl: '90' }), v => v.modo === 'grp' && v.gBay),
          { id: 'gA', type: 'num', label: 'a (de 𝔼)', def: '1', show: v => v.modo === 'grp' && v.gBay }, { id: 'gB', type: 'num', label: 'b (de ρ)', def: '0,2', show: v => v.modo === 'grp' && v.gBay }
        ]
      },
      {
        title: 'Datos del asegurado', fields: [
          { id: 'obs', type: 'text', label: 'Observaciones (separadas por «;»)', def: '0; 2; 2; 0', ph: 'p. ej. 0; 1; 0', help: 'Nº de siniestros (o costes, en Bühlmann) de cada año', wide: true, show: isM('gp', 'beta', 'buhl', 'pfun', 'grp') },
          { id: 'hN', type: 'num', label: 'o bien: nº de datos h', def: '', ph: 'si no hay lista', show: isM('gp', 'buhl', 'clas', 'grp') },
          { id: 'mN', type: 'num', label: 'y su media muestral', def: '', ph: 'p. ej. 0', show: isM('gp', 'buhl', 'clas', 'grp') }
        ]
      },
      {
        title: 'Apartados adicionales', optional: true, openIf: v => v.apNpos, show: v => v.modo === 'beta', fields: [
          { id: 'apNpos', type: 'check', label: 'Distribución de IP(N > 0) = 1 − IP(N = 0) (es Beta(v; u))', def: false, wide: true, tag: '1/16 exámenes' }
        ]
      },
      {
        title: 'Apartados adicionales', optional: true, openIf: v => v.apPeso || v.apBuhl || v.apObs || v.apLet || v.apCoh, show: v => v.modo === 'gp', fields: [
          { id: 'apCoh', type: 'check', label: 'Coherencia con una beta para IP(N = 0): ¿son compatibles λ ∼ Gamma(α; β) y IP(N = 0) ∼ Beta(u; v)?', def: false, wide: true, tag: '1/16 exámenes' },
          { id: 'cohU', type: 'num', label: 'u de la beta', def: '2', show: v => v.modo === 'gp' && v.apCoh },
          { id: 'cohV', type: 'num', label: 'v de la beta', def: '3', show: v => v.modo === 'gp' && v.apCoh },
          { id: 'apLet', type: 'check', label: 'Resultado con letras (solo si el enunciado NO da números para β o x̄ y pide el % «en función de β y x̄», como Junio 2026 Ej. 3)', def: false, wide: true, tag: '1/16 exámenes' },
          { id: 'apPeso', type: 'check', label: 'Peso de la información muestral (z) y fórmula general del % de recargo', def: false, wide: true, tag: 'exámenes' },
          { id: 'apBuhl', type: 'check', label: 'Comparar con la credibilidad de Bühlmann', def: false, wide: true, tag: 'exámenes' },
          { id: 'apObs', type: 'check', label: '¿Con qué observación habría reducción?', def: false, wide: true, tag: 'poco frecuente' }
        ]
      },
      {
        title: 'Años sin siniestros para un descuento', optional: true, openIf: v => v.tg, show: v => v.modo === 'gp' || v.modo === 'buhl', fields: [
          { id: 'tg', type: 'num', label: 'Descuento objetivo', def: '', ph: 'p. ej. 50 %', help: 'Cuántos años seguidos sin siniestros hacen falta para ese descuento', show: isM('gp', 'buhl') }
        ]
      },
      {
        title: 'Prima con severidad y medida de riesgo (opcional)', optional: true, openIf: v => v.prOn, show: v => v.modo === 'gp' || (v.modo === 'beta' && !v.noPri), fields: [
          { id: 'prOn', type: 'check', label: 'Calcular la prima a priori y a posteriori con Π(y) = a𝔼(y) + bρ(−y)', def: false, wide: true },
          { id: 'fq', type: 'sel', label: 'Frecuencia para tarificar (Gamma–Poisson)', def: 'bn', opts: [['bn', 'Binomial negativa (mixtura): BN(α; 1/(1 + β)) y BN(α*; 1/(1 + β*))'], ['pois', 'Poisson con la media de λ: Poisson(αβ) y Poisson(α*β*)']], wide: true, show: v => v.modo === 'gp' && v.prOn },
          ...P.withShow(P.famFields('S_', P.CF, P.CF_POS.concat(['mixtura', 'constante', 'discreta']), 'lognormal', {}, 'Severidad S'), prOn),
          ...P.withShow(P.measFields('m_', { type: 'CVaR', lvl: '95' }), prOn),
          { id: 'A', type: 'num', label: 'a (de 𝔼(y))', def: '1,05', show: prOn }, { id: 'B', type: 'num', label: 'b (de ρ(−y))', def: '0,05', show: prOn },
          { id: 'mc', type: 'check', label: 'Comprobar también por simulación de Monte Carlo', def: false, show: prOn }, { id: 'mcn', type: 'num', label: 'Nº de simulaciones', def: '100000', show: v => prOn(v) && v.mc }
        ]
      }
    ],
    solve(V, { result }) {
      const R = result(), modo = V.s('modo');
      const obs = modo === 'clas' ? [] : V.list('obs', { opt: true });
      const hN = V.nOpt('hN'), mN = V.nOpt('mN');
      const h = obs.length || hN || 0, xb = obs.length ? obs.reduce((a, b) => a + b, 0) / obs.length : (mN || 0), sumN = obs.length ? obs.reduce((a, b) => a + b, 0) : h * xb;
      const tg = V.nOpt('tg');
      const obsTxt = obs.length ? obs.map(o => f(o)).join(', ') : `${f(h)} datos de media ${f(xb)}`;

      if (modo === 'gp') {
        const al = V.n('ga', { pos: 1 }), be = V.n('gb', { pos: 1 });
        if (!(h > 0) && tg === null) throw new Error('Escribe las observaciones del asegurado (o h y la media).');
        const E0 = al * be, als = al + sumN, bes = be / (1 + h * be), E1 = als * bes, z = h * be / (1 + h * be), red = (E0 - E1) / E0;
        R.tile('α*', als).tile('β*', bes).tile('𝔼(λ) a priori = αβ', E0).tile('𝔼(λ) a posteriori = α*β*', E1, { main: true }).tile(red >= 0 ? 'Reducción (PPVE)' : 'Recargo (PPVE)', Math.abs(red), { pct: 1, main: true }).tile('Peso z de la muestra', z);
        R.key('als', als).key('bes', bes).key('E0', E0).key('E1', E1).key('red', red).key('z', z);
        R.step('Distribución a posteriori (ec. 101)', eq(`α* = α + ΣNⱼ = ${f(al)} + ${f(sumN)} = ${vv(als)}; &nbsp; β* = β/(1 + hβ) = ${f(be)}/(1 + ${f(h)} × ${f(be)}) = ${vv(bes)}`) +
          eq(`𝔼(λ) = αβ = ${vv(E0)} (a priori); &nbsp; α*β* = ${vv(E1)} (a posteriori)`) + eq(`z = hβ/(1 + hβ) = ${vv(z)}: α*β* = ${f(z)} × ${f(xb)} + ${f(1 - z)} × ${f(E0)}`) +
          eq(`${redTxt(red)} = |${f(E0)} − ${f(E1)}|/${f(E0)} = ${vv(Math.abs(red))}`));
        R.uses('gp101', 'redpp');
        R.sec('Bonus-malus con distribuciones conjugadas').ans('Modelo y distribución a priori.', `Cada asegurado tiene su propia frecuencia λ, desconocida: N|λ ∼ Poisson(λ) y, en la cartera, λ ∼ Gamma(α = ${f(al)}; β = ${f(be)}). A priori (para un asegurado del que no se sabe nada) la frecuencia esperada es` + eq(`𝔼(N) = 𝔼(λ) = αβ = ${f(al)} × ${f(be)} = ${vv(E0)}`));
        R.ans('Distribución a posteriori.', `Del asegurado se conocen h = ${f(h)} años de experiencia${obs.length ? ` (${obsTxt})` : ''}, con ΣNⱼ = ${f(sumN)} ${sumN === 1 ? 'siniestro' : 'siniestros'} y media x̄ = ${f(sumN)}/${f(h)} = ${f(xb)}. Por el teorema de Bayes, la densidad a posteriori de λ es proporcional a la verosimilitud por la densidad a priori:` +
          eq(`π(λ | N₁, …, N<sub>h</sub>) ∝ e<sup>−hλ</sup>λ<sup>ΣNⱼ</sup> · λ<sup>α−1</sup>e<sup>−λ/β</sup> = λ<sup>α + ΣNⱼ − 1</sup>e<sup>−λ(1 + hβ)/β</sup>`) +
          `que es de nuevo una gamma (la gamma es conjugada de la Poisson), con parámetros` + eq(`α* = α + ΣNⱼ = ${f(al)} + ${f(sumN)} = ${vv(als)}; &nbsp; β* = β/(1 + hβ) = ${f(be)}/(1 + ${f(h)} × ${f(be)}) = ${vv(bes)}`) +
          `La frecuencia esperada a posteriori es` + eq(`𝔼(λ | datos) = α*β* = ${f(als)} × ${f(bes)} = ${vv(E1)}`));
        R.ans('Bonus-malus.', `Bajo el principio del valor esperado (PPVE), la prima es proporcional a la frecuencia esperada, así que el porcentaje de ${redTxt(red)} es` + eq(red >= 0 ? `(𝔼 a priori − 𝔼 a posteriori)/𝔼 a priori = (${f(E0)} − ${f(E1)})/${f(E0)} = ${vv(red)}` : `(𝔼 a posteriori − 𝔼 a priori)/𝔼 a priori = (${f(E1)} − ${f(E0)})/${f(E0)} = ${vv(-red)}`) + `es decir, un${red >= 0 ? 'a reducción' : ' recargo'} del ${pct(Math.abs(red))}${red >= 0 ? ', porque el asegurado ha tenido menos siniestros que la media (x̄ = ' + f(xb) + ' < ' + f(E0) + ')' : ', porque el asegurado ha tenido más siniestros que la media (x̄ = ' + f(xb) + ' > ' + f(E0) + ')'}.`);
        if (V.b('apCoh')) {
          const u = V.n('cohU', { pos: 1 }), v = V.n('cohV', { pos: 1 });
          const m1g = Math.pow(1 + be, -al), m2g = Math.pow(1 + 2 * be, -al), m1b = u / (u + v), m2b = u * (u + 1) / ((u + v) * (u + v + 1));
          const vg = m2g - m1g * m1g, vb = m2b - m1b * m1b, exact = Math.abs(al - 1) < 1e-12, ue = 1 / be;
          R.key('cohMg', m1g).key('cohMb', m1b);
          R.sec('Coherencia entre los dos modelos').ans('¿Qué condiciones evitan contradicciones?', `Si N|λ ∼ Poisson(λ), entonces IP(N = 0 | λ) = e<sup>−λ</sup>. Como λ es aleatoria, e<sup>−λ</sup> también lo es, y su distribución queda <b>determinada</b> por la de λ. La información es coherente solo si esa distribución es la Beta(u; v) del enunciado; como mínimo, deben coincidir sus momentos. Con λ ∼ Gamma(α; β), 𝔼(e<sup>−tλ</sup>) = (1 + tβ)<sup>−α</sup>, así que` +
            eq(`𝔼(e<sup>−λ</sup>) = (1 + β)<sup>−α</sup> = u/(u + v)<br>𝔼(e<sup>−2λ</sup>) = (1 + 2β)<sup>−α</sup> = u(u + 1)/((u + v)(u + v + 1))`) +
            `La coincidencia <b>exacta</b> de distribuciones solo es posible si α = 1: con λ exponencial de media β, IP(e<sup>−λ</sup> ≤ t) = IP(λ ≥ −log t) = t<sup>1/β</sup>, es decir, e<sup>−λ</sup> ∼ Beta(1/β; 1). Por tanto las condiciones son α = 1, u = 1/β y v = 1.<br>` +
            `Con los datos (α = ${f(al)}, β = ${f(be)}, u = ${f(u)}, v = ${f(v)}):` +
            eq(`Media: (1 + ${f(be)})<sup>−${f(al)}</sup> = ${vv(m1g)} &nbsp; frente a &nbsp; ${f(u)}/(${f(u)} + ${f(v)}) = ${vv(m1b)}<br>Varianza: ${f(vg)} &nbsp; frente a &nbsp; ${f(vb)}`) +
            `${exact && Math.abs(u - ue) < 1e-9 && Math.abs(v - 1) < 1e-9 ? 'Coinciden exactamente: los dos modelos son el mismo y darán la misma reducción.' : `Las medias ${Math.abs(m1g - m1b) < 0.1 * m1b ? 'están cerca' : 'son claramente distintas'} (${f(m1g, 4)} frente a ${f(m1b, 4)}) y las varianzas ${Math.abs(vg - vb) < 0.2 * vb ? 'también se parecen' : 'son muy distintas'} (${f(vg, 4)} frente a ${f(vb, 4)}). ${exact ? `Para que coincidieran haría falta u = ${f(ue)} y v = 1.` : 'Como α ≠ 1, la coincidencia exacta es imposible.'} Por tanto los dos modelos son, como mucho, <b>aproximadamente</b> coherentes: el bonus-malus con la frecuencia esperada y con IP(N = 0) dan reducciones distintas, y cada apartado se resuelve con su propio modelo.`}`);
        }
        if (V.b('apLet')) {
          const A_ = f(al), H = f(h), a1 = Math.abs(al - 1) < 1e-12;
          const ab = a1 ? 'β' : `${A_}β`, num = `${H}(x̄ − ${ab})`, den = a1 ? `(1 + ${H}β)` : `(${A_}(1 + ${H}β))`;
          R.sec('Resultado con letras').ans('Porcentaje de reducción o recargo en función de β y x̄.', `Con N|θ ∼ Poisson(θ) y θ ∼ Gamma(α = ${A_}; β), a priori 𝔼(N) = αβ = ${ab}. Tras h = ${H} años con media x̄, la gamma a posteriori tiene α* = α + hx̄ = ${A_} + ${H}x̄ y β* = β/(1 + hβ) = β/(1 + ${H}β), así que` +
            eq(`𝔼(N | datos) = α*β* = (${A_} + ${H}x̄)β/(1 + ${H}β)`) + `Bajo el PPVE la prima es proporcional a la frecuencia esperada, y el porcentaje de recargo (negativo = reducción) es` +
            eq(`r(β, x̄) = 𝔼(N | datos)/𝔼(N) − 1 = (${A_} + ${H}x̄)/${den} − 1 = ${num}/${den}`) +
            `Por ejemplo, con β = ${f(be)} y x̄ = ${f(xb)}: r = ${f(h)} × (${f(xb)} − ${f(al * be)})/${a1 ? `(1 + ${f(h)} × ${f(be)})` : `(${f(al)} × (1 + ${f(h)} × ${f(be)}))`} = ${vv(-red)}.`)
            .ans('¿Cuándo hay recargo y cuándo reducción?', `El denominador ${den} es siempre positivo, así que el signo de r es el de x̄ − ${ab}:<br>• hay <b>recargo</b> (r > 0) si x̄ > ${ab}${a1 ? ', es decir, si β < x̄' : ''};<br>• hay <b>reducción</b> (r < 0) si x̄ < ${ab}${a1 ? ', es decir, si β > x̄' : ''};<br>• no cambia la prima si x̄ = ${ab}.<br>Intuición: ${ab} = 𝔼(N) es la frecuencia media de la cartera; si el asegurado ha tenido más siniestros de media que la cartera, se le recarga, y si ha tenido menos, se le reduce.`)
            .ans('Crecimiento y decrecimiento.', `Derivando r(β, x̄) = ${num}/${den}:` +
            eq(`∂r/∂x̄ = ${H}/${den} > 0`) + eq(`∂r/∂β = −${H}(${A_} + ${H}x̄)/${a1 ? `(1 + ${H}β)²` : `(${A_}(1 + ${H}β)²)`} < 0`) +
            `• r <b>crece con x̄</b>: cuantos más siniestros tenga el asegurado, mayor recargo (o menor reducción), y lo hace de forma lineal.<br>• r <b>decrece con β</b>: un β mayor significa una cartera con más siniestralidad media (𝔼(N) = ${ab}) y más heterogénea (σ²(θ) = ${a1 ? 'β²' : A_ + 'β²'}). La misma experiencia x̄ queda entonces más por debajo de la media y se premia más. Además, el peso de la experiencia del asegurado, z = hβ/(1 + hβ), aumenta con β.<br>• Cuando h → ∞, r → (x̄ − ${ab})/(${ab}): la prima acaba dependiendo solo de la experiencia propia.`);
        }
        if (V.b('apPeso')) R.sec('Peso de la información muestral').ans('Peso de la información muestral.', `La media a posteriori es una media ponderada de la información muestral y la a priori: α*β* = z·x̄ + (1 − z)αβ, con` + eq(`z = hβ/(1 + hβ) = ${f(h)} × ${f(be)}/(1 + ${f(h)} × ${f(be)}) = ${vv(z)}; &nbsp; comprobación: ${f(z)} × ${f(xb)} + ${f(1 - z)} × ${f(E0)} = ${f(z * xb + (1 - z) * E0)}`) + `La información muestral pesa un ${pct(z)} y la a priori un ${pct(1 - z)}. z crece con h y con β (a mayor β, mayor índice de mixtura de N y mayor heterogeneidad, luego menos estable es la información a priori). En general, el porcentaje de recargo es z(x̄ − αβ)/(αβ) = hβ(x̄ − αβ)/(αβ(1 + hβ)): hay recargo si x̄ > αβ y reducción si x̄ < αβ.`);
        if (V.b('apBuhl')) { const ht = 1 / be, Eb = z * xb + (1 - z) * E0;
          R.sec('Comparación con Bühlmann').ans('Procedimiento con Bühlmann.', `La credibilidad de Bühlmann aproxima la media a posteriori por una media ponderada de la experiencia del asegurado y la media de la cartera. Pasos:<br>` +
            `• Paso 1 (media a priori): 𝔼(N) = 𝔼(λ) = αβ = ${f(E0)}.<br>` +
            `• Paso 2 (media de varianzas): como N|λ es Poisson, σ²(N|λ) = λ, así que 𝔼(σ²(N|λ)) = 𝔼(λ) = αβ = ${f(E0)}.<br>` +
            `• Paso 3 (varianza de medias): 𝔼(N|λ) = λ, así que σ²(𝔼(N|λ)) = σ²(λ) = αβ² = ${f(al * be * be)}.<br>` +
            `• Paso 4: h̃ = media de varianzas / varianza de medias = αβ/(αβ²) = 1/β = ${f(ht)} y z = h/(h + h̃) = ${f(h)}/(${f(h)} + ${f(ht)}) = ${vv(z)}.<br>` +
            `• Paso 5: 𝔼 a posteriori ≈ z·x̄ + (1 − z)·𝔼(N) = ${f(z)} × ${f(xb)} + ${f(1 - z)} × ${f(E0)} = ${vv(Eb)}, y el porcentaje de ${redTxt(red)} es el mismo, ${pct(Math.abs(red))}.<br>` +
            `Se obtiene <b>exactamente</b> el mismo resultado que con Bayes porque en el modelo Poisson–Gamma la media a posteriori es lineal en x̄ (Bühlmann es exacto).`); }
        if (h >= 1 && V.b('apObs')) R.sec('¿Qué observación da reducción?').ans('¿Qué observación da reducción?', `Tras un solo año con N siniestros, la media a posteriori es (α + N)β/(1 + β), menor que αβ si y sólo si N < αβ = ${f(E0)}. ${E0 <= 1 ? `Como αβ ≤ 1, sólo hay reducción si el asegurado no presenta siniestros (N = 0).` : `Hay reducción con N ≤ ${Math.ceil(E0) - 1}.`}`);
        if (tg !== null) {
          const X = tg >= 1 ? tg / 100 : tg, hx = X / (be * (1 - X)), hn = Math.ceil(hx - 1e-9);
          R.tile(`Años sin siniestros para ${pct(X)}`, String(hn)); R.key('hTarget', hx).key('hYears', hn);
          R.sec('Años sin siniestros para un descuento').ans(`Años sin siniestros para un descuento del ${pct(X)}.`, `Tras h años sin siniestros, ΣNⱼ = 0 y la media a posteriori es α*β* = αβ/(1 + hβ), así que la reducción es (αβ − α*β*)/(αβ) = hβ/(1 + hβ). Se pide` + eq(`hβ/(1 + hβ) ≥ ${f(X)} ⇔ h ≥ ${f(X)}/(β(1 − ${f(X)})) = ${f(X)}/(${f(be)} × ${f(1 - X)}) = ${vv(hx)}`) + `Como h es un número entero de años, hace${hn === 1 ? '' : 'n'} falta${hn === 1 ? '' : 'n'} ${hn} año${hn === 1 ? '' : 's'} seguido${hn === 1 ? '' : 's'} sin siniestros (comprobación: con h = ${hn}, la reducción es ${f(hn * be / (1 + hn * be))}${hn > 1 ? `; con h = ${hn - 1}, ${f((hn - 1) * be / (1 + (hn - 1) * be))}` : ''}).`);
        }
        if (V.b('prOn')) {
          const bn = V.s('fq') !== 'pois';
          const fPri = bn ? T.negbin(al, 1 / (1 + be)) : T.poisson(E0), fPost = bn ? T.negbin(als, 1 / (1 + bes)) : T.poisson(E1);
          premiumBlock(R, V, fPri, fPost, bn ? `BN(α = ${f(al)}; θ = 1/(1 + β) = ${f(1 / (1 + be))})` : `Poisson(${f(E0)})`, bn ? `BN(α* = ${f(als)}; θ* = 1/(1 + β*) = 1/(1 + ${f(bes)}) = ${f(1 / (1 + bes))})` : `Poisson(${f(E1)})`, { bnMain: bn, lab: bn ? `Poisson(${f(E0)}) y Poisson(${f(E1)})` : `BN(${f(al)}; ${f(1 / (1 + be))}) y BN(${f(als)}; ${f(1 / (1 + bes))})`, fPri: bn ? T.poisson(E0) : T.negbin(al, 1 / (1 + be)), fPost: bn ? T.poisson(E1) : T.negbin(als, 1 / (1 + bes)) });
        }
        return R;
      }

      if (modo === 'beta') {
        const rows = V.rows('bt'); if (!rows.length) throw new Error('Añade al menos una fila n, u, v.');
        if (!obs.length) throw new Error('Escribe las observaciones de N del asegurado.');
        const noPri = V.b('noPri');
        let N = null, pmf = n => NaN;
        if (!noPri) { N = P.buildFam(V, 'N_', P.FR).D; pmf = n => N.pmf(n); }
        if (noPri && (rows.length !== 1 || rows[0].n !== 0)) throw new Error('Sin distribución de N sólo se puede trabajar con una beta para IP(N = 0).');
        const hh = obs.length;
        const B = rows.map(r => {
          const n = Math.round(r.n), pn = pmf(n), w = obs.filter(o => o === n).length;
          let u = r.u, v = r.v;
          if (V.b('uAuto') && !noPri) u = v * pn / (1 - pn);
          if (!(u > 0 && v > 0)) throw new Error(`Fila n = ${n}: u y v deben ser positivos.`);
          const us = u + w, vs = v + hh - w;
          return { n, u, v, pn, w, us, vs, pri: u / (u + v), post: us / (us + vs) };
        });
        R.table('Betas a priori y a posteriori', ['n', 'u', 'v', 'u/(u + v)', ...(noPri ? [] : ['IP(N = n) de la distribución de N']), 'Veces observado w', 'u* = u + w', 'v* = v + h − w', '𝔼 a posteriori = u*/(u* + v*)'],
          B.map(b => [String(b.n), b.u, b.v, b.pri, ...(noPri ? [] : [b.pn]), String(b.w), b.us, b.vs, b.post]), { top: true });
        B.forEach(b => R.key('post' + b.n, b.post).key('us' + b.n, b.us).key('vs' + b.n, b.vs));
        if (!noPri) {
          const ok = B.every(b => Math.abs(b.pri - b.pn) < 1e-6);
          R.uses('beta104');
          R.sec('Coherencia de la información').ans('Coherencia de la información.', `Para que no haya contradicción, la esperanza de cada beta debe coincidir con la probabilidad que da la distribución de N: ${B.map(b => `IP(N = ${b.n}) = ${f(b.pn)} ${Math.abs(b.pri - b.pn) < 1e-6 ? '=' : '≠'} u/(u + v) = ${f(b.u)}/(${f(b.u)} + ${f(b.v)}) = ${f(b.pri)}`).join('; ')}. ${ok ? 'Se cumple: no hay contradicción.' : '<b>No se cumple</b>: la información es contradictoria (revisa u y v o usa «Calcular u»).'}`);
        } else R.uses('beta104');
        const b0 = B.find(b => b.n === 0);
        if (b0 && V.b('apNpos')) R.ans('Distribución de IP(N > 0).', `IP(N > 0) = 1 − IP(N = 0). Si p ∼ Beta(u; v), con densidad ∝ p<sup>u−1</sup>(1 − p)<sup>v−1</sup>, el cambio q = 1 − p intercambia los dos exponentes: q<sup>v−1</sup>(1 − q)<sup>u−1</sup>. Por tanto` +
          eq(`IP(N > 0) = 1 − IP(N = 0) ∼ Beta(v; u) = Beta(${f(b0.v)}; ${f(b0.u)}), &nbsp; de media v/(u + v) = ${f(b0.v)}/${f(b0.u + b0.v)} = ${vv(b0.v / (b0.u + b0.v))}`) +
          (Math.abs(b0.u - b0.v) < 1e-12 ? `Como u = v, la beta es simétrica y IP(N > 0) tiene la misma distribución que IP(N = 0).` : ''));
        R.ans('Distribución a posteriori.', `Para cada n con beta, p = IP(N = n) ∼ Beta(u; v) a priori, de media u/(u + v). Cada año el suceso «N = n» ocurre con probabilidad p, así que en h = ${hh} años el número de veces w que ocurre es binomial(h; p). Por el teorema de Bayes, π(p | w) ∝ p<sup>w</sup>(1 − p)<sup>h−w</sup>·p<sup>u−1</sup>(1 − p)<sup>v−1</sup>, que es otra beta (la beta es conjugada de la binomial): p | datos ∼ Beta(u + w; v + h − w). Con los datos (${obs.map(o => f(o)).join(', ')}):` +
          eq(B.map(b => `IP(N = ${b.n}): a priori Beta(${f(b.u)}; ${f(b.v)}), media ${f(b.pri)}; w = ${b.w} ⇒ Beta(${f(b.u)} + ${b.w}; ${f(b.v)} + ${hh} − ${b.w}) = Beta(${f(b.us)}; ${f(b.vs)}), media ${f(b.us)}/(${f(b.us)} + ${f(b.vs)}) = ${vv(b.post)}`).join('<br>')));
        const sPri = noPri ? B[0].pri : B.reduce((a, b) => a + b.pn, 0), sPost = B.reduce((a, b) => a + b.post, 0), alpha = (1 - sPost) / (1 - sPri);
        R.tile('α (escala del resto de probabilidades)', alpha); R.key('alpha', alpha);
        let E0, E1, red;
        R.uses('redpp');
        if (noPri) {
          red = 1 - alpha; E0 = null; E1 = null;
          R.ans('Reducción / recargo.', `El resto de probabilidades IP(N = n), n > 0, se multiplica por la misma constante α = (1 − ${f(B[0].post)})/(1 − ${f(B[0].pri)}) = ${vv(alpha)}. Como N = 0 no contribuye a la esperanza, 𝔼 a posteriori(N) = α·𝔼 a priori(N), y bajo el PPVE el porcentaje de ${redTxt(red)} es |1 − α| = ${vv(Math.abs(red))} ≈ ${pct(Math.abs(red))}.`);
        } else {
          E0 = N.mean; const sn = B.reduce((a, b) => a + b.n * b.pn, 0), snPost = B.reduce((a, b) => a + b.n * b.post, 0);
          E1 = snPost + alpha * (E0 - sn); red = (E0 - E1) / E0;
          R.tile('𝔼(N) a priori', E0).tile('𝔼(N) a posteriori', E1, { main: true });
          R.key('E0', E0).key('E1', E1);
          R.step('Esperanza a posteriori', eq(`α = (1 − Σ IP*(N = n))/(1 − Σ IP(N = n)) = ${f(1 - sPost)}/${f(1 - sPri)} = ${vv(alpha)}`) + eq(`𝔼*(N) = Σ n·IP*(N = n) + α(𝔼(N) − Σ n·IP(N = n)) = ${f(snPost)} + ${f(alpha)} × (${f(E0)} − ${f(sn)}) = ${vv(E1)}`));
          R.ans('Reducción / recargo.', `El resto de probabilidades (los n que no tienen beta) se transforma proporcionalmente para que la suma sea uno: α = (1 − ${f(sPost)})/(1 − ${f(sPri)}) = ${vv(alpha)}. El número esperado de siniestros a posteriori es ${B.filter(b => b.n > 0).map(b => `${b.n} × ${f(b.post)}`).join(' + ') || '0'} + ${f(alpha)} × (${f(E0)} − ${f(sn)}) = ${vv(E1)}, frente a ${f(E0)} a priori. Bajo el PPVE procede un${red >= 0 ? 'a reducción' : ' recargo'} del (${f(E0)} − ${f(E1)})/${f(E0)} = ${vv(Math.abs(red))} ≈ ${pct(Math.abs(red))}.`);
        }
        R.tile(red >= 0 ? 'Reducción (PPVE)' : 'Recargo (PPVE)', Math.abs(red), { pct: 1, main: true }); R.key('red', red);
        if (!noPri && V.b('grp')) {
          const k = Math.max(...B.map(b => b.n)), p = Array.from({ length: k + 1 }, (_, n) => N.pmf(n)).reduce((a, b) => a + b, 0);
          const ps = B.length === k + 1 ? sPost : NaN, w = obs.filter(o => o <= k).length;
          if (!isFinite(ps)) throw new Error('Para la beta de IP(N ≤ k) la tabla debe tener todas las n de 0 a k.');
          const v = (w - ps * hh) * (1 - p) / (ps - p), u = p * v / (1 - p);
          const aG = ps / p, bG = (1 - ps) / (1 - p), snk = Array.from({ length: k + 1 }, (_, n) => n * N.pmf(n)).reduce((a, b) => a + b, 0), Eg = aG * snk + bG * (E0 - snk), redg = (E0 - Eg) / E0;
          R.tile(`u de IP(N ≤ ${k})`, u).tile(`v de IP(N ≤ ${k})`, v).tile(`𝔼(N) si sólo distingue N ≤ ${k}`, Eg).tile(`${redg >= 0 ? 'Reducción' : 'Recargo'} (N ≤ ${k})`, Math.abs(redg), { pct: 1 });
          R.key('uG', u).key('vG', v).key('Eg', Eg).key('redG', redg);
          R.sec('Beta única para N ≤ k').ans(`Beta única para IP(N ≤ ${k}).`, `A priori IP(N ≤ ${k}) = p = ${vv(p)} y a posteriori p* = ${vv(ps)}; el suceso N ≤ ${k} salió ${w} veces en ${hh} pruebas, luego u/(u + v) = p y (u + ${w})/(u + v + ${hh}) = p*. La solución es v = (${w} − ${hh}p*)(1 − p)/(p* − p) = ${vv(v)} y u = pv/(1 − p) = ${vv(u)}.`);
          R.ans(`Bonus-malus que sólo distingue N ≤ ${k}.`, `Las probabilidades a posteriori son α·pₙ si n ≤ ${k} y β·pₙ si n > ${k}, con α = p*/p = ${vv(aG)} y β = (1 − p*)/(1 − p) = ${vv(bG)}. Así, 𝔼(N) = ${f(aG)} × Σ<sub>n≤${k}</sub> n·pₙ + ${f(bG)} × (𝔼(N) − Σ<sub>n≤${k}</sub> n·pₙ) = ${f(aG)} × ${f(snk)} + ${f(bG)} × ${f(E0 - snk)} = ${vv(Eg)}, y el porcentaje de ${redTxt(redg)} es ${pct(Math.abs(redg))}.`);
        }
        if (!noPri && V.b('prOn')) {
          // frecuencia a posteriori: tabla con las betas y el resto escalado por α
          const xs = [], pPri = [], pPost = []; let acc = 0;
          for (let n = 0; n < 400; n++) { const pn = N.pmf(n); acc += pn; xs.push(n); pPri.push(pn); const b = B.find(x => x.n === n); pPost.push(b ? b.post : alpha * pn); if (acc > 1 - 1e-13 && n > Math.max(...B.map(x => x.n))) break; }
          const sp2 = pPost.reduce((a, b) => a + b, 0);
          premiumBlock(R, V, N, T.freqTable(xs, pPost.map(x => x / sp2)), 'la distribución dada de N', 'la tabla a posteriori (betas y resto escalado por α)');
        }
        return R;
      }

      if (modo === 'pfun') {
        const rows = (V.raw.pfx || []).filter(r => String(r.n || '').trim() !== '').map((r, i) => ({ n: T.parseNum(r.n), txt: String(r.pr || '').trim(), g: T.compileExpr(String(r.pr || '0'), ['p']) }));
        if (!rows.length) throw new Error('Escribe la distribución de N.');
        const u = V.n('pu', { pos: 1 }), v = V.n('pv', { pos: 1 });
        if (!(h > 0)) throw new Error('Escribe las observaciones del asegurado.');
        const prob = (n, p) => { const r = rows.find(x => Math.abs(x.n - n) < 1e-9); if (!r) throw new Error(`La observación ${f(n)} no está entre los valores de N.`); return r.g(p); };
        const EN = p => rows.reduce((a, r) => a + r.n * r.g(p), 0);
        const ok = p => rows.every(r => { const q = r.g(p); return q >= -1e-12 && q <= 1 + 1e-12; }) && Math.abs(rows.reduce((a, r) => a + r.g(p), 0) - 1) < 1e-6;
        const K = 20000; let Z0 = 0, Z1 = 0, E0 = 0, E1 = 0, P0 = 0, P1 = 0, lmax = -Infinity, pLo = 1, pHi = 0;
        const L = [];
        for (let k = 0; k < K; k++) { const p = (k + 0.5) / K; if (!ok(p)) { L.push(null); continue; } pLo = Math.min(pLo, p); pHi = Math.max(pHi, p);
          const lp = (u - 1) * Math.log(p) + (v - 1) * Math.log(1 - p); let ll = 0; for (const o of obs) ll += Math.log(Math.max(prob(o, p), 1e-300)); L.push([p, lp, ll]); lmax = Math.max(lmax, lp + ll); }
        let lpm = -Infinity; L.forEach(x => { if (x) lpm = Math.max(lpm, x[1]); });
        L.forEach(x => { if (!x) return; const [p, lp, ll] = x, w0 = Math.exp(lp - lpm), w1 = Math.exp(lp + ll - lmax), e = EN(p); Z0 += w0; Z1 += w1; E0 += w0 * e; E1 += w1 * e; P0 += w0 * p; P1 += w1 * p; });
        if (!(Z0 > 0)) throw new Error('No hay ningún valor de p en (0, 1) para el que las probabilidades sean válidas.');
        E0 /= Z0; E1 /= Z1; P0 /= Z0; P1 /= Z1; const red = (E0 - E1) / E0;
        const cnt = {}; obs.forEach(o => { cnt[o] = (cnt[o] || 0) + 1; });
        const fac = Object.keys(cnt).map(Number).sort((a, b) => a - b).map(n => { const r = rows.find(x => Math.abs(x.n - n) < 1e-9); const isC = !/p/.test(r.txt); return isC ? null : `(${T.prettyF(r.txt)})${cnt[n] > 1 ? `<sup>${cnt[n]}</sup>` : ''}`; }).filter(Boolean);
        const trunc = pLo > 1e-3 || pHi < 1 - 1e-3;
        R.tile('𝔼(p) a priori', P0).tile('𝔼(p) a posteriori', P1, { main: true }).tile('𝔼(N) a priori', E0).tile('𝔼(N) a posteriori', E1, { main: true }).tile(red >= 0 ? 'Reducción' : 'Recargo', Math.abs(red), { pct: 1, main: true });
        R.key('Ep0', P0).key('Ep1', P1).key('E0', E0).key('E1', E1).key('red', red);
        R.sec('Bonus-malus con una beta sobre p').ans('Modelo.', `La distribución de N depende de un parámetro desconocido p: ${rows.map(r => `IP(N = ${f(r.n)}) = ${T.prettyF(r.txt)}`).join(', ')}. A priori p ∼ Beta(u = ${f(u)}; v = ${f(v)}), con densidad proporcional a p<sup>u−1</sup>(1 − p)<sup>v−1</sup>${trunc ? `, restringida a los p que dan probabilidades válidas (${f(pLo, 4)} ≤ p ≤ ${f(pHi, 4)})` : ''}. La frecuencia esperada para un valor de p es` +
          eq(`𝔼(N | p) = ${rows.map(r => `${f(r.n)}·(${T.prettyF(r.txt)})`).join(' + ')}`) + `y a priori 𝔼(N) = 𝔼(𝔼(N|p)) = ${vv(E0)} (con 𝔼(p) = ${f(P0)}${trunc ? '' : ` = u/(u + v)`}).`)
          .ans('Distribución a posteriori.', `Se observan ${obsTxt}. Por el teorema de Bayes, la densidad a posteriori de p es la a priori por la verosimilitud (las probabilidades que no dependen de p son constantes y se simplifican):` +
          eq(`π(p | datos) ∝ p<sup>${f(u)}−1</sup>(1 − p)<sup>${f(v)}−1</sup>${fac.length ? '·' + fac.join('·') : ''}`) +
          (fac.length && fac.every(x => /^\(p\)/.test(x)) && !trunc ? `que es otra beta, Beta(${f(u + obs.filter(o => /^p$/.test(rows.find(x => Math.abs(x.n - o) < 1e-9).txt)).length)}; ${f(v)}). ` : 'Integrando numéricamente (o identificando la beta, si la verosimilitud solo tiene potencias de p y de 1 − p): ') +
          eq(`𝔼(p | datos) = ${vv(P1)}; &nbsp; 𝔼(N | datos) = ${vv(E1)}`))
          .ans('Variación de la prima.', `Con prima pura 𝔼(y) = 𝔼(N)·𝔼(S) y con el principio del valor esperado (Π = (1 + k)𝔼(y)), el porcentaje de variación es el mismo, porque 𝔼(S) y (1 + k) se simplifican:` +
          eq(red >= 0 ? `(${f(E0)} − ${f(E1)})/${f(E0)} = ${vv(red)} ⇒ ${redTxt(red)} del ${pct(red)}` : `(${f(E1)} − ${f(E0)})/${f(E0)} = ${vv(-red)} ⇒ ${redTxt(red)} del ${pct(-red)}`));
        return R;
      }
      if (modo === 'grp') {
        const gs = V.rows('gx'); if (!gs.length) throw new Error('Añade los grupos.');
        const nP = P.normP(gs.map(g => g.w), 'los grupos'); gs.forEach((g, i) => { g.w = nP.ps[i]; });
        if (!(h > 0)) throw new Error('Escribe las observaciones del asegurado (o h y la media).');
        const mb = gs.reduce((a, g) => a + g.w * g.m, 0), Ve = gs.reduce((a, g) => a + g.w * (g.m - mb) ** 2, 0), Ev = gs.reduce((a, g) => a + g.w * g.sd * g.sd, 0);
        R.sec('Bühlmann con grupos').ans('Momentos de la población.', `Cada asegurado pertenece a un grupo Λ (desconocido) con probabilidades ${gs.map(g => f(g.w)).join(', ')}. Con la media y la desviación de cada grupo:` +
          eq(`𝔼(y) = Σ wᵢ mᵢ = ${gs.map(g => `${f(g.w)} × ${f(g.m)}`).join(' + ')} = ${vv(mb)}`) +
          eq(`σ²(𝔼(y|Λ)) = Σ wᵢ(mᵢ − 𝔼(y))² = ${gs.map(g => `${f(g.w)} × (${f(g.m)} − ${f(mb)})²`).join(' + ')} = ${vv(Ve)}`) +
          eq(`𝔼(σ²(y|Λ)) = Σ wᵢσᵢ² = ${gs.map(g => `${f(g.w)} × ${f(g.sd)}²`).join(' + ')} = ${vv(Ev)}`));
        if (!(Ve > 0)) throw new Error('Todos los grupos tienen la misma media: la varianza de medias es 0 y la credibilidad de Bühlmann da z = 0.');
        P.buhlmann(R, { E: mb, Ev, Ve, h, xb, sym: 'y', quien: 'este asegurado', noSec: true });
        if (V.b('gBay')) {
          if (!obs.length) throw new Error('Para Bayes hacen falta las observaciones una a una.');
          const fam = V.s('gFam'), sp = P.buildMeas(V, 'g_'), A = V.n('gA'), B = V.n('gB');
          const mk = g => fam === 'lognormal' ? T.lognormalMoments(g.m, g.sd) : fam === 'gamma' ? T.gammaD((g.m / g.sd) ** 2, g.sd * g.sd / g.m) : T.normal(g.m, g.sd);
          const Ds = gs.map(mk), ll = Ds.map(D => obs.reduce((a, o) => a + Math.log(Math.max(D.pdf(o), 1e-300)), 0)), lm = Math.max(...ll);
          const lw = gs.map((g, i) => g.w * Math.exp(ll[i] - lm)), sw = lw.reduce((a, b) => a + b, 0), post = lw.map(x => x / sw);
          const M0 = T.mixtureDist(Ds, gs.map(g => g.w)), M1 = T.mixtureDist(Ds, post);
          const r0 = T.risk(M0, sp), r1 = T.risk(M1, sp), P0 = A * M0.mean + B * r0, P1 = A * M1.mean + B * r1, redP = (P0 - P1) / P0, redE = (M0.mean - M1.mean) / M0.mean;
          R.key('postG', post[0]).key('E1bay', M1.mean).key('prima0', P0).key('prima1', P1).key('redPbay', redP);
          const nmF = fam === 'lognormal' ? 'log-normal' : fam;
          R.sec('Bayes con los grupos y prima con riesgo').ans('Probabilidades a posteriori de cada grupo.', `Si en cada grupo y es ${nmF} con la media y la desviación del cuadro, la verosimilitud de los datos (${obsTxt}) en el grupo i es el producto de densidades Πⱼ fᵢ(yⱼ). Por Bayes:` +
            eq(`IP(grupo i | datos) = wᵢ·Πⱼfᵢ(yⱼ)/Σₗ wₗ·Πⱼfₗ(yⱼ) ⇒ ${post.map((p, i) => `grupo ${i + 1}: ${vv(p)}`).join('; ')}`) + `(log-verosimilitudes ${ll.map(x => f(x, 6)).join(', ')}).`)
            .ans('Prima a priori y a posteriori.', `El asegurado genérico tiene como distribución la mixtura de los grupos con los pesos a priori; el observado, con los pesos a posteriori. Con Π = ${f(A)}𝔼(y) + ${f(B)}${rn(sp)} sobre cada mixtura:` +
            eq(`A priori: 𝔼 = ${f(M0.mean)}, ${rn(sp)} = ${f(r0)} ⇒ Π = ${f(A)} × ${f(M0.mean)} + ${f(B)} × ${f(r0)} = ${vv(P0)}<br>A posteriori: 𝔼 = ${f(M1.mean)}, ${rn(sp)} = ${f(r1)} ⇒ Π = ${f(A)} × ${f(M1.mean)} + ${f(B)} × ${f(r1)} = ${vv(P1)}`) +
            `La prima pura ${redE >= 0 ? 'baja' : 'sube'} un ${pct(Math.abs(redE))} y la prima con riesgo ${redP >= 0 ? 'baja' : 'sube'} un ${pct(Math.abs(redP))}. Bühlmann solo usa la media muestral y no permite tarificar con una medida de riesgo: para eso hace falta la distribución a posteriori, que da Bayes.`);
        }
        return R;
      }
      if (modo === 'buhl') {
        let E, Ev, Ve, Iin = null, bay = null;
        if (V.s('bSrc') === 'mom') {
          E = V.n('bE'); Iin = V.nOpt('bI');
          if (Iin !== null) { Ev = 1; Ve = Iin; } else { Ve = V.n('bVm', { pos: 1 }); Ev = V.n('bEv', { pos: 1 }); }
        } else {
          const cond = V.s('bCond'), th = V.s('bTh');
          let Et, Et2, thTxt, ga = null;
          if (th === 'gamma') { const a = V.n('bTa', { pos: 1 }), b = V.n('bTb', { pos: 1 }); ga = { a, b }; Et = a * b; Et2 = a * b * b + Et * Et; thTxt = `θ ∼ Gamma(α = ${f(a)}; β = ${f(b)})${Math.abs(a - 1) < 1e-12 ? ` (una exponencial de media ${f(b)})` : ''}: 𝔼(θ) = αβ = ${f(Et)}, σ²(θ) = αβ² = ${f(a * b * b)} y 𝔼(θ²) = σ²(θ) + 𝔼(θ)² = ${f(Et2)}.`; }
          else if (th === 'unif') { const a = V.n('bUa'), b = V.n('bUb'); if (!(b > a)) throw new Error('Debe ser a < b.'); Et = (a + b) / 2; const vt = (b - a) ** 2 / 12; Et2 = vt + Et * Et; thTxt = `θ ∼ U(${f(a)}; ${f(b)}): 𝔼(θ) = (a + b)/2 = ${f(Et)}, σ²(θ) = (b − a)²/12 = ${f(vt)} y 𝔼(θ²) = ${f(Et2)}.`; }
          else if (th === 'lnorm' || th === 'norm') { Et = V.n('bLm'); const sd = V.n('bLs', { pos: 1 }); Et2 = sd * sd + Et * Et; thTxt = `θ ${th === 'lnorm' ? 'log-normal' : 'normal'} de media ${f(Et)} y desviación ${f(sd)}: σ²(θ) = ${f(sd * sd)} y 𝔼(θ²) = σ²(θ) + 𝔼(θ)² = ${f(Et2)}.`; }
          else { Et = V.n('bTE'); const e2 = V.nOpt('bTE2'), vt = V.nOpt('bTV'); if (e2 === null && vt === null) throw new Error('Da 𝔼(θ²) o σ²(θ).'); Et2 = e2 !== null ? e2 : vt + Et * Et; thTxt = `Del enunciado, 𝔼(θ) = ${f(Et)} y ${e2 !== null ? `𝔼(θ²) = ${f(Et2)}` : `σ²(θ) = ${f(vt)}, así que 𝔼(θ²) = σ²(θ) + 𝔼(θ)² = ${f(Et2)}`}.`; }
          const Vt = Et2 - Et * Et; if (!(Vt > 0)) throw new Error('σ²(θ) = 𝔼(θ²) − 𝔼(θ)² debe ser positiva.');
          const ca = V.nOpt('bCa') || 1, cs = V.nOpt('bCs') || 0;
          const C = { poisson: { lab: 'N|θ ∼ Poisson(θ)', m: '𝔼(N|θ) = θ', v: 'σ²(N|θ) = θ', Ev: Et, evT: `𝔼(θ) = ${f(Et)}` },
            bn1: { lab: 'N|θ ∼ BN(α = 1; π = 1/(1 + θ))', m: '𝔼(N|θ) = α(1 − π)/π = θ', v: 'σ²(N|θ) = α(1 − π)/π² = θ(1 + θ) = θ + θ²', Ev: Et + Et2, evT: `𝔼(θ) + 𝔼(θ²) = ${f(Et)} + ${f(Et2)} = ${f(Et + Et2)}` },
            bnA: { lab: `N|θ ∼ BN(α = ${f(ca)}; π = α/(α + θ))`, m: '𝔼(N|θ) = α(1 − π)/π = θ', v: 'σ²(N|θ) = α(1 − π)/π² = θ + θ²/α', Ev: Et + Et2 / ca, evT: `𝔼(θ) + 𝔼(θ²)/α = ${f(Et)} + ${f(Et2)}/${f(ca)} = ${f(Et + Et2 / ca)}` },
            dada: { lab: 'y|θ con 𝔼(y|θ) = θ (su distribución no se da)', m: '𝔼(y|θ) = θ', v: `el enunciado da directamente 𝔼(σ²(y|θ)) = ${f(V.nOpt('bEvG') || 0)}`, Ev: V.nOpt('bEvG') || 0, evT: `${f(V.nOpt('bEvG') || 0)} (dato del enunciado)` },
            gammaA: { lab: `y|θ gamma de media θ y forma α₀ = ${f(V.nOpt('bCg') || 1)}`, m: '𝔼(y|θ) = θ', v: 'σ²(y|θ) = θ²/α₀', Ev: Et2 / (V.nOpt('bCg') || 1), evT: `𝔼(θ²)/α₀ = ${f(Et2)}/${f(V.nOpt('bCg') || 1)} = ${f(Et2 / (V.nOpt('bCg') || 1))}` },
            lncv: { lab: `y|θ log-normal de media θ y cv = ${f(V.nOpt('bCv') || 0)}`, m: '𝔼(y|θ) = θ', v: 'σ²(y|θ) = cv²·θ²', Ev: (V.nOpt('bCv') || 0) ** 2 * Et2, evT: `cv²·𝔼(θ²) = ${f((V.nOpt('bCv') || 0) ** 2)} × ${f(Et2)} = ${f((V.nOpt('bCv') || 0) ** 2 * Et2)}` },
            poissonk: { lab: `N|θ ∼ Poisson(${f(V.nOpt('bCk') || 1)}θ)`, m: `𝔼(N|θ) = ${f(V.nOpt('bCk') || 1)}θ`, v: `σ²(N|θ) = ${f(V.nOpt('bCk') || 1)}θ`, Ev: (V.nOpt('bCk') || 1) * Et, evT: `k·𝔼(θ) = ${f(V.nOpt('bCk') || 1)} × ${f(Et)} = ${f((V.nOpt('bCk') || 1) * Et)}`, k: V.nOpt('bCk') || 1 },
            exp: { lab: 'y|θ exponencial de media θ', m: '𝔼(y|θ) = θ', v: 'σ²(y|θ) = θ²', Ev: Et2, evT: `𝔼(θ²) = ${f(Et2)}` },
            normal: { lab: `y|θ ∼ N(θ; ${f(cs)})`, m: '𝔼(y|θ) = θ', v: `σ²(y|θ) = σ² = ${f(cs * cs)}`, Ev: cs * cs, evT: `σ² = ${f(cs * cs)}` } }[cond];
          const kk = C.k || 1; E = kk * Et; Ve = kk * kk * Vt; Ev = C.Ev;
          R.key('Ev', Ev).key('Ve', Ve);
          const Yv = ['poisson', 'bn1', 'bnA', 'poissonk'].includes(cond) ? 'N' : 'y';
          R.sec('Momentos de la población').ans('Momentos a partir del modelo.', `Cada asegurado tiene su propio θ. Para un θ fijo, ${cond === 'dada' ? `𝔼(y|θ) = θ y ${C.v}` : `${C.lab}, así que ${C.m} y ${C.v}`}. ${thTxt} Condicionando a θ (leyes de la esperanza y de la varianza total), los ingredientes de Bühlmann son:` +
            eq(`𝔼 a priori = 𝔼(𝔼(${Yv}|θ)) = ${kk !== 1 ? f(kk) + '·' : ''}𝔼(θ) = ${vv(E)}`) +
            eq(`Varianza de medias: σ²(𝔼(${Yv}|θ)) = ${kk !== 1 ? f(kk) + '²·' : ''}σ²(θ) = ${kk !== 1 ? f(kk) + '² × ' : ''}(𝔼(θ²) − 𝔼(θ)²) = ${kk !== 1 ? f(kk) + '² × ' : ''}(${f(Et2)} − ${f(Et)}²) = ${vv(Ve)}`) +
            eq(`Media de varianzas: 𝔼(σ²(${Yv}|θ)) = ${C.evT.includes('=') ? C.evT.replace(/ = [^=]*$/, '') + ' = ' + vv(Ev) : C.evT}`) +
            `La varianza de medias mide cuánto se diferencian unos asegurados de otros; la media de varianzas, cuánto varía ${Yv} de un año a otro para un mismo asegurado. (Comprobación: σ²(${Yv}) = ${f(Ev)} + ${f(Ve)} = ${f(Ev + Ve)}.)`);
          if (ga && obs.length && ['poisson', 'bn1', 'bnA', 'exp', 'normal'].includes(cond)) {   // Bayes exacto (numérico) para comparar
            const lik = { poisson: (n, t) => -t + n * Math.log(t), bn1: (n, t) => -Math.log1p(t) + n * (Math.log(t) - Math.log1p(t)), bnA: (n, t) => ca * (Math.log(ca) - Math.log(ca + t)) + n * (Math.log(t) - Math.log(ca + t)), exp: (y, t) => -Math.log(t) - y / t, normal: (y, t) => -((y - t) ** 2) / (2 * cs * cs) }[cond];
            const G = T.gammaD(ga.a, ga.b), K = 20000; let lm = -Infinity; const L = [];
            for (let k = 0; k < K; k++) { const t = G.q((k + 0.5) / K); if (!(t > 0)) { L.push(null); continue; } const l = obs.reduce((a, o) => a + lik(o, t), 0); L.push([t, l]); if (l > lm) lm = l; }
            let sw = 0, st = 0; L.forEach(x => { if (!x) return; const w = Math.exp(x[1] - lm); sw += w; st += w * x[0]; });
            bay = st / sw;
          }
        }
        if (bay !== null) R.key('Ebayes', bay);
        if (!(h > 0) && tg === null) throw new Error('Escribe las observaciones (o h y la media muestral).');
        if (h > 0) P.buhlmann(R, { E, Ev, Ve, h, xb, sym: V.s('bSrc') !== 'mom' && ['poisson', 'bn1', 'bnA', 'poissonk'].includes(V.s('bCond')) ? 'N' : 'y', par: V.s('bSrc') !== 'mom' ? 'θ' : 'Λ', target: tg, quien: 'este asegurado' });
        else {
          const ht = Ev / Ve, X = tg >= 1 ? tg / 100 : tg, hx = ht * X / (1 - X);
          R.tile('h̃', ht).tile(`Años para ${pct(X)}`, String(Math.ceil(hx - 1e-9))); R.key('ht', ht).key('hTarget', hx); R.uses('buhl');
          R.sec('Años sin siniestros para un descuento').ans(`Años sin siniestros para un descuento del ${pct(X)}.`, `Con h̃ = ${f(ht)}, tras h años sin siniestros 𝔼 a posteriori = h̃/(h + h̃)·𝔼; la reducción h/(h + h̃) ≥ ${f(X)} exige h ≥ h̃·${f(X)}/(1 − ${f(X)}) = ${vv(hx)}: ${Math.ceil(hx - 1e-9)} años.`);
        }
        if (bay !== null) { const zb = h / (h + Ev / Ve), Eb = zb * xb + (1 - zb) * E, redBay = (E - bay) / E;
          R.sec('Comparación con Bayes exacto').ans(V.s('bCond') === 'poisson' ? 'Bühlmann es exacto.' : '¿Por qué Bühlmann?', V.s('bCond') === 'poisson' ? `Con N|θ Poisson y θ gamma (modelo Poisson–Gamma), la media a posteriori de Bayes es lineal en la media muestral, así que <b>Bühlmann es exacto</b>: coincide con Bayes (𝔼 a posteriori = ${f(Eb)} con las dos; la integración numérica de Bayes da ${f(bay, 6)}). Por eso h̃ = 1/β y z = hβ/(1 + hβ) son las mismas en los dos métodos.` : `Con esta distribución condicionada, la gamma no es conjugada (salvo con la Poisson), así que la distribución a posteriori de θ no tiene una forma cerrada sencilla. Por eso se usa la credibilidad de Bühlmann, que solo necesita la media, la varianza de medias y la media de varianzas; el dato 𝔼(θ²) del enunciado es la pista. Si se calcula Bayes de forma exacta (integrando numéricamente la verosimilitud por la densidad de θ), sale 𝔼(θ | datos) = ${vv(bay)}, una ${redBay >= 0 ? 'reducción' : 'recargo'} del ${(Math.abs(redBay) * 100).toFixed(2).replace('.', ',')} %, frente a ${f(Eb)} con Bühlmann. Bühlmann es la mejor aproximación lineal en la media muestral; ${Math.abs(bay - Eb) / E < 0.02 ? 'aquí las dos casi coinciden' : 'la diferencia muestra que la posterior exacta no es lineal en los datos'}.`); }
        return R;
      }

      // credibilidad clásica
      const m = V.n('cm'), s = V.n('cs', { pos: 1 }), th = V.n('cth', { pos: 1 }), bt = V.n('cbe', { prob: 1 });
      if (!(h > 0)) throw new Error('Indica el nº de datos h y su media muestral.');
      const k = T.PhiInv((1 + bt) / 2), z0 = (m / s) * th * Math.sqrt(h) / k, z = Math.min(1, z0), va = z * (xb - m) / m;
      R.tile('z', z, { main: true }).tile('Prima pura del subgrupo', z * xb + (1 - z) * m).tile(va >= 0 ? 'Recargo' : 'Reducción', Math.abs(va), { pct: 1, main: true });
      R.key('z', z).key('va', va);
      R.step('Credibilidad clásica (ec. 98–100)', eq(`z = (m/s)·θ√h/Φ<sup>−1</sup>((1 + β)/2) = (${f(m)}/${f(s)}) × ${f(th)} × √${f(h)}/${f(k, 8)} = ${vv(z0)}${z0 > 1 ? ' > 1 ⇒ z = 1 (credibilidad plena)' : ''}`) + eq(`Variación = z(X̄ − m)/m = ${f(z)} × (${f(xb)} − ${f(m)})/${f(m)} = ${vv(va)}`));
      R.uses('clas');
      R.sec('Credibilidad clásica').ans('Credibilidad clásica.', `Con margen de error θ = ${f(th)} y nivel de confianza β = ${f(bt)}, el peso de la información muestral es` + eq(`z = (m/s)·θ√h/Φ<sup>−1</sup>((1 + β)/2) = (${f(m)}/${f(s)}) × ${f(th)} × √${f(h)}/Φ<sup>−1</sup>(${f((1 + bt) / 2)}) = ${f(m / s * th * Math.sqrt(h))}/${f(T.PhiInv((1 + bt) / 2))} = ${vv(z0)}`) + `${z0 > 1 ? 'Como sale mayor que 1, se trunca a z = 1 (credibilidad plena). ' : ''}La prima pura del subgrupo y la variación de la tarifa son` + eq(`z·X̄ + (1 − z)m = ${f(z)} × ${f(xb)} + ${f(1 - z)} × ${f(m)} = ${vv(z * xb + (1 - z) * m)}; &nbsp; z(X̄ − m)/m = ${f(z)} × (${f(xb)} − ${f(m)})/${f(m)} = ${vv(va)} ≈ ${pct(va)}`));
      return R;
    },
    examples: [
      { id: 'p24', label: 'Propuesto 24 · λ ∼ Gamma(4; 0,15), N = 0, 0, 1; Bühlmann y prima 𝔼 + 0,2CVaR90 con severidad N(5; 1,5)', values: { modo: 'gp', ga: '4', gb: '0,15', obs: '0; 0; 1', apBuhl: true, prOn: true, fq: 'bn', S_fam: 'normal', S_normal_p_m: '5', S_normal_p_s: '1,5', m_rho: 'CVaR', m_lvl: '90', A: '1', B: '0,2' } },
      { id: 'p25', label: 'Propuesto 25 · λ ∼ Gamma(5; 0,1): dos años sin siniestros y años para un 50 %', values: { modo: 'gp', ga: '5', gb: '0,1', obs: '0; 0', tg: '50%', apObs: true } },
      { id: 'p30', label: 'Propuesto 30 · 𝔼(y|Λ) ∼ Gamma(5; 8), 𝔼(σ²(y|Λ)) = 300, y = 10, 20, 30', values: { modo: 'buhl', bSrc: 'mom', bE: '40', bVm: '320', bEv: '300', obs: '10; 20; 30' } },
      { id: 'p26', label: 'Propuesto 26 · IP(N = 2) = p ∼ Beta(10; 40), IP(N = 3) = 0,5 − p; N = 1, 0, 0, 2, 0', values: { modo: 'pfun', pfx: [{ n: '0', pr: '0,2' }, { n: '1', pr: '0,3' }, { n: '2', pr: 'p' }, { n: '3', pr: '0,5 - p' }], pu: '10', pv: '40', obs: '1; 0; 0; 2; 0' } },
      { id: 'p27', label: 'Propuesto 27 · tres grupos (peso, media, desviación), datos 80, 120, 80, 90, 140; Bayes log-normal y 𝔼 + 0,2CVaR₉₀', values: { modo: 'grp', gx: [{ w: '20%', m: '100', sd: '1000' }, { w: '50%', m: '150', sd: '1000' }, { w: '30%', m: '200', sd: '1500' }], obs: '80; 120; 80; 90; 140', gBay: true, gFam: 'lognormal', g_rho: 'CVaR', g_lvl: '90', gA: '1', gB: '0,2' } },
      { id: 'j15-4', label: 'Junio 2015 · Ej. 4 · λ ∼ Gamma(20; 0,1), diez datos: peso z, recargo y procedimiento de Bühlmann', values: { apPeso: true, apBuhl: true, modo: 'gp', ga: '20', gb: '0,1', obs: '0; 1; 0; 2; 0; 0; 0; 0; 16; 18' }, expect: [{ k: 'z', l: 'z', v: 0.5 }, { k: 'red', l: 'Recargo (negativo)', v: -0.425 }] },
      { id: 'e26-2a', label: 'Enero 2026 · Ej. 2a · λ ∼ Gamma(1; 2), N = 0, 2, 2, 0', values: { apBuhl: true, apObs: true, apPeso: true, modo: 'gp', ga: '1', gb: '2', obs: '0; 2; 2; 0' }, expect: [{ k: 'E1', l: '𝔼 a posteriori', v: 10 / 9 }, { k: 'red', l: 'Reducción', v: 0.444444444 }] },
      { id: 'e26-2c', label: 'Enero 2026 · Ej. 2c · N|θ BN(1; 1/(1 + θ)), θ exponencial de media 2, 𝔼(θ²) = 8: Bühlmann con 0, 2, 2, 0', values: { modo: 'buhl', bSrc: 'mod', bCond: 'bn1', bTh: 'gamma', bTa: '1', bTb: '2', obs: '0; 2; 2; 0' }, expect: [{ k: 'redB', l: 'Reducción (Bühlmann)', v: 0.3076923076923077 }],
        note: 'Momentos: 𝔼(N|θ) = θ y σ²(N|θ) = θ(1 + θ) para la BN(1; 1/(1 + θ)). Así 𝔼(N) = 𝔼(θ) = 2, σ²(𝔼(N|θ)) = σ²(θ) = 𝔼(θ²) − 𝔼(θ)² = 8 − 4 = 4 y 𝔼(σ²(N|θ)) = 𝔼(θ) + 𝔼(θ²) = 2 + 8 = 10. En «Mixtura con parámetro aleatorio» (ejemplo Enero 2026 · Ej. 2c) estos momentos se calculan solos.' },
      { id: 'e26-2b', label: 'Enero 2026 · Ej. 2b · prima 1,05𝔼 + 0,05CVaR95 con log-normal(1000; 500)', values: { modo: 'gp', ga: '1', gb: '2', obs: '0; 2; 2; 0', prOn: true, fq: 'bn', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1000', S_lognormal_mom_sd: '500', m_rho: 'CVaR', m_lvl: '95', A: '1,05', B: '0,05' },
        expect: [{ k: 'rhoPri', l: 'CVaR<sub>95%</sub>(−y) a priori', v: 9770.040799, src: 'Monte Carlo' }, { k: 'rhoPost', l: 'CVaR<sub>95%</sub>(−y) a posteriori', v: 4730.701926, src: 'Monte Carlo' }],
        note: '<b>Errata en la solución oficial:</b> escribe la prima como 1,05 × 2 + 0,05·CVaR (usa 𝔼(N) en lugar de 𝔼(y) = 2.000), y por eso da un 51,55 %. Con 𝔼(y) = 2.000 la reducción sale en torno al 50 %.' },
      { id: 'e25-3a', label: 'Enero 2025 · Ej. 3a-b · λ ∼ Gamma(4; 0,2), dos años sin siniestros; prima con log-normal(100; 50)', values: { modo: 'gp', ga: '4', gb: '0,2', obs: '0; 0', prOn: true, fq: 'pois', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '100', S_lognormal_mom_sd: '50', m_rho: 'CVaR', m_lvl: '90', A: '1,1', B: '0,1' },
        expect: [{ k: 'red', l: 'Reducción (PPVE)', v: 0.285714286 }, { k: 'primaPri', l: 'Prima a priori', v: 118.5384821, src: 'Monte Carlo' }, { k: 'primaPost', l: 'Prima a posteriori', v: 87.84963941, src: 'Monte Carlo' }, { k: 'redP', l: 'Reducción con Π', v: 0.258893501, src: 'Monte Carlo' }],
        note: 'La solución compone una Poisson con la media de λ (a priori 0,8 y a posteriori 0,5714). La frecuencia «correcta» de un asegurado anónimo sería la binomial negativa: cámbialo en «Frecuencia para tarificar» si te lo piden así.' },
      { id: 'j24-4', label: 'Junio 2024 · Ej. 4 · λ ∼ Gamma(5; 0,1): dos años sin siniestros, reducción solo con N = 0 y años para un 50 %', values: { apObs: true, modo: 'gp', ga: '5', gb: '0,1', obs: '0; 0', tg: '50%' }, expect: [{ k: 'red', l: 'Reducción tras dos años', v: 1 / 6, src: 'cálculo' }, { k: 'hYears', l: 'Años sin siniestros para un 50 %', v: 10 }] },
      { id: 'j26-3', label: 'Junio 2026 · Ej. 3 · λ ∼ Gamma(1; β), cuatro años de media x̄ (ejemplo β = 0,5, x̄ = 0,25)', values: { apLet: true, apPeso: true, modo: 'gp', ga: '1', gb: '0,5', obs: '', hN: '4', mN: '0,25' }, expect: [{ k: 'red', l: 'Reducción = 4(β − x̄)/(1 + 4β)', v: 4 * (0.5 - 0.25) / 3 }], note: 'El examen lo pide con letras: recargo = (1 + 4x̄)/(1 + 4β) − 1 = 4(x̄ − β)/(1 + 4β). La respuesta de la calculadora incluye la fórmula general z(x̄ − αβ)/(αβ); prueba distintos valores para comentar el crecimiento.' },
      { id: 'e23-4b', label: 'Enero 2023 · Ej. 4a-b · coherencia con Beta(2; 3) y λ ∼ Gamma(20; 0,05), N = 0, 1, 0', values: { apCoh: true, cohU: '2', cohV: '3', modo: 'gp', ga: '20', gb: '0,05', obs: '0; 1; 0' }, expect: [{ k: 'red', l: 'Reducción', v: 0.086956522 }] },
      { id: 'e23-4c', label: 'Enero 2023 · Ej. 4c · IP(N = 0) ∼ Beta(2; 3), N = 0, 1, 0', values: { modo: 'beta', noPri: true, bt: [{ n: '0', u: '2', v: '3' }], obs: '0; 1; 0' }, expect: [{ k: 'post0', l: '𝔼 a posteriori de IP(N = 0)', v: 0.5 }, { k: 'alpha', l: 'k', v: 0.833333333 }, { k: 'red', l: 'Reducción', v: 0.166666667 }] },
      { id: 'e22-4b', label: 'Enero 2022 · Ej. 4b · N Poisson(log 2), IP(N = 0) ∼ Beta(1; 1), tres años sin siniestros', values: { modo: 'beta', noPri: false, N_fam: 'poisson', N_poisson_p_lam: 'ln(2)', bt: [{ n: '0', u: '1', v: '1' }], obs: '0; 0; 0' }, expect: [{ k: 'post0', l: '𝔼 a posteriori de IP(N = 0)', v: 0.8 }, { k: 'red', l: 'Reducción', v: 0.6 }] },
      { id: 'e20-4ab', label: 'Enero 2020 · Ej. 4a-b · N ∈ {0, 1, 2}, IP(N = 0) = p ∼ Beta(1; 1), N = 2, 2, 2, 0', values: { modo: 'beta', noPri: false, N_fam: 'tabla', N_tx: '0; 1; 2', N_tp: '0,5; 0,25; 0,25', bt: [{ n: '0', u: '1', v: '1' }], obs: '2; 2; 2; 0' }, expect: [{ k: 'us0', l: 'u*', v: 2 }, { k: 'vs0', l: 'v*', v: 4 }, { k: 'red', l: 'Recargo (negativo)', v: -1 / 3 }],
        note: 'A priori 𝔼(p) = 0,5 e IP(N = 1) = IP(N = 2) = 0,25, que es la tabla de N que se introduce. El apartado c) (Bühlmann) está en «Mixtura con parámetro aleatorio», ejemplo Enero 2020 Ej. 4c.' },
      { id: 'e18-4', label: 'Enero 2018 · Ej. 4a · λ ∼ Gamma(1; 2), N = 2, 3, 2', values: { modo: 'gp', ga: '1', gb: '2', obs: '2; 3; 2' }, expect: [{ k: 'E1', l: '𝔼 a posteriori', v: 16 / 7 }, { k: 'red', l: 'Recargo (negativo)', v: -1 / 7 }] },
      { id: 'e18-4b', label: 'Enero 2018 · Ej. 4b · IP(N = 0) ∼ Beta(1; 3), N = 1, 1, 2', values: { modo: 'beta', noPri: true, bt: [{ n: '0', u: '1', v: '3' }], obs: '1; 1; 2' }, expect: [{ k: 'us0', l: 'u*', v: 1 }, { k: 'vs0', l: 'v*', v: 6 }, { k: 'post0', l: '𝔼 a posteriori', v: 1 / 7 }] },
      { id: 'e16-4a', label: 'Enero 2016 · Ej. 4a · λ ∼ Gamma(1; 2), N = 0, 0, 2, 1', values: { apPeso: true, modo: 'gp', ga: '1', gb: '2', obs: '0; 0; 2; 1' } },
      { id: 'e16-4b', label: 'Enero 2016 · Ej. 4b · IP(N = 0) ∼ Beta(10; 10), N = 0, 2, 2', values: { apNpos: true, modo: 'beta', noPri: true, bt: [{ n: '0', u: '10', v: '10' }], obs: '0; 2; 2' } },
      { id: 'e14-4a', label: 'Enero 2014 · Ej. 4a · λ ∼ Gamma(10; 0,2), diez datos', values: { apPeso: true, modo: 'gp', ga: '10', gb: '0,2', obs: '3; 3; 4; 3; 4; 3; 0; 3; 3; 4' } },
      { id: 'e24-4', label: 'Enero 2024 · Ej. 4 · 𝔼(y|Λ) ∼ Gamma(5; 8), 𝔼(σ²(y|Λ)) = 256, y = 10, 20, 30', values: { modo: 'buhl', bSrc: 'mod', bCond: 'dada', bEvG: '256', bTh: 'gamma', bTa: '5', bTb: '8', obs: '10; 20; 30' }, expect: [{ k: 'ht', l: 'h̃', v: 0.8, src: 'cálculo' }, { k: 'Eb', l: '𝔼 a posteriori', v: (3 * 20 + 0.8 * 40) / 3.8 }],
        note: 'Como 𝔼(y|Λ) = Λ ∼ Gamma(5; 8): 𝔼(Λ) = 40 y σ²(𝔼(y|Λ)) = σ²(Λ) = 5 × 8² = 320.' },
      { id: 'e25-3c', label: 'Enero 2025 · Ej. 3c · Bühlmann con λ ∼ Gamma(4; 0,2), dos años sin siniestros', values: { modo: 'buhl', bSrc: 'mod', bCond: 'poisson', bTh: 'gamma', bTa: '4', bTb: '0,2', obs: '0; 0' }, expect: [{ k: 'ht', l: 'h̃', v: 5 }, { k: 'Eb', l: '𝔼 a posteriori', v: 0.571428571 }, { k: 'redB', l: 'Reducción', v: 0.285714286 }] },
      { id: 'nov4', label: 'Clase 4 nov. 2026 · λ ∼ Gamma(5; 0,2), N = 0, 1, 0; prima 1,04𝔼 + 0,02CVaR90 con log-normal(1; 3)', values: { apPeso: true, modo: 'gp', ga: '5', gb: '0,2', obs: '0; 1; 0', prOn: true, fq: 'bn', S_fam: 'lognormal', S_lognormal_mode: 'mom', S_lognormal_mom_E: '1', S_lognormal_mom_sd: '3', m_rho: 'CVaR', m_lvl: '90', A: '1,04', B: '0,02' },
        expect: [{ k: 'red', l: 'Reducción (PPVE)', v: 0.25 }, { k: 'rhoPri', l: 'CVaR<sub>90%</sub> a priori', v: 6.671699511, src: 'Monte Carlo' }, { k: 'rhoPost', l: 'CVaR<sub>90%</sub> a posteriori', v: 5.359464668, src: 'Monte Carlo' }, { k: 'redP', l: 'Reducción con Π', v: 0.243937622, src: 'Monte Carlo' }] },
      { id: 'nov-beta', label: 'Clase · betas para IP(N = n), n ≤ 3, con N Poisson(1); N = 0, 1, 0, 2; prima con CVaR98', values: { modo: 'beta', noPri: false, N_fam: 'poisson', N_poisson_p_lam: '1', bt: [{ n: '0', u: '2*exp(-1)/(1-exp(-1))', v: '2' }, { n: '1', u: '2*exp(-1)/(1-exp(-1))', v: '2' }, { n: '2', u: '2*exp(-1)/(2-exp(-1))', v: '2' }, { n: '3', u: '2*exp(-1)/(6-exp(-1))', v: '2' }], obs: '0; 1; 0; 2', grp: true, prOn: true, S_fam: 'exponencial', S_exponencial_p_b: '100', m_rho: 'CVaR', m_lvl: '98', A: '1,05', B: '0,05' },
        expect: [{ k: 'post0', l: 'IP*(N = 0)', v: 0.441649077 }, { k: 'post3', l: 'IP*(N = 3)', v: 0.021308753 }, { k: 'alpha', l: 'α', v: 0.530781623 }, { k: 'E1', l: '𝔼(N) a posteriori', v: 0.858414628 }, { k: 'red', l: 'Reducción', v: 0.141585372 }, { k: 'uG', l: 'u de IP(N ≤ 3)', v: 4.438897392 }, { k: 'vG', l: 'v de IP(N ≤ 3)', v: 0.085917903 }, { k: 'Eg', l: '𝔼(N) si sólo distingue N ≤ 3', v: 0.970673851 }, { k: 'primaPri', l: 'Prima a priori', v: 138.017317, src: 'Monte Carlo' }, { k: 'primaPost', l: 'Prima a posteriori', v: 120.9346967, src: 'Monte Carlo' }] }
    ]
  });
})();
