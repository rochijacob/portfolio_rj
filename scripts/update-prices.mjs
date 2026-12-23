// Updates src/posts/prices.json with the latest completed daily close of every ticker in the blog.
// Source: Yahoo Finance's public chart endpoint (no key; unofficial, so failures leave the file untouched).
// Usage: node scripts/update-prices.mjs   (then node src/build.mjs). Run daily by .github/workflows/prices.yml.
import { readFileSync, writeFileSync } from 'node:fs';
import { POSTS, PRICES_FILE } from '../src/blog.mjs';

const prices = JSON.parse(readFileSync(PRICES_FILE, 'utf8'));
let changed = false, failed = 0;

for (const ticker of [...new Set(POSTS.map(p => p.data.ticker).filter(Boolean))]) {
  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=10d&interval=1d`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio price updater)' }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = (await res.json()).chart.result[0], meta = r.meta, closes = r.indicators.quote[0].close;
    const tz = meta.exchangeTimezoneName || 'America/New_York';
    const day = ts => new Date(ts * 1000).toLocaleDateString('en-CA', { timeZone: tz }); // YYYY-MM-DD in the exchange's zone
    // Only completed sessions: drop today's bar while the market is still open.
    const open = meta.currentTradingPeriod?.regular, now = Date.now() / 1000;
    const bars = r.timestamp.map((t, i) => ({ date: day(t), value: closes[i] }))
      .filter(b => b.value != null && !(open && now < open.end && b.date === day(open.start)));
    // Yahoo often leaves the latest daily bar empty and reports that close in meta once the session ends.
    if (open && meta.regularMarketPrice != null && meta.regularMarketTime >= open.end) {
      const d = day(open.start), i = bars.findIndex(b => b.date === d);
      if (i >= 0) bars[i].value = meta.regularMarketPrice; else bars.push({ date: d, value: meta.regularMarketPrice });
      bars.sort((a, b) => a.date.localeCompare(b.date));
    }
    const last = bars.at(-1);
    if (!last) throw new Error('no completed close');
    const next = { value: Math.round(last.value * 100) / 100, date: last.date };
    const prev = prices[ticker];
    if (prev && prev.date > next.date) { console.log(ticker, 'kept', prev, '(newer than source)'); continue; }
    if (!prev || prev.value !== next.value || prev.date !== next.date) { prices[ticker] = next; changed = true; }
    console.log(ticker, next);
  } catch (error) {
    failed++;
    console.error(ticker, 'not updated:', error.message);
  }
}

if (changed) writeFileSync(PRICES_FILE, JSON.stringify(prices, null, 2) + '\n');
console.log(changed ? 'prices.json updated' : 'no change');
if (failed && !changed) process.exitCode = 0; // a bad day at the source never breaks the site
