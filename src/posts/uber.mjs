// Uber equity research post. Data comes from Rocío's package (uber.json) and her PDF report
// (docs in Spanish, 2026-12-11). Prose: EN from her uber.md; ES from the PDF's own wording.
// Charts are redrawn in the site's palette from the report's tables (see src/blog.mjs).
// To add a company: copy this file, change data + copy, and list it in POSTS in src/blog.mjs.
import { readFileSync } from 'node:fs';

const series = JSON.parse(readFileSync(new URL('./uber-price.json', import.meta.url), 'utf8'));

export default {
  slug: 'uber',
  data: {
    company: 'Uber Technologies, Inc.', name: 'Uber', ticker: 'UBER', exchange: 'NYSE',
    analysisDate: '2026-12-10', publishedDate: '2026-12-17',
    fairValue: 89.1, weightedValue: 82.0,
    // Price used in the analysis. The latest close comes from src/posts/prices.json.
    referencePrice: { value: 60.55, date: '2026-12-10' },
    rating: 'buy', scenarioMax: 130,
    scenarios: [
      { key: 'severe', probability: 0.10, value: 33.6 },
      { key: 'bear', probability: 0.25, value: 58.3 },
      { key: 'base', probability: 0.45, value: 89.1 },
      { key: 'bull', probability: 0.20, value: 119.6 }
    ],
    charts: {
      price: { type: 'series', t: series.t, main: series.uber, other: series.sector, ticks: series.ticks,
        y: [50, 120], grid: [50, 60, 70, 80, 90, 100, 110, 120], otherLabelAt: 101 },
      implied: { type: 'hbar', max: 20, fmt: 'pct', rows: [{ value: 17.8, kind: 'ink' }, { value: 13.1, kind: 'wash' }, { value: 3.0, kind: 'acc' }] },
      // Table 4 of the report (S&P Global export, 10-12-2026): LTM EBIT margin %, EV/NTM EBITDA.
      comps: { type: 'scatter', x: [-10, 18], y: [4, 16], xTicks: [-10, -5, 0, 5, 10, 15], xTicksNarrow: [-10, 0, 10],
        yTicks: [4, 6, 8, 10, 12, 14, 16], yTicksNarrow: [4, 8, 12, 16], medianValue: 9.8,
        median: { at: 1.5, dy: -8 }, medianNarrow: { at: -9.6, dy: 18 },
        points: [
          { t: 'UBER', x: 12.4, y: 9.7, label: 9.7, me: true, side: 'left' }, { t: 'Meituan', x: -7.2, y: 9.8, label: 9.8 },
          { t: 'DHER', x: -0.5, y: 12.2, label: 12.2 }, { t: 'DASH', x: 6.2, y: 15.3, label: 15.3 },
          { t: 'LYFT', x: -2.1, y: 6.1, label: 6.1 }, { t: 'CART', x: 14.5, y: 8.5, label: 8.5, side: 'left', below: true }
        ] }
    },
    links: { research: 'uber-research.pdf', substack: 'https://rocio795768.substack.com/p/uber-deep-dive-valuation' },
    updates: []
  },
  en: {
    seo: {
      title: 'Uber (UBER): analysis and valuation',
      description: 'Uber fell 33% on robotaxi fears, yet its price implies about 3% annual growth. Business model, comps, DCF valuation, scenarios and what to watch.',
      ogAlt: 'Uber is priced as if it stopped growing. Fair value US$89, weighted value US$82, price US$60.55.'
    },
    kicker: 'Equity research', title: 'Uber is priced as if it ', titleAccent: 'stopped growing',
    dek: 'The stock fell 33% in a year. At US$60.55 the market prices in about 3% annual revenue growth, against 17.8% over the last three years.',
    sector: 'Industrials · Transportation (platforms)', analysis: 'Analysis date',
    rating: 'Buy', conviction: 'Medium conviction', horizon: '3–5 year horizon',
    m: { fair: 'Fair value', weighted: 'Weighted', last: 'Last close', reference: 'Analyzed at', upside: 'Upside', upsideNote: 'Weighted value vs. last close' },
    pdf: 'Full report (PDF, 22 pages, in Spanish)', substack: 'Read on Substack',
    box: 'This is the short version of a 22-page report. Each figure comes from S&P Capital IQ, Uber’s filings or my own model; the PDF has the tables, the sources and the full DCF.',
    sections: [
      { h: 'What it does', body: [
        'Uber is a marketplace that connects riders, eaters and shippers with drivers, couriers, restaurants, shops and carriers, and keeps a cut of each transaction. Mobility (rides) is 57% of revenue and about two-thirds of segment profit; Delivery is 33%; Freight is 10% and still loses money.',
        'It owns no cars and employs no drivers, so capex is just 0.6% of revenue and most growth turns into cash: free cash flow was 18.4% of revenue over the last twelve months.'
      ], plain: 'Uber is like a shopping mall that charges rent on every sale its shops make. It doesn’t own the goods, so almost all of its growth turns into cash. Today’s price assumes the mall nearly stops growing. I think it keeps growing, just more slowly than before.' },
      { h: 'Current narrative', body: [
        'The stock fell 33% in a year on two worries: robotaxis (Waymo runs its own app in some cities) and a Q3-2026 revenue slowdown to +10%.'
      ], charts: ['price'], after: [
        'The slowdown is mostly an accounting change: since January, UK rides are booked net instead of gross, which cut US$1.1B of revenue in the quarter. Excluding it, revenue grew about 18%, and Gross Bookings grew 20% in constant currency.'
      ], chartsAfter: ['implied'] },
      { h: 'Opportunities', list: [
        ['Rising take on every dollar.', 'Segment profit as a share of Gross Bookings rose in Mobility (7.8% → 8.1%) and Delivery (3.3% → 3.9%) in FY25.'],
        ['High-margin engines.', 'Uber One has 46 million members, and advertising costs almost nothing to serve.'],
        ['Robotaxi aggregator.', 'Fleet owners need demand, and Uber already works with many AV partners.']
      ], charts: ['comps'] },
      { h: 'Risks', list: [
        ['Disintermediation by robotaxis.', 'If fleet owners go direct, Uber loses its middleman role. My severe case (10% probability) is worth US$33.6.'],
        ['Delivery Hero deal.', 'At €41.50 a share it adds debt and a lower-margin, emerging-market business.'],
        ['Labor regulation', 'on driver classification, plus legal costs that recur every quarter.']
      ] },
      { h: 'My take', charts: ['scenarios'], body: [
        'At US$60.55 the market prices in about 3% annual revenue growth, against 17.8% over the last three years. My DCF gives a fair value of US$89 and a probability-weighted value of US$82 (+35%), an expected return of about 16% a year.',
        'I rate it a Buy with medium conviction: medium because the robotaxi risk is real and nobody controls how fast it arrives. I would add below US$55 and trim above US$89, or if Gross Bookings grow less than 13% for two quarters in a row.'
      ], table: true }
    ],
    charts: {
      price: { title: 'Uber fell 33% in a year; the tech sector did not', sub: 'UBER share price vs. S&P US tech sector index, rebased to the same start (US$)',
        main: 'UBER US$62.38', mainShort: 'UBER', other: 'Tech sector (rebased)', ticks: ['Jan-26', 'Mar-26', 'May-26', 'Jul-26', 'Sep-26', 'Nov-26'],
        src: 'Source: S&P Capital IQ Stock Chart (daily % change to 8-Dec-2026), converted to prices by the author. Redrawn from the report.' },
      implied: { title: 'The price implies Uber almost stops growing', sub: 'Annual revenue growth: history, consensus and what today’s price implies',
        labels: [['Last 3 years', '(FY22–25)'], ['Analyst consensus', '(FY27–30 avg)'], ['Implied by the', 'price (US$60.55)']],
        src: 'Source: S&P Capital IQ; consensus FY27–30 from Detailed Estimates; implied growth from the author’s reverse DCF (WACC 9.6%).' },
      comps: { title: 'Second-best margin in the group, priced at the median', sub: 'LTM EBIT margin vs. EV / next-12-month EBITDA',
        median: 'Peer median 9.8x', x: 'LTM EBIT margin',
        src: 'Source: S&P Global peer export, 10-Dec-2026 (UBER at US$60.55). Peer median calculated by the author.' },
      scenarios: { title: 'Four scenarios, one weighted value of US$82', sub: 'Value per share by scenario, with its probability, vs. the reference price',
        price: 'Price US$60.55', weighted: 'Weighted',
        src: 'Source: author’s DCF: 60% perpetuity growth / 40% exit multiple, WACC 9.6%. Reference price US$60.55 (10-Dec-2026).' }
    },
    scen: {
      caption: 'Scenarios', cols: ['Scenario', 'Probability', 'What it assumes', 'Value', 'vs. last close'], weighted: 'Weighted',
      names: { severe: 'Severe', bear: 'Bear', base: 'Base', bull: 'Bull' },
      assumes: {
        severe: 'Robotaxis disintermediate: growth 8% → 3%, margin 10%, 9x',
        bear: 'Growth 11% → 5%, margin 15%, 11x',
        base: 'Consensus growth, margin 18%, 14x',
        bull: 'Growth 18% → 10%, margin 21%, 17x'
      }
    },
    watch: { h: 'What I’m watching', risk: 'Main risk', riskV: 'Technology disruption (robotaxis)', kpi: 'KPI to watch',
      kpiV: 'Gross Bookings growth in constant currency ≥ 17% at the Q4-26 results (February 2027). The thesis breaks below 13%.' },
    subscribe: { h: 'Want to know when I update my analysis of Uber?', cta: 'Subscribe for free' },
    updates: { h: 'Updates', none: 'No updates yet.' },
    disclaimer: 'Educational content. Not investment advice. Investing involves risk, including the loss of capital. The last close updates automatically every weekday; the analysis does not.',
    home: 'Rocío Jacob', back: 'Back to home', writing: 'Writing', published: 'Published', updated: 'Updated'
  },
  es: {
    seo: {
      title: 'Uber (UBER): análisis y valuación',
      description: 'Uber cayó 33% por el miedo a los robotaxis, pero su precio implica ≈3% de crecimiento anual. Modelo de negocio, comparables, valuación DCF, escenarios y qué monitorear.',
      ogAlt: 'El mercado cotiza a Uber como si dejara de crecer. Valor justo US$89, valor ponderado US$82, precio US$60,55.'
    },
    kicker: 'Análisis de acciones', title: 'El mercado cotiza a Uber como si ', titleAccent: 'dejara de crecer',
    dek: 'La acción cayó 33% en un año. A US$60,55 el precio supone que los ingresos crecen ≈3% anual, contra 17,8% en los últimos tres años.',
    sector: 'Industria · Transporte (plataformas)', analysis: 'Fecha del análisis',
    rating: 'Comprar', conviction: 'Convicción media', horizon: 'Horizonte de 3 a 5 años',
    m: { fair: 'Valor justo', weighted: 'Ponderado', last: 'Último cierre', reference: 'Analizada a', upside: 'Potencial', upsideNote: 'Valor ponderado vs. último cierre' },
    pdf: 'Reporte completo (PDF, 22 páginas)', substack: 'Leer en Substack',
    box: 'Esta es la versión corta de un reporte de 22 páginas. Cada número sale de S&P Capital IQ, de los reportes de Uber o de mi propio modelo; en el PDF están las tablas, las fuentes y el DCF completo.',
    sections: [
      { h: 'Qué hace', body: [
        'Uber conecta pasajeros, conductores, restaurantes, comercios y transportistas, y se queda con una comisión por cada transacción. Mobility (viajes) es el 57% de los ingresos y cerca de dos tercios del resultado de segmentos; Delivery, el 33%; Freight (logística de cargas), el 10%, y todavía pierde plata.',
        'No es dueña de autos ni emplea a los conductores. Por eso invierte apenas 0,6% de sus ingresos en activos fijos y casi todo el crecimiento se transforma en caja: el flujo de caja libre fue 18,4% de los ingresos en los últimos doce meses.'
      ], plain: 'Uber es como un shopping que cobra alquiler por cada venta de sus locales. No es dueño de la mercadería, por eso casi todo lo que crece se transforma en caja. El precio de hoy supone que el shopping casi deja de crecer. Creo que va a seguir creciendo, aunque más despacio que antes.' },
      { h: 'Qué ve el mercado', body: [
        'La acción cayó 33% en un año por dos motivos: los autos autónomos (Waymo opera con app propia en algunas ciudades) y una desaceleración de ingresos en el tercer trimestre de 2026, a +10%.'
      ], charts: ['price'], after: [
        'La desaceleración es sobre todo contable: desde enero, Uber registra los viajes del Reino Unido en neto en lugar de bruto, lo que restó US$1.100M de ingresos en el trimestre. Sin ese cambio los ingresos crecieron ≈18%, y el volumen total (Gross Bookings) creció 20% en moneda constante.'
      ], chartsAfter: ['implied'] },
      { h: 'Oportunidades', list: [
        ['Gana más por cada dólar.', 'El resultado de segmentos sobre Gross Bookings subió en Mobility (7,8% → 8,1%) y en Delivery (3,3% → 3,9%) en FY25.'],
        ['Motores de alto margen.', 'Uber One tiene 46 millones de miembros, y la publicidad casi no tiene costo.'],
        ['Agregador de robotaxis.', 'Los dueños de flotas necesitan demanda, y Uber ya trabaja con muchas empresas de autónomos.']
      ], charts: ['comps'] },
      { h: 'Riesgos', list: [
        ['Desintermediación por los robotaxis.', 'Si los dueños de las flotas venden directo, Uber pierde su rol de intermediario. Mi escenario severo (10% de probabilidad) vale US$33,6.'],
        ['La compra de Delivery Hero.', 'A €41,50 por acción suma deuda y un negocio de menor margen en mercados emergentes.'],
        ['Regulación laboral', 'sobre la clasificación de los conductores, más costos legales que se repiten todos los trimestres.']
      ] },
      { h: 'Mi conclusión', charts: ['scenarios'], body: [
        'A US$60,55 el mercado descuenta un crecimiento de ingresos de ≈3% anual, contra 17,8% en los últimos tres años. Mi DCF da un valor justo de US$89 y un valor ponderado por escenarios de US$82 (+35%): un retorno esperado de ≈16% anual.',
        'La recomendación es Comprar con convicción media: media porque el riesgo de los autónomos es real y nadie controla a qué velocidad llega. Compraría más por debajo de US$55 y recortaría por encima de US$89, o si los Gross Bookings crecen menos de 13% dos trimestres seguidos.'
      ], table: true }
    ],
    charts: {
      price: { title: 'Uber cayó 33% en un año; el sector tecnológico no', sub: 'Precio de UBER vs. índice S&P del sector tecnológico de EE.UU., rebasado al mismo punto de partida (US$)',
        main: 'UBER US$62,38', mainShort: 'UBER', other: 'Sector tecnológico (rebase)', ticks: ['Ene-26', 'Mar-26', 'May-26', 'Jul-26', 'Sep-26', 'Nov-26'],
        src: 'Fuente: S&P Capital IQ, Stock Chart (variación % diaria al 08-12-2026) convertida a precio por la autora. Redibujado del reporte.' },
      implied: { title: 'El precio supone que Uber casi deja de crecer', sub: 'Crecimiento anual de ingresos: histórico, consenso y lo que implica el precio de hoy',
        labels: [['Últimos 3 años', '(FY22–25)'], ['Consenso de analistas', '(promedio FY27–30)'], ['Implícito en el', 'precio (US$60,55)']],
        src: 'Fuente: S&P Capital IQ; consenso FY27–30 de Detailed Estimates; crecimiento implícito por DCF inverso de la autora (WACC 9,6%).' },
      comps: { title: 'Segundo mejor margen del grupo, al múltiplo de la mediana', sub: 'Margen EBIT de los últimos 12 meses vs. EV / EBITDA de los próximos 12 meses',
        median: 'Mediana de pares 9,8x', x: 'Margen EBIT LTM',
        src: 'Fuente: export S&P Global de pares, 10-12-2026 (UBER a US$60,55). Mediana calculada por la autora.' },
      scenarios: { title: 'Cuatro escenarios, un valor ponderado de US$82', sub: 'Valor por acción según escenario, con su probabilidad, vs. el precio de referencia',
        price: 'Precio US$60,55', weighted: 'Ponderado',
        src: 'Fuente: DCF de la autora: 60% crecimiento perpetuo / 40% múltiplo de salida, WACC 9,6%. Precio de referencia US$60,55 (10-12-2026).' }
    },
    scen: {
      caption: 'Escenarios', cols: ['Escenario', 'Probabilidad', 'Qué supone', 'Valor', 'vs. último cierre'], weighted: 'Ponderado',
      names: { severe: 'Severo', bear: 'Bear', base: 'Base', bull: 'Bull' },
      assumes: {
        severe: 'Los autónomos desintermedian: crecimiento 8% → 3%, margen 10%, 9x',
        bear: 'Crecimiento 11% → 5%, margen 15%, 11x',
        base: 'Crecimiento de consenso, margen 18%, 14x',
        bull: 'Crecimiento 18% → 10%, margen 21%, 17x'
      }
    },
    watch: { h: 'Qué voy a mirar', risk: 'Riesgo principal', riskV: 'Disrupción tecnológica (autos autónomos)', kpi: 'KPI a seguir',
      kpiV: 'Crecimiento de Gross Bookings en moneda constante ≥ 17% en los resultados de Q4-26 (febrero de 2027). La tesis se rompe por debajo de 13%.' },
    subscribe: { h: '¿Querés enterarte cuando actualice mi análisis de Uber?', cta: 'Suscribite gratis' },
    updates: { h: 'Actualizaciones', none: 'Todavía no hay actualizaciones.' },
    disclaimer: 'Contenido educativo. No es asesoramiento financiero. Invertir implica riesgos, incluida la pérdida del capital. El último cierre se actualiza solo cada día hábil; el análisis, no.',
    home: 'Rocío Jacob', back: 'Volver al inicio', writing: 'Escritos', published: 'Publicado', updated: 'Actualizado'
  }
};
