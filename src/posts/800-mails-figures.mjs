// Drawings for the 800-mails article, in the site's line style. No measured data beyond what the text says
// (800 emails, two people, ten slots each); the calendar is an example and its caption says so.
// Each function gets { narrow, text } and the copy for one language, and returns { H, body }.
const r = v => Math.round(v * 10) / 10;
const wrap = (s, max) => s.split(' ').reduce((lines, w) => {
  const last = lines.at(-1);
  if (last && (last + ' ' + w).length <= max) lines[lines.length - 1] = last + ' ' + w; else lines.push(w);
  return lines;
}, []);
/* A box with its text centred on both axes. */
const box = (text, x, y, w, h, s, max, cls = 'bx', tcls = 'lab') => {
  const lines = wrap(s, max), lh = 17, y0 = y + h / 2 - (lines.length - 1) * lh / 2 + 4.5;
  return `<rect class="${cls}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="4"/>` + lines.map((l, i) => text(x + w / 2, y0 + i * lh, l, tcls, 'middle')).join('');
};
const right = (x, y, x2) => `<path class="arr" d="M${r(x)} ${r(y)}H${r(x2)}m-5 -4l5 4l-5 4"/>`;
const down = (x, y, y2) => `<path class="arr" d="M${r(x)} ${r(y)}V${r(y2)}m-4 -5l4 5l4 -5"/>`;

/* Exactly 800 envelopes (one pattern tile each) over two people at a desk. */
function pile({ narrow, text }, c) {
  const [cols, rows, px, py] = narrow ? [32, 25, 11.25, 9] : [50, 16, 13.6, 11];
  const ew = px - 3, eh = py - 3, gh = rows * py, id = narrow ? 'env-n' : 'env-w', W = cols * px;
  const floor = gh + 128, desk = floor - 44, cx = W / 2;
  const person = x => `<circle class="ink" cx="${x}" cy="${desk - 47}" r="9"/>` +
    `<path class="ink" d="M${x - 19} ${desk}v-15q0 -16 19 -16t19 16v15"/>` +
    `<path class="ink fill" d="M${x - 15} ${desk}v-20h30v20z"/><path class="ink" d="M${x - 20} ${desk}h40"/>`;
  return { H: floor + 12, body:
    `<defs><pattern id="${id}" width="${px}" height="${py}" patternUnits="userSpaceOnUse"><path class="env" d="M.5 .5h${ew}v${eh}h${-ew}zl${ew / 2} ${r(eh * .6)}l${ew / 2} ${-r(eh * .6)}"/></pattern></defs>` +
    `<rect width="${W}" height="${gh}" fill="url(#${id})"/>` +
    person(cx - 42) + person(cx + 42) +
    `<path class="ink" d="M${cx - 96} ${desk}h192M${cx - 84} ${desk}V${floor}M${cx + 84} ${desk}V${floor}"/><path class="base" d="M0 ${floor}H${W}"/>` +
    text(0, floor - 10, c.left, 'ax') + text(W, floor - 10, c.right, 'ax', 'end') };
}

/* Two routes to the same list: five manual steps per email, or the data that was already there. */
function route({ narrow, text }, c) {
  if (narrow) {
    const h = 38, g = 18;
    let y = 0, out = '';
    for (const [title, steps, cls, tcls] of [[c.before, c.beforeSteps, 'bx'], [c.after, c.afterSteps, 'bx-wash']]) {
      out += text(0, y + 12, title, 'lab strong'); y += 24;
      steps.forEach((s, i) => { out += box(text, 1, y, 358, h, s, 48, cls, tcls); y += h; if (i < steps.length - 1) { out += down(180, y + 2, y + g - 2); y += g; } });
      y += 36;
    }
    return { H: y - 32, body: out };
  }
  const w = 116, g = 24.5, h = 68, x = i => 1 + i * (w + g), y2 = 146;
  const row = (steps, y, cls) => steps.map((s, i) => box(text, x(i), y, w, h, s, 15, cls) + (i < steps.length - 1 ? right(x(i) + w + 4, y + h / 2, x(i + 1) - 4) : '')).join('');
  return { H: y2 + 24 + h + 2, body: text(0, 13, c.before, 'lab strong') + row(c.beforeSteps, 24, 'bx') + text(0, y2 + 13, c.after, 'lab strong') + row(c.afterSteps, y2 + 24, 'bx-wash') };
}

/* Example week, 5 days by 4 slots. Each examiner marks ten; four coincide. */
const A = ['11001', '11001', '10010', '01010'], B = ['00110', '01100', '10101', '11010'];
function week({ narrow, text }, c) {
  const cw = narrow ? 36 : 36, ch = 24, gap = 4, gw = 5 * cw + 4 * gap, gh = 4 * ch + 3 * gap;
  const on = (m, i, j) => m[i][j] === '1';
  const panel = (k, ox, oy) => c.days.map((d, j) => text(ox + j * (cw + gap) + cw / 2, oy - 8, d, 'ax', 'middle')).join('') +
    A.map((_, i) => c.days.map((_, j) => {
      const a = on(A, i, j), b = on(B, i, j), x = ox + j * (cw + gap), y = oy + i * (ch + gap);
      const cls = k === 0 ? (a ? 'c-on' : 'c-off') : k === 1 ? (b ? 'c-on' : 'c-off') : a && b ? 'c-both' : 'c-off';
      return `<rect class="${cls}" x="${x}" y="${y}" width="${cw}" height="${ch}" rx="3"/>` +
        (k === 1 && a ? `<rect class="c-hint" x="${x + 3}" y="${y + 3}" width="${cw - 6}" height="${ch - 6}" rx="2"/>` : '') +
        (k === 2 && a && b ? `<path class="tick" d="M${x + cw / 2 - 5} ${y + ch / 2}l4 4l7 -8"/>` : '');
    }).join('')).join('');
  if (narrow) {
    const step = gh + 74;
    return { H: step * 3 - 18, body: c.panels.map((p, k) => text(0, 13 + k * step, p, 'lab strong') + panel(k, 1, 46 + k * step) +
      wrap(c.notes[k], 17).map((l, i) => text(gw + 18, 58 + k * step + i * 17, l, 'ax2')).join('')).join('') };
  }
  const dx = (680 - gw) / 2;
  return { H: 46 + gh + 62, body: c.panels.map((p, k) => { const x = k * dx + (k ? 0 : 1) - (k === 2 ? 1 : 0); return text(x, 13, p, 'lab strong') + panel(k, x, 46) +
    wrap(c.notes[k], 30).map((l, i) => text(x, 46 + gh + 22 + i * 17, l, 'ax2')).join(''); }).join('') };
}

/* Who does what: the team's steps (solid) and the system's (tinted) take turns. */
function turns({ narrow, text }, c) {
  if (narrow) {
    const h = 58, g = 20, w = 286;
    return { H: 26 + c.steps.length * (h + g) - g + 2, body: text(1, 12, c.system, 'lab strong') + text(359, 12, c.team, 'lab strong', 'end') +
      c.steps.map((s, i) => { const team = i % 2, y = 26 + i * (h + g);
        return box(text, team ? 73 : 1, y, w, h, s, 36, team ? 'bx-ink' : 'bx-wash', team ? 'lab inv' : 'lab') + (i < c.steps.length - 1 ? down(180, y + h + 2, y + h + g - 2) : ''); }).join('') };
  }
  const w = 158, h = 88, step = 130, yT = 26, yS = 176;
  return { H: yS + h + 28, body: text(1, 13, c.team, 'lab strong') + text(1, yS + h + 24, c.system, 'lab strong') +
    c.steps.map((s, i) => { const team = i % 2, x = 1 + i * step, y = team ? yT : yS, next = x + step;
      // each hand-off drops from one lane to the other inside the columns' overlap
      const hop = i < c.steps.length - 1 ? (team ? down(next + 14, yT + h + 4, yS - 4) : `<path class="arr" d="M${next + 14} ${yS - 4}V${yT + h + 4}m-4 5l4 -5l4 5"/>`) : '';
      return box(text, x, y, w, h, s, 21, team ? 'bx-ink' : 'bx-wash', team ? 'lab inv' : 'lab') + hop; }).join('') };
}

export default { pile, route, week, turns };
