// Heights along a line. The survey says -1000 where it has none, and sometimes gives the hill, the road above or the river below.
export const NONE = -90, LOST = -1000;
// Of all the heights, the longest run that the line could climb is kept, the others are lost. ss: metres along the line; grade: steepest slope at a point
export function climb(ss, zs, grade) {
  const L = []; for (let i = 0; i < zs.length; i++) if (zs[i] >= NONE) L.push(i); const m = L.length, best = new Float64Array(m), top = new Float64Array(m), prev = new Int32Array(m).fill(-1); let end = -1;
  for (let a = 0; a < m; a++) { const i = L[a], w = Math.min(60, (ss[Math.min(ss.length - 1, i + 1)] - ss[Math.max(0, i - 1)]) / 2) + .01, g = grade(i); best[a] = w; for (let b = a - 1; b >= 0 && a - b < 4000 && top[b] + w > best[a]; b--) if (best[b] + w > best[a] && Math.abs(zs[i] - zs[L[b]]) <= .8 + g * (ss[i] - ss[L[b]])) { best[a] = best[b] + w; prev[a] = b; } top[a] = Math.max(best[a], a ? top[a - 1] : 0); if (end < 0 || best[a] > best[end]) end = a; }
  const keep = new Uint8Array(zs.length); for (let a = end; a >= 0; a = prev[a]) keep[L[a]] = 1; for (const i of L) if (!keep[i]) zs[i] = LOST; return zs; }
// Unknown heights lie on the straight line between the known ones around them. False when nothing is known
export function bridge(ss, zs) { const n = zs.length; let some = false; for (let i = 0; i < n; i++) { if (zs[i] >= NONE) { some = true; continue; } let j = i; while (j < n && zs[j] < NONE) j++; const p = i ? zs[i - 1] : j < n ? zs[j] : 0, q = j < n ? zs[j] : p, a = i ? ss[i - 1] : 0, b = j < n ? ss[j] : ss[n - 1]; for (let k = i; k < j; k++) zs[k] = p + (q - p) * (ss[k] - a) / (b - a || 1); i = j - 1; } return some; }
