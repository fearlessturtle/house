// Figure skating. Every figure is a list of phases; the body can turn while she glides in another direction.
import { ISLE, fromIsle, shore } from './outside.js';

const PI = Math.PI, near = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const JUMPS = { axel: ['Double Axel', 2.5], salchow: ['Double Salchow', 2], toe: ['Double toe loop', 2, 'pick'], loop: ['Double loop', 2], flip: ['Double flip', 2, 'pick'], lutz: ['Double Lutz', 2, 'pick'] };
export const SPINS = { scratch: ['Scratch spin', [['spin', 3.4, 17]]], sit: ['Sit spin', [['sitspin', 3.2, 13]]], camel: ['Camel spin', [['camel', 3, 9]]], layback: ['Layback spin', [['layback', 3.2, 11]]], biellmann: ['Biellmann spin', [['layback', 1, 10], ['biellmann', 2.8, 12]]], combo: ['Combination spin', [['camel', 1.8, 9], ['sitspin', 1.9, 13], ['spin', 2.2, 18]]], spiral: ['Spiral'] };
const PROGRAM = ['spiral', 'salchow', 'combo', 'lutz', 'axel', 'layback', 'toe', 'biellmann'];

// A program after Kamila Valieva's short program "In Memoriam" (2021-22; music Kirill Richter, choreography Daniil Gleikhengauz).
// The elements and their order are those of the judges' sheet of the 2022 European Championships: 3A, 3F, CCoSp, 3Lz+3T, StSq, FCSp, LSp.
// The movements between them are drawn from what such steps look like; they are not a frame-by-frame copy.
function memoriam() {
  const list = []; let a = 0; const T = 2 * PI, go = (d, pose, v, turn = 0, more = {}) => { list.push({ d, pose, v, off: [a, a + turn], ...more }); a += turn; };
  const face = (back, d = 0.45, pose = 'skate', v = 6) => { const to = Math.ceil((a - (back ? PI : 0)) / T - 0.02) * T + (back ? PI : 0); go(d, back && pose === 'skate' ? 'back' : pose, v, to - a); }; // turn on to a forward or a backward edge
  const jump = (name, turns, { pick, air = 'rippon', forward, hold = 1.1, next } = {}) => { if (name) { face(!forward, 0.5); go(0.45, forward ? 'skate' : 'back', 6.2, 0, { curve: 0.5 }); } const w = forward ? turns + 0.5 : turns; go(name ? 0.5 : 0.34, pick ? 'pick' : 'prep', 5.8, 0, { name: name ?? undefined }); go(0.14, 'swing', 5.6, 0.6); go(name ? 0.96 : 0.8, air, 5, w * T - 0.6, { up: name ? 1.4 : 1.05, even: true, leap: true }); go(next ? 0.3 : hold, 'land', 4.8, 0, { land: true, curve: 0.55 }); };
  const spin = (name, parts) => parts.forEach(([pose, d, w], n) => go(d, pose, 0.05, d * w, { even: true, turning: true, name: n ? undefined : name })), leave = () => go(0.7, 'land', 2.6, Math.ceil((a - PI) / T) * T + PI - a, { land: true });

  // she begins with her arms around herself, looks up, and lets go
  go(2.2, 'hug', 0.1, 0, { name: 'In Memoriam' }); go(1.3, 'reach', 0.2); go(1.1, 'swayR', 1.2, 0, { name: '' }); go(0.9, 'sway', 2.4, 0, { curve: 0.8 }); go(1.2, 'skate', 5.4); face(true); go(1.3, 'back', 6.4, 0, { curve: 0.7 }); go(0.8, 'eagle', 6.2, PI / 2); face(false, 0.4);
  // 3A
  go(0.4, 'skate', 6.4); jump('Triple Axel', 3, { forward: true, air: 'air' });
  go(0.7, 'reachR', 5, 0, { name: '', curve: 0.8 }); face(false, 0.45); go(1.5, 'bauer', 5.6, 0, { curve: -0.5 }); go(0.7, 'sway', 5.4);
  // 3F
  jump('Triple flip', 3, { pick: true }); go(0.6, 'swayR', 4.8, 0, { name: '' }); face(false); go(1.0, 'skate', 4.4); go(0.6, 'lunge', 3); go(0.5, 'prep', 1.4, 0.5);
  // CCoSp: camel, sit, the other foot, and up into a Biellmann
  spin('Change foot combination spin', [['camel', 2.2, 9], ['sitspin', 2.1, 13], ['spin', 0.5, 9], ['layback', 1.2, 11], ['biellmann', 2.2, 12.5]]); leave();
  go(0.6, 'hug', 2.4, 0, { name: '' }); face(false, 0.5, 'reach', 3); go(1.4, 'skate', 5.8); face(true); go(1.6, 'back', 6.6, 0, { curve: 0.6 });
  // 3Lz+3T
  jump('Triple Lutz', 3, { pick: true, next: true }); jump(null, 3, { pick: true }); list.at(-1).name = '+ triple toe loop'; go(0.8, 'reach', 5, 0, { curve: 0.8 });
  // StSq: turns to both sides, once round the whole island and out over the lake, with her arms and her back in every one of them
  face(false, 0.5); go(0.5, 'sway', 6, 0, { name: 'Step sequence', curve: 1.2 }); go(1.5, 'twizzle', 6, 3 * T, { even: true, curve: 0 }); go(0.5, 'swayR', 6, 0, { curve: -1.2 }); go(1.2, 'twizzle', 6, -2 * T, { even: true, curve: 0 }); go(0.5, 'lunge', 6, 0, { curve: 1 });
  const lobes = (sides, v) => { for (const s of sides) { go(0.42, s > 0 ? 'sway' : 'swayR', v, 0, { curve: s * 1.6, name: '' }); go(0.34, 'back', v, s * PI, { curve: s * 1.2 }); go(0.4, s > 0 ? 'reach' : 'reachR', v, 0, { curve: -s * 1.5 }); go(0.36, 'skate', v, s * PI, { curve: -s }); } }, hop = () => { go(0.3, 'prep', 6); go(0.42, 'fly', 6, PI, { up: 0.45, even: true }); go(0.4, 'land', 5.8, 0, { land: true }); };
  lobes([1, -1, 1], 6.4); go(1.2, 'skate', 7.4); hop(); face(false, 0.4, 'sway', 6); go(0.9, 'kneel', 5.4, 0, { curve: 0.7 }); go(0.6, 'reach', 5.6); go(1.0, 'twizzle', 6, 2 * T, { even: true, curve: 0 }); go(0.5, 'hug', 5.8, 0, { curve: 1.2 }); go(1.5, 'eagle', 6.8, PI / 2, { curve: 0.5 }); face(false, 0.35);
  go(1.1, 'skate', 7.4); lobes([-1, 1, -1, 1], 6.6); go(1.3, 'bauer', 6.8, 0, { curve: -0.7 }); go(0.6, 'lunge', 6); face(true, 0.4); go(1.2, 'back', 7.2, 0, { curve: 0.8 }); go(0.5, 'reachR', 6.6, 0, { curve: -1 }); face(false, 0.4); go(1.1, 'twizzle', 6.2, -2 * T, { even: true, curve: 0 }); go(0.5, 'swayR', 6.2, 0, { curve: 1.2 }); hop(); face(false, 0.4);
  go(1.1, 'skate', 7.4); lobes([1, -1], 6.6); go(1.2, 'eagle', 6.8, -PI / 2, { curve: -0.5 }); face(false, 0.35); go(0.8, 'kneel', 5.6, 0, { curve: -0.7 }); go(0.6, 'lunge', 5.4, 0, { curve: 0.8 });
  go(2.6, 'camel', 5.6, 0, { name: 'Spiral', curve: 0.5 }); go(0.6, 'skate', 3.4, 0, { name: '' }); go(0.4, 'prep', 1.8, 0.5);
  // FCSp
  go(0.55, 'fly', 0.8, 5, { up: 0.75, even: true, leap: true, name: 'Flying camel spin' }); spin(undefined, [['camel', 3.4, 9.5], ['spin', 0.7, 12]]); leave(); go(0.6, 'sway', 2.2, 0, { name: '' }); go(0.5, 'swayR', 1.6); go(0.4, 'prep', 0.8, 0.4);
  // LSp, and she holds herself again
  spin('Layback spin', [['layback', 3.4, 11], ['biellmann', 2.8, 13]]); go(0.7, 'spin', 0.05, Math.ceil(a / T) * T - a, { name: '' }); go(1.1, 'reach', 0.05, 0, { name: 'In Memoriam' }); go(2.8, 'hug', 0.03); go(1.8, 'bow', 0.05, 0, { name: 'Thank you!' });
  const from = list.findIndex((p) => p.name === 'Step sequence'), to = list.findIndex((p) => p.name === 'Spiral'); list.forEach((p, n) => { p.wide = n >= from && n <= to; }); return list;
}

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
  let list = null, i = 0, t = 0, dir = 0, speed = 0, kind = null, way = 1, phase = 0, base = 1.5, swing = 0; const angle = () => Math.atan2((P.z - ISLE.z) / ISLE.rz, (P.x - ISLE.x) / ISLE.rx);
  // Her way over the lake goes round the island in long waves: in to the shore, then far out on the ice. A step sequence uses all of the ice.
  function steer(p, dt) {
    const program = kind === 'program' || kind === 'memoriam', [b, w, waves] = p.wide ? [2.3, 0.6, 3.5] : program ? [2.05, 0.35, 2.5] : [Math.min(2.5, Math.max(1.8, base)), 0.2, 2], q = 1 - Math.exp(-dt * 0.8); base += (b - base) * q; swing += (w - swing) * q;
    const a = angle(), ahead = 5 / (14 * fromIsle(P.x, P.z)), [x, z] = shore(a + way * ahead, base + swing * (Math.sin(phase + ahead * waves) + 0.3 * Math.sin(phase * 0.43 + 2))), want = Math.atan2(x - P.x, z - P.z) + (p.curve ?? 0) * 0.4;
    dir += Math.max(-2, Math.min(2, near(dir, want) * 2.8)) * dt; return () => { phase += Math.abs(near(a, angle())) * waves; };
  }
  return {
    get busy() { return !!list; }, get program() { return kind === 'program' || kind === 'memoriam' ? kind : null; }, get dir() { return dir; }, get wide() { return !!list?.[i].wide; },
    start(id) { if (list) return; const all = id === 'memoriam' ? memoriam() : id === 'program' ? PROGRAM.flatMap((q, n) => phases(q, n > 0)) : phases(id); if (id === 'program') all.push({ d: 0.6, pose: 'skate', v: 1, off: [0, 0], name: '' }, { d: 1.8, pose: 'bow', v: 0.1, off: [0, 0], name: 'Thank you!' }); list = all; kind = id; i = 0; t = 0; speed = Math.hypot(P.vx, P.vz); dir = speed > 0.6 ? Math.atan2(P.vx, P.vz) : P.h; const a = angle(), [x, z] = shore(a + 0.05, fromIsle(P.x, P.z)); way = (x - P.x) * Math.sin(dir) + (z - P.z) * Math.cos(dir) < 0 ? -1 : 1; base = fromIsle(P.x, P.z); swing = 0; phase = 0; this.begin(); },
    begin() { const p = list[i]; if (p.name !== undefined && p.name !== null) on.name(p.name); if (p.leap) { on.dust(18); on.sound('leap'); } if (p.land) { on.dust(24); on.sound('land'); } if (p.turning) on.sound('spin'); },
    stop() { if (list) { list = null; kind = null; P.y = 0; on.name(''); } },
    step(dt) {
      const p = list[i]; t += dt; const u = Math.min(1, t / p.d), e = p.even ? u : u * u * (3 - 2 * u), inPlace = p.turning; speed += (p.v - speed) * (1 - Math.exp(-dt * (p.v < 1.5 ? 6 : 3.2)));
      const moved = inPlace ? null : steer(p, dt);
      P.vx = Math.sin(dir) * speed; P.vz = Math.cos(dir) * speed; P.x += P.vx * dt; P.z += P.vz * dt; const m1 = fromIsle(P.x, P.z), q = Math.min(ISLE.reach, Math.max(1.05, m1)); if (q !== m1) { P.x = ISLE.x + ((P.x - ISLE.x) * q) / m1; P.z = ISLE.z + ((P.z - ISLE.z) * q) / m1; } moved?.();
      P.y = p.up ? 4 * p.up * u * (1 - u) : 0; P.h = dir + p.off[0] + (p.off[1] - p.off[0]) * e; const out = { pose: p.pose, turning: inPlace, air: !!p.up, speed: p.pose === 'skate' ? 0.8 : 0.5 };
      if (u >= 1) { i++; t = 0; if (i >= list.length) { list = null; kind = null; P.y = 0; on.name(''); } else this.begin(); } return out;
    },
  };
}
