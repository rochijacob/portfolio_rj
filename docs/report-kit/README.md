# Kit visual para los reportes de Rocío Jacob

Guía para el agente que arma los reportes de equity research en PDF. El objetivo es que el PDF tenga la misma estética que rochijacob.com y su blog: papel crema azulado, tinta azul oscura, **un solo acento celeste**, líneas finas en lugar de cajas, Geist y Geist Mono, y apenas un toque de Instrument Serif.

El contenido, la estructura de secciones y el método de análisis **no cambian**. Este kit solo define cómo se ven.

## Qué hay en el kit

| Archivo | Para qué sirve |
|---|---|
| `README.md` | Esta guía: reglas, tokens, componentes y lista de control |
| `report.css` | La hoja de estilos para impresión (A4). Linkeala tal cual; no la copies a mano |
| `ejemplo.html` | Reporte de muestra (Uber, datos reales del reporte de diciembre de 2026) con todos los componentes |
| `ejemplo.pdf` | El ejemplo ya impreso: así tiene que quedar |
| `obelisco.svg` | El croquis del Obelisco de la web, para la tapa |
| `fonts/` | Geist, Geist Mono e Instrument Serif (licencia SIL OFL), así el PDF sale igual sin internet |

## Cómo generar el PDF

1. Escribí el reporte como HTML, en la misma carpeta que `report.css` y `fonts/` (o ajustá las rutas).
2. En el `<head>`, linkeá la hoja y definí el encabezado de página, que es lo único del CSS que cambia por reporte:

```html
<link rel="stylesheet" href="report.css">
<style>@page{@top-left{content:"UBER · NYSE"}@top-right{content:"EQUITY RESEARCH · DICIEMBRE 2026"}}</style>
```

3. Imprimí con Chrome headless (Playwright o Puppeteer), esperando a que carguen las fuentes:

```js
await page.goto('file:///ruta/reporte.html');
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: 'reporte.pdf', preferCSSPageSize: true, printBackground: true, tagged: true });
```

`printBackground: true` es obligatorio: sin eso se pierde el color del papel. El pie ("Rocío Jacob · Análisis independiente" y el número de página) lo pone el CSS solo.

## Principios

1. **Un solo acento.** Celeste (`--acc`) y su versión fuerte (`--blue`). No hay verde, rojo ni naranja, tampoco en gráficos ni en el rating.
2. **Líneas finas, no cajas.** Separar con reglas de 1 px (`--hair`). Sin sombras, sin degradados, sin bordes gruesos, sin tarjetas. Las únicas cajas permitidas son `.note`, `.watch` y la píldora del rating.
3. **La tipografía hace el trabajo.** Geist para todo; Geist Mono en mayúsculas espaciadas para etiquetas, encabezados de tabla, fuentes y números de sección; Instrument Serif **solo** en el título de tapa y en los recuadros "En simple".
4. **Aire.** Mucho margen, pocas cosas por página. Si una página se siente cargada, partila.
5. **Antes de agregar algo, preguntate si se entiende sin eso.** Si se entiende, no va.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#f4f6f7` | Papel (fondo de todas las páginas) |
| `--ink` | `#003049` | Texto, barras principales, la empresa analizada, reglas fuertes |
| `--soft` | `#4a6676` | Texto secundario, etiquetas, ejes, fuentes |
| `--acc` | `#5a8fb1` | Acento: números de sección, serif en itálica, línea de mediana, borde de "En simple" |
| `--blue` | `#1b5e85` | Potencial positivo (+), precio de referencia en gráficos, valores destacados |
| `--hair` | `rgba(0,48,73,.16)` | Líneas finas, grillas |
| `--wash` | `rgba(90,143,177,.2)` | Fondo de `.watch`, barras secundarias, fila de la empresa en comparables |
| `--dot` | `rgba(0,48,73,.06)` | Puntos del papel (solo en la tapa) |
| `--pink` | `#e56b9a` | Solo selección de texto. Nunca en datos |

### Escala tipográfica (pt, impresión)

| Elemento | Estilo |
|---|---|
| Título de tapa | Instrument Serif 46 pt, interlineado 1.02; la frase clave en `<em>` (itálica celeste) |
| Bajada de tapa | Geist 13 pt, `--soft` |
| Título de sección (`h2`) | Geist 500, 17 pt, tracking −0,02 em |
| Subtítulo (`h3`) | Geist 600, 10,5 pt |
| Cuerpo | Geist 400, 10 pt, interlineado 1,6 |
| Bajada (`.lead`) | Geist 11,5 pt, `--soft` |
| Etiqueta (`.k`) | Geist Mono 7,5 pt, mayúsculas, tracking 0,08 em, `--soft` |
| Cifra grande (`.big`) | Geist 500, 17 pt (13 pt con `.metrics.sm`) |
| Fuente (`.src`) | Geist Mono 6,8 pt, `--soft` |

Todos los números van con cifras tabulares (ya está en el `body`).

## Estructura de páginas

1. **Tapa** (`section.cover.paper`): marca arriba ("Rocío Jacob" + etiqueta), en el centro ticker en mono, título serif, bajada y veredicto (píldora + valor justo + ponderado con potencial); abajo, convicción, horizonte y fecha. El Obelisco va chico abajo a la derecha (`.art`, con el SVG en línea para que tome los estilos). Es la única página con papel punteado.
2. **Perfil** con `.cols`: texto a la izquierda y columna lateral (`aside.side`) con recomendación, valor justo, ponderado, precio de entrada, sector, mercado y fecha. Debajo, los datos de mercado en `.metrics` y el gráfico de precio.
3. **Aviso legal y contenido** (`.legal`, `.toc`).
4. **Secciones 01 a 09 y anexo**: cada una empieza en página nueva (`section.section`) con `.opener`: número en mono celeste, título y una bajada de una frase que diga la conclusión de la sección.

## Componentes

Todos están en `ejemplo.html`; copiá el marcado de ahí.

- **Rating** `.pill`: `.buy` (Comprar, relleno tinta), `.hold` (Mantener, lavado celeste), `.avoid` (Evitar o Vender, solo borde). El texto del rating siempre dice la recomendación; no dependas del color.
- **Potencial**: positivo en `.up` (azul) con `+`; negativo en `.down` (tinta) con el signo menos tipográfico `−` (U+2212), no un guion.
- **Etiqueta de dato** `<span class="tag">[C]</span>` pegada al número: [C] reportado, [D] derivado, [E] estimación.
- **Cifras clave** `dl.metrics` con `style="--n:4"` (cantidad de columnas). Con 5 o más, agregá `.sm`.
- **En simple** `.plain`: borde izquierdo celeste y la frase en serif itálica. Uno por sección como máximo.
- **Nota** `.note`: borde punteado, para aclaraciones o contexto de terceros.
- **Qué voy a mirar** `.watch`: fondo lavado con `dl` de riesgo principal y KPI. Uno por reporte, en la conclusión.
- **Bulls vs. bears** `.two` con dos `ol.pts`.
- **Tablas**: encabezado en mono, filas separadas por líneas finas, números alineados a la derecha (`.n`), total en `tfoot` con regla de tinta. La empresa analizada en comparables va con `tr.me`. Las tablas cortas llevan `.keep` para no partirse entre páginas.
- **Scorecard** `table.score`: campo en mono a la izquierda, valor a la derecha, y el veredicto al final en `tr.verdict`.
- **Índice** `ol.toc`: número, sección y página, con líneas finas.

## Gráficos

Dibujalos como **SVG en línea** (no PNG) para que usen las clases del CSS y salgan nítidos. Mismo lenguaje que los gráficos del blog.

- Ancho del `viewBox` de 600 (llena la columna); alto según el caso, entre 160 y 300.
- Estructura: `figure` > `figcaption` (`.k` "Gráfico N", `b` con el titular que dice la conclusión, `span` con qué se mide) > `svg` > `p.src` con la fuente.
- Clases: `.grid` (grilla fina), `.base` (eje), `.zero` (línea de cero punteada), `.ln` (serie principal en tinta, 2 px), `.ln-soft` (comparación en celeste), `.bar-ink` (barra principal), `.bar-wash` (barras secundarias), `.bar-acc` (la barra que hay que mirar), `.price` (precio de referencia, azul punteado), `.med` (mediana o ponderado, celeste punteado), `.ax` (texto de ejes, mono 10 px), `.lab` (rótulos), `.val` (valores, negrita), `.acc` (texto azul).
- Una sola cosa destacada por gráfico: la empresa analizada o el escenario base van en tinta; el resto en lavado o celeste.
- Rotulá directamente sobre las series y barras; evitá las leyendas si se puede.
- Sin sombras, sin 3D, sin fondos de color en el área del gráfico, sin rojo y verde para subas y bajas.
- Los números en formato es-AR: coma decimal, punto de miles (`US$124.100M`, `17,8%`, `9,7x`).

## Qué no hacer

- No agregar colores fuera de la paleta (ni verde para "Comprar", ni rojo para "Vender").
- No usar tarjetas con sombra, bordes gruesos o esquinas muy redondeadas. Radio máximo: 10 px en cajas, 6 px en la píldora.
- No usar Instrument Serif en títulos de sección, tablas ni gráficos.
- No poner el papel punteado en las páginas de lectura.
- No usar emojis, íconos decorativos ni logos de empresas.
- No inventar datos para llenar un componente: si falta, va `[MARCADOR]` visible.

## Lista de control antes de entregar

- [ ] El PDF se generó con `printBackground: true` y las fuentes cargadas (Geist, no Arial ni Times).
- [ ] El encabezado de página tiene el ticker y el mes del reporte, no "TICKER · MERCADO".
- [ ] Cada sección abre en página nueva con número, título y una bajada.
- [ ] Ninguna tabla corta ni gráfico quedó partido entre dos páginas, y no hay cifras cortadas.
- [ ] El rating se lee sin color y los negativos usan `−`.
- [ ] Todo número lleva su etiqueta [C], [D] o [E], y todo gráfico, su fuente.
- [ ] Solo aparecen los colores de la tabla de tokens.
