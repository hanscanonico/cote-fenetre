// Longitude and latitude to Lambert-93, the metres of French maps, and back.
const a = 6378137, f = 1 / 298.257222101, e = Math.sqrt(2 * f - f * f), r = Math.PI / 180, m = p => Math.cos(p) / Math.sqrt(1 - (e * Math.sin(p)) ** 2), t = p => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2), n = (Math.log(m(44 * r)) - Math.log(m(49 * r))) / (Math.log(t(44 * r)) - Math.log(t(49 * r))), F = m(44 * r) / (n * t(44 * r) ** n), R0 = a * F * t(46.5 * r) ** n;
export function lambert(lon, lat) { const R = a * F * t(lat * r) ** n, g = n * (lon - 3) * r; return [700000 + R * Math.sin(g), 6600000 + R0 - R * Math.cos(g)]; }
export function degrees(x, y) { const X = x - 700000, Y = R0 - (y - 6600000), R = Math.hypot(X, Y), k = (R / (a * F)) ** (1 / n); let p = Math.PI / 2 - 2 * Math.atan(k); for (let i = 0; i < 6; i++) { const s = e * Math.sin(p); p = Math.PI / 2 - 2 * Math.atan(k * ((1 - s) / (1 + s)) ** (e / 2)); } return [3 + Math.atan2(X, Y) / n / r, p / r]; }
// the angle between the map's north and the true north there, in degrees
export const lean = lon => n * (lon - 3);
