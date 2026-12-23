// Link previews for blog posts (1200 x 630), in the site's look: dotted paper, serif headline, mono labels.
// Usage: node scripts/render-post-og.js   → blog/<slug>/og-en.png and og-es.png
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.join(__dirname, '..');
// Facts shown on the card, per post. Same numbers as the post data.
const cards = {
  '800-mails': {
    en: { kicker: 'Article · December 2026' },
    es: { kicker: 'Artículo · Diciembre 2026' }
  },
  uber: {
    en: { kicker: 'NYSE: UBER · Equity research · December 2026', stats: [['US$89', 'Fair value'], ['US$82', 'Weighted value'], ['US$60.55', 'Price (Dec 10)'], ['3% a year', 'Implied growth']] },
    es: { kicker: 'NYSE: UBER · Análisis de acciones · Diciembre 2026', stats: [['US$89', 'Valor justo'], ['US$82', 'Valor ponderado'], ['US$60,55', 'Precio (10 dic)'], ['3% anual', 'Crecimiento implícito']] }
  },
  vista: {
    en: { kicker: 'NYSE: VIST · Equity research · December 2026', stats: [['US$49.2', 'Fair value'], ['US$44.4', 'Weighted value'], ['US$51.16', 'Price (Dec 16)'], ['US$72', 'Implied Brent']] },
    es: { kicker: 'NYSE: VIST · Análisis de acciones · Diciembre 2026', stats: [['US$49,2', 'Valor justo'], ['US$44,4', 'Valor ponderado'], ['US$51,16', 'Precio (16 dic)'], ['US$72', 'Brent implícito']] }
  }
};

(async () => {
  const { POSTS } = await import(pathToFileURL(path.join(root, 'src/blog.mjs')).href);
  const browser = await chromium.launch();
  try {
    for (const post of POSTS) for (const lang of ['en', 'es']) {
      const t = post[lang], c = cards[post.slug][lang];
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
      await page.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
        <style>
          *{box-sizing:border-box}html,body{width:1200px;height:630px;margin:0}
          body{background:#f4f6f7 radial-gradient(circle,rgba(0,48,73,.07) 1px,transparent 1.4px) 0 0/22px 22px;color:#003049;font-family:Geist,Arial,sans-serif}
          main{position:relative;height:100%;padding:64px 72px}
          .top{display:flex;justify-content:space-between;align-items:baseline}
          .name{font:600 22px/1 Geist,Arial,sans-serif}
          .k{font:400 15px/1 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#4a6676}
          h1{margin:74px 0 0;max-width:960px;font:400 90px/1.02 'Instrument Serif',Georgia,serif;letter-spacing:-.015em}
          h1 span{color:#5a8fb1;font-style:italic}
          dl{position:absolute;left:72px;right:72px;bottom:60px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin:0;border-top:1px solid rgba(0,48,73,.2);padding-top:22px}
          dd{margin:0;font:500 38px/1.1 Geist,Arial,sans-serif;letter-spacing:-.02em}
          dt{order:2;margin-top:8px;font:400 14px/1 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#4a6676}
          dl div{display:flex;flex-direction:column}
        </style></head><body><main>
        <div class="top"><span class="name">Rocío Jacob</span><span class="k">${c.kicker}</span></div>
        <h1>${t.title}<span>${t.titleAccent}</span></h1>
        ${c.stats ? `<dl>${c.stats.map(([v, k]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        </main></body></html>`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(root, 'blog', post.slug, `og-${lang}.png`) });
      await page.close();
      console.log(`blog/${post.slug}/og-${lang}.png`);
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
