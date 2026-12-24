// The finest windows of the moment: for every train on the move, how much each side sees in the coming minutes.
import { BANDS, worth } from './views.mjs'; import { sun } from '../public/light.mjs'; import { degrees } from './lambert.mjs';
const AHEAD = 240;
// the share of daylight at a place: 1 by day, less at dusk, little at night
export const light = (x, y, t) => { const e = sun(t, ...degrees(x, y)).elev; return e > 2 ? 1 : e < -9 ? .35 : .35 + .65 * (e + 9) / 11; };
// [score, side (1 right, -1 left), what is seen] of a train at a place of its way; v: what is seen all along that way
export function ahead(p, v, seconds = AHEAD) { if (!v || p.stopped) return null; const from = Math.floor(p.at / 4), n = Math.max(3, Math.round(p.v * seconds / 100)), to = Math.min(v.m, from + n); if (to - from < 3) return null; let best = null; for (const s of [0, 1]) { let sum = 0; const kinds = new Uint16Array(BANDS.length); for (let i = from; i < to; i++) sum += v.w[s][i]; let m = 0; for (const [k, b] of v.b[s]) { const a = Math.max(from, m), e = Math.min(to, m + k); if (e > a) kinds[b] += e - a; m += k; if (m >= to) break; } const score = sum / (to - from); if (!best || score > best[0]) { let top = 0; const heavy = [0, 3, 2, 1.6, .6, .4, 1.3, .8, .7, 1.2, 2, 1.3]; for (let b = 1; b < kinds.length; b++) if (kinds[b] * heavy[b] > (top ? kinds[top] * heavy[top] : 0)) top = b; best = [score, s ? 1 : -1, BANDS[top]]; } } if (best[0] < 9 || best[2] === 'shut') return null;
  // a train about to stop, or one that has just a little way to go, shows less of it
  return [best[0] * Math.min(1, (to - from) / n + .35), best[1], best[2]]; }
export { worth };
