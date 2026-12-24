// Poster capitals, drawn from strokes of one thickness that stretch or close up so that any name fills the line.
// A letter is drawn in a box w wide and 1 high, y upwards; `p` collects filled shapes, `s` the strokes.
const f = v => Math.round(v * 1000) / 10; // in hundredths of the height
class Pen { constructor(t) { this.t = t; this.p = ''; this.s = ''; this.x = 0; }
  bar(a, b, c, d) { this.poly(a, b, c, b, c, d, a, d); } // from (a, b) to (c, d)
  // every shape turns the same way, so that overlaps add up instead of cancelling
  poly(...q) { const P = Array.from({ length: q.length / 2 }, (_, i) => [q[i * 2], q[i * 2 + 1]]); let s = 0; P.forEach(([x, y], i) => { const [u, v] = P[(i + 1) % P.length]; s += x * v - u * y; }); if (s < 0) P.reverse(); this.p += 'M' + P.map(([x, y]) => `${f(this.x + x)} ${f(-y)}`).join('L') + 'Z'; }
  // a slanted stroke cut level at both ends: from the foot (a, y0) to the head (b, y1); `h` says which corner the numbers name: 0 left, 1 right
  slant(a, y0, b, y1, h = 0, t = this.t) { const g = wideOf(t, b - a, y1 - y0) * (h ? -1 : 1); this.poly(a, y0, a + g, y0, b + g, y1, b, y1); return Math.abs(g); }
  line(d) { this.s += d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${f(this.x + +a)} ${f(-b)}`); } }
const wideOf = (t, dx, dy) => t * Math.hypot(dx, dy) / Math.abs(dy);
const n = v => +v.toFixed(4); // the arcs' radii are lengths, not places: they are scaled apart
const arc = (rx, ry, sweep, x, y) => `A${f(rx)},${f(ry)},0,0,${sweep},${n(x)} ${n(y)}`;
// a ring as wide as asked: round when it can be, else with straight sides
const ring = (o, a, b, c, d) => { const h = o.t / 2, x0 = a + h, x1 = c - h, y0 = b + h, y1 = d - h, r = Math.min((x1 - x0) / 2, (y1 - y0) / 2); o.line(`M${n(x0 + r)} ${n(y1)}L${n(x1 - r)} ${n(y1)}${arc(r, r, 1, x1, y1 - r)}L${n(x1)} ${n(y0 + r)}${arc(r, r, 1, x1 - r, y0)}L${n(x0 + r)} ${n(y0)}${arc(r, r, 1, x0, y0 + r)}L${n(x0)} ${n(y1 - r)}${arc(r, r, 1, x0 + r, y1)}Z`); };
// a bowl hanging on a stem at the left
const bowl = (o, a, b, c, d) => { const h = o.t / 2, x1 = c - h, y0 = b + h, y1 = d - h, r = Math.min(x1 - a, (y1 - y0) / 2); o.line(`M${n(a)} ${n(y1)}L${n(x1 - r)} ${n(y1)}${arc(r, r, 1, x1, y1 - r)}L${n(x1)} ${n(y0 + r)}${arc(r, r, 1, x1 - r, y0)}L${n(a)} ${n(y0)}`); };
// the open end of a C: down the side as far as y, or part of the way round the corner when the corner is a wide one
const lip = (w, h, r, y, foot = false) => { const top = foot ? 1 - y : y, c = 1 - h - r, X = w - h - r, k = foot ? v => 1 - v : v => v, straight = top <= c, s = straight ? 0 : Math.min(.86, (top - c) / r), ex = X + r * Math.sqrt(1 - s * s), ey = c + r * s; return foot ? `L${n(X)} ${n(k(1 - h))}${arc(r, r, 0, ex, k(ey))}${straight ? `L${n(w - h)} ${n(k(top))}` : ''}` : `${straight ? `M${n(w - h)} ${n(top)}L${n(w - h)} ${n(c)}` : `M${n(ex)} ${n(ey)}`}${arc(r, r, 0, X, 1 - h)}`; };
const WAIST = .56; // where the middle bars sit
const G = {
  A: [.74, (o, w, t) => { const g = wideOf(t, w / 2, 1) * .98, m = w / 2, k = .2; o.poly(0, 0, g, 0, m + g * .06, 1 - .02, m, 1, m - g / 2, 1); o.slant(0, 0, m - g / 2, 1); o.slant(w, 0, m + g / 2, 1, 1); const x = y => y * (m - g / 2); o.bar(x(k + t) + g * .5, k, w - x(k + t) - g * .5, k + t * .92); }],
  B: [.6, (o, w, t) => { o.bar(0, 0, t, 1); bowl(o, t / 2, 0, w, WAIST + t / 2); bowl(o, t / 2, WAIST - t / 2, w * .94, 1); }],
  C: [.74, (o, w, t) => { const h = t / 2, r = Math.min((w - t) / 2, (1 - t) / 2); o.line(`${lip(w, h, r, .705)}L${n(h + r)} ${n(1 - h)}${arc(r, r, 0, h, 1 - h - r)}L${n(h)} ${n(h + r)}${arc(r, r, 0, h + r, h)}${lip(w, h, r, .295, true)}`); }],
  D: [.68, (o, w, t) => { o.bar(0, 0, t, 1); bowl(o, t / 2, 0, w, 1); }],
  E: [.5, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(t / 2, 0, w, t); o.bar(t / 2, 1 - t, w, 1); o.bar(t / 2, WAIST - t / 2, w * .88, WAIST + t / 2); }],
  F: [.48, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(t / 2, 1 - t, w, 1); o.bar(t / 2, WAIST - t / 2, w * .88, WAIST + t / 2); }],
  G: [.76, (o, w, t) => { const h = t / 2, r = Math.min((w - t) / 2, (1 - t) / 2); o.line(`${lip(w, h, r, .72)}L${n(h + r)} ${n(1 - h)}${arc(r, r, 0, h, 1 - h - r)}L${n(h)} ${n(h + r)}${arc(r, r, 0, h + r, h)}L${n(w - h - r)} ${n(h)}${arc(r, r, 0, w - h, h + r)}L${n(w - h)} ${n(Math.max(h + r, .5))}`); o.bar(w * .54, .5 - t * .5, w, .5 + t * .42); }],
  H: [.66, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(w - t, 0, w, 1); o.bar(t / 2, WAIST - t / 2, w - t / 2, WAIST + t / 2); }],
  I: [0, (o, w, t) => o.bar(0, 0, t, 1)],
  J: [.42, (o, w, t) => { const h = t / 2, r = Math.min(w - t, .5 - h); o.line(`M${n(w - h)} 1L${n(w - h)} ${n(h + r)}${arc(r, r, 1, w - h - r, h)}L0 ${n(h)}`); }],
  K: [.64, (o, w, t) => { o.bar(0, 0, t, 1); const y = .40, g = wideOf(t, w - t, 1 - y); o.poly(t * .9, y - t * .1, t * .9, y + t * 1.1, w - g, 1, w, 1); const a = t + (w - t) * .30, b = y + (1 - y) * .30; o.poly(a - t * .1, b + t * .1, a + t * .95, b + t * 1.15, w, 0, w - wideOf(t, w - a, b) * .98, 0); }],
  L: [.46, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(t / 2, 0, w, t); }],
  M: [.84, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(w - t, 0, w, 1); const y = .22, m = w / 2, g = wideOf(t, m - t / 2, 1 - y); o.poly(0, 1, g, 1, m + g * .5, y, m - g * .5, y); o.poly(w, 1, w - g, 1, m - g * .5, y, m + g * .5, y); }],
  N: [.68, (o, w, t) => { o.bar(0, 0, t, 1); o.bar(w - t, 0, w, 1); const g = wideOf(t, w - t, 1); o.poly(0, 1, g, 1, w, 0, w - g, 0); }],
  O: [.8, (o, w, t) => ring(o, 0, 0, w, 1)],
  P: [.58, (o, w, t) => { o.bar(0, 0, t, 1); bowl(o, t / 2, .40, w, 1); }],
  Q: [.8, (o, w, t) => { ring(o, 0, 0, w, 1); const x = w * .56; o.poly(x, .30, x + t * 1.2, .30, w + t * .1, -.06, w - t * 1.1, -.06); }],
  R: [.62, (o, w, t) => { o.bar(0, 0, t, 1); bowl(o, t / 2, .42, w * .97, 1); const a = w * .40; o.slant(w + t * .06, 0, a + t * 1.1, .45, 1); }],
  S: [.58, (o, w, t) => { const h = t / 2, m = WAIST - .015, a = (1 - h - m) / 2, b = (m - h) / 2, r = Math.min(a, (w - t) / 2), q = Math.min(b, (w - t) / 2), x = w - h; o.line(`M${n(x - .01)} ${n(1 - h - a * .92)}${arc(r, a * .92, 0, x - r, 1 - h)}L${n(h + r)} ${n(1 - h)}${arc(r, a, 0, h, m + a)}${arc(r, a, 0, h + r, m)}L${n(x - q)} ${n(m)}${arc(q, b, 1, x, m - b)}${arc(q, b, 1, x - q, h)}L${n(h + q)} ${n(h)}${arc(q, b * .92, 1, h, h + b * .92)}`); }],
  T: [.6, (o, w, t) => { o.bar(w / 2 - t / 2, 0, w / 2 + t / 2, 1); o.bar(0, 1 - t, w, 1); }],
  U: [.66, (o, w, t) => { const h = t / 2, r = Math.min((w - t) / 2, .5 - h); o.line(`M${n(h)} 1L${n(h)} ${n(h + r)}${arc(r, r, 0, h + r, h)}L${n(w - h - r)} ${n(h)}${arc(r, r, 0, w - h, h + r)}L${n(w - h)} 1`); }],
  V: [.72, (o, w, t) => { const g = wideOf(t, w / 2, 1), m = w / 2; o.poly(0, 1, g, 1, m + g / 2, 0, m - g / 2, 0); o.poly(w, 1, w - g, 1, m - g / 2, 0, m + g / 2, 0); }],
  W: [1.04, (o, w, t) => { const q = w / 4, g = wideOf(t, q, 1), y = 1; o.poly(0, 1, g, 1, q + g / 2, 0, q - g / 2, 0); o.poly(2 * q - g / 2, y, 2 * q + g / 2, y, q + g / 2, 0, q - g / 2, 0); o.poly(2 * q - g / 2, y, 2 * q + g / 2, y, 3 * q + g / 2, 0, 3 * q - g / 2, 0); o.poly(w, 1, w - g, 1, 3 * q - g / 2, 0, 3 * q + g / 2, 0); }],
  X: [.7, (o, w, t) => { const g = wideOf(t, w - t, 1); o.poly(0, 0, g, 0, w * .98, 1, w * .98 - g, 1); o.poly(w, 0, w - g, 0, w * .02, 1, w * .02 + g, 1); }],
  Y: [.68, (o, w, t) => { const y = .42, m = w / 2, g = wideOf(t, m - t / 2, 1 - y); o.bar(m - t / 2, 0, m + t / 2, y + .02); o.poly(0, 1, g, 1, m + t / 2, y, m - t / 2, y); o.poly(w, 1, w - g, 1, m - t / 2, y, m + t / 2, y); }],
  Z: [.6, (o, w, t) => { o.bar(0, 0, w, t); o.bar(0, 1 - t, w, 1); const g = wideOf(t, w - t, 1 - t); o.poly(0, t * .9, g * .95, t * .9, w, 1 - t * .9, w - g * .95, 1 - t * .9); }],
  '-': [.3, (o, w, t) => o.bar(0, WAIST - t * .95 - .02, w, WAIST - t * .05 - .02)], '\'': [.0, (o, w, t) => o.poly(t * .15, 1, t * 1.05, 1, t * .75, .68, t * .1, .68)], ' ': [.24, () => { }], '.': [0, (o, w, t) => o.bar(0, 0, t, t)],
};
for (let i = 0; i < 10; i++) G[i] = [.6, (o, w, t) => ring(o, 0, 0, w, 1)]; // no commune has a figure in its name
const MARKS = { '\u0301': (o, m, t) => o.poly(m - t * .55, 1.08, m + t * .25, 1.08, m + t * 1.15, 1.30, m + t * .05, 1.30), '\u0300': (o, m, t) => o.poly(m + t * .55, 1.08, m - t * .25, 1.08, m - t * 1.15, 1.30, m - t * .05, 1.30), '\u0302': (o, m, t) => o.poly(m - t * 1.25, 1.08, m - t * .45, 1.08, m, 1.18, m + t * .45, 1.08, m + t * 1.25, 1.08, m + t * .42, 1.30, m - t * .42, 1.30), '\u0308': (o, m, t) => { o.bar(m - t * 1.1, 1.10, m - t * .25, 1.10 + t * .85); o.bar(m + t * .25, 1.10, m + t * 1.1, 1.10 + t * .85); }, '\u0327': (o, m, t) => o.poly(m - t * .1, .02, m + t * .45, .02, m + t * .35, -.07, m + t * .75, -.12, m + t * .55, -.24, m - t * .6, -.24, m - t * .5, -.17, m + t * .05, -.16, m - t * .3, -.07), '\u0303': (o, m, t) => o.bar(m - t, 1.12, m + t, 1.12 + t * .6) };
const spell = s => s.replace(/Œ/gi, 'Œ').replace(/Æ/gi, 'Æ').replace(/[’`]/g, '\'').toUpperCase().replace(/Œ/g, 'O\u200dE').replace(/Æ/g, 'A\u200dE').normalize('NFD');
// one line of lettering: `room` is the width to fill, in heights
export function letters(text, room = 8, { t = .185, gap = .17, most = 2.1, least = .5 } = {}) { const L = []; for (const c of spell(text)) { if (c === '\u200d') { if (L.length) L.at(-1).tie = true; } else if (MARKS[c]) { if (L.length) L.at(-1).mark = MARKS[c]; } else if (G[c]) L.push({ c, g: G[c] }); } if (!L.length) return { p: '', s: '', w: 0, t }; const size = (k, q) => { const T = t * Math.min(1.12, Math.max(.74, k ** .4)); let w = 0; L.forEach((l, i) => { w += (l.g[0] ? Math.max(T * 1.9, l.g[0] * k) : l.c === ' ' ? 0 : T) + (i < L.length - 1 ? (l.tie ? -T : q * Math.min(1.25, Math.max(.62, Math.sqrt(k)))) : 0); }); return w; };
  let lo = least, hi = most; if (size(hi, gap) > room) { for (let i = 0; i < 24; i++) { const k = (lo + hi) / 2; if (size(k, gap) > room) hi = k; else lo = k; } hi = lo; } const k = hi, T = t * Math.min(1.12, Math.max(.74, k ** .4)); let q = gap; if (size(k, gap) < room && L.length > 1) q = Math.min(gap * 4.2, gap + (room - size(k, gap)) / (L.length - 1) / Math.min(1.25, Math.sqrt(k))); const o = new Pen(T), g0 = q * Math.min(1.25, Math.max(.62, Math.sqrt(k)));
  L.forEach((l, i) => { const w = l.g[0] ? Math.max(T * 1.9, l.g[0] * k) : T; l.g[1](o, w, T); if (l.mark) l.mark(o, w / 2, T); const nx = L[i + 1], open = /[LTFPVWYA]/.test(l.c) && nx && /[TVWYAJ]/.test(nx.c) && l.c !== nx.c ? .5 : 1; o.x += w + (l.tie ? -T : i < L.length - 1 ? g0 * open : 0); }); return { p: o.p, s: o.s, w: o.x, t: T, k, up: L.some(l => l.mark && l.mark !== MARKS['\u0327']) }; }
// a long name takes two lines, broken where it breathes
export function split(name, most = 17) { if (name.length <= most) return [name]; const cuts = [...name.matchAll(/[- ]/g)].map(m => m.index); if (!cuts.length) return [name]; const c = cuts.sort((a, b) => Math.abs(a - name.length / 2) - Math.abs(b - name.length / 2))[0]; return [name.slice(0, c + (name[c] === '-' ? 1 : 0)), name.slice(c + 1)]; }
// the name as a drawing: `wide` and `high` are the room in pixels
export const sign = (name, wide, high) => layout(name, wide, high).map(l => `<g transform="translate(0 ${l.y.toFixed(1)}) scale(${l.k.toFixed(4)})"><path d="${l.p}"/><path d="${l.s}" fill="none" stroke="currentColor" stroke-width="${l.t}"/></g>`).join('');
export function layout(name, wide, high) { const lines = split(name, wide / high > 7 ? 24 : 15), two = lines.length > 1, H = two ? high * .42 : high * .76, out = []; let y = two ? high * .5 : high * .97; for (const l of lines) { let h = H, g = letters(l, wide / h); if (g.w * h > wide * 1.002) { h = wide / g.w; } out.push({ y, k: h / 100, p: g.p, s: g.s, t: f(g.t) }); y += high * .5; } return out; }
