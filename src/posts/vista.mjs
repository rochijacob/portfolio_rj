// Vista Energy equity research post. Data from Rocío's package (vista.json, vista.md, charts).
// EN copy from her vista.md (update of 2026-12-20); ES follows her Spanish PDF report where it has the same idea,
// otherwise it is the agent's translation.
// Chart values come from the labels on her charts; the comps x positions (EBIT margin) were measured
// on her chart because they were not printed (VIST's 37.6% is in the text).
export default {
  slug: 'vista',
  data: {
    company: 'Vista Energy, S.A.B. de C.V.', name: 'Vista Energy', ticker: 'VIST', exchange: 'NYSE',
    analysisDate: '2026-12-20', publishedDate: '2026-12-18',
    rating: 'avoid', fairValue: 49.2, weightedValue: 44.4,
    // Price used in the analysis. The latest close comes from src/posts/prices.json.
    referencePrice: { value: 51.16, date: '2026-12-16' },
    scenarioMax: 90,
    scenarios: [
      { key: 'severe', probability: 0.10, value: 5.5 },
      { key: 'bear', probability: 0.25, value: 22.6 },
      { key: 'base', probability: 0.45, value: 49.2 },
      { key: 'bull', probability: 0.20, value: 80.2 }
    ],
    charts: {
      production: { type: 'vbar', max: 270, fmt: 'int', bars: [
        { value: 51, kind: 'ink' }, { value: 70, kind: 'ink' }, { value: 116, kind: 'ink' }, { value: 169, kind: 'acc' },
        { value: 185 }, { value: 208 }, { value: 250 }] },
      margins: { type: 'line', x: [-0.35, 5.35], y: [20, 52], xTicks: [0, 1, 2, 3, 4, 5], yTicks: [20, 30, 40, 50], yFmt: 'pct', fmt: 'pct',
        highlightLast: true, hlines: [{ y: 38.0, cls: 'med', at: 1.1, below: true }],
        points: [{ x: 0, y: 29.8, pos: 'below' }, { x: 1, y: 43.2 }, { x: 2, y: 46.4 }, { x: 3, y: 37.3, pos: 'below' }, { x: 4, y: 33.3 }, { x: 5, y: 37.6 }] },
      comps: { type: 'scatter', x: [10, 45], y: [2, 5], xTicks: [10, 20, 30, 40], xTicksNarrow: [10, 20, 30, 40],
        yTicks: [2, 3, 4, 5], yTicksNarrow: [2, 3, 4, 5], medianValue: 3.15,
        median: { at: 14.5, dy: -8 }, medianNarrow: { at: 10.5, dy: -8 },
        points: [
          { t: 'VIST', x: 37.6, y: 2.62, label: 2.6, me: true, side: 'left', below: true },
          { t: 'FANG', x: 13.9, y: 4.56, label: 4.5 }, { t: 'SCR', x: 19.7, y: 3.57, label: 3.6 },
          { t: 'PR', x: 35.4, y: 3.31, label: 3.3, side: 'left' }, { t: 'PRIO', x: 37.6, y: 2.99, label: 3.0, side: 'left', below: true },
          { t: 'YPF', x: 22.4, y: 2.62, label: 2.6 }, { t: 'BRAV', x: 19.4, y: 2.58, label: 2.6, side: 'left' }
        ] },
      impliedOil: { type: 'line', x: [58, 82], y: [10, 72], xTicks: [60, 65, 70, 75, 80], xFmt: 'usd0', yTicks: [20, 40, 60], yFmt: 'usd0', fmt: 'usd',
        hlines: [{ y: 51.16, cls: 'price', at: 58.6 }],
        vlines: [{ x: 70, cls: 'vmark', labelAt: 15 }],
        points: [{ x: 60, y: 28.6, pos: 'right' }, { x: 65, y: 38.9, pos: 'right' }, { x: 70, y: 49.2, pos: 'right' }, { x: 75, y: 59.5, pos: 'right' }, { x: 80, y: 69.7 }] }
    },
    links: { research: 'vista-research.pdf', substack: '' },
    updates: [
      { date: '2026-12-20',
        en: { title: 'Fair value raised to US$49.2; still Avoid',
          text: 'I lowered long-run maintenance capex to US$15.1 per boe (from the 20-F’s future development costs, instead of depreciation, which includes acquisition costs) and moved 2027 Brent to US$80, the price Vista uses in its own plan. Fair value rises from US$44.9 to US$49.2 and the weighted value from US$41.0 to US$44.4 (−13%). The price now implies about US$72 long-run Brent. Morgan Stanley’s US$104 target is a year-end 2027 NAV that counts about 1,100 future wells and a higher oil deck; its own bear case is US$49. Verdict unchanged: Avoid, low conviction, entry near US$49.' },
        es: { title: 'El valor justo sube a US$49,2; sigue en Evitar',
          text: 'Bajé el capex de mantenimiento de largo plazo a US$15,1 por boe (a partir de los costos futuros de desarrollo del 20-F, en lugar de la amortización, que incluye el sobreprecio de las compras) y llevé el Brent de 2027 a US$80, el precio que usa Vista en su propio plan. El valor justo sube de US$44,9 a US$49,2 y el ponderado de US$41,0 a US$44,4 (−13%). El precio ahora descuenta un Brent de largo plazo de ≈US$72. El precio objetivo de US$104 de Morgan Stanley es un NAV a fin de 2027 que cuenta ≈1.100 pozos futuros y una curva de petróleo más alta; su propio caso bear es US$49. El veredicto no cambia: Evitar, convicción baja, entrada cerca de US$49.' } }
    ]
  },
  en: {
    seo: {
      title: 'Vista Energy (VIST): analysis and valuation',
      description: 'Vista tripled its Vaca Muerta output, but at US$51 the stock already prices in about US$72 Brent. Why Morgan Stanley sees US$104, plus comps, valuation, scenarios and what to watch.',
      ogAlt: 'Vista is priced for US$72 oil. Fair value US$49.2, weighted value US$44.4, price US$51.16.'
    },
    kicker: 'Equity research', title: 'Vista is priced for ', titleAccent: 'US$72 oil',
    dek: 'Output tripled in three years and the stock looks cheap on this year’s oil price. On a normal one, the price already assumes Brent near US$72 for good.',
    sector: 'Energy · Oil & gas exploration and production', analysis: 'Analysis date',
    rating: 'Avoid', conviction: 'Low conviction', horizon: '3–5 year horizon',
    pdf: 'Full report (PDF, 24 pages, in Spanish)', substack: 'Read on Substack',
    m: { fair: 'Fair value', weighted: 'Weighted', last: 'Last close', reference: 'Analyzed at', upside: 'Upside', upsideNote: 'Weighted value vs. last close' },
    sections: [
      { h: 'What it does', body: [
        'Vista Energy pumps shale oil from Vaca Muerta, in Argentina’s Neuquén basin. Oil is 96% of its revenue, and about 60% of what it sells is exported. Founded in 2017 by Miguel Galuccio (a former YPF CEO, still Chairman and CEO with 6.7% of the shares), it is now Argentina’s largest independent oil producer and its largest oil exporter.',
        'Production went from 51 thousand barrels of oil equivalent per day (kboe/d) in 2023 to 169 in Q3-2026, helped by two acquisitions: Petronas’ stake in La Amarga Chica (April 2025) and Equinor’s assets (May 2026).'
      ], charts: ['production'] },
      { h: 'The market’s story', body: [
        'The market sees Vista as a growth company sold at a value price. Output has tripled, the company targets 250 kboe/d by 2030, and the stock trades at 2.6 times next-year EBITDA: in line with YPF and below most peers, even though Vista’s operating margin (37.6%) is among the highest in the group. Morgan Stanley rates it Overweight with a US$104 target. Read this way, the stock looks cheap.',
        'That target uses a different lens. It is a year-end 2027 value (about US$93 in today’s money), it counts roughly 1,100 future wells, more than half of them outside proved reserves, and it assumes Brent at US$85 in 2027 and US$70 in real terms after that, so the oil price rises with inflation. Run through my model, that oil deck alone adds about US$17 a share. Goldman Sachs, using US$75 for 2027 and US$70 for 2028, cut its target to US$69.70 in November. Morgan Stanley’s own bear case is US$49, close to today’s price.'
      ], charts: ['comps'] },
      { h: 'What the price implies', body: [
        'That story looks cheap because it is priced on next year’s EBITDA, and next year’s EBITDA is earned at today’s oil price. For an oil producer, the better question is what it earns at a normal oil price. Brent swung between US$83 and US$90 in December, and the IEA still expects a supply surplus of about 2.5 million barrels a day in 2027. Vista builds its own 2027 plan on US$80. I use US$80 for 2027 and US$70 after that.',
        'At US$70 Brent and next year’s expected output (188 kboe/d), Vista earns about US$2.5B of EBITDA a year. On that normal level of earnings, the stock trades at about 3.7 times, above its own 3.2x average. So it is cheap on this year’s oil price, not on a normal one.'
      ], charts: ['margins'], after: ['To justify US$51.16, the story needs one of these:'],
      grid: 'needs',
      after2: ['The price is not crazy: it sits only about 4% above my fair value. But it leaves no margin of safety if oil falls back to US$70 or below, and every US$5 change in long-run Brent moves my value by about US$10 a share.'],
      chartsAfter: ['impliedOil'] },
      { h: 'The Argentina factor', body: [
        'About 60% of Vista’s sales are exports paid in dollars, but it operates under Argentine rules, and those have changed often. The government has taxed oil exports in the past, limited companies’ access to dollars, and changed those rules with little notice. Today Vista’s shale exports pay a duty of at most 8%, zero when Brent is below US$45.',
        'Investors charge for that risk, and the charge moves fast: Argentina’s country risk rose from about 790 to 985 basis points in November, on doubts about the 2027 election and the government’s 2027 financing, before easing to 877 in mid-December. Vista’s shares fell 26% that month.',
        'Vista’s dollar bonds due 2038 pay a 7.875% coupon, about 3.5 points more than US Treasuries. I add a 6% country risk premium to the cost of capital. Damodaran’s estimate for Argentina is 10.7%, and at that level the value falls further.'
      ] },
      { h: 'Opportunities', list: [
        ['Volume growth is real.', 'The 250 kboe/d target is about 50% above today’s output, and new pipeline capacity (VMOS, mid-2027) should lower the cost of getting oil to port.'],
        ['Low cost per barrel.', 'Lifting cost was US$4.7 per boe in Q3-2026, which keeps the business profitable even with Brent in the low US$60s.'],
        ['Cash flow is turning.', 'After years of heavy spending, free cash flow reached US$674M over the last twelve months (16% of revenue). The company guides US$1.5B by 2030.']
      ] },
      { h: 'Risks', list: [
        ['Oil price.', 'At US$62 Brent my bear case is worth US$22.6 a share (−56%); at US$55 the severe case is worth US$5.5.'],
        ['Argentina.', 'A return of export taxes or dollar controls would cut the cash that reaches shareholders, even if oil holds up.'],
        ['Debt and deal costs.', 'Net debt rose from US$0.8B to US$2.9B in under two years, and Vista still owes US$300M to Petronas (2029-30) plus an oil-linked earn-out to Equinor.']
      ] },
      { h: 'My take', charts: ['scenarios'], body: [
        'Vista is a well-run company, but at US$51.16 the stock already prices in about US$72 Brent for the long run. My fair value is US$49.2 (half a normal-year EBITDA multiple, half a DCF), and the probability-weighted value is US$44.4 (−13%). The expected return is about 10.7% a year, below the 12% I ask for Argentine oil risk.',
        'I rate it Avoid, with low conviction: low because one good year of oil prices changes the answer, and the stock is now close to my entry point. I would start buying below about US$49, and the number to watch is FY26 free cash flow in late February 2027: at or above US$0.8B confirms the plan, below US$0.6B breaks it.'
      ], table: true }
    ],
    needs: { caption: 'What the price needs', cols: ['What has to happen', 'My base case', 'What the price needs'], rows: [
      ['Long-run Brent', 'US$70', 'about US$72, held flat for good'],
      ['Output by 2031, at US$70 Brent', '250 kboe/d (consensus)', 'slightly above consensus (about 2%)'],
      ['Argentina risk premium', '6%', '6% or lower']] },
    charts: {
      production: { title: 'Production more than tripled in three years', sub: 'Average daily production, thousand boe per day (G = company guidance)',
        names: ['FY23', 'FY24', 'FY25', 'Q3-26', '2027G', '2028G', '2030G'],
        src: 'Source: Vista 20-F FY2025, Q3-2026 results release, S&P Capital IQ guidance (May-2026). Q3-26 includes Equinor assets from May-2026.' },
      comps: { title: 'Top-tier margin, priced like YPF', sub: 'LTM EBIT margin vs. EV / next-12-month EBITDA', median: 'Peer median 3.2x', x: 'LTM EBIT margin',
        src: 'Source: S&P Global peer export, 17-Dec-2026 (VIST at US$51.16). Peer median calculated by the author. Margins placed from the original chart.' },
      margins: { title: 'Margins sit at mid-cycle, not at a peak', sub: 'EBIT margin, % of revenue, vs. FY21–25 average',
        ticks: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'LTM Q3-26'], ticksNarrow: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'LTM'], hlines: ['Mid-cycle average 38.0%'],
        src: 'Source: S&P Capital IQ Financial Highlights (quarterly data summed by the author). Average calculated by the author.' },
      impliedOil: { title: 'The price already assumes about US$72 oil', sub: 'Fair value per share at each long-run Brent price from 2028 (US$/bbl; 2027 at US$80), country risk premium 6%',
        hlines: ['Price US$51.16'], vlines: ['My mid-cycle: US$70'],
        src: 'Source: author’s model, updated 20-Dec-2026 (50% mid-cycle EBITDA multiple / 50% DCF).' },
      scenarios: { title: 'Four scenarios, one weighted value of US$44', sub: 'Value per share by scenario, with its probability, vs. the reference price', price: 'Price US$51.16',
        src: 'Source: author’s model, updated 20-Dec-2026. Severe: Brent 55; Bear: 62; Base: 80 in 2027, then 70; Bull: 80. Weighted value = sum of value × probability.' }
    },
    scen: {
      caption: 'Scenarios', cols: ['Scenario', 'Probability', 'What it assumes', 'Value', 'vs. last close'], weighted: 'Weighted',
      names: { severe: 'Severe', bear: 'Bear', base: 'Base', bull: 'Bull' },
      assumes: {
        severe: 'Brent US$55, output stalls near 190 kboe/d, capex cut to US$1.5B, country risk 10.7%, 2.8x EBITDA',
        bear: 'Brent US$62, output 220 kboe/d by 2031, capex US$1.6B, country risk 8%, 3.2x EBITDA',
        base: 'Brent US$80 in 2027 then US$70, consensus output to 250 kboe/d, country risk 6%, 3.55x EBITDA',
        bull: 'Brent US$80, output 260 kboe/d, lower export costs, country risk 5%, 4.0x EBITDA'
      }
    },
    watch: { h: 'What I’m watching', risk: 'Main risk', riskV: 'Commodity prices (oil)', kpi: 'KPI to watch',
      kpiV: 'FY26 free cash flow ≥ US$0.8B at the FY26 results (late February 2027). The thesis breaks below US$0.6B.' },
    subscribe: { h: 'Want to know when I update my analysis of Vista?', cta: 'Subscribe for free' },
    updates: { h: 'Updates', none: 'No updates yet.' },
    disclaimer: 'Educational content. Not investment advice. Investing involves risk, including the loss of capital. The last close updates automatically every weekday; the analysis does not.',
    home: 'Rocío Jacob', updated: 'Updated', back: 'Back to home', writing: 'Writing'
  },
  es: {
    seo: {
      title: 'Vista Energy (VIST): análisis y valuación',
      description: 'Vista triplicó su producción en Vaca Muerta, pero a US$51 la acción ya descuenta un Brent de ≈US$72. Por qué Morgan Stanley ve US$104, más comparables, valuación, escenarios y qué monitorear.',
      ogAlt: 'El precio de Vista ya supone petróleo a US$72. Valor justo US$49,2, valor ponderado US$44,4, precio US$51,16.'
    },
    kicker: 'Análisis de acciones', title: 'El precio de Vista ya supone ', titleAccent: 'petróleo a US$72',
    dek: 'La producción se triplicó en tres años y la acción parece barata con el precio del petróleo de este año. Con uno normal, el precio ya supone un Brent cerca de US$72 para siempre.',
    sector: 'Energía · Exploración y producción de petróleo y gas', analysis: 'Fecha del análisis',
    rating: 'Evitar', conviction: 'Convicción baja', horizon: 'Horizonte de 3 a 5 años',
    pdf: 'Reporte completo (PDF, 24 páginas)', substack: 'Leer en Substack',
    m: { fair: 'Valor justo', weighted: 'Ponderado', last: 'Último cierre', reference: 'Analizada a', upside: 'Potencial', upsideNote: 'Valor ponderado vs. último cierre' },
    sections: [
      { h: 'Qué hace', body: [
        'Vista Energy extrae petróleo no convencional (shale) de Vaca Muerta, en la cuenca neuquina. El petróleo es el 96% de sus ingresos y cerca del 60% de lo que vende se exporta. La fundó en 2017 Miguel Galuccio (ex CEO de YPF, hoy presidente y CEO, con el 6,7% de las acciones) y es la mayor productora independiente de petróleo de la Argentina y su mayor exportadora.',
        'La producción pasó de 51 mil barriles equivalentes por día (kboe/d) en 2023 a 169 en el tercer trimestre de 2026, con ayuda de dos compras: la participación de Petronas en La Amarga Chica (abril de 2025) y los activos de Equinor (mayo de 2026).'
      ], charts: ['production'] },
      { h: 'Lo que cuenta el mercado', body: [
        'El mercado ve a Vista como una empresa de crecimiento a precio de empresa barata. La producción se triplicó, la compañía apunta a 250 kboe/d para 2030 y la acción cotiza a 2,6 veces el EBITDA del año próximo: en línea con YPF y por debajo de la mayoría de sus pares, aunque su margen operativo (37,6%) está entre los más altos del grupo. Morgan Stanley la recomienda Sobreponderar con un precio objetivo de US$104. Leída así, la acción parece barata.',
        'Ese precio objetivo usa otra lente. Es un valor a fin de 2027 (≈US$93 traído a hoy), cuenta ≈1.100 pozos futuros, más de la mitad fuera de las reservas probadas, y supone un Brent de US$85 en 2027 y US$70 real después, así que el precio del petróleo sube con la inflación. Pasada por mi modelo, esa curva de petróleo sola suma ≈US$17 por acción. Goldman Sachs, con US$75 para 2027 y US$70 para 2028, bajó su precio objetivo a US$69,70 en noviembre. El propio caso bear de Morgan Stanley es US$49, cerca del precio de hoy.'
      ], charts: ['comps'] },
      { h: 'Qué supone el precio', body: [
        'Esa lectura la hace parecer barata porque usa el EBITDA del año próximo, y ese EBITDA se gana con el precio del petróleo de hoy. Para una petrolera, la mejor pregunta es cuánto gana con un precio normal. En diciembre el Brent se movió entre US$83 y US$90, y la IEA todavía espera un exceso de oferta de ≈2,5 millones de barriles por día en 2027. Vista arma su propio plan 2027 con US$80. Uso US$80 para 2027 y US$70 de ahí en adelante.',
        'Con el Brent a US$70 y la producción esperada para el año próximo (188 kboe/d), Vista gana ≈US$2.500M de EBITDA por año. Sobre ese nivel normal de ganancias, la acción cotiza a ≈3,7 veces, por encima de su propio promedio de 3,2x. Es barata con el precio del petróleo de este año, no con uno normal.'
      ], charts: ['margins'], after: ['Para justificar US$51,16, tiene que pasar alguna de estas cosas:'],
      grid: 'needs',
      after2: ['El precio no es descabellado: está apenas ≈4% por encima de mi valor justo. Pero no deja margen de seguridad si el petróleo vuelve a US$70 o menos, y cada US$5 de cambio en el Brent de largo plazo mueve mi valor ≈US$10 por acción.'],
      chartsAfter: ['impliedOil'] },
      { h: 'El factor Argentina', body: [
        'Cerca del 60% de las ventas de Vista son exportaciones cobradas en dólares, pero opera bajo reglas argentinas, que cambiaron seguido. El Estado gravó las exportaciones de petróleo en el pasado, limitó el acceso de las empresas a los dólares y cambió esas reglas con poco aviso. Hoy las exportaciones de shale de Vista pagan un derecho de hasta 8%, que es cero con el Brent por debajo de US$45.',
        'Los inversores cobran ese riesgo, y el cobro cambia rápido: en noviembre el riesgo país pasó de ≈790 a 985 puntos básicos, por dudas sobre las elecciones de 2027 y sobre cómo financiará el gobierno sus vencimientos de 2027, y a mediados de diciembre bajó a 877. Ese mes las acciones de Vista cayeron 26%.',
        'Los bonos en dólares de Vista con vencimiento en 2038 pagan un cupón de 7,875%, ≈3,5 puntos más que los bonos del Tesoro de EE.UU. Sumo una prima de riesgo país de 6% al costo de capital. La estimación de Damodaran para la Argentina es 10,7%, y con ese nivel el valor baja todavía más.'
      ] },
      { h: 'Oportunidades', list: [
        ['El crecimiento del volumen es real.', 'La meta de 250 kboe/d está ≈50% por encima de la producción actual, y la nueva capacidad de oleoducto (VMOS, mediados de 2027) debería bajar el costo de llevar el petróleo al puerto.'],
        ['Bajo costo por barril.', 'El costo de extracción fue de US$4,7 por boe en el tercer trimestre de 2026, lo que mantiene rentable el negocio aun con el Brent apenas por encima de US$60.'],
        ['La caja empieza a aparecer.', 'Después de años de mucha inversión, el flujo de caja libre llegó a US$674M en los últimos doce meses (16% de los ingresos). La empresa proyecta US$1.500M para 2030.']
      ] },
      { h: 'Riesgos', list: [
        ['Precio del petróleo.', 'Con el Brent a US$62 mi escenario bear vale US$22,6 por acción (−56%); a US$55, el severo vale US$5,5.'],
        ['Argentina.', 'Si vuelven los derechos de exportación o el cepo, se achica la caja que llega a los accionistas, aunque el petróleo se sostenga.'],
        ['Deuda y costo de las compras.', 'La deuda neta pasó de US$800M a US$2.900M en menos de dos años, y Vista todavía le debe US$300M a Petronas (2029-30) más un pago atado al precio del petróleo a Equinor.']
      ] },
      { h: 'Mi conclusión', charts: ['scenarios'], body: [
        'Vista es una empresa bien gestionada, pero a US$51,16 la acción ya descuenta un Brent de ≈US$72 para el largo plazo. Mi valor justo es US$49,2 (mitad múltiplo de EBITDA de un año normal, mitad DCF) y el valor ponderado por escenarios es US$44,4 (−13%). El retorno esperado es ≈10,7% anual, por debajo del 12% que le pido al riesgo petrolero argentino.',
        'La recomendación es Evitar, con convicción baja: baja porque un buen año de precios del petróleo cambia la respuesta, y la acción ya está cerca de mi precio de entrada. Empezaría a comprar por debajo de ≈US$49, y el número a mirar es el flujo de caja libre de FY26, a fines de febrero de 2027: US$800M o más confirma el plan; menos de US$600M lo rompe.'
      ], table: true }
    ],
    needs: { caption: 'Qué necesita el precio', cols: ['Qué tiene que pasar', 'Mi caso base', 'Qué necesita el precio'], rows: [
      ['Brent de largo plazo', 'US$70', '≈US$72, fijo para siempre'],
      ['Producción a 2031, con Brent a US$70', '250 kboe/d (consenso)', 'apenas por encima del consenso (≈2%)'],
      ['Prima de riesgo argentino', '6%', '6% o menos']] },
    charts: {
      production: { title: 'La producción se más que triplicó en tres años', sub: 'Producción diaria promedio, miles de boe por día (G = guía de la empresa)',
        names: ['FY23', 'FY24', 'FY25', 'T3-26', '2027G', '2028G', '2030G'],
        src: 'Fuente: 20-F FY2025 de Vista, resultados del tercer trimestre de 2026, guía en S&P Capital IQ (mayo de 2026). T3-26 incluye los activos de Equinor desde mayo de 2026.' },
      comps: { title: 'Margen de primera línea, a precio de YPF', sub: 'Margen EBIT de los últimos 12 meses vs. EV / EBITDA de los próximos 12 meses', median: 'Mediana de pares 3,2x', x: 'Margen EBIT LTM',
        src: 'Fuente: export S&P Global de pares, 17-12-2026 (VIST a US$51,16). Mediana calculada por la autora. Márgenes ubicados a partir del gráfico original.' },
      margins: { title: 'Los márgenes están en la mitad del ciclo, no en un pico', sub: 'Margen EBIT, % de los ingresos, vs. promedio FY21–25',
        ticks: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'LTM T3-26'], ticksNarrow: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'LTM'], hlines: ['Promedio del ciclo 38,0%'],
        src: 'Fuente: S&P Capital IQ, Financial Highlights (datos trimestrales sumados por la autora). Promedio calculado por la autora.' },
      impliedOil: { title: 'El precio ya supone petróleo a ≈US$72', sub: 'Valor justo por acción según el Brent de largo plazo desde 2028 (US$/barril; 2027 en US$80), prima de riesgo país 6%',
        hlines: ['Precio US$51,16'], vlines: ['Mi mitad de ciclo: US$70'],
        src: 'Fuente: modelo de la autora, actualizado el 20-12-2026 (50% múltiplo de EBITDA de mitad de ciclo / 50% DCF).' },
      scenarios: { title: 'Cuatro escenarios, un valor ponderado de US$44', sub: 'Valor por acción según escenario, con su probabilidad, vs. el precio de referencia', price: 'Precio US$51,16',
        src: 'Fuente: modelo de la autora, actualizado el 20-12-2026. Severo: Brent 55; Bear: 62; Base: 80 en 2027, después 70; Bull: 80. Valor ponderado = suma de valor × probabilidad.' }
    },
    scen: {
      caption: 'Escenarios', cols: ['Escenario', 'Probabilidad', 'Qué supone', 'Valor', 'vs. último cierre'], weighted: 'Ponderado',
      names: { severe: 'Severo', bear: 'Bear', base: 'Base', bull: 'Bull' },
      assumes: {
        severe: 'Brent US$55, la producción se estanca cerca de 190 kboe/d, capex recortado a US$1.500M, riesgo país 10,7%, 2,8x EBITDA',
        bear: 'Brent US$62, producción de 220 kboe/d a 2031, capex US$1.600M, riesgo país 8%, 3,2x EBITDA',
        base: 'Brent US$80 en 2027 y US$70 después, producción de consenso hasta 250 kboe/d, riesgo país 6%, 3,55x EBITDA',
        bull: 'Brent US$80, producción de 260 kboe/d, menores costos de exportación, riesgo país 5%, 4,0x EBITDA'
      }
    },
    watch: { h: 'Qué voy a mirar', risk: 'Riesgo principal', riskV: 'Precio de las materias primas (petróleo)', kpi: 'KPI a seguir',
      kpiV: 'Flujo de caja libre de FY26 ≥ US$800M en los resultados de FY26 (fines de febrero de 2027). La tesis se rompe por debajo de US$600M.' },
    subscribe: { h: '¿Querés enterarte cuando actualice mi análisis de Vista?', cta: 'Suscribite gratis' },
    updates: { h: 'Actualizaciones', none: 'Todavía no hay actualizaciones.' },
    disclaimer: 'Contenido educativo. No es asesoramiento financiero. Invertir implica riesgos, incluida la pérdida del capital. El último cierre se actualiza solo cada día hábil; el análisis, no.',
    home: 'Rocío Jacob', updated: 'Actualizado', back: 'Volver al inicio', writing: 'Escritos'
  }
};
