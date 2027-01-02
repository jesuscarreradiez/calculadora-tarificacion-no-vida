# Contexto acumulado — Calculadora Tarificación no Vida

Objetivo del usuario: **resolver solo los ejercicios prácticos de los exámenes finales** (no ejercicios intermedios ni propuestos). App offline en un único HTML.

## Temario (resumen teórico, 48 págs.)
1 Continuas · 2 Discretas · 3 Compuestas y mixturas · 4 Medidas de riesgo · 5 Reaseguro (págs. 2–17) — **implementados**.
6 Riesgo individual · 7 Riesgo colectivo (Panjer) · 8 Métodos de tarificación (recargos de cartera y póliza, efecto del reaseguro, cartera de valores) · 9 Reaseguro óptimo · 10 Credibilidad (clásica, bayesiana, Bühlmann) · 11 GLM (logit/probit/log) · 12 Regresión de cuantiles · 13 Regresión de expectiles — pendientes.

## Exámenes analizados (13)
Junio 2023–2026, Enero 2014–2020, 2022–2026 (16 convocatorias; 2014–2016 sin soluciones). Estructura habitual:
- Ej. 1: test V/F o «justifique acuerdo» (no se calcula).
- Ej. 2: **cartera de pólizas (tabla nº/coste/desviación/riesgo) → recargos máx./mín. de seguridad y riesgo (T8)**, con medida SWₐ, CVaR, SDPT, expectil…; después reaseguro (T5) y a veces k óptimo (T9) o diversificación de primas en activos (T8.4, Markowitz).
- Ej. 3: frecuencia × severidad (T3/T7): media, σ, CVaR/VaR, prima, IP(pérdida), franquicia, límites, n mínimo.
- Ej. 4: bonus-malus/credibilidad (T10): gamma-Poisson, beta para IP(N=0), grupos con Bayes, Bühlmann.
- Ej. 5 (algunos): regresión logística/cuantílica (T11–12).

## Erratas detectadas en soluciones oficiales
- Junio 2025 Ej. 1: la m oficial (11,5569) no cumple su sistema; la correcta es m = 9,993020806.
- Enero 2019 Ej. 4: (0,78 − 0,739975699)/0,78 = 5,13 %, no 5,41 %.
- Enero 2026 Ej. 2b: la prima usa 𝔼(N) = 2 en lugar de 𝔼(y) = 2000.
- Enero 2023 Ej. 2c: con valores exactos el tratado mixto es algo mejor que el stop-loss puro.
- Valores simulados de referencia: SW₁(N(0,1)) ≈ 1,6036 (exacto 1,5882); SDPT₁ ≈ 0,9062 (exacto 0,9032); CVaR95 N(0,1) en 2019 ≈ 2,0644 (exacto 2,0627).

## Novedades 2014–2016
- Panjer explícito con severidad discreta (2014 Ej. 3), reaseguro por tramos con y normal y VaR70 de la reaseguradora + IP(pérdida de la reaseguradora) (2014/2015 Ej. 5), CVaR(μ) y sensibilidad (2014 Ej. 2a), IP(ganar ≥ ½Π | N ≤ 1) (2016 Ej. 3d).
- El usuario usará la app en ordenador.

## Macros y ejercicios resueltos del profesor (contexto, no son de examen)
- **El profesor usa 2π ≈ 6,28** en φ (macro B «Cálculo de riesgos», C «Stop-loss cedido»): CVaR90 N(0,1) = 1,755428339, CVaR95 = 2,06323586, 𝔼((y−U)⁺) con s/√6,28. La app tiene el interruptor «Usar 2π ≈ 6,28» en la barra lateral.
- Macro A (distribución compuesta): Monte Carlo; BN parametrizada por media y desviación; log-normal por media y desviación; Erlang por media y varianza; VaR = percentil de la muestra ordenada, CVaR = media de la cola con interpolación.
- Muchas cifras oficiales usan ρ(0,1) simulado (SW₁ ≈ 1,603621301; SDPT₁ ≈ 0,906229677; CVaR95 ≈ 2,064381357 en 2019). El tema 8 admite «ρ(0,1) a usar» para reproducirlas exactamente.
- Tema 8 (resueltos I, ej. 1–4): k₂ = 1 − R₀/ρ − (𝔼/ρ)(1+k₁); por póliza k₂ × ρ(−y)/Σρᵢ; con reaseguro se suma (Π_R − ρ(−y_c))/ρ(−y); inversión: B = A⁻¹𝔼(r−r₀)/ρ(0,1), M = 1/√(1−BᵗAB), x = Mσ(y)B/Π, Π* = Π + ρ(R)/(1+r₀). Verificado: Enero 2020 Ej. 2d se reproduce al céntimo con su ρ(0,1).
- Macro I2_ExpectilN01: tabla simulada (100.000 sim.) de nivel CVaR → coeficiente μ → expectil de la N(0,1) con la ec. (48). Los exámenes interpolan ahí: μ = 0,300035142 → 0,337139093 (Enero 2025), μ = 0,299894279 → 0,337404647 (Junio 2026). Exacto: 𝔈₀,₃ = 0,3371198815.
- Macro I «Cálculo del expectil»: expectil por simulación (algoritmo §4.5.2) de y o de un reaseguro Σaᵢ(y−Uᵢ)⁺; distribuciones normal, log-normal, Erlang, Weibull, Pareto.
- Macro L «PELVE»: ν tal que CVaR₁₋μ = VaR₁₋ν para la normal (la app lo da en la calculadora de medidas).
- Macros K1/K2: regresión de cuantiles y de expectiles por programación lineal (símplex) con frecuencias como pesos — temas 12–13. Datos y solución guardados en test/fixtures/macros_profesor.json (K1 al 70 %: betas 1; −0,5; 2,766; alfa ≈ 0).
- Macros D, E, F (riesgo individual, reaseguro, cartera de valores): mismo cálculo que la herramienta del tema 8. k₁ = (ρ − R₀)/𝔼 − 1, k₂ = 1 − R₀/ρ − 𝔼/ρ (negativos → 0); por póliza β = ρ/Σρᵢ sólo si Σρᵢ ≥ ρ («Riesgo no subaditivo»); reparto proporcional al riesgo; con reaseguro se suma (𝔼(y_c)(1+k₁ʳ) − (1−k₂ʳ)ρ(−y_c))/ρ(−y); 𝔼((y−U)⁺) con √6,28; el riesgo cedido de un stop-loss lo pide por teclado (lo simulaba aparte).
- Macro G (Panjer): discretiza la severidad en unidades de 1 con IP(i−0,5 < S ≤ i+0,5), frecuencia Poisson/BN(por media y desviación)/normal, recursión de Panjer hasta masa 0,9999; VaR/CVaR y principios de prima.
- Macro H (inferencia bayesiana, tema 10): Gamma–Poisson (𝔼 post = (α + Σnᵢ)/(1/β + h), peso de la información a priori), Beta–Binomial y caso discreto (Bayes sobre una tabla de tipos k con IP(N|k)). Base para implementar el tema 10.
- Macro M (PELVE de varias medidas): DPT, DPT espectral, Wang y Wang espectral de la N(0,1) por Monte Carlo (con √6,28) y nivel de confianza del VaR equivalente 1 − ν = Φ(ρ(0,1)). La calculadora de medidas muestra ahora esa columna.
- Macros J, N1, N2, N3 (temas 11–12): regresión lineal por mínimos cuadrados ponderada por frecuencias (ortogonaliza los factores; «Jensen Alfa» = término independiente, «Accuracy (%)» = R²), y versiones logística (logit p), logarítmica (log de la media) y probit (Φ⁻¹(p)); además estiman los betas por máxima verosimilitud con búsqueda aleatoria (125.000 simulaciones, paso 0,02). Datos y resultados en test/fixtures/macros_profesor.json (p. ej. J: betas 1,0006; −0,5005; 2,7661, alfa 0,0079).
- Ejercicios propuestos: mismos tipos que los exámenes + algunos teóricos (landa-cuantiles, cotas con expectiles, PELVE log-normal, regresiones).

## Prioridades pendientes (por frecuencia en exámenes)
1. ~~Tema 8 – recargos~~ **hecho** (herramienta t8-recargos, src/t8.js).
2. **Tema 10 – credibilidad**: gamma-Poisson conjugada, beta–IP(N=0), Bühlmann (h, h̃).
3. Tema 8.4 – diversificación de primas en activos (cartera óptima con activo sin riesgo).
4. Temas 11–12 – logit/cuantiles (requieren datos tabulados).

## Estructura del código (src/)
engine.js (numérica, distribuciones, medidas, FFT/Panjer, MC) · ui.js (formularios declarativos, resultados, navegación lateral) · pickers.js (selectores) · tools.js (temas y herramientas + ejemplos de examen) · home.js (inicio e índice de exámenes) · build.py → dist/Calculadora_Tarificacion_No_Vida.html · test/e2e.js (ejecuta todos los ejemplos).

## Revisión T1–T5 (fórmulas utilizadas)
- En la caja de examen, cada párrafo lleva encima (recuadro azul) la fórmula general que usa y debajo la explicación con los números. `R.uses(...)` deja fórmulas pendientes y el siguiente `R.ans(...)` las muestra (diccionario `FORMULAS` en ui.js; `MK(tipo)` da la clave de la medida). Nada de lista final de fórmulas.
- t3-agregado: segunda prima (a₂, b₂), prima de referencia (reducción a posteriori), umbral de Panjer, relación k₁–k₂, modelo de simulación.
- t5-reaseguro: precio por componentes y párrafo de aditividad (Enero 2014/2015 Ej. 5).
- t3-mixtura: párrafo de simulación (Junio 2025 Ej. 4a).
- Ejemplos nuevos o fusionados: E15-2 (Π₁ y Π₂), E14-3 (Panjer hasta 0,3 + PPVE), E23-3c (cartera de las 3 modalidades), posteriores E26/E25 con prima de referencia.

## Parte 1 del temario (temas 1–8) y material de clase (6 oct. 2026)
- Parte 1 = temas 1–8 (el 9, reaseguro óptimo, no entra). En los exámenes cubre **dos** preguntas prácticas: la de cartera/recargos/reaseguro/inversión (T4, T5, T8; Ej. 1 en 2026 y Junio 2025, Ej. 2 antes) y la de frecuencia × severidad (T1–T3, T7; Ej. 2 en 2026, Ej. 3 antes). Lo de credibilidad/bonus-malus (T10) y regresiones (T11–13) es la parte 2.
- Hoja «Octubre_6.xlsm»: cartera 1.000/5.000/10.000 (𝔼 5/8/12, σ 10/12/25, riesgo 100/200/280), CVaR95 con π exacto, cuatro combinaciones de recargos (k₁ máx; 0), (−1; k₂), (0; k₂ máx), (0,005; k₂), primas por póliza con coeficiente reductor ρ/Σρᵢ y «Suma de primas»; cuota-parte con retención 0,6 y coste 1,01·0,4·𝔼; stop-loss con deducible 165.000 (𝔼 y CVaR cedidos simulados). Ejemplos oct6-cp y oct6-sl en t8-recargos (cuadran al céntimo salvo lo simulado).
- Macro «Sub Riesgos_SL»: VaR, CVaR, Wang, SW, DPT, SDPT de (y − U)⁺ con y normal/uniforme/log-normal/Erlang dada por media y desviación (Erlang con α redondeado; la uniforme tiene errata a = 2𝔼 − σ√3). En la app: grupo «Stop-loss» de la calculadora de medidas (ejemplo oct6-sl), modos «media y desviación» de la uniforme y «Erlang (α redondeado)».
- t8-recargos muestra ahora las tablas de las cuatro combinaciones (cartera y cada póliza, con Σ nᵢΠᵢ), sin reaseguro y con reaseguro.

## Navegación por ejercicio práctico (oct. 2026)
- La barra lateral se organiza por prácticos del examen (UI.practico en home.js; `UI.goTool(id, ex)` abre una herramienta dentro de su práctico):
  - Parte 1 · Práctico 1 «Cartera» (T4, T5, T6, T8): t8-recargos, t5-reaseguro, t4-medidas, t5-optimo, t4-normal, t4-param. Ej. 1 en 2026, Ej. 2 antes (Ej. 3 en E15; Ej. 5 extra en E14/E15). No sale en J23.
  - Parte 1 · Práctico 2 «Frecuencia × severidad» (T1, T2, T3, T4, T7): t3-agregado, t1-dist, t2-freq, t1-suma, t2-suma. Ej. 2 en 2026, J23 y E15; Ej. 3 en el resto. Sale siempre.
  - Parte 2 · Práctico 3 «Bonus-malus y credibilidad» (T3 + T10): t3-tipos, t3-mixtura; falta el tema 10. Ej. 4 casi siempre.
  - Parte 2 · Práctico 4 «Regresiones» (T11–13): pendiente.
  - «Consultar por tema» queda plegado al final.
- Cada página de práctico: temas, en qué ejercicio sale, guía plegable «¿Qué herramienta uso para cada apartado?», botones de herramientas y, al final, los exámenes de ese práctico.

## Hojas de clase 20 oct. 2026 (Oct_20_I y Oct_20_II)
- Oct_20_I (tema 8, φ con √6,28): cartera 5.000/2.000/2.000/1.000 (𝔼 5/8/10/20, σ 30/50/70/200, riesgo 200/400/800/1.400), CVaR95. Primas por póliza: proporcional al coste (k₂ = 0), al riesgo (k₁ = −1) y **reparto mixto** 0,75·coste + 0,25·riesgo (campo «Reparto mixto» en t8). k₁ = 15 % ⇒ k₂. Reaseguros CP 30 % (PPVE 10 %), SL (y − 81.000)⁺ con 𝔼 = s/√6,28, mixto 0,2y + 0,6(y − 81.000)⁺, y mercado financiero (2 activos, r₀ = 0): pesos, cartera de mercado A⁻¹𝔼(r)/Σ, importes Π·xᵢ, riesgo y nueva prima. Ejemplos oct20-* en t8 (cuadran al céntimo; el SL exacto requiere «2π ≈ 6,28»).
- t8: con ρ(0,1) indicado y medida comonótona aditiva, ρ(−y_c) = a₀ρ(−y) + Σaᵢρ(−(y−Uᵢ)⁺) usando ese ρ(0,1) en la parte proporcional (así E24 y E25 cuadran exactos).
- Oct_20_II (mixturas, tema 3): severidad mezcla leve/grave (prob., media, desviación) → 𝔼, varianza de medias, media de varianzas, índice; coste agregado con N ∈ {0,1,2}: 𝔼(N)σ²(S) y 𝔼(S)²σ²(N); con severidades correlacionadas r: + rσ²(S)𝔼(N(N−1)). Herramienta nueva t3-momentos (Práctico 2), ejemplo oct20-mix.

## Uso en un examen nuevo (oct. 2026)
- Cada práctico tiene la chuleta plegable «Cómo pasar el enunciado a la calculadora» (frase típica → campo), además de «¿Qué herramienta uso para cada apartado?».
- Los campos que siguen con el valor de ejemplo se marcan en amarillo con un aviso encima de «Resolver» (no si se ha cargado un ejemplo de examen). Un campo vacío da «Falta el dato …».
- Cada párrafo de la respuesta de examen tiene su botón ⧉ para copiar sólo ese apartado.

## Ejercicio largo de clase (10 nov. 2026: Ejercicio.tex + macros D/F) y Nov_10_III
- Nov_10_III: Bühlmann con y|Λ exponencial, Λ ∼ N(100; 10): 𝔼 post = 100/(Ih + 1), h años sin siniestros; h para un 20 % = (1/I)(1/0,8 − 1). Pendiente (tema 10).
- Nov_4: Poisson–Gamma (α* = α + ΣNᵢ, β* = β/(1 + hβ)), % reducción, peso hβ/(1 + hβ); d) prima con CVaR90 de BN + log-normal(1; 3) simulada (6,6717 / 5,3595; exacto 6,6278 / 5,3741). Pendiente (tema 10).
- Calculos.xlsx: beta para cada IP(N = n), n = 0…3, con media Poisson(1) y v = 2; posterior (uₙ + kₙ)/(uₙ + v + h); cola N ≥ 4 escalada por α = (1 − Σ post)/(1 − Σ prior); 𝔼(N) post = 0,8584 (−14,16 %). Primas con CVaR98 simuladas (macro A con frecuencia «Ejemplo»). Pendiente (tema 10).
- Implementado para el ejercicio largo (Prácticos 1 y 2):
  - Severidad «Mixtura de tipos» (T.mixtureDist: probabilidad, distribución, media y desviación por fila) en Coste agregado.
  - Franquicia sobre el coste anual (y − D)⁺ (campo Dg): 𝔼, σ, medidas, prima, IP(pérdida); «Otras medidas» (VaR 95; CVaR 95; SW 1); IP(pérdidas > f·Π) = IP(y > (1 + f)Π).
  - Cartera: otra medida para la cartera, nº de pólizas con franquicia (cartera mixta), riesgo colectivo exacto (T.sumIID: FFT elevando la función característica de cada póliza) frente al individual, y párrafo del modelo de simulación de la cartera.
  - Reaseguradora con su propia medida (p. ej. 1,01𝔼 + 0,01VaR95) en Recargos y Reaseguro.
  - Motor: la rejilla de la composición llega hasta S.qs(1e−10) (colas pesadas: la media de BN + log-normal(1; 3) ya sale 1).
- Errata del ejercicio: g) y j) usan ρ(0,1) = 1,6449 (VaR95) aunque piden CVaR95. Ejemplos nov10-* en Coste agregado y en Recargos (g, i, j al céntimo con ese ρ(0,1)).

## Tema 10 implementado (Práctico 3) — nov. 2026
- Herramienta t10-cred (src/t10.js), modos: Gamma–Poisson (α*, β*, z = hβ/(1 + hβ), %, «qué observación da reducción», años sin siniestros para un descuento, fórmula general con letras; prima a priori/posteriori con severidad y medida, frecuencia BN predictiva o Poisson con la media), Beta (una fila n, u, v por probabilidad; coherencia u/(u + v) = IP(N = n); «u automático»; sin distribución de N si sólo IP(N = 0); resto escalado por α; beta única para IP(N ≤ k) y bonus-malus que sólo distingue N ≤ k; prima con la tabla a posteriori), Bühlmann por momentos (o con I) y credibilidad clásica (z = (m/s)θ√h/Φ⁻¹((1 + β)/2) ≤ 1).
- Bühlmann compartido (P.buhlmann) en Mixtura de tipos (con Bayes paso a paso y párrafo «por qué difieren Bayes y Bühlmann») y en Mixtura con parámetro aleatorio (h, media, descuento objetivo; usa la σ(y) simulada si se da).
- Exámenes enlazados: J26-3, E26-2a/b/c, J25-4c, E25-3a/b/c, J24-4, E24-4, E23-4b/c, E22-4b, E20-4a-b/4c, E18-4a/b, E17-4b, E16-4a/b, E15-4, E14-4a/b; clases 4 nov. (Poisson–Gamma + CVaR), Calculos/Ejemplo (betas por n), Ejemplo_Bulhmann, Bluhmann_Ejemplo, Nov_10_III.
- Erratas: E26-2c (Bühlmann da 1,3846 y −30,77 %, no 1,0769); E26-2b (prima con 𝔼(N)); E25-3b compone Poisson con la media (no la BN); fórmula de v en Ejemplo d).
- test/t10.js: 10 casos inventados contra cálculo independiente (todos OK).

## Verificación completa (nov. 2026)
- test/e2e.js: todos los ejemplos de examen de los Prácticos 1–3 sin errores; las diferencias restantes con las soluciones oficiales son simulación del profesor o erratas documentadas en cada ejemplo (nuevas: J23-2c olvida el 1,02 en la prima del reaseguro; E26-2c Bühlmann).
- E18-2 en Recargos usa el SW₂ simulado del profesor (ρ(0,1) = 2,444668919).
- test/varied.py (semillas 7, 11, 23): 430 enunciados inventados (otras distribuciones de N y S, tablas de 2–6 valores, franquicias, límites, franquicia anual, mixturas de severidad, carteras de 1–5 tipos, 7 medidas, 5 tipos de tratado, retenido, tramos, reaseguradora con otra medida, reservas, inversión con 1–3 activos, Gamma–Poisson, betas, beta para N ≤ k, Bühlmann por momentos, grupos de 2–4 tipos con 2–5 valores, mixturas continuas, clásica). 2.625 comprobaciones contra referencias independientes (fórmulas, integración numérica, Monte Carlo propio de 2·10⁶): 0 errores de la app; las 2 discrepancias de la semilla 23 eran ruido de la simulación de referencia (verificadas con el cálculo exacto).
- Uso: python3 test/varied.py <semilla> (ejecuta test/runcases.js sobre dist/).

## Casos prácticos 1–4 (nov. 2026)
- La barra lateral y el inicio se ordenan por «Caso práctico 1–4» (orden mental del usuario, sin contar el test): 1 Cartera con reaseguro (suele ser la 1ª práctica, 15/16), 2 Frecuencia × severidad (2ª, 16/16), 3 Bonus-malus y credibilidad (3ª, 16/16), 4 Regresión (última, desde 2023). Cada caso indica en qué Ej. del enunciado suele caer.
- Dentro de cada caso, la guía «¿Qué herramienta uso…?» va ordenada de más a menos frecuente con los años en que cayó; el Caso 3 enumera las cuatro plantillas (Gamma–Poisson, beta sobre IP(N = 0), grupos con Bayes, Bühlmann) y la variante con principio distinto del PPVE. Se corrigió la guía y la chuleta del Caso 3, que no se habían actualizado con el tema 10.
- Pendiente de decidir: «Caso 5 · Sueltos» (tramos con y normal, m y s con dos primas, λ-cuantil).
- Las pruebas usan rutas relativas al repositorio (test/*.js) y un directorio temporal (test/varied.py).
- Sin «Caso 5»: el λ-cuantil (Enero 2025 Ej. 1) es la herramienta t4-lambda dentro del Caso 1, como «suelto» en su guía. Definición usada (la de la solución oficial): con F continua y estrictamente creciente, F(Q_λ(y)) = λ(Q_λ(y)) y F(VaR₁₋μ(y)) = μ; la app da las condiciones sobre F en los saltos de λ y, opcionalmente, Q_λ con una F concreta.
- Copiar respuesta: pone en el portapapeles HTML (Word/Docs conservan sub/superíndices) y texto plano con ^ para los superíndices, espacio tras el título de cada apartado y línea en blanco entre apartados (UI.answerPlain; test/copytxt.js lo muestra).
- Respuestas revisadas como corrector: sin referencias a tablas de la app («el cuadro de arriba»), beta con u, v, w y h explícitos, Λ en la simulación de mixturas.
- Probabilidades que suman 1 sólo por redondeo (|Σ − 1| ≤ 0,011): se normalizan y se avisa; si no, error con la pista de escribir fracciones (P.normP).

## Caso 4 · Regresión (src/t11.js, herramienta `t11-reg`)
- Entra en el examen desde **Junio 2023** (J23 Ej. 4, E24 Ej. 5, E25 Ej. 4, E26 Ej. 3); no sale en junio de 2024, 2025 ni 2026. J23: falta el PDF.
- MCO ponderado por frecuencias (= macro J: «Jensen Alfa», «Accuracy» = R²·100); logit/probit/log por MCO sobre la transformada (= «Betas LS» de N1–N3) y por MV exacta (Newton). Las «Betas ML» de las macros vienen de una búsqueda aleatoria: la MV exacta tiene log-verosimilitud mayor.
- Cuantílica exacta (enumerando combinaciones de p filas; límite 30.000 combinaciones). Tramos: rejilla + bisección + corte analítico (pérdida lineal en τ). CVaR por tramos; niveles manuales para reproducir soluciones que usan cortes redondeados.
- Expectiles por IRLS asimétrico (τ = 1 − μ); la macro K2 también es aproximada (su objetivo es mayor).
- σ(y) por regresión de y²; varios clientes con nº de pólizas → cuadro y botón `R.action` que abre `t8-recargos` con la cartera (UI.openWith).
- Erratas: E25 (β₀ 88,73 en vez de 188,73; β̃₀ 5.530,6 incoherente con sus tramos; tramos exactos: 5 cortes, CVaR ≈ 1.039,18 + 1,6228H); E24 escribe VaR95 por VaR90; E26 redondea cortes a 0,51/0,64; ejercicio de clase: 6ª fila F₁ = 2 (no −2), corte en 99,418 % (la solución usa 99,5 %).
- Test: `NODE_PATH=$(npm root -g) node test/t11.js`.
- Revisión completa del material de regresión (N1, N2, N3, J, K1, K2, Cuant, Reg, Book1, Ind, EjercicioRegresiones .tex/.pdf): todo reproducido. Ejemplo_1/Ejemplo_2.xlsm son simulaciones de frecuencia × severidad (ejemplos `mc-ej1` en t3-agregado y `mc-ej2` en t3-momentos).
- Recargos: nuevos campos «k₂ fijado» y «k₂ = fracción de su máximo» (ejemplo `clase-reg-f`). IP(y = 0) ahora exacto = P_N(IP(S = 0)) (antes la celda 0 de la rejilla daba 0,50005).

## Respuestas de examen (dic. 2026)
- Se quita la «Comparación con la solución del examen» y las notas de erratas del resultado (la calculadora es para exámenes futuros). Los `expect` de los ejemplos siguen en el código y los comprueba `test/e2e.js` leyendo `window.__TNV_LAST.keys`.
- Criterio de todas las respuestas: explicar desde el principio, fórmula general → sustitución con los datos → resultado → intuición. Nada aparece «dado» si se calcula (p. ej. media y desviación de la cartera, 𝔼(y_c), ρ de cada capa, verosimilitudes de Bayes, momentos de Λ…).
- `P.std01Explain` explica el riesgo de la N(0,1) con números; `P.layerFormula` explica el CVaR de una capa; los `ex` de las familias (pickers) muestran la sustitución.
- Medidas no comónotonas aditivas (expectil) con reaseguro: ρ(−y_c) se calcula sobre la distribución de y_c y se explica la ecuación del expectil; no se usa ρ(−y_r) = ρ(−y) − ρ(−y_c).

## Revisión completa (dic. 2026): apartados y pruebas
- Formularios por apartados: grupos opcionales se muestran como «Apartado · …» (ui.js). Respuesta de examen en secciones `R.sec(título)` con botón «Copiar este apartado».
- Recargos: apartados «Recargos con k₁ o k₂ fijado y reparto mixto», «Parámetro de la medida desconocido» (μ, nivel o a para un recargo/prima/riesgo objetivo), «Reaseguro: tratado y comonotonía» (P.comonoAns: pendientes por tramos), «Reaseguro: precio y recargos», «Inversión».
- Coste agregado: apartados separados (franquicias, segunda prima, probabilidades, otras medidas, Panjer, cartera, Monte Carlo). Con N de pocos valores y severidad normal/gamma/constante, la distribución de y es explícita y el VaR se razona desde ella.
- «Hallar la distribución a partir de dos primas» (t4-normal): normal, uniforme, Gumbel, t (posición–escala, sistema lineal) y log-normal, gamma, Pareto, Weibull (escala × forma, cociente de primas), exponencial. Con varias soluciones prefiere la de forma razonable y las enumera.
- Pruebas: `test/fuzz.js` (todas las opciones de cada desplegable en cada herramienta), `test/fit.js` (ida y vuelta de t4-normal), `test/regcheck.py` (regresión contra numpy/scipy), `test/varied.py` (casos aleatorios contra scipy), `test/e2e.js` (valores de los ejemplos, leyendo `window.__TNV_LAST.keys`).
- Procedencia y orden (dic. 2026): home.js define META (srcTag «apoyo»/«clase» y título de la resolución base), GTAG (etiqueta de cada apartado: «N/16 exámenes», «clase», «propuesto»…), ORD (orden de las secciones de la respuesta). Los grupos opcionales se ordenan solos por la etiqueta. Etiquetas visibles en el formulario (letras rosas), en las casillas y en el índice lateral.
- «Apartados adicionales» con casillas (por defecto apagadas, encendidas en los ejemplos en que se pedían): t8 cuadro de combinaciones y pérdidas de la reaseguradora; t3-agregado relación entre recargos y modelo de simulación; t3-mixtura simulación; t3-tipos cuadro por grupo y «por qué difieren»; t4-medidas CVaR(μ); t5 recargos máximos, pérdidas y aditividad; t10 peso de la muestra, comparación con Bühlmann y «qué observación da reducción».
- Ejercicios_Resueltos_I.pdf no se volvió a recibir (opcional).

## Ejercicios propuestos (dic. 2026)
- 35 ejercicios. Los 3–6 son demostraciones teóricas (no hay cálculo que hacer). El resto tienen ejemplo «Propuesto n» en su herramienta y, si hacía falta, un apartado nuevo con la etiqueta «propuesto»:
  - Motor: `T.compileExpr(txt, vars)` (evaluador seguro de fórmulas: + − × / ^, exp, log, sqrt, Phi, PhiInv, phi, min, max, e, pi; coma decimal; multiplicación implícita 2t), `T.prettyF`, `T.fromQuantile(Q)` (distribución dada por VaR₁₋μ(−y) = Q(μ)). Medidas `GDist`/`GSpec` (distorsión y espectral con g(t) escrita a mano) en P.MEAS: aviso si la integral diverge (cola pesada con g′ que explota en 0).
  - t4-medidas: origen «Dada por su VaR₁₋μ(−y)» con factor X (ej. 34: resultado lineal en X), PELVE general (ej. 14), cota del CVaR con un expectil conocido (ej. 10), g(t) propia (ej. 7, 8).
  - t1-dist: VaR y CVaR explícitos para todas las familias (ej. 2); máximo de n severidades con F^n, simulación y Gumbel/Fréchet/Weibull (ej. 1).
  - t8: sensibilidad frente a R₀ (ej. 15 iv). t5-optimo: barrido de la retención r de un cuota-parte y medida propia de la aceptante (ej. 17). t3-agregado: modas de y, k₁ que anula el riesgo (ej. 19).
  - t10: modos «Beta sobre un parámetro p» (IP(N = n) como fórmula de p; ej. 26) y «Grupos por peso, media y desviación» (Bühlmann + Bayes con log-normal/gamma/normal y prima con riesgo; ej. 27). t11: respuesta «proporción directa» (ej. 32); favorables/desfavorables = «Casos favorables» (ej. 35).
- Arreglo del motor: en `compound`, con frecuencias grandes (BN(800; 0,2)) el ruido de la FFT (~1e-15 por celda) hacía crecer la rejilla hasta perder la distribución. Ahora se acepta la rejilla si ninguna celda de la mitad alta supera 1e-13.
- Guías (PRAC) con una línea «Propuesto» por caso práctico.

## Reaseguro óptimo dentro de Recargos (dic. 2026)
- Se elimina la herramienta t5-optimo. Su lógica es `P.reaOptimo(R, o)` (tools.js) y se usa desde t8-recargos, apartado «Reaseguro óptimo: prioridad U del stop-loss o retención r del cuota-parte» (optOn, optTipo, optU1, optU2, optN; usa k1r, k2r y mr_ de la reaseguradora). Secciones «Reaseguro óptimo · …». Ejemplos e22-2c, j25-2c, p17cp, p17sl movidos a t8.
- Stop-loss: rejilla + afinado por sección áurea, condición de primer orden con CVaR (IP(y > U*) = (1 − k₂ʳ)/(1 + k₁ʳ)), recargos en el óptimo y apreciación.
- Respuestas: `airy()` en ui.js parte párrafos largos, convierte «•» en listas; CSS más aireado. Apreciación final «¿Reasegurar o no?» en t5-reaseguro y t8.

## Reaseguro dentro de Recargos (dic. 2026)
- Se elimina la herramienta t5-reaseguro. Su lógica es `P.reaMulti(R, o)` (tools.js) y se usa desde t8 cuando hay otros tratados a comparar (reX), «solo riesgo» (soloR), dos carteras (dsOn), precio por capas (apAdit) o y no normal (src 'dist' con famFields yd_). Si no, t8 usa su propio flujo de un tratado.
- Los ejemplos de t5 se convierten en t8 (P.T5EX → conv en t8.js); si el id choca se añade «-re» (e26-1-re). Claves de expect renombradas para un tratado (prima→primaRe, Pr→PR, seg→k1Re, r0→k2Re, r1→k2m1Re, rhoY→rho).
- t8: columna «Riesgo» opcional; apMu (VaR/CVaR en función de μ y sensibilidad, Enero 2014 2a).
- test/varied.py: casos R5 ahora contra t8-recargos (src dist).

## Reorganización y redacción (ene. 2027)
- `UI.merge(host, guest, {flag, title, label, tag})` (ui.js): integra una herramienta pequeña como apartado con casilla; renombra campos que chocan, redirige ejemplos (EXALIAS), goTool y openWith. Aplicado en home.js: t1-suma→t1-dist (sumaOn), t2-suma→t2-freq (sumaOn), t4-param→t4-medidas (paramOn), t3-momentos→t3-agregado (momOn). Quedan 11 herramientas.
- `excelHints` (ui.js): la primera aparición en cada apartado de Φ⁻¹(x), φ(x), Φ(x), F_Gamma, «resolviendo numéricamente» y Panjer añade entre paréntesis la tabla/función de Excel (=DISTR.NORM.ESTAND.INV…), al final de la frase.
- Percentiles con su función de Excel (INV.GAMMA, DISTR.LOGNORM.INV); CVaR log-normal con sustitución; VaR de la capa derivado; regresión con ESTIMACION.LINEAL/Solver; fmtPct a 6 cifras.
- test/runcases.js usa openWith para herramientas integradas; varied.py con bSrc 'mom' en Bühlmann.
