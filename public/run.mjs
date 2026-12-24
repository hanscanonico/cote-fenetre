// How a train runs between two stops: it speeds up, keeps to a share of each limit, and brakes, so as to arrive on time.
export const STEP = 25;
// v: limits in km/h every 25 m; time: seconds from start to stop; top: the train's own limit. Gives the second at which each point is passed, and the speed there
export function plan(v, time, top = 160, up = .45, down = .5) { const n = v.length, lim = new Float32Array(n), s = new Float32Array(n), t = new Float32Array(n); // a limit counts for the whole length of the train
  for (let i = 0; i < n; i++) { let m = Math.min(top, v[i]); for (let j = 1; j <= 6 && i - j >= 0; j++) m = Math.min(m, v[i - j]); lim[i] = m / 3.6; }
  const run = f => { for (let i = 0, q = 0; i < n; i++) { const m = lim[i] * f; q = i ? Math.min(m, Math.sqrt(q * q + 2 * up * STEP * Math.max(.25, 1 - q / 110))) : 0; s[i] = q; } let q = 0; for (let i = n - 1; i >= 0; i--) { q = i === n - 1 ? 0 : Math.min(s[i], Math.sqrt(q * q + 2 * down * STEP)); s[i] = q; } let w = 0; t[0] = 0; for (let i = 1; i < n; i++) { w += STEP / Math.max(.8, (s[i] + s[i - 1]) / 2); t[i] = w; } return w; };
  let lo = .25, hi = 1.12, w = run(hi); if (w < time) { for (let k = 0; k < 18; k++) { const f = (lo + hi) / 2; if (run(f) > time) lo = f; else hi = f; } w = run(hi); } const k = time / (w || 1); for (let i = 0; i < n; i++) { t[i] *= k; s[i] /= k; } return { t, s, n, time }; }
// where it is after `sec` seconds, in steps of 25 m, and how fast it goes, in m/s
export function where(p, sec) { if (sec <= 0) return { at: 0, v: 0 }; if (sec >= p.time) return { at: p.n - 1, v: 0 }; let a = 0, b = p.n - 1; while (b - a > 1) { const m = a + b >> 1; if (p.t[m] <= sec) a = m; else b = m; } const T = p.t[b] - p.t[a] || 1e-6, u = (sec - p.t[a]) / T, va = p.s[a] * T / STEP, vb = p.s[b] * T / STEP, w = va + vb; // between two points the speed changes evenly
  const d = w > 0 ? (va * u + (vb - va) * u * u / 2) / (w / 2) : u; return { at: a + Math.min(1, Math.max(0, d)), v: p.s[a] + (p.s[b] - p.s[a]) * u }; }
// a smooth curve through the points of a route: value at `at`
export const along = (a, at) => { const n = a.length, i = Math.max(0, Math.min(n - 2, Math.floor(at))), f = at - i, p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(n - 1, i + 2)]; return p1 + .5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))); };
