// Builds the blog: one static page per post and language, rendered at build time (no JS needed to read).
// Design lives in src/site-post.html; copy and data in src/posts/<slug>.mjs.
// Output: blog/<slug>.html (EN) and blog/<slug>-es.html (ES).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import uber from './posts/uber.mjs';

export const POSTS = [uber];
export const postPath = (post, lang) => `blog/${post.slug}${lang === 'es' ? '-es' : ''}.html`;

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

/* ---------- Charts: inline SVG in the site palette, drawn twice (wide and narrow) so text stays legible. ---------- */
const svg = (W, H, label, body, cls) => `<svg class="${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const text = (x, y, s, cls = 'ax', anchor = 'start') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${esc(s)}</text>`;
const both = (fn, label) => fn(680, 'cw', label) + fn(360, 'cn', label);

function priceChart(p, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 268 : 300, L = 34, R = narrow ? 8 : 16, T = narrow ? 36 : 14, B = 30;
    const x = scale(0, 1, L, W - R), y = scale(50, 120, H - B, T);
    const path = vals => vals.map((v, i) => v == null ? '' : `${i && vals[i - 1] != null ? 'L' : 'M'}${r1(x(p.t[i]))} ${r1(y(v))}`).join('');
    const grid = [50, 60, 70, 80, 90, 100, 110, 120].filter(v => !narrow || v % 20 === 0);
    const last = p.uber.length - 1;
    return svg(W, H, label,
      grid.map(v => `<path class="grid" d="M${L} ${r1(y(v))}H${W - R}"/>` + text(L - 6, y(v) + 4, v, 'ax', 'end')).join('') +
      `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      p.ticks.map((t, i) => narrow && i % 2 ? '' : `<path class="base" d="M${r1(x(t))} ${H - B}v4"/>` + text(x(t), H - 10, c.months[i], 'ax', 'middle')).join('') +
      `<path class="ln-soft" d="${path(p.sector)}"/><path class="ln" d="${path(p.uber)}"/>` +
      `<circle class="dot" cx="${r1(x(1))}" cy="${r1(y(p.uber[last]))}" r="3.5"/>` +
      // Narrow: a legend on top, because the sector line leaves no free room for an inline label.
      (narrow ? `<path class="ln" d="M0 10h18"/>` + text(24, 14, c.uber.split(' ')[0], 'lab') + `<path class="ln-soft" d="M84 10h18"/>` + text(108, 14, c.sector, 'lab')
        : text(x(0.01), y(101), c.sector, 'lab')) +
      text(W - R, y(p.uber[last]) + 22, c.uber, 'lab strong', 'end'), cls);
  }, `${c.title}. ${c.sub}.`);
}

function impliedChart(rows, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, L = narrow ? 0 : 170, R = 64, rowH = narrow ? 66 : 64, T = narrow ? 18 : 10, H = T + rows.length * rowH + 6;
    const x = scale(0, 20, L, W - R), kind = { past: 'bar-ink', consensus: 'bar-wash', implied: 'bar-acc' };
    return svg(W, H, label, rows.map((r, i) => {
      const top = T + i * rowH, bh = narrow ? 22 : 34, by = narrow ? top + 22 : top + 6;
      const [a, b] = c.labels[r.key];
      const lab = narrow ? text(0, top + 14, `${a} ${b}`, 'lab')
        : text(L - 14, by + bh / 2 - 3, a, 'lab', 'end') + text(L - 14, by + bh / 2 + 14, b, 'lab', 'end');
      return lab + `<rect class="${kind[r.key]}" x="${L}" y="${by}" width="${r1(x(r.value) - L)}" height="${bh}" rx="2"/>` +
        text(x(r.value) + 10, by + bh / 2 + 5, pct(r.value, lang), 'val');
    }).join('') + `<path class="base" d="M${L} ${T - 4}V${H - 2}"/>`, cls);
  }, `${c.title}. ${rows.map(r => c.labels[r.key].join(' ') + ': ' + pct(r.value, lang)).join('; ')}.`);
}

function compsChart(pts, median, c, lang) {
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 270 : 320, L = 34, R = narrow ? 10 : 18, T = 12, B = 44;
    const x = scale(-10, 18, L, W - R), y = scale(4, 16, H - B, T);
    const xt = narrow ? [-10, 0, 10] : [-10, -5, 0, 5, 10, 15];
    const yt = narrow ? [4, 8, 12, 16] : [4, 6, 8, 10, 12, 14, 16];
    const lbl = p => {
      const right = p.margin < 10, dy = p.t === 'CART' ? 20 : p.me ? -14 : -9;
      return text(x(p.margin) + (right ? 10 : -10), y(p.ev) + dy, `${p.t} ${num(p.ev, 1, lang)}x`, p.me ? 'lab strong' : 'lab', right ? 'start' : 'end');
    };
    return svg(W, H, label,
      yt.map(v => `<path class="grid" d="M${L} ${r1(y(v))}H${W - R}"/>` + text(L - 6, y(v) + 4, v + 'x', 'ax', 'end')).join('') +
      xt.map(v => `<path class="grid" d="M${r1(x(v))} ${T}V${H - B}"/>` + text(x(v), H - B + 18, (v > 0 ? '' : v < 0 ? '−' : '') + Math.abs(v) + '%', 'ax', 'middle')).join('') +
      `<path class="zero" d="M${r1(x(0))} ${T}V${H - B}"/><path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      `<path class="med" d="M${L} ${r1(y(median))}H${W - R}"/>` + text(x(narrow ? -9.6 : 1.5), y(median) + (narrow ? 18 : -8), c.median, 'lab acc') +
      text((L + W - R) / 2, H - 4, c.x, 'ax', 'middle') +
      pts.map(p => `<circle class="${p.me ? 'pt-me' : 'pt'}" cx="${r1(x(p.margin))}" cy="${r1(y(p.ev))}" r="${p.me ? 7 : 4.5}"/>` + lbl(p)).join(''), cls);
  }, `${c.title}. ${pts.map(p => `${p.t}: ${pct(p.margin, lang)}, ${num(p.ev, 1, lang)}x`).join('; ')}.`);
}

function scenarioChart(d, c, s, lang) {
  const bars = [...d.scenarios.map(x => ({ ...x, name: s.names[x.key], sub: pct(x.probability * 100, lang, 0) })), { key: 'weighted', value: d.weightedValue, name: c.weighted, sub: '' }];
  return both((W, cls, label) => {
    const narrow = W < 500, H = narrow ? 280 : 300, L = 6, R = 6, T = narrow ? 44 : 26, B = 42;
    const y = scale(0, 130, H - B, T), slot = (W - L - R) / bars.length, bw = slot * (narrow ? .62 : .56);
    const kind = { base: 'bar-ink', weighted: 'bar-acc' };
    return svg(W, H, label,
      `<path class="base" d="M${L} ${H - B}H${W - R}"/>` +
      bars.map((b, i) => {
        const cx = L + slot * i + slot / 2;
        return `<rect class="${kind[b.key] || 'bar-wash'}" x="${r1(cx - bw / 2)}" y="${r1(y(b.value))}" width="${r1(bw)}" height="${r1(H - B - y(b.value))}" rx="2"/>` +
          // keep a value label off the dashed price line
          text(cx, Math.abs(y(b.value) - y(d.lastClose.value)) < 16 ? Math.min(y(b.value), y(d.lastClose.value)) - 8 : y(b.value) - 8, (narrow ? '' : 'US$') + num(b.value, 1, lang), 'val', 'middle') +
          text(cx, H - B + 18, b.name, 'lab', 'middle') + (b.sub ? text(cx, H - B + 34, b.sub, 'ax', 'middle') : '');
      }).join('') +
      `<path class="price" d="M${L} ${r1(y(d.lastClose.value))}H${W - R}"/>` +
      (narrow ? `<path class="price" d="M${L} 8h22"/>` + text(L + 28, 12, c.price, 'lab acc') : text(L + 2, y(d.lastClose.value) + 16, c.price, 'lab acc')), cls);
  }, `${c.title}. ${bars.map(b => `${b.name}${b.sub ? ' (' + b.sub + ')' : ''}: ${usd(b.value, lang, 1)}`).join('; ')}. ${c.price}.`);
}

function figure(key, post, t, lang) {
  const c = t.charts[key], d = post.data;
  const art = key === 'price' ? priceChart(d.price, c, lang) : key === 'implied' ? impliedChart(d.implied, c, lang)
    : key === 'comps' ? compsChart(d.comps, d.compsMedian, c, lang) : scenarioChart(d, c, t.scen, lang);
  return `<figure class="chart"><figcaption><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></figcaption>${art}<p class="src">${esc(c.src)}</p></figure>`;
}

/* ---------- Page ---------- */
function body(post, lang, origin) {
  const t = post[lang], d = post.data, other = lang === 'es' ? 'en' : 'es';
  const upside = d.weightedValue / d.lastClose.value - 1;
  const home = lang === 'es' ? '../es.html' : '../';
  const para = ps => (ps || []).map(p => `<p>${esc(p)}</p>`).join('');
  const section = s => `<section><h2>${esc(s.h)}</h2>${para(s.body)}` +
    (s.plain ? `<aside class="plain"><span class="k">${lang === 'es' ? 'En simple' : 'In plain words'}</span><p>${esc(s.plain)}</p></aside>` : '') +
    (s.list ? `<ul class="pts">${s.list.map(([b, rest]) => `<li><b>${esc(b)}</b> ${esc(rest)}</li>`).join('')}</ul>` : '') +
    (s.chart ? figure(s.chart, post, t, lang) : '') + para(s.after) + (s.chart2 ? figure(s.chart2, post, t, lang) : '') +
    (s.table ? scenarioTable() : '') + `</section>`;
  const scenarioTable = () => `<div class="tbl" role="region" aria-label="${esc(t.scen.caption)}" tabindex="0"><table><caption class="sr">${esc(t.scen.caption)}</caption><thead><tr>${t.scen.cols.map((h, i) => `<th scope="col"${i === 1 || i > 2 ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
    d.scenarios.map(x => `<tr><th scope="row">${esc(t.scen.names[x.key])}</th><td class="n">${pct(x.probability * 100, lang, 0)}</td><td>${esc(t.scen.assumes[x.key])}</td><td class="n">${usd(x.value, lang, 1)}</td><td class="n">${pct((x.value / d.lastClose.value - 1) * 100, lang, 1, true)}</td></tr>`).join('') +
    `</tbody><tfoot><tr><th scope="row">${esc(t.scen.weighted)}</th><td class="n">100%</td><td></td><td class="n">${usd(d.weightedValue, lang, 1)}</td><td class="n">${pct(upside * 100, lang, 1, true)}</td></tr></tfoot></table></div>`;
  const updates = [...d.updates].sort((a, b) => b.date.localeCompare(a.date));
  return `<a class="skip" href="#post">${lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
<header class="w hd">
  <a class="me" href="${home}">${esc(t.home)}</a>
  <span class="ctl"><span class="lg" role="group" aria-label="${lang === 'es' ? 'Idioma' : 'Language'}">${['en', 'es'].map(l => `<a href="${post.slug}${l === 'es' ? '-es' : ''}.html" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''} aria-label="${l === 'es' ? 'Español' : 'English'}">${l.toUpperCase()}</a>`).join('')}</span><button type="button" class="theme" data-theme-btn aria-label="${lang === 'es' ? 'Cambiar tema claro u oscuro' : 'Toggle light / dark'}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/></svg></button></span>
</header>
<main id="post" class="w">
<article>
  <div class="top">
    <p class="k"><a href="${home}#writing">${esc(t.writing)}</a> · ${esc(t.kicker)} · <time datetime="${d.publishedDate}">${date(d.publishedDate, lang, 'long')}</time></p>
    <h1>${esc(t.title)}<span>${esc(t.titleAccent)}</span></h1>
    <p class="dek">${esc(t.dek)}</p>
    <p class="meta"><span class="tick">${d.exchange}: ${d.ticker}</span><span>${esc(t.sector)}</span><span>${esc(t.analysis)}: ${date(d.analysisDate, lang, 'long')}</span></p>
    <p class="rate"><span class="pill">${esc(t.rating)}</span><span>${esc(t.conviction)}</span><span>${esc(t.horizon)}</span></p>
  </div>
  <dl class="metrics">
    <div><dt>${esc(t.m.fair)}</dt><dd><span class="big">${usd(d.fairValue, lang, 1)}</span><span class="s">${esc(t.m.weighted)} ${usd(d.weightedValue, lang, 1)}</span></dd></div>
    <div><dt>${esc(t.m.last)} · ${date(d.lastClose.date, lang)}</dt><dd><span class="big">${usd(d.lastClose.value, lang)}</span></dd></div>
    <div><dt>${esc(t.m.upside)}</dt><dd><span class="big up">${pct(upside * 100, lang, 1, true)}</span><span class="s">${esc(t.m.upsideNote)}</span></dd></div>
  </dl>
  <p class="acts"><a class="btn" href="${post.slug}/${d.links.research}" download>${esc(t.pdf)} ↓</a>${d.links.substack ? `<a class="btn2" href="${esc(d.links.substack)}" target="_blank" rel="noopener">${esc(t.substack)} ↗</a>` : ''}</p>
  <div class="prose">
    <p class="note">${esc(t.box)}</p>
    ${t.sections.map(section).join('')}
    <aside class="watch" aria-labelledby="watch-h"><h2 id="watch-h">${esc(t.watch.h)}</h2><dl><dt>${esc(t.watch.risk)}</dt><dd>${esc(t.watch.riskV)}</dd><dt>${esc(t.watch.kpi)}</dt><dd>${esc(t.watch.kpiV)}</dd></dl></aside>
    ${d.links.substack ? `<section class="sub"><h2>${esc(t.subscribe.h)}</h2><a class="btn" href="${esc(d.links.substack)}" target="_blank" rel="noopener">${esc(t.subscribe.cta)} ↗</a></section>` : ''}
    <section class="updates"><h2>${esc(t.updates.h)}</h2>${updates.length ? `<ul>${updates.map(u => `<li><time class="k" datetime="${u.date}">${date(u.date, lang)}</time><b>${esc(u[lang].title)}</b><p>${esc(u[lang].text)}</p></li>`).join('')}</ul>` : `<p class="s">${esc(t.updates.none)}</p>`}</section>
    <p class="disc">${esc(t.disclaimer)}</p>
    <p class="back"><a href="${home}">← ${esc(t.back)}</a></p>
  </div>
</article>
</main>
<footer class="w k"><span>© 2026 Rocío Jacob</span><span lang="${other}"><a href="${post.slug}${other === 'es' ? '-es' : ''}.html" hreflang="${other}">${other === 'es' ? 'Leer en español' : 'Read in English'}</a></span></footer>`;
}

function head(post, lang, origin) {
  const t = post[lang], d = post.data;
  const url = origin + postPath(post, lang), image = `${origin}blog/${post.slug}/og-${lang}.png`;
  const modified = [...d.updates.map(u => u.date), d.publishedDate].sort().pop();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: t.seo.title, description: t.seo.description,
    datePublished: d.publishedDate, dateModified: modified, image, inLanguage: lang, mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': origin + '#person', name: 'Rocío Jacob', url: origin },
    about: { '@type': 'Corporation', name: d.company, tickerSymbol: `${d.exchange}: ${d.ticker}` } };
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

export function buildBlog(dir, origin) {
  const tpl = readFileSync(new URL('site-post.html', dir), 'utf8');
  mkdirSync(new URL('../blog/', dir), { recursive: true });
  for (const post of POSTS) for (const lang of ['en', 'es']) {
    const html = tpl.replace('<html lang="en">', `<html lang="${lang}">`)
      .replace('<!--HEAD-->', () => head(post, lang, origin))
      .replace('<!--BODY-->', () => body(post, lang, origin));
    writeFileSync(new URL('../' + postPath(post, lang), dir), html);
    console.log(postPath(post, lang), (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
  }
  return POSTS.flatMap(post => ['en', 'es'].map(lang => postPath(post, lang)));
}
