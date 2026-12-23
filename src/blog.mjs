// Builds the blog: one static page per post and language, rendered at build time (no JS needed to read).
// Design lives in src/site-post.html; copy and data in src/posts/<slug>.mjs; the latest close of each
// ticker in src/posts/prices.json (updated every weekday by scripts/update-prices.mjs).
// Output: blog/<slug>.html (EN) and blog/<slug>-es.html (ES).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import mails from './posts/800-mails.mjs';
import uber from './posts/uber.mjs';
import vista from './posts/vista.mjs';

export const POSTS = [mails, vista, uber]; // newest first
export const postPath = (post, lang) => `blog/${post.slug}${lang === 'es' ? '-es' : ''}.html`;
export const indexPath = lang => (lang === 'es' ? 'blog/es.html' : 'blog/index.html');
const indexUrl = lang => (lang === 'es' ? 'es.html' : './');
export const PRICES_FILE = new URL('./posts/prices.json', import.meta.url);
const lastClose = post => JSON.parse(readFileSync(PRICES_FILE, 'utf8'))[post.data.ticker] || post.data.referencePrice;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const locale = lang => (lang === 'es' ? 'es-AR' : 'en-US');
const num = (n, d, lang) => n.toLocaleString(locale(lang), { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n, lang, d = 2) => 'US$' + num(n, d, lang);
const pct = (n, lang, d = 1, sign = false) => (sign && n > 0 ? '+' : n < 0 ? '−' : '') + num(Math.abs(n), d, lang) + '%';
const date = (iso, lang, month = 'short') => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale(lang), { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).replace('.', '');
};
const scale = (d0, d1, r0, r1) => v => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
const r1 = v => Math.round(v * 10) / 10;
/* Number formats a chart can ask for by name. */
const FMT = {
  usd: (v, lang, d = 1) => usd(v, lang, d), usd0: (v, lang) => usd(v, lang, 0), pct: (v, lang, d = 1) => pct(v, lang, d),
  x: (v, lang, d = 1) => num(v, d, lang) + 'x', int: (v, lang) => num(v, 0, lang)
};

/* ---------- Charts: inline SVG in the site palette, drawn twice (wide and narrow) so text stays legible. ---------- */
const svg = (W, H, label, body, cls) => `<svg class="${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const text = (x, y, s, cls = 'ax', anchor = 'start') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${esc(s)}</text>`;
const both = (fn, label) => fn(680, 'cw', label) + fn(360, 'cn', label);
/* A legend row at the top of narrow charts, where inline labels would collide. items: [lineClass, label] */
const legend = items => {
  let x = 0, y = 0;
  return items.map(([cls, s]) => {
    const w = 40 + s.length * 6.6;
    if (x && x + w > 360) { x = 0; y += 20; } // wrap to a second row
    const out = `<path class="${cls}" d="M${x} ${10 + y}h18"/>` + text(x + 24, 14 + y, s, 'lab'); x += w; return out;
  }).join('');
};

/* Daily price line vs. a rebased index (Uber). */
function series(d, c) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 268 : 300, L = 34, R = narrow ? 8 : 16, T = narrow ? 36 : 14, B = 30;
    const x = scale(0, 1, L, W - R), y = scale(d.y[0], d.y[1], H - B, T);
    const path = vals => vals.map((v, i) => v == null ? '' : `${i && vals[i - 1] != null ? 'L' : 'M'}${r1(x(d.t[i]))} ${r1(y(v))}`).join('');
    const last = d.main.length - 1;
    return svg(W, H, label,
      d.grid.filter(v => !narrow || v % 20 === 0).map(v => `<path class="grid" d="M${L} ${r1(y(v))}H${W - R}"/>` + text(L - 6, y(v) + 4, v, 'ax', 'end')).join('') +
      `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      d.ticks.map((t, i) => narrow && i % 2 ? '' : `<path class="base" d="M${r1(x(t))} ${H - B}v4"/>` + text(x(t), H - 10, c.ticks[i], 'ax', 'middle')).join('') +
      `<path class="ln-soft" d="${path(d.other)}"/><path class="ln" d="${path(d.main)}"/>` +
      `<circle class="dot" cx="${r1(x(1))}" cy="${r1(y(d.main[last]))}" r="3.5"/>` +
      (narrow ? legend([['ln', c.mainShort], ['ln-soft', c.other]]) : text(x(0.01), y(d.otherLabelAt), c.other, 'lab')) +
      text(W - R, y(d.main[last]) + 22, c.main, 'lab strong', 'end'), cls);
  }, `${c.title}. ${c.sub}.`);
}

/* Horizontal bars with two-line labels on the left (one line on top when narrow). */
function hbar(d, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, L = narrow ? 0 : 170, R = 64, rowH = narrow ? 66 : 64, T = narrow ? 18 : 10, H = T + d.rows.length * rowH + 6;
    const x = scale(0, d.max, L, W - R);
    return svg(W, H, label, d.rows.map((r, i) => {
      const top = T + i * rowH, bh = narrow ? 22 : 34, by = narrow ? top + 22 : top + 6;
      const [a, b] = c.labels[i];
      const lab = narrow ? text(0, top + 14, `${a} ${b}`, 'lab')
        : text(L - 14, by + bh / 2 - 3, a, 'lab', 'end') + text(L - 14, by + bh / 2 + 14, b, 'lab', 'end');
      return lab + `<rect class="bar-${r.kind}" x="${L}" y="${by}" width="${r1(x(r.value) - L)}" height="${bh}" rx="2"/>` +
        text(x(r.value) + 10, by + bh / 2 + 5, FMT[d.fmt](r.value, lang), 'val');
    }).join('') + `<path class="base" d="M${L} ${T - 4}V${H - 2}"/>`, cls);
  }, `${c.title}. ${d.rows.map((r, i) => c.labels[i].join(' ') + ': ' + FMT[d.fmt](r.value, lang)).join('; ')}.`);
}

/* Scatter with a dashed median. Points: {t, x, y, label, me, side:'left'|'right', below}. */
function scatter(d, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 270 : 320, L = 34, R = narrow ? 10 : 18, T = 12, B = 44;
    const x = scale(d.x[0], d.x[1], L, W - R), y = scale(d.y[0], d.y[1], H - B, T);
    const xt = narrow ? d.xTicksNarrow : d.xTicks, yt = narrow ? d.yTicksNarrow : d.yTicks;
    const lbl = p => {
      const left = p.side === 'left', dy = p.below ? 20 : p.me ? -14 : -9;
      return text(x(p.x) + (left ? -10 : 10), y(p.y) + dy, `${p.t} ${FMT.x(p.label, lang)}`, p.me ? 'lab strong' : 'lab', left ? 'end' : 'start');
    };
    const m = narrow ? d.medianNarrow : d.median;
    return svg(W, H, label,
      yt.map(v => `<path class="grid" d="M${L} ${r1(y(v))}H${W - R}"/>` + text(L - 6, y(v) + 4, v + 'x', 'ax', 'end')).join('') +
      xt.map(v => `<path class="grid" d="M${r1(x(v))} ${T}V${H - B}"/>` + text(x(v), H - B + 18, (v < 0 ? '−' : '') + Math.abs(v) + '%', 'ax', 'middle')).join('') +
      (d.x[0] < 0 ? `<path class="zero" d="M${r1(x(0))} ${T}V${H - B}"/>` : '') + `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      `<path class="med" d="M${L} ${r1(y(d.medianValue))}H${W - R}"/>` + text(x(m.at), y(d.medianValue) + m.dy, c.median, 'lab acc') +
      text((L + W - R) / 2, H - 4, c.x, 'ax', 'middle') +
      d.points.map(p => `<circle class="${p.me ? 'pt-me' : 'pt'}" cx="${r1(x(p.x))}" cy="${r1(y(p.y))}" r="${p.me ? 7 : 4.5}"/>` + lbl(p)).join(''), cls);
  }, `${c.title}. ${d.points.map(p => `${p.t}: ${pct(p.x, lang)}, ${FMT.x(p.label, lang)}`).join('; ')}.`);
}

/* Vertical bars with values on top, a category and an optional second line below, and an optional dashed reference. */
function vbar(d, c, lang, ref) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? (ref ? 280 : 256) : 300, L = 6, R = 6, T = narrow && ref ? 44 : 26, B = 42;
    const y = scale(0, d.max, H - B, T), slot = (W - L - R) / d.bars.length, bw = slot * (narrow ? .62 : .56);
    const refY = ref ? y(ref.value) : -99;
    return svg(W, H, label,
      `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      d.bars.map((b, i) => {
        const cx = L + slot * i + slot / 2, vy = y(b.value);
        const ly = vy - 24 < refY && refY < vy + 4 ? Math.min(vy, refY) - 8 : vy - 8; // keep a value label off the dashed line
        const v = narrow && d.fmt === 'usd' ? num(b.value, 1, lang) : FMT[d.fmt](b.value, lang);
        return `<rect class="bar-${b.kind || 'wash'}" x="${r1(cx - bw / 2)}" y="${r1(vy)}" width="${r1(bw)}" height="${r1(H - B - vy)}" rx="2"/>` +
          text(cx, ly, v, 'val', 'middle') + text(cx, H - B + 18, c.names[i], 'lab', 'middle') + (c.subs?.[i] ? text(cx, H - B + 34, c.subs[i], 'ax', 'middle') : '');
      }).join('') +
      (ref ? `<path class="price" d="M${L} ${r1(refY)}H${W - R}"/>` +
        (narrow ? `<path class="price" d="M${L} 8h22"/>` + text(L + 28, 12, ref.label, 'lab acc') : text(L + 2, refY + 16, ref.label, 'lab acc')) : ''), cls);
  }, `${c.title}. ${d.bars.map((b, i) => `${c.names[i]}${c.subs?.[i] ? ' (' + c.subs[i] + ')' : ''}: ${FMT[d.fmt](b.value, lang)}`).join('; ')}.${ref ? ' ' + ref.label + '.' : ''}`);
}

/* Line through labelled points, with dashed horizontal references and dotted vertical markers.
   x is numeric (with xFmt) or the point index (labelled by c.ticks). */
function line(d, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 270 : 300, L = narrow ? 44 : 56, R = narrow ? 16 : 30, T = narrow ? 44 : 22, B = 30;
    const x = scale(d.x[0], d.x[1], L, W - R), y = scale(d.y[0], d.y[1], H - B, T);
    const P = d.points, lastI = P.length - 1, hl = d.hlines || [], vl = d.vlines || [];
    const tick = (v, i) => d.xFmt ? FMT[d.xFmt](v, lang) : (narrow && c.ticksNarrow || c.ticks)[i];
    const end = i => narrow && i === 0 ? 'start' : narrow && i === lastI ? 'end' : 'middle';
    return svg(W, H, label,
      d.yTicks.map(v => `<path class="grid" d="M${L} ${r1(y(v))}H${W - R}"/>` + text(L - 8, y(v) + 4, FMT[d.yFmt](v, lang, 0), 'ax', 'end')).join('') +
      `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      d.xTicks.map((v, i) => text(x(v), H - 10, tick(v, i), 'ax', narrow && i === 0 ? 'start' : narrow && i === d.xTicks.length - 1 ? 'end' : 'middle')).join('') +
      vl.map((v, i) => `<path class="${v.cls}" d="M${r1(x(v.x))} ${T - 8}V${H - B}"/>` + (narrow ? '' : text(x(v.x) + 10, y(v.labelAt), c.vlines[i], v.cls === 'vmark' ? 'lab acc' : 'ax'))).join('') +
      hl.map((h, i) => `<path class="${h.cls}" d="M${L} ${r1(y(h.y))}H${W - R}"/>` + (narrow ? '' : text(x(h.at), y(h.y) + (h.below ? 17 : -7), c.hlines[i], 'lab acc'))).join('') +
      `<path class="ln" d="${P.map((p, i) => `${i ? 'L' : 'M'}${r1(x(p.x))} ${r1(y(p.y))}`).join('')}"/>` +
      P.map((p, i) => {
        const me = d.highlightLast && i === lastI;
        // label position: above (default), below, or right of the point
        const [dx, dy, anchor] = p.pos === 'below' ? [0, 22, end(i)] : p.pos === 'right' ? [9, 5, 'start'] : [0, -12, end(i)];
        return `<circle class="${me ? 'pt-me' : 'pt'}" cx="${r1(x(p.x))}" cy="${r1(y(p.y))}" r="${me ? 6 : 4}"/>` +
          text(x(p.x) + dx, y(p.y) + dy, FMT[d.fmt](p.y, lang), me ? 'val acc' : 'val', anchor);
      }).join('') +
      (narrow ? legend([...hl.map((h, i) => [h.cls, c.hlines[i]]), ...vl.map((v, i) => [v.cls, c.vlines[i]])]) : ''), cls);
  }, `${c.title}. ${d.points.map((p, i) => `${d.xFmt ? FMT[d.xFmt](p.x, lang) : c.ticks[i]}: ${FMT[d.fmt](p.y, lang)}`).join('; ')}.`);
}

/* The scenario chart is built from the post's scenarios, so it never disagrees with the table. */
function scenarioChart(post, t, lang) {
  const d = post.data, c = t.charts.scenarios;
  return vbar(
    { max: d.scenarioMax, fmt: 'usd', bars: [...d.scenarios.map(x => ({ value: x.value, kind: x.key === 'base' ? 'ink' : 'wash' })), { value: d.weightedValue, kind: 'acc' }] },
    { ...c, names: [...d.scenarios.map(x => t.scen.names[x.key]), t.scen.weighted], subs: d.scenarios.map(x => pct(x.probability * 100, lang, 0)) },
    lang, { value: d.referencePrice.value, label: c.price });
}

function figure(key, post, t, lang) {
  const c = t.charts[key], def = post.data.charts?.[key];
  if (post.figures) { // the post brings its own drawings
    const alt = [c.title + '.', c.sub, ...(c.panels ? c.panels.map((p, i) => `${p}: ${c.notes[i]}`) : []),
      ...(c.beforeSteps ? [`${c.before}: ${c.beforeSteps.join(', ')}.`, `${c.after}: ${c.afterSteps.join(', ')}.`] : []),
      ...(c.steps ? c.steps.map((s, i) => `${i % 2 ? c.team : c.system}: ${s}.`) : [])].join(' ');
    const art = both((W, cls, label) => { const { H, body } = post.figures[key]({ narrow: W < 500, text }, c); return svg(W, Math.ceil(H), label, body, cls); }, alt);
    return `<figure class="chart"><figcaption><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></figcaption>${art}</figure>`;
  }
  const art = key === 'scenarios' ? scenarioChart(post, t, lang) : { series, hbar, scatter, vbar, line }[def.type](def, c, lang);
  return `<figure class="chart"><figcaption><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></figcaption>${art}<p class="src">${esc(c.src)}</p></figure>`;
}

/* ---------- Page ---------- */
const header = (href, lang, t) => `<a class="skip" href="#post">${lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
<header class="w hd">
  <a class="me" href="${homeUrl(lang)}">${esc(t.home)}</a>
  <span class="ctl"><span class="lg" role="group" aria-label="${lang === 'es' ? 'Idioma' : 'Language'}">${['en', 'es'].map(l => `<a href="${href(l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''} aria-label="${l === 'es' ? 'Español' : 'English'}">${l.toUpperCase()}</a>`).join('')}</span><button type="button" class="theme" data-theme-btn aria-label="${lang === 'es' ? 'Cambiar tema claro u oscuro' : 'Toggle light / dark'}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/></svg></button></span>
</header>`;
const footer = (href, lang) => {
  const other = lang === 'es' ? 'en' : 'es';
  return `<footer class="w k"><span>© 2026 Rocío Jacob</span><span lang="${other}"><a href="${href(other)}" hreflang="${other}">${other === 'es' ? 'Leer en español' : 'Read in English'}</a></span></footer>`;
};
const postHref = post => lang => `${post.slug}${lang === 'es' ? '-es' : ''}.html`;
const writingName = lang => (lang === 'es' ? 'Escritos' : 'Writing');
/* A list of posts, used by the index and at the end of each post. */
const postList = (posts, lang, h = 'h2') => `<ul class="posts">${posts.map(p => `<li><time class="k" datetime="${p.data.publishedDate}">${date(p.data.publishedDate, lang, 'long')}</time><${h}><a href="${postHref(p)(lang)}">${esc(p[lang].title + p[lang].titleAccent)}</a></${h}><p>${esc(p[lang].dek)}</p></li>`).join('')}</ul>`;
const more = (post, lang) => `<nav class="more" aria-labelledby="more-h"><h2 id="more-h">${lang === 'es' ? 'Más escritos' : 'More writing'}</h2>${postList(POSTS.filter(p => p !== post), lang, 'h3')}<p><a href="${indexUrl(lang)}">${lang === 'es' ? 'Ver todos' : 'See all'} →</a></p></nav>`;
const homeUrl = lang => (lang === 'es' ? '../es.html' : '../');

/* A plain article: no rating, price or disclaimer. */
function articleBody(post, lang) {
  const t = post[lang], d = post.data;
  const figs = (i, j) => Object.entries(post.place || {}).filter(([, [s, p]]) => s === i && p === j).map(([k]) => figure(k, post, t, lang)).join('');
  return `${header(postHref(post), lang, t)}
<main id="post" class="w">
<article>
  <div class="top">
    <p class="k"><a href="${indexUrl(lang)}">${esc(t.writing)}</a> · ${esc(t.kicker)} · <time datetime="${d.publishedDate}">${date(d.publishedDate, lang, 'long')}</time></p>
    <h1>${esc(t.title)}<span>${esc(t.titleAccent)}</span></h1>
    <p class="dek">${esc(t.dek)}</p>
  </div>
  <div class="prose">
    ${t.sections.map((s, i) => `<section>${s.h ? `<h2>${esc(s.h)}</h2>` : ''}${s.body.map((p, j) => `<p>${esc(p)}</p>` + figs(i, j)).join('')}</section>`).join('')}
    ${more(post, lang)}
    <p class="back"><a href="${homeUrl(lang)}">← ${esc(t.back)}</a></p>
  </div>
</article>
</main>
${footer(postHref(post), lang)}`;
}

function body(post, lang) {
  if (post.kind === 'article') return articleBody(post, lang);
  const t = post[lang], d = post.data, close = lastClose(post);
  const upside = d.weightedValue / close.value - 1;
  const home = homeUrl(lang);
  const para = ps => (ps || []).map(p => `<p>${esc(p)}</p>`).join('');
  const figs = keys => (keys || []).map(k => figure(k, post, t, lang)).join('');
  const grid = g => `<div class="tbl" role="region" aria-label="${esc(g.caption)}" tabindex="0"><table><caption class="sr">${esc(g.caption)}</caption><thead><tr>${g.cols.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${g.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const scenarioTable = () => `<div class="tbl" role="region" aria-label="${esc(t.scen.caption)}" tabindex="0"><table><caption class="sr">${esc(t.scen.caption)}</caption><thead><tr>${t.scen.cols.map((h, i) => `<th scope="col"${i === 1 || i > 2 ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
    d.scenarios.map(x => `<tr><th scope="row">${esc(t.scen.names[x.key])}</th><td class="n">${pct(x.probability * 100, lang, 0)}</td><td>${esc(t.scen.assumes[x.key])}</td><td class="n">${usd(x.value, lang, 1)}</td><td class="n">${pct((x.value / close.value - 1) * 100, lang, 1, true)}</td></tr>`).join('') +
    `</tbody><tfoot><tr><th scope="row">${esc(t.scen.weighted)}</th><td class="n">100%</td><td></td><td class="n">${usd(d.weightedValue, lang, 1)}</td><td class="n">${pct(upside * 100, lang, 1, true)}</td></tr></tfoot></table></div>`;
  /* A section: body, plain-words aside, bullet list, charts, paragraphs, a table from t[grid], paragraphs, charts, scenario table. */
  const section = s => `<section><h2>${esc(s.h)}</h2>${para(s.body)}` +
    (s.plain ? `<aside class="plain"><span class="k">${lang === 'es' ? 'En simple' : 'In plain words'}</span><p>${esc(s.plain)}</p></aside>` : '') +
    (s.list ? `<ul class="pts">${s.list.map(([b, rest]) => `<li><b>${esc(b)}</b> ${esc(rest)}</li>`).join('')}</ul>` : '') +
    figs(s.charts) + para(s.after) + (s.grid ? grid(t[s.grid]) : '') + para(s.after2) + figs(s.chartsAfter) + (s.table ? scenarioTable() : '') + `</section>`;
  const updates = [...d.updates].sort((a, b) => b.date.localeCompare(a.date));
  return `${header(postHref(post), lang, t)}
<main id="post" class="w">
<article>
  <div class="top">
    <p class="k"><a href="${indexUrl(lang)}">${esc(t.writing)}</a> · ${esc(t.kicker)} · <time datetime="${d.publishedDate}">${date(d.publishedDate, lang, 'long')}</time>${updates[0]?.date > d.publishedDate ? ` · ${esc(t.updated)}: <time datetime="${updates[0].date}">${date(updates[0].date, lang, 'long')}</time>` : ''}</p>
    <h1>${esc(t.title)}<span>${esc(t.titleAccent)}</span></h1>
    <p class="dek">${esc(t.dek)}</p>
    <p class="meta"><span class="tick">${d.exchange}: ${d.ticker}</span><span>${esc(t.sector)}</span><span>${esc(t.analysis)}: ${date(d.analysisDate, lang, 'long')}</span></p>
    <p class="rate"><span class="pill ${d.rating}">${esc(t.rating)}</span><span>${esc(t.conviction)}</span><span>${esc(t.horizon)}</span></p>
  </div>
  <dl class="metrics">
    <div><dt>${esc(t.m.fair)}</dt><dd><span class="big">${usd(d.fairValue, lang, 1)}</span><span class="s">${esc(t.m.weighted)} ${usd(d.weightedValue, lang, 1)}</span></dd></div>
    <div><dt>${esc(t.m.last)} · ${date(close.date, lang)}</dt><dd><span class="big">${usd(close.value, lang)}</span>${close.date !== d.referencePrice.date ? `<span class="s">${esc(t.m.reference)} ${usd(d.referencePrice.value, lang)} (${date(d.referencePrice.date, lang)})</span>` : ''}</dd></div>
    <div><dt>${esc(t.m.upside)}</dt><dd><span class="big${upside < 0 ? '' : ' up'}">${pct(upside * 100, lang, 1, true)}</span><span class="s">${esc(t.m.upsideNote)}</span></dd></div>
  </dl>
  ${d.links.research || d.links.substack ? `<p class="acts">${d.links.research ? `<a class="btn" href="${post.slug}/${d.links.research}" download>${esc(t.pdf)} ↓</a>` : ''}${d.links.substack ? `<a class="btn2" href="${esc(d.links.substack)}" target="_blank" rel="noopener">${esc(t.substack)} ↗</a>` : ''}</p>` : ''}
  <div class="prose">
    ${t.box ? `<p class="note">${esc(t.box)}</p>` : ''}
    ${t.sections.map(section).join('')}
    <aside class="watch" aria-labelledby="watch-h"><h2 id="watch-h">${esc(t.watch.h)}</h2><dl><dt>${esc(t.watch.risk)}</dt><dd>${esc(t.watch.riskV)}</dd><dt>${esc(t.watch.kpi)}</dt><dd>${esc(t.watch.kpiV)}</dd></dl></aside>
    ${d.links.substack ? `<section class="sub"><h2>${esc(t.subscribe.h)}</h2><a class="btn" href="${esc(d.links.substack)}" target="_blank" rel="noopener">${esc(t.subscribe.cta)} ↗</a></section>` : ''}
    <section class="updates"><h2>${esc(t.updates.h)}</h2>${updates.length ? `<ul>${updates.map(u => `<li><time class="k" datetime="${u.date}">${date(u.date, lang)}</time><b>${esc(u[lang].title)}</b><p>${esc(u[lang].text)}</p></li>`).join('')}</ul>` : `<p class="s">${esc(t.updates.none)}</p>`}</section>
    <p class="disc">${esc(t.disclaimer)}</p>
    ${more(post, lang)}
    <p class="back"><a href="${home}">← ${esc(t.back)}</a></p>
  </div>
</article>
</main>
${footer(postHref(post), lang)}`;
}

function head(post, lang, origin) {
  const t = post[lang], d = post.data;
  const url = origin + postPath(post, lang), image = `${origin}blog/${post.slug}/og-${lang}.png`;
  const modified = [...d.updates.map(u => u.date), d.publishedDate].sort().pop();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: t.seo.title, description: t.seo.description,
    datePublished: d.publishedDate, dateModified: modified, image, inLanguage: lang, mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': origin + '#person', name: 'Rocío Jacob', url: origin },
    ...(d.ticker && { about: { '@type': 'Corporation', name: d.company, tickerSymbol: `${d.exchange}: ${d.ticker}` } }) };
  return `<title>${esc(t.seo.title)} | Rocío Jacob</title>
<meta name="description" content="${esc(t.seo.description)}">
<link rel="canonical" href="${url}">
${['en', 'es'].map(l => `<link rel="alternate" hreflang="${l}" href="${origin + postPath(post, l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${origin + postPath(post, 'en')}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${lang === 'es' ? 'es_AR' : 'en_US'}">
<meta property="og:site_name" content="Rocío Jacob">
<meta property="og:title" content="${esc(t.seo.title)}">
<meta property="og:description" content="${esc(t.seo.description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.seo.ogAlt)}">
<meta property="article:published_time" content="${d.publishedDate}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.seo.title)}">
<meta name="twitter:description" content="${esc(t.seo.description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${esc(t.seo.ogAlt)}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}

const INDEX = {
  en: { home: 'Rocío Jacob', title: 'Writing', dek: 'Notes on product, finance and what I am learning.', seo: 'Articles and equity research by Rocío Jacob on automation, product and finance.', back: 'Back to the portfolio' },
  es: { home: 'Rocío Jacob', title: 'Escritos', dek: 'Notas sobre producto, finanzas y lo que voy aprendiendo.', seo: 'Artículos y análisis de acciones de Rocío Jacob sobre automatización, producto y finanzas.', back: 'Volver al portfolio' }
};
function indexPage(tpl, lang, origin) {
  const t = INDEX[lang], url = l => origin + (l === 'es' ? 'blog/es.html' : 'blog/');
  const image = origin + `og-hero-${lang}.png`, title = `${t.title} | Rocío Jacob`;
  const head = `<title>${title}</title>
<meta name="description" content="${esc(t.seo)}">
<link rel="canonical" href="${url(lang)}">
${['en', 'es'].map(l => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:url" content="${url(lang)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(t.seo)}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">`;
  const page = `${header(indexUrl, lang, t)}
<main id="post" class="w">
<article>
  <div class="top"><h1>${t.title}</h1><p class="dek">${esc(t.dek)}</p></div>
  <div class="prose">${postList(POSTS, lang)}
    <p class="back"><a href="${homeUrl(lang)}">← ${esc(t.back)}</a></p>
  </div>
</article>
</main>
${footer(indexUrl, lang)}`;
  return tpl.replace('<html lang="en">', `<html lang="${lang}">`).replace('<!--HEAD-->', () => head).replace('<!--BODY-->', () => page);
}

export function buildBlog(dir, origin) {
  const tpl = readFileSync(new URL('site-post.html', dir), 'utf8');
  mkdirSync(new URL('../blog/', dir), { recursive: true });
  for (const post of POSTS) for (const lang of ['en', 'es']) {
    const html = tpl.replace('<html lang="en">', `<html lang="${lang}">`)
      .replace('<!--HEAD-->', () => head(post, lang, origin))
      .replace('<!--BODY-->', () => body(post, lang));
    writeFileSync(new URL('../' + postPath(post, lang), dir), html);
    console.log(postPath(post, lang), (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
  }
  for (const lang of ['en', 'es']) writeFileSync(new URL('../' + indexPath(lang), dir), indexPage(tpl, lang, origin));
  // Sitemap URLs: the English index is served as blog/.
  return ['blog/', indexPath('es'), ...POSTS.flatMap(post => ['en', 'es'].map(lang => postPath(post, lang)))];
}
