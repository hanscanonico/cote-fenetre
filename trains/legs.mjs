// Every way between two stops, found once and kept on disk.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'; import { gzipSync, gunzipSync } from 'node:zlib'; import { openLeg, packLeg } from '../public/leg.mjs'; import { lambert } from './lambert.mjs';
export const legName = (a, b, fast) => a + '-' + b + (fast ? 'f' : '');
export class Legs { constructor(dir, net = null, towns = null) { this.dir = dir; this.net = net; this.towns = towns; this.kept = new Map(); this.snaps = new Map(); mkdirSync(dir, { recursive: true }); }
  file(name) { return `${this.dir}/${name.slice(-3)}/${name}`; }
  bytes(name) { try { return readFileSync(this.file(name)); } catch { return null; } }
  has(name) { return existsSync(this.file(name)); }
  // null: no track between them that we know of
  get(name) { let l = this.kept.get(name); if (l !== undefined) { this.kept.delete(name); this.kept.set(name, l); return l; } const b = this.bytes(name); if (!b) return undefined; l = b.length ? openLeg(gunzipSync(b)) : null; this.kept.set(name, l); if (this.kept.size > 2500) this.kept.delete(this.kept.keys().next().value); return l; }
  find(A, B, fast) { const { net } = this, snap = s => { let q = this.snaps.get(s.id); if (!q) this.snaps.set(s.id, q = net.snap(...lambert(s.lon, s.lat))); return q; }, a = snap(A), b = snap(B); if (!a.length || !b.length) return null; const [x0, y0] = lambert(A.lon, A.lat), [x1, y1] = lambert(B.lon, B.lat), crow = Math.hypot(x1 - x0, y1 - y0), long = w => { let l = 0; for (const s of w.edges) l += net.LEN[s >> 1]; return l; }; let w = net.way(a, b, fast); if (!w || long(w) > crow * 2.2 + 3000) { const o = net.way(a, b, !fast); if (o && (!w || long(o) < long(w) * .7)) w = o; } if (!w) return null; const r = net.route(w); if (r.long < 30) return null; if (this.towns) this.towns.mark(r); return r; }
  make(A, B, fast) { const name = legName(A.id, B.id, fast), f = this.file(name), r = this.find(A, B, fast); mkdirSync(f.slice(0, f.lastIndexOf('/')), { recursive: true }); writeFileSync(f + '.new', r ? gzipSync(packLeg(r), { level: 9 }) : ''); renameSync(f + '.new', f); this.kept.delete(name); return r; } }
