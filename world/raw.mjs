// Raw blocks: the objects of one square of 8,192 m, as they come from the national files, small enough to keep.
// A value is a whole number, a word (kept once per file) or nothing. Coordinates are in decimetres from the block's south-west corner.
export const BLOCK = 8192;
const text = new TextEncoder(), untext = new TextDecoder();
export class Out { constructor(n = 256) { this.b = new Uint8Array(n); this.n = 0; } room(k) { if (this.n + k > this.b.length) { const b = new Uint8Array(Math.max(this.b.length * 2, this.n + k)); b.set(this.b.subarray(0, this.n)); this.b = b; } }
  u(v) { this.room(8); while (v >= 128) { this.b[this.n++] = v % 128 | 128; v = Math.floor(v / 128); } this.b[this.n++] = v; } z(v) { this.u(v < 0 ? -v * 2 - 1 : v * 2); } s(t) { const q = text.encode(t); this.u(q.length); this.room(q.length); this.b.set(q, this.n); this.n += q.length; } add(o) { const q = o.bytes(); this.room(q.length); this.b.set(q, this.n); this.n += q.length; } bytes() { return this.b.subarray(0, this.n); } }
export class In { constructor(b) { this.b = b; this.i = 0; } u() { let v = 0, m = 1, c; do { c = this.b[this.i++]; v += (c & 127) * m; m *= 128; } while (c & 128); return v; } z() { const v = this.u(); return v % 2 ? -(v + 1) / 2 : v / 2; } s() { const n = this.u(), t = untext.decode(this.b.subarray(this.i, this.i + n)); this.i += n; return t; } }

// what is kept of each table, in this order
export const LAYERS = {
  batiment: ['nature', 'usage_1', 'construction_legere', 'nombre_d_etages', 'hauteur*', 'altitude_minimale_sol*', 'altitude_maximale_toit*', 'materiaux_des_murs', 'materiaux_de_la_toiture', 'date_d_apparition@', 'nombre_de_logements'],
  zone_de_vegetation: ['nature'], haie: ['hauteur*', 'largeur*'],
  surface_hydrographique: ['nature', 'persistance', 'cpx_toponyme_de_plan_d_eau', 'cpx_toponyme_de_cours_d_eau', 'position_par_rapport_au_sol'],
  troncon_hydrographique: ['nature', 'persistance', 'position_par_rapport_au_sol', 'classe_de_largeur', 'cpx_toponyme_de_cours_d_eau', 'fictif'],
  troncon_de_route: ['nature', 'largeur_de_chaussee*', 'position_par_rapport_au_sol', 'importance', 'cpx_numero', 'nom_collaboratif_gauche', 'fictif'],
  construction_ponctuelle: ['nature', 'nature_detaillee', 'toponyme', 'hauteur*'], construction_lineaire: ['nature', 'nature_detaillee', 'toponyme'], construction_surfacique: ['nature', 'nature_detaillee', 'toponyme'],
  pylone: ['hauteur*'], ligne_electrique: ['voltage'], reservoir: ['nature', 'hauteur*', 'altitude_minimale_sol*'], cimetiere: ['toponyme'], terrain_de_sport: ['nature', 'nature_detaillee'],
  zone_d_habitation: ['nature', 'toponyme', 'importance'], detail_orographique: ['nature', 'toponyme', 'importance'], plan_d_eau: ['nature', 'toponyme', 'altitude_moyenne*'], zone_d_activite_ou_d_interet: ['categorie', 'nature', 'nature_detaillee', 'toponyme', 'importance'],
  equipement_de_transport: ['nature', 'nature_detaillee', 'toponyme'], piste_d_aerodrome: ['nature'], poste_de_transformation: ['toponyme'], transport_par_cable: ['nature', 'toponyme'], troncon_de_voie_ferree: ['nature', 'position_par_rapport_au_sol', 'electrifie', 'nombre_de_voies', 'etat_de_l_objet'],
  commune: ['nom_officiel', 'code_insee'], detail_hydrographique: ['nature', 'toponyme'], zone_d_estran: ['nature'], limite_terre_mer: ['type_de_limite'], lieu_dit_non_habite: ['nature', 'toponyme'],
  parcelle: ['code_cultu', 'surf_parc*', 'bio'], foret: ['tfv', 'essence']
};
export const NAMES = Object.keys(LAYERS);

// one record: layer, number, values, geometry. shape: { t: 1 point | 2 lines | 3 polygons, z: has heights, g: [[ring, …], …] }
export function record(out, word, layer, id, values, shape, ox, oy) {
  out.u(layer); out.u(id); for (const v of values) { if (v == null || v === '') out.u(0); else if (typeof v === 'number') out.u((v < 0 ? -v * 2 - 1 : v * 2) * 4 + 1); else out.u(word(v) * 4 + 2); }
  out.u(shape.t * 2 + (shape.z ? 1 : 0)); out.u(shape.g.length); for (const part of shape.g) { out.u(part.length); for (const r of part) { const S = shape.z ? 3 : 2, n = r.length / S; out.u(n); let px = 0, py = 0, pz = 0; for (let i = 0; i < n; i++) { const x = Math.round((r[i * S] - ox) * 10), y = Math.round((r[i * S + 1] - oy) * 10); out.z(x - px); out.z(y - py); px = x; py = y; if (shape.z) { const z = Math.round(r[i * S + 2] * 10); out.z(z - pz); pz = z; } } } }
}
const head = f => { if (f.s() !== 'RAW1') throw Error('not a raw block'); const words = [], n = f.u(); for (let i = 0; i < n; i++) words.push(f.s()); return words; };
const one = (f, words) => { const layer = f.u(), id = f.u(), k = LAYERS[NAMES[layer]].length, values = []; for (let i = 0; i < k; i++) { const v = f.u(), t = v % 4, q = (v - t) / 4; values.push(t === 0 ? null : t === 1 ? (q % 2 ? -(q + 1) / 2 : q / 2) : words[q]); }
  const h = f.u(), t = h >> 1, z = h & 1, g = []; for (let a = f.u(); a > 0; a--) { const part = []; for (let b = f.u(); b > 0; b--) { const m = f.u(), S = z ? 3 : 2, r = new Float64Array(m * S); let x = 0, y = 0, w = 0; for (let i = 0; i < m; i++) { x += f.z(); y += f.z(); r[i * S] = x / 10; r[i * S + 1] = y / 10; if (z) { w += f.z(); r[i * S + 2] = w / 10; } } part.push(r); } g.push(part); } return { layer: NAMES[layer], id, v: values, t, z, g }; };
export function* records(bytes) { const f = new In(bytes), words = head(f); while (f.i < bytes.length) yield one(f, words); }
// the same walk without keeping anything: each(layer, number, where it begins, its box in decimetres). What comes back reads one record, from where it begins
export function skim(bytes, each) { const f = new In(bytes), words = head(f), b = bytes, end = bytes.length, wide = NAMES.map(n => LAYERS[n].length); let i = f.i; const u = () => { let c = b[i++]; if (c < 128) return c; let v = c & 127, m = 128; do { c = b[i++]; v += (c & 127) * m; m *= 128; } while (c & 128); return v; }, z = () => { const v = u(); return v % 2 ? -(v + 1) / 2 : v / 2; };
  while (i < end) { const from = i, layer = u(), id = u(); for (let k = wide[layer]; k > 0; k--) while (b[i++] & 128); const high = u() & 1; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let p = u(); p > 0; p--) for (let r = u(); r > 0; r--) { let x = 0, y = 0; for (let m = u(); m > 0; m--) { x += z(); y += z(); if (high) while (b[i++] & 128); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } } each(layer, id, from, x0, y0, x1, y1); }
  return at => { f.i = at; return one(f, words); }; }
