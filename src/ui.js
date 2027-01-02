/* ════════════════════════════════════════════════════════════════
   INTERFAZ — formularios declarativos, resultados y navegación
   ════════════════════════════════════════════════════════════════ */
'use strict';
const UI = (function () {
  const T = TNV;
  const TEMAS = [];          // {n, title, short, color, desc, formulas:[[t, html]]}
  const TOOLS = [];          // herramientas registradas
  const PRACTICOS = [];      // ejercicios prácticos del examen: {id, n, parte, title, short, temas, tools, top, bottom}
  const state = { tema: 0, toolByTema: {}, vals: {}, lastRes: {}, lastEx: {} };

  /* ───────── Utilidades DOM ───────── */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') { for (const p in v) { if (p.startsWith('--')) e.style.setProperty(p, v[p]); else e.style[p] = v[p]; } }
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
    return e;
  }
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('tnv:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('tnv:' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ───────── Fórmulas del temario (para «Fórmulas utilizadas») ───────── */
  const FORMULAS = {
    norm2: 'Tipificación: ỹ = (y − m)/s ∼ N(0, 1); y = m + sỹ (ec. 2)',
    ln67: 'Log-normal: 𝔼(y) = e<sup>m+s²/2</sup>, σ²(y) = (e<sup>s²</sup> − 1)e<sup>2m+s²</sup>; s² = log(σ²/𝔼² + 1), m = log 𝔼 − s²/2 (ec. 6–7)',
    gam12: 'Gamma(α, β): 𝔼 = αβ, σ² = αβ²; suma de k exponenciales de media β = Gamma(k, β) (ec. 12)',
    par17: 'Pareto(α, β): 𝔼 = β/(α − 1), σ² = αβ²/((α − 1)²(α − 2)) (ec. 17)',
    pois: 'Poisson(λ): 𝔼(N) = σ²(N) = λ; IP(N = x) = e<sup>−λ</sup>λ<sup>x</sup>/x!',
    nb24: 'Binomial negativa(α, θ): 𝔼(N) = α(1 − θ)/θ, σ²(N) = α(1 − θ)/θ²; IP(N = x) = Γ(x + α)/(Γ(α)x!)·θ<sup>α</sup>(1 − θ)<sup>x</sup> (ec. 24)',
    pg29: 'λ ∼ Gamma(α, β) y N|λ ∼ Poisson(λ) ⇒ N ∼ BN(α, θ = 1/(1 + β)) (ec. 29)',
    comp26: 'Compuesta: 𝔼(y) = 𝔼(N)𝔼(S), σ²(y) = 𝔼(N)σ²(S) + σ²(N)𝔼(S)² (ec. 26)',
    franq: 'Franquicia d: cada siniestro paga (S − d)<sup>+</sup>; indemnización máxima L: min{S, L}; máxima anual F: min{y, F}',
    tpt: 'Teorema de las probabilidades totales: F<sub>y</sub>(x) = IP(N = 0) + Σ<sub>n≥1</sub> IP(N = n)F<sub>y|N=n</sub>(x)',
    panjer65: 'Panjer: IP(y = 0) = P<sub>N</sub>(IP(S = 0)); IP(y = z) = (1/(1 − cIP(S = 0)))Σ<sub>x=1</sub><sup>z</sup>(c + dx/z)IP(S = x)IP(y = z − x) (ec. 65)',
    var31: 'VaR<sub>1−μ</sub>(−y) = percentil 1 − μ de y (ec. 31)',
    cvar33: 'CVaR<sub>1−μ</sub>(−y) = (1/μ)∫₀<sup>μ</sup>VaR<sub>1−t</sub>(−y)dt = VaR + 𝔼((y − VaR)<sup>+</sup>)/μ (ec. 33)',
    wcvar34: 'WCVaR = Σ kᵢ CVaR<sub>1−μᵢ</sub>, Σkᵢ = 1 (ec. 34)',
    norm44: 'Normal: ρ(−y) = m + ρ<sub>(0,1)</sub>·s (ec. 44)',
    norm45: 'N(0,1): VaR<sub>1−μ</sub> = Φ<sup>−1</sup>(1 − μ), CVaR<sub>1−μ</sub> = φ(Φ<sup>−1</sup>(μ))/μ (ec. 45)',
    ln49: 'Log-normal: VaR<sub>1−μ</sub>(−y) = e<sup>m+sΦ⁻¹(1−μ)</sup>; CVaR<sub>1−μ</sub>(−y) = (e<sup>m+s²/2</sup>/μ)[1 − Φ(Φ<sup>−1</sup>(1 − μ) − s)] (ec. 49)',
    dist35: 'Distorsión: ρ<sub>g</sub> = ∫₀¹VaR<sub>1−t</sub> g′(t)dt; Wang g(t) = Φ(Φ<sup>−1</sup>(t) + a); DPT g(t) = 1 − (1 − t)<sup>a</sup> (ec. 35)',
    spec40: 'Espectral: ρ = ∫₀¹CVaR<sub>1−t</sub> g′(t)dt; SW<sub>a</sub>: g′(t) = exp(−aΦ<sup>−1</sup>(t) − a²/2) (ec. 36, 40)',
    exp43: 'Expectil: 𝔼(y) = x + ((1 − 2μ)/(1 − μ))𝔼((y − x)<sup>+</sup>); 𝔈<sub>μ</sub> = −E<sub>μ</sub>, 0 < μ ≤ 1/2 (ec. 42–43)',
    prima66: 'Principio de prima: Π(y) = (1 + k₁)𝔼(y) + k₂ρ(−y) (ec. 66)',
    trasl: 'Invarianza por traslaciones: ρ(Π − y) = ρ(−y) − Π',
    tcl61: 'Riesgo individual: 𝔼(Y) = Σ𝔼(yⱼ), σ²(Y) = Σσ²(yⱼ) y, por el TCL, Y ≈ normal (ec. 61)',
    mixt27: 'Mixtura: 𝔼(y) = 𝔼(𝔼(y|Λ)), σ²(y) = 𝔼(σ²(y|Λ)) + σ²(𝔼(y|Λ)) (ec. 27)',
    mixt28: 'Índice de mixtura: I = σ²(𝔼(y|Λ))/𝔼(σ²(y|Λ)) (ec. 28)',
    bayes: 'Bayes: IP(tipo j | obs.) = IP(obs. | j)IP(j)/Σᵢ IP(obs. | i)IP(i)',
    rea58: 'Reaseguro: y = y<sub>r</sub> + y<sub>c</sub>; y<sub>c</sub> = Σ aᵢ(y − Uᵢ)<sup>+</sup> (ec. 58–59)',
    comono: 'Comonotonía: 0 ≤ a₁ + … + aₖ ≤ 1 para todo k (pendientes de y<sub>c</sub> e y<sub>r</sub> entre 0 y 1)',
    aditiv: 'Aditividad comonótona y homogeneidad: ρ(−y<sub>c</sub>) = Σ aᵢ ρ(−(y − Uᵢ)<sup>+</sup>)',
    slN: 'Normal: 𝔼((y − U)<sup>+</sup>) = sφ((U − m)/s) + (m − U)(1 − Φ((U − m)/s))',
    cvarslN: 'Normal: CVaR<sub>1−μ</sub>(−(y − U)<sup>+</sup>) = (s/μ)φ(Φ<sup>−1</sup>(μ)) + m − U si VaR ≥ U; 𝔼((y − U)<sup>+</sup>)/μ si VaR < U',
    prima71: 'Prima de la cartera: Π = ρ(−y) − R₀; con reaseguro, ρ(−y) − R₀ + (Π<sub>R</sub> − ρ(−y<sub>c</sub>)) (ec. 71, 75)',
    k73: 'Relación de recargos: k₂ = 1 − R₀/ρ(−y) − (𝔼(y)/ρ(−y))(1 + k₁) (ec. 73)',
    k78: 'Con reaseguro: k̃₂ = (ρ(−y<sub>r</sub>) + Π<sub>R</sub>)/ρ(−y) − R₀/ρ(−y) − (𝔼(y)/ρ(−y))(1 + k̃₁) (ec. 78)',
    k88: 'Por póliza: k₁ igual, k₂<sup>(p)</sup> = k₂·ρ(−y)/Σρ(−yᵢ) (ec. 88)',
    inv80: 'Inversión: B = A<sup>−1</sup>𝔼(r − r₀)/ρ<sub>(0,1)</sub>, M = 1/√(1 − BᵗAB), x = Mσ(y)B/Π, Π* = Π + ρ(R)/(1 + r₀) (ec. 79–83)',
    corrS: 'Severidades correlacionadas (correlación r): σ²(y|N = n) = nσ²(S) + n(n − 1)rσ²(S) ⇒ 𝔼(σ²(y|N)) = 𝔼(N)σ²(S) + rσ²(S)𝔼(N(N − 1)); σ²(𝔼(y|N)) = 𝔼(S)²σ²(N)',
    gp101: 'Gamma–Poisson: λ ∼ Gamma(α, β), N|λ ∼ Poisson(λ) ⇒ a posteriori α* = α + ΣNⱼ, 1/β* = 1/β + h; 𝔼(λ|N₁…N<sub>h</sub>) = α*β* = z·x̄ + (1 − z)αβ, z = hβ/(1 + hβ) (ec. 101–103)',
    beta104: 'Beta–Binomial: p ∼ Beta(u, v); si el suceso sale w veces en h pruebas, u* = u + w, v* = v + h − w; 𝔼(p|datos) = u*/(u* + v*) = z·w/h + (1 − z)·u/(u + v), z = h/(u + v + h) (ec. 104–105)',
    buhl: 'Bühlmann: h̃ = 𝔼(σ²(Θ|Λ))/σ²(𝔼(Θ|Λ)) = 1/I; z = h/(h + h̃) = hI/(hI + 1); 𝔼(Λ|Θ₁…Θ<sub>h</sub>) = z·Θ̄ + (1 − z)·𝔼(Λ) (ec. 114–116)',
    clas: 'Credibilidad clásica: z = (m/s)·θ√h/Φ<sup>−1</sup>((1 + β)/2) (si sale > 1, z = 1); prima del subgrupo z·X̄ + (1 − z)m; variación z(X̄ − m)/m (ec. 98–100)',
    redpp: 'Bonus-malus con el PPVE: % de reducción = (𝔼 a priori − 𝔼 a posteriori)/𝔼 a priori (negativo = recargo)',
    lam42: 'λ-cuantil: Q<sub>λ</sub>(y) = inf{x : F(x) > λ(x)}; con F continua y estrictamente creciente, F(Q<sub>λ</sub>(y)) = λ(Q<sub>λ</sub>(y)), mientras que F(VaR<sub>1−μ</sub>(y)) = μ (§4.2.9)',
    ols: 'Regresión lineal (mínimos cuadrados ponderados por las frecuencias): β̂ = (XᵗWX)<sup>−1</sup>XᵗWy, R² = 1 − Σwᵢ(yᵢ − ŷᵢ)²/Σwᵢ(yᵢ − ȳ)²',
    sdreg: 'σ²(y) = 𝔼(y²) − 𝔼(y)²: se regresa y² frente a los factores y σ(y) ≈ √(𝔼̂(y²) − 𝔼̂(y)²)',
    mlbin: 'Máxima verosimilitud binomial: max ℓ(β) = Σ[kᵢ log pᵢ + (nᵢ − kᵢ) log(1 − pᵢ)], con pᵢ = 1/(1 + e<sup>−(β₀ + βXᵢ)</sup>) (logit) o pᵢ = Φ(β₀ + βXᵢ) (probit)',
    mlpois: 'Máxima verosimilitud de Poisson con vínculo logarítmico: max ℓ(β) = Σ[Nᵢ log λᵢ − nᵢλᵢ], log λᵢ = β₀ + βXᵢ',
    qreg: 'Regresión de cuantiles: VaR<sub>1−μ</sub>(−y) ≈ β₀ + βX con min Σwᵢρ<sub>τ</sub>(yᵢ − β₀ − βXᵢ), ρ<sub>τ</sub>(r) = r(τ − 𝟙(r < 0)), τ = 1 − μ',
    cvtr: 'CVaR por tramos: CVaR<sub>1−μ</sub>(−y) = (1/μ)∫<sub>1−μ</sub><sup>1</sup>VaR<sub>τ</sub>(−y)dτ ⇒ β̃ⱼ = (1/μ)Σₖ βⱼ(τₖ)·Δτₖ',
    expreg: 'Regresión de expectiles: min Σwᵢ|τ − 𝟙(rᵢ < 0)|rᵢ², τ = 1 − μ (mínimos cuadrados asimétricos)',
    mc72: 'Monte Carlo (§7.2): simular N; si N > 0 simular S₁…S<sub>N</sub> y sumar; repetir M veces; estimar 𝔼, σ, VaR (percentil) y CVaR (media de la cola)'
  };

  /* ───────── Registro ───────── */
  function tema(t) { TEMAS.push(t); }
  function tool(t) { TOOLS.push(t); }
  const ALIAS = {}, EXALIAS = {};
  const toolById = id => TOOLS.find(t => t.id === (ALIAS[id] || id));
  // Integra una herramienta pequeña (guest) dentro de otra (host) como apartado opcional con una casilla.
  // o = { flag, title, label, tag, shared: [ids de campos del guest que reutilizan los del host] }
  function merge(hostId, guestId, o) {
    const H = TOOLS.find(t => t.id === hostId), G = TOOLS.find(t => t.id === guestId); if (!H || !G) return;
    const flag = o.flag, shared = new Set(o.shared || []), hostIds = new Set(allFields(H).map(f => f.id)), pre = 'g' + guestId.replace(/\W/g, '') + '_';
    const ren = {};
    G.groups.forEach(g => g.fields.forEach(f => { if (!shared.has(f.id)) ren[f.id] = hostIds.has(f.id) ? pre + f.id : f.id; }));
    const back = v => { const w = Object.assign({}, v); for (const k in ren) if (ren[k] !== k) w[k] = v[ren[k]]; return w; };
    const sharedGroups = new Set(H.groups.filter(g => g.fields.some(f => shared.has(f.id))));
    const hostGroups = H.groups.map(g => sharedGroups.has(g) ? g : Object.assign({}, g, { show: v => !v[flag] && (!g.show || g.show(v)) }));
    const sw = { title: o.title, optional: true, openIf: v => v[flag], tag: o.tag, fields: [{ id: flag, type: 'check', label: o.label, def: false, wide: true }] };
    const guestGroups = G.groups.map(g => Object.assign({}, g, { show: v => v[flag] && (!g.show || g.show(back(v))), openIf: g.openIf ? (v => g.openIf(back(v))) : g.openIf,
      fields: g.fields.filter(f => !shared.has(f.id)).map(f => Object.assign({}, f, { id: ren[f.id], show: f.show ? (v => f.show(back(v))) : f.show })) })).filter(g => g.fields.length);
    H.groups = [...hostGroups, sw, ...guestGroups];
    const hs = H.solve;
    H.solve = (V, ctx) => V.b(flag) ? G.solve(reader(G, back(V.raw)), ctx) : hs(V, ctx);
    const exIds = new Set((H.examples || []).map(e => e.id));
    H.examples = (H.examples || []).concat((G.examples || []).map(e => { const id = exIds.has(e.id) ? guestId + ':' + e.id : e.id; EXALIAS[guestId + '|' + e.id] = id; const vals = { [flag]: true }; for (const k in e.values) vals[ren[k] || k] = e.values[k]; return Object.assign({}, e, { id, values: vals }); }));
    ALIAS[guestId] = hostId; ALIAS['flag:' + guestId] = flag; ALIAS['ren:' + guestId] = ren;
    TOOLS.splice(TOOLS.indexOf(G), 1);
    PRACTICOS.forEach(p => { p.tools = [...new Set(p.tools.map(t => ALIAS[t] || t))]; });
  }
  const temaOf = n => TEMAS.find(t => t.n === n);
  function practico(p) { PRACTICOS.push(p); }
  const practicoOf = id => PRACTICOS.find(p => p.id === id);
  const practicoOfTool = id => PRACTICOS.find(p => p.tools.includes(ALIAS[id] || id));
  const ctxTools = n => { const p = practicoOf(n); return p ? p.tools.map(toolById) : TOOLS.filter(t => t.tema === n); };
  // Abre una herramienta dentro de su ejercicio práctico (o de su tema si no pertenece a ninguno)
  const goTool = (id, exId) => { if (ALIAS[id]) { exId = exId && (EXALIAS[id + '|' + exId] || exId); const fl = ALIAS['flag:' + id]; id = ALIAS[id]; if (!exId) { const t = toolById(id); valsOf(t)[fl] = true; save(t); } } const p = practicoOfTool(id); go(p ? p.id : toolById(id).tema, id, exId); };
  const allFields = t => t.groups.flatMap(g => g.fields);
  // Etiqueta de procedencia de un apartado: «6/16 exámenes», «clase», «propuesto», «apoyo»…
  const tagHtml = tg => tg ? ` <span class="src-tag${/clase|propuesto|apoyo|macro/i.test(tg) && !/\d+\/16/.test(tg) ? ' src-cl' : ''}">${tg}</span>` : '';
  // Abre otra herramienta con unos datos ya cargados (p. ej. la cartera obtenida por regresión → Recargos)
  const openWith = (id, vals) => { if (ALIAS[id]) { const ren = ALIAS['ren:' + id], v2 = { [ALIAS['flag:' + id]]: true }; for (const k in vals) v2[ren[k] || k] = vals[k]; vals = v2; id = ALIAS[id]; } const t = toolById(id); state.vals[id] = Object.assign(defaults(t), JSON.parse(JSON.stringify(vals))); save(t); delete state.lastRes[id]; delete state.lastEx[id]; goTool(id); setTimeout(solveCurrent, 0); };

  /* ───────── Valores ───────── */
  function defaults(t) {
    const v = {};
    for (const f of allFields(t)) {
      if (f.type === 'rows') v[f.id] = (f.def || []).map(r => Object.assign({}, r));
      else if (f.type === 'check') v[f.id] = !!f.def;
      else if (f.type !== 'info') v[f.id] = f.def !== undefined ? String(f.def) : '';
    }
    return v;
  }
  function valsOf(t) {
    if (!state.vals[t.id]) {
      const saved = store.get('v:' + t.id);
      state.vals[t.id] = Object.assign(defaults(t), saved || {});
    }
    return state.vals[t.id];
  }
  function save(t) { store.set('v:' + t.id, state.vals[t.id]); }
  // Lector de valores con mensajes de error comprensibles
  function reader(t, raw) {
    const lab = {};
    for (const f of allFields(t)) lab[f.id] = (f.label || f.id).replace(/<[^>]+>/g, '');
    const R = {
      raw,
      n(id, opt) {
        const s = raw[id];
        if ((s === '' || s === undefined) && opt && opt.opt) return null;
        if (s === '' || s === undefined) throw new Error(`Falta el dato «${lab[id] || id}».`);
        const x = T.parseNum(s);
        if (isNaN(x)) throw new Error(`Revisa el dato «${lab[id] || id}»: «${s === undefined ? '' : s}» no es un número.`);
        if (opt && opt.pos && !(x > 0)) throw new Error(`«${lab[id] || id}» debe ser positivo.`);
        if (opt && opt.prob && !(x > 0 && x < 1)) throw new Error(`«${lab[id] || id}» debe estar entre 0 y 1.`);
        return x;
      },
      nOpt(id) { return R.n(id, { opt: true }); },
      s(id) { return raw[id] === undefined ? '' : String(raw[id]); },
      b(id) { return !!raw[id]; },
      list(id, opt) {
        let s = R.s(id).trim();
        if (!s) { if (opt && opt.opt) return []; throw new Error(`Falta la lista «${lab[id] || id}».`); }
        // «100,150,200»: sin «;» ni espacios y con dos o más comas, las comas separan valores
        if (!/[;|\s]/.test(s) && (s.match(/,/g) || []).length >= 2 && !/\./.test(s)) s = s.replace(/,/g, ';');
        const out = s.split(/[;|\n\t]+|\s{1,}(?=[\d+−-])/).map(x => x.trim()).filter(Boolean).map(x => { const v = T.parseNum(x); if (isNaN(v)) throw new Error(`«${x}» no es un número en «${lab[id] || id}». Separa los valores con «;».`); return v; });
        return out;
      },
      rows(id) {
        const f = allFields(t).find(x => x.id === id);
        return (raw[id] || []).map((r, i) => {
          const o = {};
          for (const c of f.cols) {
            if (c.type === 'sel' || c.type === 'text') { o[c.id] = r[c.id] !== undefined ? r[c.id] : (c.def || ''); continue; }
            const s = r[c.id];
            if ((s === '' || s === undefined) && c.opt) { o[c.id] = null; continue; }
            const x = T.parseNum(s);
            if (isNaN(x)) throw new Error(`Fila ${i + 1} de «${lab[id]}»: «${c.label}» no es un número.`);
            o[c.id] = x;
          }
          return o;
        });
      }
    };
    return R;
  }

  /* ───────── Constructor de resultados ───────── */
  function result() {
    const r = { tiles: [], blocks: [], steps: [], keys: {}, exam: [], que: [] };
    // respuesta de examen (prosa); lleva delante las fórmulas pendientes de r.uses()
    r.ans = (lab, html) => { r.exam.push({ lab, html, f: r.pend.splice(0) }); return r; };
    r.sec = title => { r.exam.push({ sec: title }); return r; };   // separador de apartado (bloque copiable por separado)
    r.explain = html => { r.que.push(html); return r; };                // qué se está calculando
    r.usa = []; r.pend = [];   // fórmulas ya mostradas / pendientes para el siguiente párrafo
    r.uses = (...keys) => { for (const k of keys) if (FORMULAS[k] && !r.usa.includes(k)) { r.usa.push(k); r.pend.push(k); } return r; };
    r.tile = (l, v, o) => { r.tiles.push(Object.assign({ l, v }, o || {})); return r; };
    r.step = (title, html) => { r.steps.push({ title, html }); return r; };
    r.table = (title, head, rows, o) => { r.blocks.push(Object.assign({ k: 'table', title, head, rows }, o || {})); return r; };
    r.note = html => { r.blocks.push({ k: 'note', html }); return r; };
    r.warn = html => { r.blocks.push({ k: 'warn', html }); return r; };
    r.html = html => { r.blocks.push({ k: 'html', html }); return r; };
    r.key = (k, v) => { r.keys[k] = v; return r; };
    r.action = (label, toolId, vals, html) => { r.blocks.push({ k: 'act', label, toolId, vals, html }); return r; };   // botón «llevar a otra herramienta»
    return r;
  }
  const eq = s => `<div class="eq">${s}</div>`;
  const v = (x, sig) => `<span class="v">${T.fmt(x, sig)}</span>`;

  /* ───────── Render de campos ───────── */
  function renderField(t, f, vals, onChange) {
    if (f.type === 'info') return h('div', { class: 'info', html: typeof f.html === 'function' ? f.html(vals) : f.html, 'data-f': f.id || '' });
    const wrap = h('div', { class: 'fld' + (f.wide ? ' wide' : '') + (f.type === 'check' ? ' chk' : '') + (f.type === 'rows' ? ' rows' : ''), 'data-f': f.id });
    const id = 'f_' + t.id + '_' + f.id;
    if (f.type === 'check') {
      const cb = h('input', { type: 'checkbox', id, onchange: e => { vals[f.id] = e.target.checked; onChange(f); } });
      cb.checked = !!vals[f.id];
      wrap.append(cb, h('label', { for: id, html: f.label + tagHtml(f.tag) }));
      if (f.help) wrap.append(h('div', { class: 'help', html: f.help, style: { gridColumn: '1/-1' } }));
      return wrap;
    }
    if (f.type === 'rows') {
      wrap.append(h('label', { html: f.label }));
      const tbl = h('table');
      const head = h('tr', null, f.cols.map(c => h('th', { html: c.label })), h('th'));
      tbl.append(head);
      const body = h('tbody');
      const draw = () => {
        body.innerHTML = '';
        (vals[f.id] || []).forEach((row, i) => {
          const tr = h('tr');
          for (const c of f.cols) {
            let inp;
            if (c.type === 'sel') {
              inp = h('select', { onchange: e => { row[c.id] = e.target.value; onChange(f); } }, c.opts.map(o => h('option', { value: o[0] }, o[1])));
              inp.value = row[c.id] !== undefined ? row[c.id] : c.def;
            } else {
              inp = h('input', { type: 'text', inputmode: c.type === 'text' ? 'text' : 'decimal', value: row[c.id] !== undefined ? row[c.id] : '', placeholder: c.ph || '', oninput: e => { row[c.id] = e.target.value; onChange(f, true); } });
            }
            tr.append(h('td', { style: c.w ? { width: c.w } : null }, inp));
          }
          tr.append(h('td', null, h('button', { class: 'rm', title: 'Quitar fila', type: 'button', onclick: () => { vals[f.id].splice(i, 1); draw(); onChange(f); } }, '×')));
          body.append(tr);
        });
      };
      draw();
      tbl.append(body);
      wrap.append(tbl, h('button', { class: 'add', type: 'button', onclick: () => { const r = {}; f.cols.forEach(c => r[c.id] = c.def !== undefined ? String(c.def) : ''); vals[f.id].push(r); draw(); onChange(f); } }, '+ añadir fila'));
      if (f.help) wrap.append(h('div', { class: 'help', html: f.help }));
      return wrap;
    }
    wrap.append(h('label', { for: id, html: f.label }));
    if (f.type === 'sel') {
      const s = h('select', { id, onchange: e => { vals[f.id] = e.target.value; onChange(f); } }, f.opts.map(o => h('option', { value: o[0] }, o[1])));
      s.value = vals[f.id];
      if (s.value !== vals[f.id]) { vals[f.id] = f.opts[0][0]; s.value = vals[f.id]; }
      wrap.append(s);
    } else {
      const echo = h('div', { class: 'echo' });
      const inp = h('input', {
        type: 'text', id, value: vals[f.id], placeholder: f.ph || '', inputmode: f.type === 'text' ? 'text' : 'decimal', autocomplete: 'off', spellcheck: 'false',
        oninput: e => { vals[f.id] = e.target.value; upd(); onChange(f, true); },
        onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); solveCurrent(); } }
      });
      const upd = () => {
        if (f.type !== 'num') return;
        const s = vals[f.id].trim(); const x = T.parseNum(s);
        inp.classList.toggle('bad', s !== '' && isNaN(x));
        const plain = /^[−-]?\d+([.,]\d+)?$/.test(s) && !/^\d{1,3}\.\d{3}$/.test(s);
        echo.innerHTML = (s !== '' && !isNaN(x) && !plain) ? '= ' + T.fmt(x, 12) : '';
      };
      upd();
      wrap.append(inp, echo);
    }
    if (f.help) wrap.append(h('div', { class: 'help', html: f.help }));
    return wrap;
  }
  // Marca los datos que siguen con el valor de ejemplo (para no olvidar cambiarlos en un examen nuevo)
  function markDefaults(root, t, vals) {
    const warn = root.querySelector('.def-warn'); if (!warn) return;
    if (state.lastEx[t.id]) { root.querySelectorAll('.is-def').forEach(e => e.classList.remove('is-def')); warn.style.display = 'none'; return; }
    const d = defaults(t); let n = 0;
    for (const f of allFields(t)) {
      if (!['num', 'text', 'rows'].includes(f.type)) continue;
      const el = root.querySelector(`.fld[data-f="${f.id}"]`); if (!el) continue;
      const dv = JSON.stringify(d[f.id]), on = dv !== undefined && dv !== '""' && dv !== '"0"' && dv !== '[]' && JSON.stringify(vals[f.id]) === dv &&
        el.style.display !== 'none' && !el.closest('details:not([open])') && !(el.closest('[data-g]') && el.closest('[data-g]').style.display === 'none');
      el.classList.toggle('is-def', on); if (on) n++;
    }
    warn.style.display = n ? '' : 'none';
    warn.innerHTML = `<b>${n} dato${n > 1 ? 's' : ''} con el valor de ejemplo</b> (marcado${n > 1 ? 's' : ''} en amarillo): cámbialo${n > 1 ? 's' : ''} por los de tu enunciado, o déjalo${n > 1 ? 's' : ''} si coinciden.`;
  }
  function refreshVisibility(root, t, vals) {
    for (const f of allFields(t)) {
      if (!f.show) continue;
      const el = root.querySelector(`[data-f="${f.id}"]`);
      if (el) el.style.display = f.show(vals) ? '' : 'none';
    }
    root.querySelectorAll('[data-g]').forEach(g => {
      const grp = t.groups[+g.dataset.g];
      const vis = grp.fields.some(f => !f.show || f.show(vals));
      const gs = grp.show ? grp.show(vals) : true;
      g.style.display = vis && gs ? '' : 'none';
    });
    refreshInfos(root, t, vals);
  }
  function refreshInfos(root, t, vals) {
    root.querySelectorAll('.info[data-f]').forEach(el => {
      const f = allFields(t).find(x => x.id === el.dataset.f);
      if (f && typeof f.html === 'function') { try { el.innerHTML = f.html(vals); } catch (e) { el.innerHTML = ''; } }
    });
  }

  /* ───────── Render de resultados ───────── */
  function renderResult(t, r, ex) {
    const box = h('div');
    if (r.error) { box.append(h('div', { class: 'err', html: '⚠ ' + r.error })); return box; }
    const que = [t.que, ...r.que].filter(Boolean);
    if (que.length) box.append(h('div', { class: 'que' }, h('div', { class: 'que-h' }, 'Qué estás calculando'), ...que.map(q => h('p', { html: q }))));
    if (r.tiles.length) {
      box.append(h('h3', null, 'Resultado'));
      box.append(h('div', { class: 'tiles' }, r.tiles.map(x => h('div', { class: 'tile' + (x.main ? ' main' : '') },
        h('div', { class: 'tl', html: x.l }),
        h('div', { class: 'tv', html: typeof x.v === 'string' ? x.v : (x.pct ? T.fmtPct(x.v) : T.fmt(x.v, x.sig)) }),
        x.hint ? h('div', { class: 'th', html: x.hint }) : null))));
    }
    if (r.exam.length) {
      const cp = () => h('button', { class: 'ce-cp', type: 'button', title: 'Copiar sólo este apartado', onclick: e => copyText(e.target.closest('.ce-p'), e.target) }, '⧉');
      const para = p => h('div', { class: 'ce-p' }, cp(), p.lab ? h('div', { class: 'ce-lab', html: p.lab }) : null,
          p.f && p.f.length ? h('div', { class: 'ce-f' }, p.f.map(k => h('div', { html: FORMULAS[k] }))) : null, airy(h('div', { class: 'ce-t', html: p.html })));
      const body = h('div', { class: 'caja-examen-body' });
      let cur = body;
      if (r.exam.length && !r.exam[0].sec) r.exam.unshift({ sec: t.base || 'Resolución' });
      if (t.secOrder && !r.__ordered) {   // apartados en el orden lógico de la herramienta (la resolución base siempre primero)
        const groups = []; r.exam.forEach(p => { if (p.sec) groups.push({ sec: p.sec, items: [p] }); else groups[groups.length - 1].items.push(p); });
        const idx = g => { const k = t.secOrder.findIndex(x => g.sec.startsWith(x)); return k < 0 ? 999 : k; };
        const first = groups.shift(); groups.sort((a, b) => idx(a) - idx(b));
        r.exam = [first, ...groups].flatMap(g => g.items); r.__ordered = true;
      }
      for (const p of r.exam) {
        if (p.sec) {
          cur = h('div', { class: 'ce-sec' });
          cur.append(h('div', { class: 'ce-sec-h' }, h('span', { html: p.sec }), h('button', { class: 'ce-sec-cp', type: 'button', title: 'Copiar sólo este apartado', onclick: e => copyText(e.target.closest('.ce-sec'), e.target) }, 'Copiar este apartado')));
          body.append(cur);
        } else cur.append(para(p));
      }
      if (r.pend.length) body.append(h('div', { class: 'ce-p ce-left' }, h('div', { class: 'ce-f' }, r.pend.map(k => h('div', { html: FORMULAS[k] })))));
      box.append(h('div', { class: 'caja-examen' },
        h('div', { class: 'caja-examen-header' }, h('span', null, 'Respuesta de examen — copia esto'),
          h('button', { class: 'ce-copy', type: 'button', onclick: e => copyText(body, e.target) }, 'Copiar respuesta')),
        body));
    }
    for (const b of r.blocks.filter(b => b.top)) box.append(renderBlock(b));
    if (r.steps.length) {
      box.append(h('h3', null, 'Procedimiento paso a paso'));
      box.append(h('ol', { class: 'steps' }, r.steps.map(s => h('li', null, h('div', { class: 'st', html: s.title }), h('div', { html: s.html || '' })))));
    }
    for (const b of r.blocks.filter(b => !b.top)) box.append(renderBlock(b));
    box.append(h('div', { class: 'res-actions' },
      h('button', { class: 'btn2', type: 'button', onclick: e => copyText(box, e.target) }, 'Copiar procedimiento'),
      h('button', { class: 'btn2', type: 'button', onclick: () => window.print() }, 'Imprimir')));
    return box;
  }
  function renderBlock(b) {
    if (b.k === 'note') return h('div', { class: 'note', html: b.html });
    if (b.k === 'warn') return h('div', { class: 'warn', html: '⚠ ' + b.html });
    if (b.k === 'html') return h('div', { html: b.html });
    if (b.k === 'act') return h('div', { class: 'note' }, b.html ? h('span', { html: b.html + ' ' }) : null, h('button', { class: 'btn2', type: 'button', onclick: () => openWith(b.toolId, b.vals) }, b.label));
    if (b.k === 'table') {
      const d = h('div');
      if (b.title) d.append(h('h3', { html: b.title }));
      const tb = h('table', { class: 't' }, h('tr', null, b.head.map(x => h('th', { html: x }))));
      b.rows.forEach((row, i) => tb.append(h('tr', { class: (b.hl && b.hl(i)) ? 'hl' : '' }, row.map(c => typeof c === 'number' ? h('td', { class: 'n', html: T.fmt(c, b.sig) }) : h('td', { class: (typeof c === 'string' && /^[−\-+]?[\d.,]+( %)?$/.test(c)) ? 'n' : '', html: c === null || c === undefined ? '—' : String(c) })))));
      d.append(h('div', { class: 'tbl-wrap' }, tb));
      return d;
    }
    return h('div');
  }
  // Respuestas más legibles: viñetas «<br>• …» → lista; párrafos largos partidos entre frases (sin tocar fórmulas ni números)
  // «De dónde sale cada valor»: la primera vez que aparece en un apartado una función que se mira en tablas o en Excel, se indica entre paréntesis
  function excelHints(html) {
    const N = '[−-]?\\d[\\d.]*(?:,\\d+)?', xl = a => a.replace(/−/g, '-').replace(/\.(?=\d{3}(?!\d))/g, '');
    const ins = [];   // [posición, texto]: la nota se coloca al final de la frase o de la fórmula en que aparece el valor
    const end = i => { const rest = html.slice(i); let depth = 0; for (let k = 0; k < rest.length; k++) { const c = rest[k]; if (c === '(') depth++; else if (c === ')') { if (depth === 0) return i + k + 1; depth--; } else if (depth === 0 && (rest.startsWith('</div>', k) || rest.startsWith('<br>', k) || (c === '.' && /[\s<]/.test(rest[k + 1] || ' ') && !/(ec|p\. ej|etc)$/.test(rest.slice(Math.max(0, k - 5), k))) || (c === ';' && rest[k + 1] === ' '))) return i + k; } return html.length; };
    const once = (re, txt) => { const m = re.exec(html); if (m) ins.push([end(m.index + m[0].length), txt(m)]); };
    once(new RegExp(`Φ<sup>−1</sup>\\((${N})\\)`), m => `Φ<sup>−1</sup>(${m[1]}) lo miro en la tabla de la N(0,1) o lo calculo en Excel con =DISTR.NORM.ESTAND.INV(${xl(m[1])})`);
    once(new RegExp(`(?:^|[^>])φ\\((${N})\\)`), m => `la densidad φ(${m[1]}) la calculo con =DISTR.NORM.ESTAND.N(${xl(m[1])};FALSO), o como e<sup>−z²/2</sup>/√(2π)`);
    once(new RegExp(`(?:^|[^>−1])Φ\\((${N})\\)`), m => `Φ(${m[1]}) lo miro en la tabla de la N(0,1) o lo calculo con =DISTR.NORM.ESTAND.N(${xl(m[1])};VERDADERO)`);
    once(/F<sub>Gamma\(([^;)]+); ([^)]+)\)<\/sub>\(([−-]?\d[\d.]*(?:,\d+)?)\)/, m => `la función de distribución de la gamma la calculo con =DISTR.GAMMA.N(${xl(m[3])};${xl(m[1])};${xl(m[2])};VERDADERO)`);
    once(/[Rr]esolviendo numéricamente/, () => 'la ecuación la resuelvo en la hoja de cálculo con «Buscar objetivo»: cambio la incógnita hasta que se cumple la igualdad');
    once(/discretizo la severidad y aplico la recursión de Panjer/, () => 'en la hoja de cálculo pongo una columna con z = 0, 1, 2… y aplico la recursión fila a fila; al lado acumulo las probabilidades para tener F<sub>y</sub>(z)');
    const byPos = {}; ins.forEach(([p, t]) => (byPos[p] = byPos[p] || []).push(t));
    Object.keys(byPos).map(Number).sort((x, y) => y - x).forEach(p => { html = html.slice(0, p) + ` <span class="xl">(${byPos[p].join('; ')})</span>` + html.slice(p); });
    return html;
  }
  function airy(el) {
    el.innerHTML = excelHints(el.innerHTML);
    // 1) viñetas
    el.innerHTML = el.innerHTML.replace(/(?:(?:<br>\s*)?•\s*[\s\S]*?(?=<br>\s*•|<br>(?!\s*•)|$))+/g, m => {
      const items = m.split(/(?:<br>\s*)?•\s*/).map(x => x.trim()).filter(Boolean);
      return items.length >= 2 ? '<ul class="ce-ul">' + items.map(x => `<li>${x.replace(/<br>\s*$/, '')}</li>`).join('') + '</ul>' : m;
    });
    // 2) cortes de párrafo en frases largas
    let run = 0;
    const walk = node => {
      for (const ch of Array.from(node.childNodes)) {
        if (ch.nodeType === 1) {
          if (/^(DIV|UL|OL|TABLE|BR)$/.test(ch.tagName)) { run = 0; continue; }
          run += (ch.textContent || '').length; continue;
        }
        if (ch.nodeType !== 3) continue;
        const txt = ch.nodeValue, re = /([.:])\s+(?=(?:Por tanto|Así|Además|Como|Con esa|Con este|Con estos|Entonces|Luego|Esto|Es decir|En todos|En cada|Por otra parte|Por otro lado|Para |Intuición|Comprobación|Ojo|Cada|Sin |Si |Cuanto|Al |La |El |Los |Las |Su |De ahí|A la vista|Equivalentemente|Despejando|Sustituyendo|Igualando)[^\d])/g;
        let last = 0, m, out = [];
        while ((m = re.exec(txt))) {
          const cut = m.index + 1;
          if (run + (cut - last) > 170) { out.push(txt.slice(last, cut)); out.push(null); run = 0; last = re.lastIndex; }
        }
        if (!out.length) { run += txt.length; continue; }
        out.push(txt.slice(last)); run = txt.length - last;
        const frag = document.createDocumentFragment();
        out.forEach(x => frag.append(x === null ? h('span', { class: 'brk' }) : document.createTextNode(x)));
        ch.replaceWith(frag);
      }
    };
    walk(el);
    return el;
  }
  // Copia la respuesta: con formato (Word/Docs conservan superíndices y subíndices) y en texto plano,
  // donde los superíndices se escriben con ^ para que las fórmulas no queden ambiguas (θ^α, e^(m+s²/2)).
  function answerPlain(box) {
    const cl = box.cloneNode(true);
    cl.querySelectorAll('button').forEach(b => b.remove());
    const html = cl.innerHTML;
    cl.querySelectorAll('sup').forEach(e => { const t = e.textContent; e.replaceWith(document.createTextNode(t.length > 1 ? `^(${t})` : '^' + t)); });
    cl.querySelectorAll('.ce-lab').forEach(e => { e.textContent = e.textContent.trim() + '\n'; });
    cl.querySelectorAll('.brk').forEach(e => e.replaceWith(document.createTextNode('\n')));
    cl.querySelectorAll('.ce-ul li').forEach(e => { e.prepend(document.createTextNode('• ')); e.append(document.createTextNode('\n')); });
    cl.querySelectorAll('.eq').forEach(e => { e.prepend(document.createTextNode('\n    ')); e.append(document.createTextNode('\n')); });
    cl.querySelectorAll('.ce-p').forEach(e => e.append(document.createTextNode('\n')));
    cl.querySelectorAll('.ce-sec-h').forEach(e => { e.append(document.createTextNode('\n')); e.prepend(document.createTextNode('\n')); });
    const tmp = h('div', { style: { position: 'fixed', left: '-9999px', top: '0', whiteSpace: 'pre-wrap' } }); tmp.append(cl); document.body.append(tmp);
    const txt = cl.innerText.replace(/Copiar (procedimiento|respuesta)\s*(Imprimir)?\s*/g, '').replace(/[⧉✓]\s*/g, '').replace(/[ \t]+\n/g, '\n').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    tmp.remove();
    return { html, txt };
  }
  function copyText(box, btn) {
    const { html, txt } = answerPlain(box);
    const done = () => { const o = btn.textContent; btn.textContent = '✓ Copiado'; setTimeout(() => btn.textContent = o, 1400); };
    try {
      if (window.ClipboardItem && navigator.clipboard.write) navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([txt], { type: 'text/plain' }) })]).then(done, () => navigator.clipboard.writeText(txt).then(done, () => fallback()));
      else navigator.clipboard.writeText(txt).then(done, () => fallback());
    } catch (e) { fallback(); }
    function fallback() { const ta = h('textarea'); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { } ta.remove(); }
  }

  /* ───────── Vistas (modo aplicación: barra lateral + contenido) ───────── */
  let ROOT, NAV, CRUMB, VIEWS = {};
  const closeDrawer = () => document.body.classList.remove('drawer');
  function navItem(label, opts) {
    return h('button', Object.assign({ type: 'button', class: 'nv' + (opts.on ? ' on' : '') + (opts.cls ? ' ' + opts.cls : ''), onclick: () => { closeDrawer(); opts.go(); } }, opts.style ? { style: opts.style } : {}),
      opts.ico ? h('span', { class: 'nv-ico', html: opts.ico }) : null, h('span', { class: 'nv-t', html: label }), opts.badge ? h('span', { class: 'nv-b', title: opts.title || '' }, opts.badge) : null);
  }
  function renderNav() {
    NAV.innerHTML = '';
    const q = (document.getElementById('q').value || '').trim().toLowerCase();
    if (q) {
      const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '');
      const qq = norm(q);
      const hits = [];
      for (const t of TOOLS) {
        if (norm(t.title + ' ' + t.short + ' ' + (t.cuando || '')).includes(qq)) hits.push(navItem(t.title, { ico: `<b>${t.tema}</b>`, style: { '--tc': temaOf(t.tema).color }, go: () => goTool(t.id) }));
        for (const e of (t.examples || [])) if (norm(e.label).includes(qq)) hits.push(navItem(e.label, { ico: '📄', cls: 'nv-ex', style: { '--tc': temaOf(t.tema).color }, go: () => goTool(t.id, e.id) }));
      }
      NAV.append(h('div', { class: 'nv-sec' }, hits.length ? `${hits.length} resultado${hits.length > 1 ? 's' : ''}` : 'Sin resultados'), ...hits.slice(0, 80));
      return;
    }
    NAV.append(navItem('Inicio', { ico: '⌂', on: state.tema === 0, go: () => go(0) }));
    const nEx = TOOLS.reduce((a, t) => a + (t.examples || []).length, 0);
    NAV.append(navItem('Ejercicios de examen', { ico: '📄', on: state.tema === 'ex', badge: String(nEx), go: () => go('ex') }));
    const grpOf = (key, num, title, color, tools, off) => {
      if (off) return h('div', { class: 'nv-grp off' }, h('span', { class: 'nv-num' }, num), h('span', { html: title }));
      const open = state.tema === key;
      const grp = h('div', { class: 'nv-grp' + (open ? ' open' : ''), style: { '--tc': color } },
        h('button', { type: 'button', class: 'nv-gh', onclick: () => { closeDrawer(); go(key); } }, h('span', { class: 'nv-num' }, num), h('span', { class: 'nv-gt', html: title })));
      const list = h('div', { class: 'nv-tools' });
      for (const t of tools) list.append(navItem(t.title, { on: open && state.toolByTema[key] === t.id, go: () => go(key, t.id), badge: t.freq ? `${t.freq}/${t.nEx}` : (t.srcTag || null), title: t.freq ? `Sale en ${t.freq} de ${t.nEx} exámenes` : null }));
      grp.append(list);
      return grp;
    };
    for (const parte of [1]) {
      const ps = PRACTICOS;
      if (!ps.length) continue;
      NAV.append(h('div', { class: 'nv-sec' }, 'Casos prácticos del examen'));
      for (const p of ps) NAV.append(grpOf(p.id, p.n, p.nav + (p.soon ? ' <small>· en parte próximamente</small>' : ''), p.color, p.tools.map(toolById), !p.tools.length));
    }
    const det = h('details', { class: 'nv-temas' }, h('summary', { class: 'nv-sec' }, 'Consultar por tema'));
    det.open = !!state.showTemas || (typeof state.tema === 'number' && state.tema > 0);
    det.addEventListener('toggle', () => { state.showTemas = det.open; });
    for (const tm of [...TEMAS].sort((a, b) => a.n - b.n)) {
      if (tm.off) { det.append(grpOf(null, tm.offLabel || '', 'Próximamente', null, [], true)); continue; }
      det.append(grpOf(tm.n, tm.n, tm.title, tm.color, TOOLS.filter(x => x.tema === tm.n)));
    }
    NAV.append(det);
  }
  function setCrumb(parts) { CRUMB.innerHTML = parts.map((p, i) => `<span class="${i === parts.length - 1 ? 'cur' : ''}">${p}</span>`).join('<span class="sep">›</span>'); }
  function go(n, toolId, exId) {
    state.tema = n;
    if (toolId) state.toolByTema[n] = toolId;
    store.set('nav', { tema: n, toolByTema: state.toolByTema });
    if (n === 0) { renderView('home'); setCrumb(['Inicio']); }
    else if (n === 'ex') { renderView('exams'); setCrumb(['Ejercicios de examen']); }
    else if (practicoOf(n)) renderTema(n, exId);
    else renderTema(n, exId);
    renderNav();
    window.scrollTo({ top: 0 });
  }
  function renderView(k) { ROOT.innerHTML = ''; ROOT.append(VIEWS[k](h, go)); }
  let curTool = null, resBox = null;
  function renderTema(n, exId) {
    const P_ = practicoOf(n);
    ROOT.innerHTML = '';
    const tools = ctxTools(n);
    if (P_ && !tools.length) {   // práctico todavía sin herramientas
      setCrumb([`Caso práctico ${P_.n}`, P_.short]);
      const wrap = h('div', { style: { '--tc': P_.color } });
      wrap.append(h('div', { class: 'page-h' }, h('div', { class: 'page-k' }, h('span', { class: 'chip-n' }, `Caso ${P_.n}`), P_.whenShort), h('h2', null, P_.title)));
      if (P_.top) wrap.append(P_.top(h, goTool, null, id => go(n, id)));
      if (P_.bottom) wrap.append(P_.bottom(h, goTool));
      ROOT.append(wrap); curTool = null; return;
    }
    const cur = tools.find(t => t.id === state.toolByTema[n]) || tools[0];
    state.toolByTema[n] = cur.id;
    const tm = temaOf(cur.tema);
    setCrumb(P_ ? [`Caso práctico ${P_.n}`, P_.short, cur.title.replace(/<[^>]+>/g, '')] : [`Tema ${n} · ${tm.title}`, cur.title.replace(/<[^>]+>/g, '')]);
    const wrap = h('div', { style: { '--tc': P_ ? P_.color : tm.color } });
    if (P_) {
      wrap.append(h('div', { class: 'page-h' },
        h('div', { class: 'page-k' }, h('span', { class: 'chip-n' }, `Caso ${P_.n}`), `${P_.title} · ${P_.whenShort}`),
        h('h2', { html: cur.title }), h('p', { html: cur.short })));
      if (P_.top) wrap.append(P_.top(h, goTool, cur.id, id => go(n, id)));
    } else wrap.append(h('div', { class: 'page-h' },
      h('div', { class: 'page-k' }, h('span', { class: 'chip-n' }, 'Tema ' + n), tm.title),
      h('h2', { html: cur.title }), h('p', { html: cur.short })));
    if (tools.length > 1) wrap.append(h('div', { class: 'seg' }, tools.map(t => h('button', { type: 'button', class: 'seg-b' + (t === cur ? ' on' : ''), onclick: () => go(n, t.id), html: (P_ ? `<span class="seg-t">T${t.tema}</span> ` : '') + t.title + (P_ && (t.freq || t.srcTag) ? ` <small class="seg-f">· ${t.freq ? t.freq + '/' + t.nEx : t.srcTag}</small>` : ''), title: t.freq ? `Sale en ${t.freq} de ${t.nEx} exámenes` : '' }))));
    if (tm.formulas && tm.formulas.length) {
      wrap.append(h('details', { class: 'formulas' }, h('summary', null, `Fórmulas clave del tema ${tm.n}`),
        h('div', { class: 'fgrid' }, tm.formulas.map(f => h('div', { class: 'fitem' }, h('b', null, f[0]), h('div', { class: 'fx', html: f[1] }))))));
    }
    const work = h('div', { class: 'work' });
    const form = renderForm(cur);
    resBox = h('div', { class: 'panel res' });
    work.append(h('div', { class: 'panel form' }, form), resBox);
    wrap.append(work);
    if (P_ && P_.bottom) wrap.append(P_.bottom(h, goTool));
    ROOT.append(wrap);
    curTool = cur;
    const ex = exId && cur.examples ? cur.examples.find(e => e.id === exId) : null;
    if (ex) { loadExample(cur, ex); return; }
    if (state.lastRes[cur.id]) { resBox.innerHTML = ''; resBox.append(renderResult(cur, state.lastRes[cur.id], state.lastEx[cur.id])); }
    else resBox.append(h('div', { class: 'res-empty', html: '<div class="big">Introduce los datos y pulsa «Resolver»</div>o carga un enunciado de ejemplo desde el desplegable para ver cómo se rellena.' }));
  }
  function renderForm(t) {
    const vals = valsOf(t);
    const root = h('div');
    const top = h('div', { class: 'form-top' });
    if (t.cuando) top.append(h('div', { class: 'cuando', html: '<b>Cuándo usarlo:</b> ' + t.cuando }));
    if (t.examples && t.examples.length) {
      const sel = h('select', { class: 'ex-sel', onchange: e => { const ex = t.examples.find(x => x.id === e.target.value); if (ex) loadExample(t, ex); e.target.value = ''; } },
        h('option', { value: '' }, '📄 Cargar un enunciado de ejemplo…'), t.examples.map(e => h('option', { value: e.id }, e.label)));
      top.append(sel);
    }
    root.append(top);
    const onChange = (f, typing) => { save(t); delete state.lastEx[t.id]; if (!typing) refreshVisibility(root, t, vals); else refreshInfos(root, t, vals); markDefaults(root, t, vals); markStale(); };
    // Si se cambian datos después de resolver, el resultado mostrado ya no corresponde al formulario
    const markStale = () => { if (!resBox || !state.lastRes[t.id] || resBox.querySelector('.stale-warn')) return; resBox.classList.add('stale'); resBox.prepend(h('div', { class: 'warn stale-warn' }, '⚠ Has cambiado datos del formulario: este resultado corresponde a los datos anteriores. ', h('button', { class: 'btn2', type: 'button', onclick: solveCurrent }, 'Volver a resolver'))); };
    t.groups.forEach((g, gi) => {
      const grid = h('div', { class: 'fg' }, g.fields.map(f => renderField(t, f, vals, onChange)));
      let box;
      if (g.optional) { const tt = g.title.replace(/\s*\(opcional\)\s*$/i, ''); box = h('details', { class: 'opt', 'data-g': gi }, h('summary', { html: (/^Apartado/.test(tt) ? tt : 'Apartado · ' + tt) + tagHtml(g.tag) }), grid); if (g.open || (g.openIf && g.openIf(vals))) box.open = true; }
      else box = h('fieldset', { 'data-g': gi }, g.title ? h('legend', { html: g.title + tagHtml(g.tag) }) : null, grid);
      root.append(box);
    });
    root.append(h('div', { class: 'def-warn', style: { display: 'none' } }));
    root.append(h('div', { class: 'btns' },
      h('button', { class: 'btn', type: 'button', onclick: solveCurrent }, 'Resolver'),
      h('button', { class: 'btn2', type: 'button', title: 'Volver a los valores por defecto', onclick: () => { state.vals[t.id] = defaults(t); save(t); delete state.lastRes[t.id]; delete state.lastEx[t.id]; go(ctxTools(state.tema).includes(t) ? state.tema : t.tema, t.id); } }, 'Limpiar')));
    refreshVisibility(root, t, vals);
    root.addEventListener('toggle', () => markDefaults(root, t, vals), true);
    setTimeout(() => markDefaults(root, t, vals), 0);
    return root;
  }
  function loadExample(t, ex) {
    const d = defaults(t);
    const vals = Object.assign(d, JSON.parse(JSON.stringify(ex.values)));
    state.vals[t.id] = vals; save(t);
    state.lastEx[t.id] = ex;
    renderTemaKeep(t);
    solve(t, ex);
  }
  function renderTemaKeep(t) {
    const exs = state.lastEx[t.id];
    delete state.lastRes[t.id];
    renderTema(ctxTools(state.tema).includes(t) ? state.tema : t.tema);
    state.lastEx[t.id] = exs;
  }
  function solveCurrent() { if (curTool) solve(curTool, state.lastEx[curTool.id]); }
  function solve(t, ex) {
    resBox.classList.add('busy');
    setTimeout(() => {
      let r;
      try { r = t.solve(reader(t, valsOf(t)), { result, eq, v, T }); }
      catch (e) { r = { error: e.message || String(e), tiles: [], steps: [], blocks: [], keys: {} }; if (!e.message || window.__TNV_DEBUG) console.error(e.stack || e); }
      // Si se han cambiado los datos respecto del ejemplo, no mostrar la comparación
      const exOk = ex && JSON.stringify(Object.assign(defaults(t), ex.values)) === JSON.stringify(valsOf(t)) ? ex : null;
      if (!exOk) delete state.lastEx[t.id];
      state.lastRes[t.id] = r; window.__TNV_LAST = r;   // para las pruebas automáticas
      resBox.innerHTML = '';
      resBox.append(renderResult(t, r, exOk));
      resBox.classList.remove('busy', 'stale');
      if (window.innerWidth <= 1000) resBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 20);
  }
  function start(views) {
    VIEWS = views;
    ROOT = document.getElementById('app');
    NAV = document.getElementById('nav');
    CRUMB = document.getElementById('crumb');
    const nav = store.get('nav');
    if (nav) { state.toolByTema = nav.toolByTema || {}; }
    const th = store.get('theme');
    if (th) document.documentElement.setAttribute('data-theme', th);
    document.getElementById('themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const nx = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nx); store.set('theme', nx);
    });
    const pp = document.getElementById('profPi');
    pp.checked = !!store.get('profPi'); T.setProfPi(pp.checked);
    pp.addEventListener('change', () => { T.setProfPi(pp.checked); store.set('profPi', pp.checked); if (curTool && state.tema === curTool.tema && state.lastRes[curTool.id]) solveCurrent(); });
    document.getElementById('menuBtn').addEventListener('click', () => document.body.classList.toggle('drawer'));
    document.getElementById('scrim').addEventListener('click', closeDrawer);
    document.getElementById('q').addEventListener('input', renderNav);
    document.addEventListener('keydown', e => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); document.body.classList.add('drawer'); document.getElementById('q').focus(); } });
    const t0 = nav ? nav.tema : 0;
    go(t0 === 'ex' || practicoOf(t0) ? t0 : (t0 && temaOf(t0) && !temaOf(t0).off ? t0 : 0));
  }
  return { merge, answerPlain, openWith, tema, tool, practico, start, go, goTool, h, eq, v, result, TOOLS, TEMAS, PRACTICOS, toolById, practicoOfTool };
})();
