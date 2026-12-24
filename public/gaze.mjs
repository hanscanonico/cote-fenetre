// Looking up. Where a summit, a cliff or a great bridge towers over the line, a passenger bends towards the glass. Here the lens widens and the horizon sinks, slowly, until the top is in the picture; then both come back.
const RAD = Math.PI / 180, REST = -.26, LOW = -.66, WIDER = 20, HEAD = .72; // the horizon at rest and at its lowest (-1 is the foot of the picture, 1 its top), degrees more at most, and how high the skyline may stand

/** the lens and the horizon for a skyline as steep as `rise` (its height over its distance ahead), in a picture `aspect` times as wide as it is high */
export function frame(rise, fov, aspect) {
  const at = k => { const f = fov + WIDER * k, s = REST + (LOW - REST) * k; return [rise * aspect / Math.tan(f * RAD / 2) + s, f, s]; }; let k = 0;
  if (at(0)[0] > HEAD) { const over = at(1)[0] - HEAD; if (over > 0) k = Math.max(0, Math.min(1, 1.6 - 2.5 * over)); /* in a gorge there is only more wall to see: down again, to the river */ else { let a = 0; k = 1; for (let i = 0; i < 14; i++) { const m = (a + k) / 2; if (at(m)[0] > HEAD) a = m; else k = m; } } }
  const [, f, s] = at(k); return { fov: f, shift: s }; }

/** how steep the skyline is in front of the window, first of the country, then of the great things in view (tops: [x, y, height]). What stands near the edges counts for less, what a slope beside the track hides for nothing */
export function skyline(heightAt, cam, fov, tops = []) { const wide = Math.tan(fov * RAD / 2), heed = u => Math.max(0, Math.min(1, (.95 - Math.abs(u)) / .4)), yaw = cam.yaw * RAD, bow = s => s * s * 6.83e-8, walls = []; let rise = 0, great = 0;
  for (let a = -6; a <= 6; a++) { const u = a * .15, off = Math.atan(u * wide), dx = Math.sin(yaw + off), dy = Math.cos(yaw + off), c = Math.cos(off); let near = 0, top = 0;
    for (let s = 14; s < 27000; s *= s < 320 ? 1.3 : 1.085) { const z = heightAt(cam.x + dx * s, cam.y + dy * s, s > 3000 ? 3 : s > 900 ? 1 : 0); if (z == null) continue; const m = (z - cam.z - bow(s)) / (s * c); if (s < 320) near = Math.max(near, m); else top = Math.max(top, m); }
    walls.push(near); if (top > near) rise = Math.max(rise, top * heed(u)); }
  for (const [x, y, z] of tops) { const dx = x - cam.x, dy = y - cam.y, q = dx * Math.sin(yaw) + dy * Math.cos(yaw), u = (dx * Math.cos(yaw) - dy * Math.sin(yaw)) / q / wide; if (q < 30 || Math.abs(u) > .95) continue; const m = (z - cam.z - bow(Math.hypot(dx, dy))) / q; if (m > walls[Math.round(u / .15) + 6]) great = Math.max(great, m * heed(u)); }
  return [rise, great]; }

/** what the window shows as it goes: the skyline is looked at now and then, and followed without haste, so that a slope racing past a fast train moves nothing; at once when the view is another one (jump) */
export function gazer(heightAt) { let goal = 0, rise = 0, next = 0, past = []; return (cam, fov, aspect, t, dt, jump, tops) => { if (t >= next) { next = t + (jump ? 150 : 400); const [land, great] = skyline(heightAt, cam, fov, tops()), r = Math.max(land, Math.min(great, (HEAD + .2 - LOW) * Math.tan((fov + WIDER) * RAD / 2) / aspect)); /* a bridge or a tower is worth it even when its top stays out of the picture */ past = jump ? [r] : [...past.slice(-4), r]; const mean = past.reduce((a, b) => a + b) / past.length; if (jump || Math.abs(mean - goal) > .02 + goal * .06) goal = mean; } const most = dt * 5e-5; rise = jump || Math.abs(goal - rise) < .002 ? goal : rise + Math.max(-most, Math.min(most, (goal - rise) * (1 - Math.exp(-dt / 2600)))); return { ...frame(rise, fov, aspect), rise }; }; }
// in a hundred places of the country the survey still has the ground over the rails for a few metres: how far the window must be lifted out of it, here and in the second to come. And until the fine square under the train has come, the window stands on the coarse one, which may be a whole hill higher
export function sunk(heightAt, cam) { const [a, b] = cam.way, v = cam.speed ?? 0; let up = 0; for (const t of [0, .4, .8]) { const x = cam.x + a * v * t, y = cam.y + b * v * t, h = heightAt(x, y, 0, 0); up = Math.max(up, h != null ? Math.min(9, h + 1.2 - cam.z) : (heightAt(x, y) ?? -1e9) + 2.4 - cam.z); } return up; }
