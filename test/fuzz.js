// Prueba de variantes: para cada herramienta y cada punto de partida (defecto + cada ejemplo),
// cambia uno a uno las opciones de cada desplegable visible y resuelve. Registra errores,
// NaN/Infinity en la respuesta, «undefined», textos vacíos y errores JS.
// Uso: NODE_PATH=$(npm root -g) node test/fuzz.js [herramienta] > fuzz.out
const { chromium } = require('playwright');
(async () => {
  const only = process.argv[2];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
  const jsErr = []; p.on('pageerror', e => jsErr.push(e.message));
  await p.goto('file://' + require('path').resolve(__dirname, '../dist/Calculadora_Tarificacion_No_Vida.html'));
  await p.waitForTimeout(300);
  const tools = await p.evaluate(() => UI.TOOLS.map(t => t.id));
  let nRuns = 0, nBad = 0;
  for (const id of tools) {
    if (only && id !== only) continue;
    const plan = await p.evaluate(id => {
      const t = UI.toolById(id); const sels = t.groups.flatMap(g => g.fields).filter(f => f.type === 'sel').map(f => ({ id: f.id, opts: f.opts.map(o => o[0]) }));
      return { exs: [null, ...(t.examples || []).map(e => e.id)], sels };
    }, id);
    for (const ex of plan.exs) {
      const variants = [null];
      const idx = plan.exs.indexOf(ex);
      if (idx <= 2) for (const s of plan.sels) for (const o of s.opts) variants.push([s.id, o]);
      for (const v of variants) {
        const r = await p.evaluate(([id, ex, v]) => {
          const t = UI.toolById(id); const base = ex ? t.examples.find(e => e.id === ex).values : {};
          const vals = Object.assign({}, JSON.parse(JSON.stringify(base)));
          if (v) { vals[v[0]] = v[1]; vals.reOn = vals.reOn; }
          window.__TNV_LAST = null;
          UI.openWith(id, vals);
          return true;
        }, [id, ex, v]);
        await p.waitForFunction(() => window.__TNV_LAST, null, { timeout: 120000 }).catch(() => null);
        await p.waitForTimeout(30);
        const out = await p.evaluate(() => {
          const R = window.__TNV_LAST; if (!R) return { err: 'SIN RESULTADO (timeout)' };
          if (R.error) return { err: R.error };
          const box = document.querySelector('.caja-examen-body'); const txt = box ? box.innerText : '';
          const bad = [];
          if (/NaN|undefined|Infinity(?!\))|\[object|null/.test(txt)) bad.push((txt.match(/.{0,60}(NaN|undefined|Infinity|\[object|null).{0,30}/) || [''])[0]);
          if (!txt.trim()) bad.push('respuesta vacía');
          const tiles = [...document.querySelectorAll('.tile .tv')].map(e => e.textContent).filter(x => /NaN|undefined/.test(x));
          if (tiles.length) bad.push('casilla: ' + tiles.join(', '));
          return { bad };
        });
        nRuns++;
        const tag = `${id} | ${ex || 'defecto'} | ${v ? v.join('=') : 'base'}`;
        if (out.err) { console.log('ERROR   ' + tag + ' → ' + out.err); nBad++; }
        else if (out.bad.length) { console.log('RARO    ' + tag + ' → ' + out.bad.join(' ; ')); nBad++; }
      }
    }
    console.log(`-- ${id} hecho`);
  }
  console.log(`\nEjecuciones: ${nRuns} · con incidencias: ${nBad} · errores JS: ${jsErr.length ? [...new Set(jsErr)].join(' | ') : 'ninguno'}`);
  await b.close();
})();
