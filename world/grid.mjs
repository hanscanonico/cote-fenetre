// The grid everything stands on: Lambert-93 metres. Level 0 tiles are 256 m wide; each level doubles.
export const BLOCK = 8192, CELLS = 64, DOTS = 256, LEVELS = 9, SIZE = k => 256 * 2 ** k, CELL = k => 4 * 2 ** k, DOT = k => 2 ** k;
export const REACH = [420, 1250, 2600, 5200, 10500]; // how far from a line each of the first levels is made, in metres
export const key = (i, j) => i + '_' + j;
// every tile of level k within r metres of a polyline sampled every so often
export function around(set, k, pts, r) { const S = SIZE(k); for (const [x, y] of pts) for (let j = Math.floor((y - r) / S); j <= Math.floor((y + r) / S); j++) for (let i = Math.floor((x - r) / S); i <= Math.floor((x + r) / S); i++) { const dx = Math.max(i * S - x, 0, x - (i + 1) * S), dy = Math.max(j * S - y, 0, y - (j + 1) * S); if (dx * dx + dy * dy <= r * r) set.add(i * 65536 + j); } }
// a block's file: a table of where each tile lies, then the tiles
export const SLOTS = 1625, THINGS = 'o', FAR = 'f'; const FIRST = [0, 1024, 1280, 1344, 1360, 1364];
export const slot = (k, i, j) => { if (k === THINGS) return 1365 + (j & 15) * 16 + (i & 15); if (k === FAR) return 1621 + (j & 1) * 2 + (i & 1); const n = 32 >> k; return FIRST[k] + (j & n - 1) * n + (i & n - 1); };
export const wide = k => k === THINGS ? 512 : k === FAR ? 4096 : SIZE(k);
