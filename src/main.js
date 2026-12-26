// The house of Milena: a house by a frozen lake, a living room with a kitchen and a bedroom, a music room, and the study.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import '@fontsource-variable/cascadia-code';
import './style.css';
import { night, clock } from './kit.js';
import { makeOutside, onIce, fromIsle, shore, ISLE } from './outside.js';
import { makeInside, STAIRS } from './inside.js';
import { makePianoRoom } from './piano.js';
import { makeHero } from './hero.js';
import { makeLife } from './life.js';
import { makeSkater, JUMPS, SPINS } from './skate.js';
import { makePlayer } from './player.js';
import { makeBook } from './book.js';
import { makeGrid } from './route.js';
import { audio } from './audio.js';
import { me, projects, SITE } from './content.js';
import { ui } from './ui.js';

const { clamp, lerp } = THREE.MathUtils, turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), $ = (s) => document.querySelector(s), touchy = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('#world'), antialias: false, powerPreference: 'high-performance' }); } catch { /* no 3D here */ }
if (renderer) boot(); else { $('#loading').hidden = true; $('#b-door').hidden = $('#b-sound').hidden = true; ui.init({}); ui.show('projects'); }

async function boot() {
  await Promise.race([document.fonts.load('800 40px Consolas, "Cascadia Code Variable"', 'MÜ'), new Promise((r) => setTimeout(r, 900))]);
  const canvas = renderer.domElement, FOV = 42; night.value = 1; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  // what shiny things reflect
  const pm = new THREE.PMREMGenerator(renderer), shines = (back, ...colors) => { const studio = new THREE.Scene(); studio.background = new THREE.Color(back); for (const [c, p, x, y, z, w, h] of [[colors[0], 5, 0, 6, 0, 7, 7], [colors[1], 6, -6, 1, 0, 2, 5], [colors[2], 6, 6, 1, 0, 2, 5], [colors[3], 4, 0, 1, 6, 8, 3]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(p), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); } return pm.fromScene(studio, 0.03).texture; }, shine = shines('#1c1440', '#ffb3e0', '#ff4fb8', '#3fdcff', '#ffc48f'), softShine = shines('#8a7460', '#fff4e4', '#ffdcb4', '#cfe6ff', '#ffe4c4');

  const out = makeOutside(); out.scene.environment = shine; out.scene.environmentIntensity = 0.24; let home = null, music = null, life = null; // the rooms are built a moment later
  const hero = makeHero(night), twin = makeHero(night), wear = { winter: false, skates: false }, P = { x: out.start[0], y: 0, z: out.start[1], h: 0, vx: 0, vz: 0, vy: 0, level: 0 }; twin.root.visible = false; const mirror = new THREE.Group(); mirror.scale.y = -1; mirror.add(twin.root); out.scene.add(mirror);
  const shade = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#150a2c', transparent: true, opacity: 0.42, depthWrite: false })); shade.renderOrder = 2; const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7ce9ff', transparent: true, opacity: 0.9, depthWrite: false })); ring.renderOrder = 3; ring.visible = false;
  // ice dust from the skates
  const DUST = 60, dust = Array.from({ length: DUST }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() })), dustMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshBasicMaterial({ color: '#dff6ff' }), DUST); dustMesh.frustumCulled = false; out.scene.add(dustMesh); let dustI = 0; const puff = (n, up = 1) => { for (let i = 0; i < n; i++) { const d = dust[dustI++ % DUST], a = Math.random() * 6.3; d.life = 1; d.p.set(P.x, P.y + 0.08, P.z); d.v.set(Math.cos(a) * 1.6 - P.vx * 0.1, 1 + Math.random() * 2 * up, Math.sin(a) * 1.6 - P.vz * 0.1); } };

  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.3, 300), composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 })), view = new RenderPass(out.scene, cam), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.11, 0.5, 1.0); { const size = bloom.setSize.bind(bloom); bloom.setSize = (w, h) => size(w / 2, h / 2); } composer.addPass(view); composer.addPass(bloom); composer.addPass(new OutputPass());
  let W = 1, H = 1, place = 'outside', yaw = 0, yawGoal = 0, pitch = 0.22, pitchGoal = 0.22, far = 1, farGoal = 1, goal = null, rest = null, spot = null, busy = false, stuck = 0, moved = false, doing = null, sub = null, handsView = true; const world = () => ({ outside: out, hall: home, music })[place], inside = () => place !== 'outside';
  // Picture quality. It steps down by itself until movement is smooth.
  const LEVELS = [[1.5, 4, 1], [1, 4, 1], [0.85, 2, 1], [0.7, 0, 1], [0.55, 0, 0], [0.42, 0, 0]]; let level = 0, times = [], idle = 12, before = 0, settled = false;
  function resize() { W = innerWidth; H = innerHeight; cam.aspect = W / H; const r = Math.min(devicePixelRatio, 1.5) * (level ? LEVELS[level][0] : 1); renderer.setPixelRatio(r); renderer.setSize(W, H, false); composer.setPixelRatio(r); composer.setSize(W, H); }
  function quality(l) { level = clamp(l, 0, 5); for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== LEVELS[level][1]) { t.samples = LEVELS[level][1]; t.dispose(); } bloom.enabled = !!LEVELS[level][2]; resize(); times = []; idle = 8; }
  { const g = renderer.getContext(), i = g.getExtension('WEBGL_debug_renderer_info'), n = i ? g.getParameter(i.UNMASKED_RENDERER_WEBGL) : ''; quality(/swiftshader|basic render|llvmpipe/i.test(n) ? 4 : /intel|uhd|iris|radeon\(tm\) (vega|graphics)|mali|adreno/i.test(n) ? 2 : 0); } addEventListener('resize', resize);

  // ── small stories: she walks, does something, waits; a step by the visitor ends them ──
  const STOP = Symbol('stop'); let cancel = null, tale = 0; const timers = [];
  const halt = () => { tale++; doing = null; timers.length = 0; const c = cancel; cancel = null; c?.(); };
  async function script(story) {
    halt(); const mine = tale, wait = (s) => new Promise((ok, no) => { cancel = () => no(STOP); timers.push({ t: s, f: () => { if (mine === tale) ok(); } }); });
    const tools = { wait, go: (act) => new Promise((ok, no) => { cancel = () => no(STOP); if (spot === act && !goal) return ok(); goTo(act, ok); }), walk: (to) => new Promise((ok, no) => { cancel = () => no(STOP); walk(to, ok); }), async do(pose, s) { doing = pose; menu(); await wait(s); doing = null; } };
    try { await story(tools); } catch (e) { if (e !== STOP) throw e; return; } if (mine === tale) { cancel = null; doing = null; menu(); }
  }
  const pressed = () => $('#b-sound').setAttribute('aria-pressed', audio.on), soundOn = () => { if (!audio.on) audio.toggle(); pressed(); };
  const key = (k) => { audio.musicKey(k); if (audio.music) audio.music.closed = () => menu(); pressed(); menu(); };

  // ── books ──
  const book = makeBook(() => closeBook(), () => audio.tone('triangle', 700, 300, 0.09, 0.05)); const read = (id) => { document.body.classList.add('reading'); book.show(id); }, closeBook = () => { book.hide(); document.body.classList.remove('reading'); canvas.focus(); };

  // ── the lake ──
  const skater = makeSkater(P, { name: (t) => { if (t) ui.figure(t); else if (skater.program) ui.figure(''); else setTimeout(() => skater.busy || ui.figure(''), 900); }, dust: (n) => puff(n), sound: (k) => (k === 'leap' ? audio.hop() : k === 'land' ? audio.noise(3800, 0.3, 0.35) : audio.noise(1800, 1.2, 0.12)) });
  const bench = () => { rest = { act: 'bench', pose: ['lace', out.bench.sit[0], out.bench.sit[1], out.bench.sit[2], out.bench.turn] }; menu(); }, setSkates = (on) => { wear.skates = on; for (const h of [hero, twin]) { h.wear.skates = on; h.dress(); } };
  const lace = () => script(async (s) => { await s.walk(out.bench.at); bench(); P.vx = P.vz = 0; farGoal = 0.15; life.carry('skates'); ui.hint('she laces up her skates', 3000); await s.wait(1.2); life.carry(null); for (let i = 0; i < 4; i++) { audio.noise(2400, 0.16, 0.16); await s.wait(0.55); if (i === 1) setSkates(true); } rest = null; [P.x, P.z] = out.bench.ice; P.h = Math.atan2(P.x - ISLE.x, P.z - ISLE.z); P.vx = Math.sin(P.h) * 2.5; P.vz = Math.cos(P.h) * 2.5; farGoal = 0.3; yawGoal = 0.5; puff(10); ui.hint(touchy ? 'drag to skate, and choose a figure' : 'WASD to skate, space for an Axel, and choose a figure below'); });
  const unlace = (then) => script(async (s) => { skater.stop(); ui.figure(''); endMusic(); if (fromIsle(P.x, P.z) > 0.95) await s.walk(out.bench.ice); bench(); P.vx = P.vz = 0; await s.wait(1); setSkates(false); life.carry('skates'); await s.wait(0.8); rest = null; [P.x, P.z] = out.bench.at; P.h = -0.6; then?.(); });
  // everything at once, for a visitor who only wants to skate
  const ready = async () => { if (busy) return; busy = true; $('#fade').classList.add('on'); await Promise.all([rooms(), new Promise((r) => setTimeout(r, 380))]); halt(); goal = null; wear.winter = true; for (const h of [hero, twin]) { h.wear.winter = true; h.dress(); } life.carry('skates'); life.dress(); audio.star(); $('#fade').classList.remove('on'); busy = false; lace(); };
  const byLake = () => fromIsle(P.x, P.z) > 0.78;
  // a program can be left at any moment
  let show = false; const endMusic = () => { if (show) { show = false; audio.music?.stop(); } }, endShow = () => { skater.stop(); P.vx *= 0.4; P.vz *= 0.4; ui.figure(''); endMusic(); menu(); };
  const lakeside = () => { const holds = life?.S.held === 'skates'; if (holds && wear.winter) return lace(); walk([11.2, 9.9], () => { ui.hint('her winter clothes and the skates are in the wardrobe upstairs'); }); };

  // ── what she can do now: the buttons at the bottom ──
  const B = (label, run) => ({ label, run });
  function menu() {
    if (doing || (rest?.act === 'bench')) return ui.acts(null);
    if (place === 'outside') {
      if (wear.skates) { const go = (id) => () => { goal = null; skater.start(id); sub = null; farGoal = Math.min(farGoal, 0.35); menu(); }; if (skater.busy) return ui.acts(skater.program ? [B('Stop', endShow), B('Go home', () => { endShow(); unlace(() => enter('hall')); })] : null);
        return ui.acts(sub === 'jumps' ? [...Object.entries(JUMPS).map(([id, [n]]) => B(n, go(id))), B('Back', () => { sub = null; menu(); })] : sub === 'spins' ? [...Object.entries(SPINS).map(([id, [n]]) => B(n, go(id))), B('Back', () => { sub = null; menu(); })] : [B('Jumps', () => { sub = 'jumps'; menu(); }), B('Spins', () => { sub = 'spins'; menu(); }), B('In Memoriam program', () => { audio.playMusic(); audio.music.pick('In Memoriam'); pressed(); show = true; go('memoriam')(); }), B('Free program', go('program')), B('Take the skates off', () => unlace())]); }
      if (life?.S.held === 'skates') return ui.acts([B('Put the skates on', lace)]);
      const d = byLake(); return ui.acts(d ? [B('Get dressed and bring the skates', ready), B('Go to the wardrobe', () => enter('hall', null, () => goTo('wardrobe')))] : null);
    }
    if (place === 'music') {
      if (rest?.act === 'piano') return ui.acts([...music.scores.map((s) => B(s.title, () => { soundOn(); music.play(s.id); menu(); })), ...(music.song ? [B('Stop', () => { music.stop(); menu(); })] : []), B(handsView ? 'See the room' : 'See her hands', () => { handsView = !handsView; snap = true; menu(); }), B('Get up', rise)]);
      if (rest) return ui.acts([B('Get up', rise)]); if (spot === 'books') return ui.acts(life.menu('books')); if (spot === 'fire') return ui.acts([B(music.on.fire ? 'Put the fire out' : 'Light the fire', () => { music.on.fire = !music.on.fire; audio.noise(900, 0.6, 0.2); menu(); })]); if (spot === 'record') return ui.acts([B(audio.music?.playing && audio.on ? 'Stop the record' : 'Play a record', () => { key('play'); music.on.record = !!(audio.music?.playing && audio.on); }), B('Next record', () => { key('next'); music.on.record = true; })]);
      if (spot === 'harp') return ui.acts([B('Play the harp', harp)]); return ui.acts(life.menu(null));
    }
    ui.acts(life?.menu(rest?.act ?? spot));
  }
  const harp = () => { soundOn(); [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 28].forEach((n, i) => { const f = 262 * 2 ** (n / 12); audio.tone('triangle', f, f * 0.999, 1.3, 0.16, i * 0.085); }); doing = 'use'; timers.push({ t: 1.1, f: () => { doing = null; menu(); } }); };

  // ── input ──
  const KEY = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'jump', ShiftLeft: 'run', ShiftRight: 'run' }, keys = new Set(), NOTES = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon'];
  const playNote = (n) => { soundOn(); const was = music.song; music.touch(n); if (was) menu(); };
  const tookOver = () => { goal = null; if (rest && rest.act !== 'bench') rise(); if (!(rest?.act === 'bench')) halt(); };
  addEventListener('keydown', (e) => {
    if (ui.running || e.ctrlKey || e.metaKey || e.altKey) return; if (!book.root.hidden) { if (e.code === 'Escape') closeBook(); else if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') book.turn(e.code === 'ArrowRight' ? 1 : -1); return; }
    if (e.code === 'Escape') { if (ui.open) ui.hide(); else if (skater.program) endShow(); else if (sub) { sub = null; menu(); } else if (rest && rest.act !== 'bench') rise(); else if (place === 'music') enter('hall', 'music'); else if (place === 'hall') enter('outside'); return; }
    if (e.target.closest?.('button, a, .shots') && ['Enter', 'Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) return; if (ui.open || busy) return;
    if (/^(Digit|Numpad)[1-9]$/.test(e.code) && !e.repeat) { ui.press(Number(e.code.slice(-1)) - 1); return; }
    if (rest?.act === 'piano') { const n = NOTES.indexOf(e.code); if (n >= 0 || KEY[e.code]) { e.preventDefault(); if (n >= 0 && !e.repeat) playNote(60 + n); return; } }
    if (e.code === 'KeyE' && !e.repeat) return door(); const k = KEY[e.code]; if (!k) return; e.preventDefault(); if (k === 'jump') { if (!e.repeat) jump(); return; } keys.add(k); if (k !== 'run' && !skater.busy) tookOver();
  });
  addEventListener('keyup', (e) => keys.delete(KEY[e.code])); addEventListener('blur', () => keys.clear()); $('#jump').onclick = () => jump();
  const ptr = new Map(), stick = $('#stick'), thumb = new THREE.Vector2(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(); let stickId = null, drag = 0, sliding = null;
  const aimRay = (e) => { ndc.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2); ray.setFromCamera(ndc, cam); }, atPiano = () => rest?.act === 'piano' && handsView;
  function pick(e) {
    aimRay(e); const w = world(); if (!w) return null; if (player?.root.visible) { const p = ray.intersectObject(player.front)[0]; if (p) return { act: 'player', name: 'the music player', uv: p.uv }; } const thing = ray.intersectObjects(w.hits, true)[0];
    if (place === 'outside') { const p = ray.ray.intersectPlane(ground, hit), d = p ? p.distanceTo(cam.position) : 1e9; if (thing && thing.distance < d + 0.5) return { act: thing.object.userData.act, name: thing.object.userData.name }; return p && d < 95 ? { act: onIce(p.x, p.z) ? 'ice' : 'floor', x: p.x, z: p.z, y: 0 } : null; }
    const f = ray.intersectObjects(w.floors)[0]; if (thing && (!f || thing.distance < f.distance + 0.1)) return { act: thing.object.userData.act, name: thing.object.userData.name }; return f ? { act: 'floor', x: f.point.x, z: f.point.z, y: f.point.y } : null;
  }
  const slide = (e) => { aimRay(e); const n = music.keyAt(ray); if (n !== null && n !== sliding) playNote(n); sliding = n; return n !== null; };
  canvas.addEventListener('pointerdown', (e) => { if (atPiano() && slide(e)) { ptr.set(e.pointerId, { key: true }); return; } ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } drag = 0; if (e.pointerType === 'touch' && stickId === null && !atPiano() && e.clientX < W * 0.5 && e.clientY > H * 0.45) { stickId = e.pointerId; stick.style.translate = `${e.clientX}px ${e.clientY}px`; stick.firstElementChild.style.translate = '0 0'; } });
  canvas.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (p?.key) return void slide(e); if (!p) { if (e.pointerType !== 'mouse') return; if (atPiano()) { ui.tag(''); canvas.style.cursor = 'pointer'; ring.visible = false; return; } const h = pick(e); ui.tag(h?.name, e.clientX, e.clientY); canvas.style.cursor = h?.name ? 'pointer' : h ? 'grab' : ''; ring.visible = !!h && !h.name; if (ring.visible) ring.position.set(h.x, h.y + 0.05, h.z); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; drag = Math.max(drag, Math.hypot(p.x - p.x0, p.y - p.y0)); if (e.pointerId === stickId) { if (drag < 8) return; if (!skater.busy) tookOver(); stick.classList.add('on'); thumb.set(p.x - p.x0, p.y - p.y0); thumb.setLength(Math.min(1, thumb.length() / 56)); stick.firstElementChild.style.translate = `${thumb.x * 50}px ${thumb.y * 50}px`; } else if (drag > 6) { turned = clock.value; ui.tag(''); yawGoal = clampYaw(yawGoal - dx * 0.005); pitchGoal = clamp(pitchGoal + dy * 0.003, 0.03, inside() ? 0.75 : 1); } });
  const clampYaw = (y) => (inside() ? clamp(y, -0.85, 0.85) : y), up = (e) => { const p = ptr.get(e.pointerId); ptr.delete(e.pointerId); sliding = null; if (p?.key) return; if (e.pointerId === stickId) { stickId = null; thumb.set(0, 0); stick.classList.remove('on'); } if (e.type === 'pointerup' && drag < 7) { const h = pick(e); if (h) use(h); } }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); farGoal = clamp(farGoal + e.deltaY * 0.0009, 0, 1); }, { passive: false });

  // ── what a click does ──
  function use(h) {
    if (busy || rest?.act === 'bench') return; const { act } = h; if (act === 'player') return key(player.press(h.uv)); if (act === 'projects' || act === 'about' || act === 'hello') return ui.show(act); if (act?.startsWith('open:')) return ui.show(act.slice(5));
    if (act === 'tree' && !skater.busy) { world().party(); audio.star(); return ui.hint('happy new year!', 5000); }
    if (rest && act === rest.act) return; if (skater.busy) return;
    if (wear.skates) { if (act === 'ice') { halt(); return walk([h.x, h.z]); } return unlace(() => use(h)); }
    if (act === 'ice') { halt(); farGoal = Math.min(farGoal, 0.6); return lakeside(); } halt(); if (rest) rise(); if (act === 'floor') return walk([h.x, h.z, place === 'hall' && h.y > 2]); if (act === 'enter') return walk(out.door, () => enter('hall')); goTo(act);
  }
  function goTo(act, then) { const s = world()?.places?.[act]; if (!s) return; if (rest) rise(); walk(s.at, () => { reach(act, s); then?.(); }); }
  function reach(act, s) {
    P.h = Math.atan2(s.to[0] - P.x, s.to[1] - P.z); closer(act); if (act === 'leave') return enter('outside'); if (act === 'music') return enter('music'); if (act === 'hall') return enter('hall', 'music'); if (act === 'study') return study(); spot = act;
    if (s.rest) { rest = { act, pose: s.rest }; farGoal = Math.min(farGoal, act === 'bed' ? 0.6 : 0.5); if (act === 'bed') home.on.dim = true; if (act === 'swing') { home.on.swing = 1; audio.tone('sine', 420, 640, 0.3, 0.08); } if (act === 'piano') { handsView = true; snap = true; audio.music?.stop(); ui.hint(touchy ? 'touch the keys, or choose a piece' : 'choose a piece, click the keys, or play with A S D F G H J K', 8000); } if (act === 'bed') ui.hint('good night'); }
    if (act === 'cat') { home.on.purr = 3; audio.tone('triangle', 520, 760, 0.35, 0.12); } if (act === 'fridge' || act === 'wardrobe') { home.on[act] = true; audio.tone('sine', 420, 620, 0.16, 0.12); } menu();
  }
  function rise() { if (!rest) return; const { act } = rest, w = world(); rest = null; if (act === 'bench') return; if (act === 'bed') home.on.dim = false; if (act === 'swing') home.on.swing = 0; if (act === 'piano') { music.stop(); snap = true; } const at = w.places[act].at; [P.x, P.z] = at; P.y = at[2] ? home.UP : 0; P.level = at[2] ? 1 : 0; leave(); menu(); }
  let back = null; const near = { stove: [0.22, 0.46, 0.02], fridge: [0.35, 0.3, 0.2], washer: [0.42, 0.28, 0.1], tap: [0.5, 0.42, 0.18], wardrobe: [0.45, 0.2, 0.18], seatL: [0.45, 0.4, 0.14], seatR: [-0.45, 0.4, 0.14] }, closer = (act) => { const q = near[act]; if (!q || place !== 'hall') return; back ??= [yawGoal, pitchGoal, farGoal]; [yawGoal, pitchGoal, farGoal] = q; if (W < H) farGoal += 0.2; };
  const leave = () => { if (back) { [yawGoal, pitchGoal, farGoal] = back; back = null; } if (spot === 'fridge') home.on.fridge = false; if (spot === 'wardrobe') home.on.wardrobe = false; spot = null; };
  const study = () => { audio.music?.hush(true); ui.frame(SITE + '/', 'The study', 'Back to the house'); };

  // ── walking to a place: around the furniture, and over the stairs to the other floor ──
  const grids = {}, grid = (name, make) => (grids[name] ??= make()), S = STAIRS, mid = (S.x0 + S.x1) / 2, foot = [mid, S.z1 + 0.3], top = [mid, S.z0 - 0.8];
  // on foot she stays on the island; on skates she goes around it, the shorter way
  const lakeRim = Array.from({ length: 130 }, (_, i) => { const [x, z] = shore((i / 130) * Math.PI * 2, 1.03); return [x - 0.5, z - 0.5, x + 0.5, z + 0.5]; });
  const around = (from, to) => { const turn = (q) => Math.atan2((q[1] - ISLE.z) / ISLE.rz, (q[0] - ISLE.x) / ISLE.rx), a = turn(from), d = turnTo(a, turn(to)), n = Math.ceil(Math.abs(d) / 0.35), m0 = fromIsle(...from), m1 = fromIsle(...to), out = []; for (let i = 1; i < n; i++) out.push(shore(a + (d * i) / n, Math.max(1.2, lerp(m0, m1, i / n)))); return [...out, to]; };
  const paths = { outside: () => grid('outside', () => makeGrid(out.bounds, [...out.blocks, ...lakeRim], 0.4)), music: () => grid('music', () => makeGrid(music.bounds, music.blocks, 0.24)), low: () => grid('low', () => makeGrid(home.bounds, [...home.blocks, [S.x0 - 0.15, S.z0 - 0.5, 13, S.z1]], 0.22)), high: () => grid('high', () => makeGrid([-4.1, home.bounds[1], home.bounds[2], -0.8], home.loft, 0.18)) };
  function walk(to, then) {
    const from = [P.x, P.z]; let list; leave(); if (wear.skates) list = around(from, to); else if (place !== 'hall') list = paths[place]()(from, to);
    else { const high = !!to[2], now = P.level; if (now === 2) list = high ? [top, ...paths.high()(top, to)] : [foot, ...paths.low()(foot, to)]; else if (high === (now === 1)) list = paths[high ? 'high' : 'low']()(from, to); else list = high ? [...paths.low()(from, foot), top, ...paths.high()(top, to)] : [...paths.high()(from, top), foot, ...paths.low()(foot, to)]; }
    goal = { list, then }; stuck = 0; menu();
  }
  function jump() { if (busy || ui.open) return; if (wear.skates) { if (!skater.busy && !rest) { goal = null; sub = null; skater.start('axel'); menu(); } return; } if (rest) return rise(); if (P.y > floorAt() + 0.02 || doing) return; P.vy = 7.4; audio.hop(); }
  const door = () => { ui.hide(); if (busy) return; const go = () => enter(place === 'outside' ? 'hall' : place === 'music' ? 'hall' : 'outside', place === 'music' ? 'music' : null); if (wear.skates) unlace(go); else go(); };
  async function enter(to, by = null, then) {
    if (busy || place === to) return; busy = true; goal = null; halt(); leave(); $('#fade').classList.add('on'); audio.chime(); await new Promise((r) => setTimeout(r, calm ? 0 : 360)); if (to !== 'outside') await rooms(); if (to === 'music') musicRoom(); if (rest) rise(); if (place === 'music') music.stop(); const was = place; place = to; document.body.dataset.place = to; const w = world(); [P.x, P.z] = by ? w.places[by].at : to === 'outside' ? [w.door[0], w.door[1] + 0.8] : w.start; P.y = P.vy = P.vx = P.vz = P.level = 0; P.h = to === 'music' ? Math.PI / 2 : 0; back = null; yaw = yawGoal = 0; pitch = pitchGoal = to === 'hall' ? 0.1 : to === 'music' ? 0.12 : 0.22; far = farGoal = 1; if (to === 'outside' && life?.S.held === 'skates') farGoal = 0.6; moved = false; snap = true; w.scene.add(hero.root, shade, ring); ring.visible = false; view.scene = w.scene; renderer.shadowMap.needsUpdate = true; bloom.strength = to === 'outside' ? 0.11 : 0.05; label(); $('#fade').classList.remove('on'); busy = false; idle = 12; menu();
    ui.hint(to === 'music' ? 'click the piano to play' : to === 'outside' ? (life?.S.held === 'skates' ? 'the lake is on the right' : 'click the ground to walk. drag to look around the house') : was === 'music' ? '' : 'click things: the fridge, the stove, the wardrobe, the doors to the study and the music room'); then?.();
  }
  const label = () => { $('#b-door').textContent = { outside: 'Come in', hall: 'Go outside', music: 'Living room' }[place]; };
  let building = null, player = null; const rooms = () => (building ??= (async () => {
    home = makeInside(); home.scene.environment = softShine; home.scene.environmentIntensity = 0.3; player = makePlayer(); home.scene.add(player.root); life = makeLife({ home, heroes: [hero, twin], wear, script, ui, audio, menu, rise, read, key, rest: () => rest?.act, dressed: () => music?.sleeves(...(wear.winter ? ['#a9c9f0', '#ffeef0'] : ['#33205a', '#8fe6ff'])), lake: () => script(async (s) => { await s.go('leave'); }) });
    await warm(home.scene); setTimeout(musicRoom, 1500);
  })()); const warm = (scene) => Promise.race([renderer.compileAsync(scene, cam).catch(() => {}), new Promise((r) => setTimeout(r, 6000))]);
  function musicRoom() { if (music) return; music = makePianoRoom(); music.scene.environment = softShine; music.scene.environmentIntensity = 0.34; music.ended = menu; life.dress(); warm(music.scene); }

  // ── one step ──
  const floorAt = () => (place !== 'hall' ? 0 : P.level === 2 ? clamp((S.z1 - P.z) / (S.z1 - S.z0), 0, 1) * S.up : P.level === 1 ? home.UP : 0);
  const out4 = (list, q) => { for (const [a, b, c, d] of list) { const x0 = a - q, z0 = b - q, x1 = c + q, z1 = d + q; if (P.x <= x0 || P.x >= x1 || P.z <= z0 || P.z >= z1) continue; const m = [P.x - x0, x1 - P.x, P.z - z0, z1 - P.z], i = m.indexOf(Math.min(...m)); if (i === 0) P.x = x0; else if (i === 1) P.x = x1; else if (i === 2) P.z = z0; else P.z = z1; } };
  let told = 0; function rim(low, high) { const m = fromIsle(P.x, P.z), k = clamp(m, low, high); if (k === m) return; P.x = ISLE.x + ((P.x - ISLE.x) / m) * k; P.z = ISLE.z + ((P.z - ISLE.z) / m) * k; if (wear.skates) { P.vx *= 0.8; P.vz *= 0.8; } else if (clock.value > told) { told = clock.value + 9; ui.hint('the ice is slippery. she needs warm clothes and her skates first'); menu(); } }
  function solid(z) {
    const w = world(), [a, b, c, d] = w.bounds; if (place === 'outside') { if (wear.skates) return rim(1.05, ISLE.reach); P.x = clamp(P.x, a, c); P.z = clamp(P.z, b, d); out4(w.blocks, 0.25); const way = Math.atan2((P.z - ISLE.z) / ISLE.rz, (P.x - ISLE.x) / ISLE.rx) - Math.PI / 4; return rim(0, Math.abs(way) < 0.24 ? 0.95 : 0.86); }
    if (place === 'music') { P.x = clamp(P.x, a, c); P.z = clamp(P.z, b, d); return out4(w.blocks, 0.15); }
    if (P.level === 2) { P.x = clamp(P.x, S.x0 + 0.2, S.x1); if (P.z > S.z1) P.level = 0; else if (P.z < S.z0 - 0.1) P.level = 1; return; }
    if (P.level === 1) { if (P.x > S.x0 + 0.1 && P.z > S.z0 - 0.1) { P.level = 2; return; } P.x = clamp(P.x, -4.1, c); P.z = clamp(P.z, b, -0.8 + (P.x > S.x0 + 0.1 ? 1 : 0)); return out4(w.loft, 0.12); }
    P.x = clamp(P.x, a, c); P.z = clamp(P.z, b, d); if (P.x > S.x0 - 0.35 && P.z < S.z1 && P.z > S.z0 - 0.7) { if (z >= S.z1 - 0.05 && P.x > S.x0) P.level = 2; else if (z <= S.z0 - 0.65) P.z = S.z0 - 0.7; else P.x = S.x0 - 0.35; } out4(w.blocks, 0.16);
  }
  const feet = [[0, 0], [0, 0]], m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), v3 = new THREE.Vector3(); let snap = true, last = 0, lean = 0, nearLake = false;
  const cuts = (gap = 0.14) => { const c = Math.cos(P.h), n = Math.sin(P.h); [-1, 1].forEach((side, i) => { const now = [P.x + c * gap * side, P.z - n * gap * side]; const far = Math.hypot(now[0] - feet[i][0], now[1] - feet[i][1]); if (far < gap * 1.6) return; if (far < 1.2) out.cut(feet[i], now); feet[i] = now; }); };
  function step(dt) {
    const t = (clock.value += dt), w = world(); let x = 0, z = 0, push = 0; w.update(t, dt); life?.step(dt, true); for (let i = timers.length - 1; i >= 0; i--) if ((timers[i].t -= dt) <= 0) { const [q] = timers.splice(i, 1); q.f(); }
    const both = place === 'outside' ? [hero, twin] : [hero], iced = wear.skates && !rest; let side = 0;
    document.body.classList.toggle('show', !!(iced && skater.busy && skater.program));
    if (iced && skater.busy) {
      const s = skater.step(dt); if (P.y < 0.02) cuts(s.turning ? 0.06 : 0.12); if (s.turning && (last += dt) > 0.12) { last = 0; puff(1, 0.3); } audio.drive(s.turning ? 6 : P.y > 0.02 ? 0 : 5); lean = 0;
      for (const h of both) { h.root.position.set(P.x, P.y + 0.14, P.z); h.root.rotation.set(0, P.h, 0); h.pose(dt, t, s.pose, s.speed); } if (!skater.busy) { endMusic(); menu(); }
    } else if (!rest) {
      const f = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0) - thumb.y, s = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + thumb.x, m = Math.min(1, Math.hypot(f, s)); if (doing) { /* she stands still while she works */ }
      else if (m > 0.1) { x = (Math.cos(yaw) * s - Math.sin(yaw) * f) / Math.hypot(f, s); z = (-Math.sin(yaw) * s - Math.cos(yaw) * f) / Math.hypot(f, s); side = s; push = m * (keys.has('run') ? 1.45 : 1); goal = null; if (spot) { leave(); menu(); } }
      else if (goal) { const [gx, gz] = goal.list[0], d = Math.hypot(gx - P.x, gz - P.z), end = goal.list.length === 1; if (d < (iced ? 0.8 : end ? 0.2 : 0.3) || stuck > 1.2) { stuck = 0; goal.list.shift(); if (!goal.list.length) { const g = goal; goal = null; P.vx *= 0.3; P.vz *= 0.3; g.then?.(); if (rest || busy) return aim(dt, t); } } else { x = (gx - P.x) / d; z = (gz - P.z) / d; push = Math.min(1, end ? 0.25 + d * 0.5 : 1); } }
      if (push && !moved) { moved = true; if (place === 'outside' && farGoal > 0.7) farGoal = 0.45; }
      const top = 5.4 * push, x0 = P.x, z0 = P.z;
      if (iced) { // on the ice: slow to start, slow to stop
        if (push) { P.vx += x * 12 * push * dt; P.vz += z * 12 * push * dt; } const drag = push ? (goal ? 1.5 : 0.75) : 0.35; P.vx *= Math.exp(-drag * dt); P.vz *= Math.exp(-drag * dt); if (goal) { const sp = Math.hypot(P.vx, P.vz), q = 1 - Math.exp(-dt * 3); P.vx += (x * sp - P.vx) * q; P.vz += (z * sp - P.vz) * q; }
      } else { const q = 1 - Math.exp(-dt * 11); P.vx += (x * top - P.vx) * q; P.vz += (z * top - P.vz) * q; }
      P.x += P.vx * dt; P.z += P.vz * dt; solid(z0); const real = Math.hypot(P.x - x0, P.z - z0) / Math.max(dt, 1e-4); if (goal) stuck = real < 0.4 ? stuck + dt : 0; if (Math.hypot(P.vx, P.vz) > real + 1) { P.vx = (P.x - x0) / dt; P.vz = (P.z - z0) / dt; }
      const sp = Math.hypot(P.vx, P.vz); if (sp > 0.4 && !doing) P.h += turnTo(P.h, iced || push ? Math.atan2(P.vx, P.vz) : P.h) * (1 - Math.exp(-dt * (iced ? 6 : 12)));
      const fl = floorAt(); P.vy -= 23 * dt; P.y += P.vy * dt; const air = P.y > fl + 0.12 && P.level !== 2; if (P.y <= fl || (P.vy < 0 && P.level === 2)) { P.y = fl; P.vy = 0; }
      lean += ((iced ? clamp(turnTo(P.h, Math.atan2(P.vx, P.vz)) * 0.5, -0.4, 0.4) * Math.min(1, sp / 4) : 0) - lean) * Math.min(1, dt * 8);
      const pose = doing ?? (air ? 'jump' : iced ? 'skate' : 'walk'), k = iced ? Math.min(1, sp / 8) : Math.min(1.25, sp / 5.4); for (const h of both) { h.root.position.set(P.x, P.y + (iced ? 0.14 : 0.02), P.z); h.root.rotation.set(0, P.h, -lean); h.pose(dt, t, pose, k); }
      if (iced) { cuts(); if (sp > 3 && (last += dt * sp) > 1.2) { last = 0; puff(1, 0.3); } audio.drive(sp); } else audio.drive(0);
      if (place === 'outside' && !iced) { const n = byLake(); if (n !== nearLake) { nearLake = n; menu(); } }
    } else { const [act, rx, ry, rz, turn] = rest.pose, sway = rest.act === 'swing' ? home.sway ?? 0 : 0; P.x = rx; P.z = rz; P.y = ry; P.vx = P.vz = 0; for (const h of both) { h.root.position.set(rx, ry - (act === 'lie' ? 0 : 0.25), rz); h.root.rotation.set(act === 'lie' ? -Math.PI / 2 : sway, turn, 0, 'YXZ'); h.pose(dt, t, doing ?? (rest.act === 'sofa' && audio.on && audio.music?.playing ? 'listen' : act), 0); } audio.drive(0); }
    const over = rest?.act === 'piano' && handsView; hero.root.visible = !over; if (music) for (const h of music.hands) h.root.visible = over; hero.held && (hero.held.visible = !rest || rest.act === 'bench' || !!doing || !/^(bed|piano)$/.test(rest.act));
    if (player) { player.root.visible = false; if (place === 'hall') player.step(cam, dt, rest?.act === 'sofa', false, audio.music, t); }
    twin.root.visible = place === 'outside'; shade.visible = !rest; shade.position.set(P.x, floorAt() + 0.045, P.z); shade.material.opacity = 0.42 / (1 + (P.y - floorAt()) * 1.4); if (ring.visible) ring.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
    if (place === 'outside') { dust.forEach((d, i) => { d.life = Math.max(0, d.life - dt * 1.7); d.v.y -= 7 * dt; d.p.addScaledVector(d.v, dt); if (d.p.y < 0.03) d.p.y = 0.03; dustMesh.setMatrixAt(i, m4.compose(d.p, q0, v3.setScalar(d.life))); }); dustMesh.instanceMatrix.needsUpdate = true; if (side && !iced) yawGoal -= side * dt * 0.7; } aim(dt, t);
  }
  const at = new THREE.Vector3(), want = new THREE.Vector3(), HOUSE = [-7.2, -7.6, 12, 6.2]; const smooth = (x) => x * x * (3 - 2 * x), inHouse = (x, z, y) => y < 16 && x > HOUSE[0] && x < HOUSE[2] && z > HOUSE[1] && z < HOUSE[3];
  let turned = -99;
  function aim(dt, t) { // from the whole scene (far = 1) to close behind her (far = 0)
    if (rest?.act === 'piano' && handsView) { const to = music.view(cam, W / H < 0.9 ? 2.3 : 0.95); cam.up.set(0, 1, 0); cam.lookAt(to); cam.setViewOffset(W, H, 0, H * 0.05, W, H); snap = true; return; }
    // in a program the camera goes round the island with her, always on the lake side, unless someone has just turned it
    if (place === 'outside' && wear.skates && skater.program && clock.value - turned > 5) yawGoal = yaw + turnTo(yaw, Math.atan2(P.x - 2.5, P.z - 0.5)) * (1 - Math.exp(-dt * 1.4)) * 4;
    const k = snap || calm ? 1 : 1 - Math.exp(-dt * 5); snap = false; yaw += (yawGoal - yaw) * k; pitch += (pitchGoal - pitch) * k; far += (farGoal - far) * (calm ? 1 : 1 - Math.exp(-dt * 2.6)); const wide = Math.max(1, 1.5 / (W / H)), f = smooth(clamp((far - 0.4) / 0.6, 0, 1)), w = world(), slim = wide > 1.5, follow = (a, b) => (slim ? clamp(P.x, a, b) : null);
    let d; if (place === 'outside') { want.set(lerp(P.x, slim ? 2.6 : 3.6, f), lerp(P.y * 0.5 + 1.7, slim ? 6 : 5.4, f), lerp(P.z, 0.5, f)); d = lerp(7.5, 41 * Math.min(wide, 1.5), far); } else { const [mx, my, mz] = w.mid; want.set(lerp(P.x, follow(mx - 5, mx + 5) ?? mx, f), lerp(P.y + 1.4, my, f), lerp(P.z, mz, f)); d = lerp(6.5, w.wide * Math.min(wide, 1.22), far); }
    at.lerp(want, dt === 0 ? 1 : k); const sway = calm ? 0 : Math.sin(t * 0.22) * 0.04 * far, a = yaw + sway, side = ui.open && W > 820 ? W * 0.16 : 0, put = (q) => cam.position.set(at.x + Math.sin(a) * Math.cos(pitch) * q, Math.max(0.5, at.y + Math.sin(pitch) * q), at.z + Math.cos(a) * Math.cos(pitch) * q); put(d);
    if (place === 'outside') { // the house must not stand between her and the camera
      if (far < 0.8 && !drag) { let hidden = false; for (let i = 1; i < 9; i++) { const u = i / 9; if (inHouse(lerp(P.x, cam.position.x, u), lerp(P.z, cam.position.z, u), lerp(1.2, cam.position.y, u))) { hidden = true; break; } } if (hidden && !inHouse(P.x, P.z, 1)) yawGoal = yaw + clamp(turnTo(yaw, Math.atan2(P.x - 1.6, P.z + 1.5)), -1, 1) * 0.35; } for (let q = d; inHouse(cam.position.x, cam.position.z, cam.position.y) && q > 2; ) put((q -= 0.5));
    } else { cam.position.y = Math.min(cam.position.y, place === 'hall' ? 9.6 : 6.6); if (far < 0.6) cam.position.x = clamp(cam.position.x, place === 'hall' ? -8.2 : -7.2, place === 'hall' ? 11.2 : 7.2); }
    cam.lookAt(at); cam.setViewOffset(W, H, side, 0, W, H);
  }
  function pace(ms) { if (settled || document.hidden) return; if (idle > 0) { idle--; return; } times.push(ms); if (times.length < 16) return; const m = times.sort((a, b) => a - b)[8]; times = []; if (m < 24) { before = 0; return; } if ((before && m > before * 0.93) || level === 5) { settled = true; return; } before = m > 55 ? 0 : m; quality(level + (m > 55 ? 2 : 1)); }
  const draw = () => composer.render(); let prev = 0; const loop = (now) => { const ms = now - prev; prev = now; step(clamp(ms / 1000, 0, 0.05)); draw(); pace(ms); };

  ui.init({ door, sound: () => { audio.toggle(); pressed(); menu(); } }); ui.onRun = (on) => { keys.clear(); if (on) renderer.setAnimationLoop(null); else { audio.music?.hush(!audio.on); prev = performance.now(); idle = 12; renderer.setAnimationLoop(loop); canvas.focus(); } }; ui.onClose = () => canvas.focus(); label();
  out.scene.add(hero.root, shade, ring); out.snow.material.uniforms.k.value = H * 0.9; resize(); renderer.shadowMap.needsUpdate = true; step(0.016); snap = true; aim(0, 0); await warm(out.scene); draw(); document.body.classList.add('ready'); prev = performance.now(); renderer.setAnimationLoop(loop);
  ui.hint(touchy ? 'drag on the left to walk, on the right to look around' : 'WASD or click to walk, drag to look around the house', 9000); { const id = location.hash.slice(1); if (id === 'inside') enter('hall'); else if (['projects', 'about', 'hello'].includes(id) || projects.some((p) => p.id === id)) ui.show(id); }
  setTimeout(rooms, 2500);
  if (import.meta.env.DEV) window.app = { P, out, wear, skater, get home() { return home; }, get music() { return music; }, get life() { return life; }, rooms, step, draw, enter, use, goTo, walk, jump, menu, quality, ui, keys, renderer, cam, get place() { return place; }, get rest() { return rest; }, get goal() { return goal; }, get spot() { return spot; }, look: (y, p, f) => { yaw = yawGoal = y; pitch = pitchGoal = p; far = farGoal = f; snap = true; aim(0, 0); }, stop: () => renderer.setAnimationLoop(null) };
}
