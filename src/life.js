// Daily life in the house: food, the washing, clothes and skates.
// Every place answers with the things that she can do there; the buttons at the bottom show them.
import { item } from './food.js';
import { BITE } from './hero.js';
import { VOLUMES } from './book.js';

const FOOD = { milk: ['the milk', 'Drink it'], juice: ['the juice', 'Drink it'], cake: ['the cake', 'Eat it'], friedEggs: ['the fried eggs', 'Eat it'], spaghetti: ['the spaghetti', 'Eat it'] }, PLATED = ['friedEggs', 'spaghetti', 'cake'], BITES = 5;

export function makeLife(c) { // c: home, heroes, wear, script, do, ui, audio, hold helpers from main.js
  const { on } = c.home, S = { held: null, meal: null, eggs: '', pasta: '', wash: '', plate: false, boil: 0, t: 0 }, say = (t) => c.ui.hint(t, 6000), beep = (a, b = a) => c.audio.tone('sine', a, b, 0.16, 0.12);
  const carry = (kind) => { S.held = kind; for (const h of c.heroes) h.hold(kind ? item(kind) : null); }, dress = () => { for (const h of c.heroes) { Object.assign(h.wear, c.wear); h.dress(); } c.home.coat.visible = !c.wear.winter; c.home.shoes.visible = !(c.wear.skates || S.held === 'skates'); c.dressed?.(); }, table = (kind) => { const d = c.home.dish; d.clear(); if (kind) d.add(item('empty')); if (PLATED.includes(kind)) d.add(item(kind, true)); S.plate = kind === 'empty'; S.meal = d.children[1] ? kind : null; if (kind && c.rest()) d.position.x = c.home.table.x + (c.rest() === 'seatR' ? 1 : -1) * 0.62; };
  const free = () => { if (S.held === 'skates') { carry(null); dress(); } else if (S.held) carry(null); };

  // each of these is a small story that stops when the visitor walks away
  const take = (kind) => c.script(async (s) => { await s.go('fridge'); on.fridge = true; beep(420, 620); await s.do('use', 0.9); free(); carry(kind); await s.wait(0.3); on.fridge = false; say(kind === 'eggs' ? 'now to the stove' : `she has ${FOOD[kind][0]}`); });
  const fry = () => c.script(async (s) => { if (S.held !== 'eggs') { await s.go('fridge'); on.fridge = true; await s.do('use', 0.8); free(); carry('eggs'); await s.wait(0.2); on.fridge = false; } await s.go('stove'); on.hob |= 2; await s.do('use', 1.1); carry(null); S.eggs = 'on'; on.egg = 0.05; c.audio.noise(5200, 2.4, 0.12); say('the eggs are frying'); });
  const boil = () => c.script(async (s) => { await s.go('stove'); on.hob |= 1; S.pasta = 'on'; on.boil = 0.1; await s.do('use', 1.2); say('the water boils, and then the spaghetti goes in'); });
  const serve = (kind) => c.script(async (s) => { await s.go('stove'); await s.do('use', 0.9); free(); if (kind === 'friedEggs') { on.hob &= 1; on.egg = 0; S.eggs = ''; } else { on.hob &= 2; on.pasta = on.boil = 0; S.pasta = ''; } carry(kind); beep(620, 820); say('breakfast is better at the table'); await s.go('seatL'); });
  const seat = () => /^seat/.test(c.rest() ?? '') && c.rest(), yum = (kind) => say(kind === 'milk' || kind === 'juice' ? 'nice and cold' : 'that was good'), gulp = () => { for (const n of [0, 1, 2]) c.audio.tone('triangle', 300 + n * 60, 220, 0.09, 0.08, n * 0.18); };
  // at the table the plate stands in front of her, and the food on it gets less with every bite
  const dine = () => c.script(async (s) => { const kind = S.meal, food = c.home.dish.children[1], left = food.scale.x; for (let i = 1; i <= BITES; i++) { await s.do('dine', BITE); const q = left * Math.cbrt(1 - i / (BITES + 1)); food.scale.setScalar(q); c.audio.tone('triangle', 320, 240, 0.07, 0.06); } table('empty'); gulp(); yum(kind); });
  const eat = () => c.script(async (s) => { const kind = S.held, plated = PLATED.includes(kind); await s.do(c.rest() ? 'eat' : 'use', plated ? 4.6 : 2.6); gulp(); carry(plated ? 'empty' : null); yum(kind); });
  const washUp = () => c.script(async (s) => { if (S.plate) { table(null); carry('empty'); } await s.go('tap'); on.tap = true; c.audio.noise(2600, 1.6, 0.1); await s.do('use', 1.8); on.tap = false; carry(null); say('the plate is clean'); });
  const laundry = () => c.script(async (s) => { await s.go('washer'); await s.do('use', 1); on.dirty = false; S.wash = 'on'; on.wash = 1; S.t = 9; beep(500, 700); say('the machine is washing'); });
  const collect = () => c.script(async (s) => { await s.go('washer'); await s.do('use', 1); free(); S.wash = ''; carry('clothes'); say('the clean clothes go upstairs, into the wardrobe'); });
  const store = () => c.script(async (s) => { await s.go('wardrobe'); on.wardrobe = true; await s.do('use', 1.4); carry(null); on.shirts = 4; beep(620, 880); say('everything is folded and in its place'); });
  const winter = (yes) => c.script(async (s) => { await s.go('wardrobe'); on.wardrobe = true; await s.do('use', 1.1); c.wear.winter = yes; if (!yes && S.held === 'skates') carry(null); if (!yes && !on.dirty && !S.wash && on.shirts > 1) { on.dirty = true; on.shirts = 1; } dress(); c.audio.star(); say(yes ? 'soft and warm. now the skates' : 'back in her usual clothes'); });
  const skates = () => c.script(async (s) => { await s.go('wardrobe'); on.wardrobe = true; if (!c.wear.winter) { await s.do('use', 1); c.wear.winter = true; dress(); c.audio.star(); await s.wait(0.5); } await s.do('use', 0.9); free(); carry('skates'); dress(); beep(700, 1000); say('she has the skates. off to the lake'); });
  const B = (label, run, off) => ({ label, run, off }), eatIt = () => (S.meal && seat() ? [B(FOOD[S.meal][1], dine)] : FOOD[S.held] ? [B(FOOD[S.held][1], eat)] : []);
  const cooker = () => [S.eggs === 'done' ? B('Put the eggs on a plate', () => serve('friedEggs')) : S.eggs ? B('The eggs are frying', null, true) : B('Fry eggs', fry), S.pasta === 'done' ? B('Serve the spaghetti', () => serve('spaghetti')) : S.pasta ? B('The spaghetti is cooking', null, true) : B('Cook spaghetti', boil)];
  const read = () => Object.entries(VOLUMES).map(([id, v]) => B(v.title, () => c.read(id)));

  return {
    S, carry, dress, eat, dine, skates, winter, fry, boil, laundry, collect, store, take, serve,
    menu(spot) {
      const h = S.held;
      switch (spot) {
        case 'fridge': if (h) break; return [B('Take eggs', () => take('eggs')), B('Take the cake', () => take('cake')), B('Take milk', () => take('milk')), B('Take juice', () => take('juice'))];
        case 'stove': return cooker();
        case 'tap': return [...(h === 'empty' ? [B('Wash the plate', washUp)] : []), B(on.tap ? 'Turn the tap off' : 'Turn the tap on', () => { on.tap = !on.tap; c.audio.noise(2600, 0.6, 0.08); c.menu(); })];
        case 'washer': return [h === 'clothes' ? B('Take them to the wardrobe', store) : S.wash === 'done' ? B('Take the clean clothes', collect) : S.wash ? B('The machine is washing', null, true) : on.dirty ? B('Wash the clothes', laundry) : B('Everything is clean', null, true)];
        case 'wardrobe': return [...(h === 'clothes' ? [B('Put the clothes away', store)] : []), c.wear.winter ? B('Put on her usual clothes', () => winter(false)) : B('Put on the fluffy winter clothes', () => winter(true)), h === 'skates' ? B('Put the skates back', () => c.script(async (s) => { await s.do('use', 0.8); carry(null); dress(); })) : B('Take the ice skates', skates)];
        case 'seatL': case 'seatR': return [...eatIt(), ...(S.plate ? [B('Wash the plate', washUp)] : []), B('Get up', c.rise)];
        case 'sofa': return [B(c.audio.music?.playing && c.audio.on ? 'Pause the music' : 'Play the music', () => c.key('play')), B('Next song', () => c.key('next')), ...eatIt(), B('Get up', c.rise)];
        case 'chair1': case 'chair2': return [...eatIt(), ...read(), B('Get up', c.rise)];
        case 'books': return read();
        case 'swing': return [...eatIt(), B('Get up', c.rise)];
        case 'bed': return [B('Get up', c.rise)];
        case 'vanity': return [B('Get up', c.rise)];
      }
      if (h === 'skates') return [B('Go to the lake', c.lake)]; if (h === 'clothes') return [B('Put them in the wardrobe', store)]; if (h === 'eggs') return [B('Fry them', fry), B('Put them back', () => { carry(null); c.menu(); })]; if (h === 'empty') return [B('Wash the plate', washUp)]; if (FOOD[h]) return [...(PLATED.includes(h) ? [B('Sit at the table', () => c.script((s) => s.go('seatL')))] : []), ...eatIt(), ...(h === 'spaghetti' || h === 'friedEggs' ? [] : [B('Put it back', () => { carry(null); c.menu(); })])];
      const out = []; if (S.eggs === 'done' || S.pasta === 'done') out.push(...cooker().filter((b) => !b.off && /plate|Serve/.test(b.label))); if (S.wash === 'done') out.push(B('Take the clean clothes', collect)); return out.length ? out : null;
    },
    step(dt, visible) {
      // she puts the plate down when she sits at the table, and takes the rest with her when she gets up
      if (seat() && !S.meal && (PLATED.includes(S.held) || S.held === 'empty')) { const kind = S.held; table(kind); carry(null); if (visible) c.menu(); } else if (S.meal && !seat() && !S.held) { const kind = S.meal; table(null); carry(kind); if (visible) c.menu(); }
      const ping = (t) => { c.audio.chime(); if (visible) say(t); c.menu(); };
      if (S.eggs === 'on') { on.egg = Math.min(1, on.egg + dt / 6); if (on.egg === 1) { S.eggs = 'done'; ping('the eggs are ready'); } }
      if (S.pasta === 'on') { if (on.boil < 1) on.boil = Math.min(1, on.boil + dt / 2.5); else { on.pasta = Math.min(1, on.pasta + dt / 7); if (on.pasta === 1) { S.pasta = 'done'; ping('the spaghetti is ready'); } } }
      if (S.wash === 'on' && (S.t -= dt) < 0) { S.wash = 'done'; on.wash = 0; ping('the washing is done'); }
    },
  };
}
