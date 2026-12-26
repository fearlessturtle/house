// Figure skating. Every figure is a list of phases; the body can turn while she glides in another direction.
import { ISLE, fromIsle, shore } from './outside.js';

const PI = Math.PI, near = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const JUMPS = { axel: ['Double Axel', 2.5], salchow: ['Double Salchow', 2], toe: ['Double toe loop', 2, 'pick'], loop: ['Double loop', 2], flip: ['Double flip', 2, 'pick'], lutz: ['Double Lutz', 2, 'pick'] };
export const SPINS = { scratch: ['Scratch spin', [['spin', 3.4, 17]]], sit: ['Sit spin', [['sitspin', 3.2, 13]]], camel: ['Camel spin', [['camel', 3, 9]]], layback: ['Layback spin', [['layback', 3.2, 11]]], biellmann: ['Biellmann spin', [['layback', 1, 10], ['biellmann', 2.8, 12]]], combo: ['Combination spin', [['camel', 1.8, 9], ['sitspin', 1.9, 13], ['spin', 2.2, 18]]], spiral: ['Spiral'] };
const PROGRAM = ['spiral', 'salchow', 'combo', 'lutz', 'axel', 'layback', 'toe', 'biellmann'];

function phases(id, quick) {
  const run = { d: quick ? 0.55 : 0.85, pose: 'skate', v: 6.4, name: null, off: [0, 0] };
  if (JUMPS[id]) {
    const [name, turns, pick] = JUMPS[id], ahead = id === 'axel', a = ahead ? 0 : PI, end = a + turns * 2 * PI;
    return [run, ...(ahead ? [] : [{ d: 0.4, pose: 'back', v: 6.2, off: [0, PI] }, { d: 0.3, pose: 'back', v: 6, off: [PI, PI] }]), { d: 0.45, pose: pick ?? 'prep', v: 5.8, off: [a, a], name }, { d: 0.15, pose: 'swing', v: 5.6, off: [a, a + 0.6] }, { d: 0.94, pose: 'air', v: 5, off: [a + 0.6, end], up: 1.35, even: true, leap: true }, { d: 1.05, pose: 'land', v: 4.6, off: [end, end], land: true }, { d: 0.45, pose: 'skate', v: 4.4, off: [end, Math.ceil(end / (2 * PI) - 0.01) * 2 * PI] }];
  }
  const [name, spins] = SPINS[id]; if (!spins) return [run, { d: 3, pose: 'camel', v: 5, off: [0, 0], name }, { d: 0.4, pose: 'skate', v: 4.6, off: [0, 0] }];
  let off = 0; const out = [run, { d: 0.45, pose: 'prep', v: 1.4, off: [0, 0.5], name }]; off = 0.5; for (const [pose, d, w] of spins) { out.push({ d, pose, v: 0.05, off: [off, off + d * w], even: true, turning: true }); off += d * w; } const end = Math.ceil((off - PI) / (2 * PI)) * 2 * PI + PI; out.push({ d: 0.8, pose: 'land', v: 2.4, off: [off, end], land: true }, { d: 0.4, pose: 'skate', v: 3, off: [end, end + PI] }); return out;
}

export function makeSkater(P, on) { // on: name(text), dust(n), sound(kind)
  let list = null, i = 0, t = 0, dir = 0, speed = 0, mid = [0, 0]; const R = 11.5;
  // the figures stay in a circle of clear ice near her, away from the island and from the dark
  const clearIce = () => { const a = Math.atan2((P.z - ISLE.z) / ISLE.rz, (P.x - ISLE.x) / ISLE.rx), room = R / ISLE.rz; return shore(a, Math.min(ISLE.reach - room, Math.max(1.06 + room, fromIsle(P.x, P.z)))); };
  return {
    get busy() { return !!list; }, get dir() { return dir; },
    start(id) { if (list) return; const all = id === 'program' ? PROGRAM.flatMap((q, n) => phases(q, n > 0)) : phases(id); if (id === 'program') all.push({ d: 0.6, pose: 'skate', v: 1, off: [0, 0], name: '' }, { d: 1.8, pose: 'bow', v: 0.1, off: [0, 0], name: 'Thank you!' }); list = all; mid = clearIce(); i = 0; t = 0; speed = Math.hypot(P.vx, P.vz); dir = speed > 0.6 ? Math.atan2(P.vx, P.vz) : P.h; this.begin(); },
    begin() { const p = list[i]; if (p.name !== undefined && p.name !== null) on.name(p.name); if (p.leap) { on.dust(18); on.sound('leap'); } if (p.land) { on.dust(24); on.sound('land'); } if (p.turning) on.sound('spin'); },
    stop() { if (list) { list = null; P.y = 0; on.name(''); } },
    step(dt) {
      const p = list[i]; t += dt; const u = Math.min(1, t / p.d), e = p.even ? u : u * u * (3 - 2 * u), inPlace = p.turning; speed += (p.v - speed) * (1 - Math.exp(-dt * (p.v < 1.5 ? 6 : 3.2)));
      // she looks ahead and curves back before the edge
      const look = 3.4, nx = (P.x + Math.sin(dir) * look - mid[0]) / R, nz = (P.z + Math.cos(dir) * look - mid[1]) / R, m = Math.hypot(nx, nz); if (!inPlace) { const want = Math.atan2(mid[0] - P.x, mid[1] - P.z), turn = near(dir, want); dir += (m > 0.6 ? Math.sign(turn) * Math.min(Math.abs(turn) * 3, 1 + (m - 0.6) * 5) : 0.28) * dt; }
      P.vx = Math.sin(dir) * speed; P.vz = Math.cos(dir) * speed; P.x += P.vx * dt; P.z += P.vz * dt; const m1 = fromIsle(P.x, P.z), q = Math.min(ISLE.reach, Math.max(1.05, m1)); if (q !== m1) { P.x = ISLE.x + ((P.x - ISLE.x) * q) / m1; P.z = ISLE.z + ((P.z - ISLE.z) * q) / m1; }
      P.y = p.up ? 4 * p.up * u * (1 - u) : 0; P.h = dir + p.off[0] + (p.off[1] - p.off[0]) * e; const out = { pose: p.pose, turning: inPlace, air: !!p.up, speed: p.pose === 'skate' ? 0.8 : 0.5 };
      if (u >= 1) { i++; t = 0; if (i >= list.length) { list = null; P.y = 0; on.name(''); } else this.begin(); } return out;
    },
  };
}
