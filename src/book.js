import { SITE } from './content.js';
// The books you can read from the first page to the last, with pages that turn. `mark` is the
// line that the ribbon goes to; `line` is how the page at the front quotes it.
const LINE = 21, ROWS = 25, WIDTH = 372, SIZE = 14, FONT = `${SIZE}px Consolas, "Cascadia Code Variable", monospace`;
export const VOLUMES = {
  wuthering: { file: 'wuthering-heights', title: 'Wuthering Heights', by: 'Emily Brontë', year: 1847, cover: '#6f86d8', ink: '#5a70c4', line: 'he is more myself than i am', mark: 'he’s more myself than I am', from: 'Catherine, chapter IX' },
  frankenstein: { file: 'frankenstein', title: 'Frankenstein', by: 'Mary Shelley', year: 1818, cover: '#a994d6', ink: '#6a4f9a', line: 'Beware, for I am fearless and therefore powerful.', mark: 'Beware, for I am fearless and therefore powerful', from: 'the creature, chapter 20' },
  pride: { file: 'pride-and-prejudice', title: 'Pride and Prejudice', by: 'Jane Austen', year: 1813, cover: '#7fc4a8', ink: '#2f6a55', line: 'You must allow me to tell you how ardently I admire and love you.', mark: 'You must allow me to tell you how ardently I admire and love you', from: 'Mr. Darcy, chapter 34' },
  eyre: { file: 'jane-eyre', title: 'Jane Eyre', by: 'Charlotte Brontë', year: 1847, cover: '#e889b4', ink: '#a03a6e', line: 'I am no bird; and no net ensnares me.', mark: 'I am no bird; and no net ensnares me', from: 'Jane, chapter XXIII' },
};

export function makeBook(onClose, onTurn) {
  const root = document.createElement('div'); root.id = 'book'; root.hidden = true; root.setAttribute('role', 'dialog');
  root.innerHTML = '<div class="tome"><i class="hand l"></i><i class="hand r"></i><div class="cover"></div><div class="page l"></div><div class="page r"></div><div class="leaf" hidden><div class="page r"></div><div class="page l"></div></div><button class="ribbon" aria-label="Go to the marked line"></button><button class="turn back" aria-label="Previous page"><svg viewBox="0 0 24 24"><path class="wave" d="M15 5l-7 7 7 7"/></svg></button><button class="turn next" aria-label="Next page"><svg viewBox="0 0 24 24"><path class="wave" d="M9 5l7 7-7 7"/></svg></button></div>';
  document.body.append(root); const $ = (s) => root.querySelector(s), tome = $('.tome'), left = $('.tome > .page.l'), right = $('.tome > .page.r'), leaf = $('.leaf'), front = leaf.children[0], back = leaf.children[1];
  const laid = {}; let vol = VOLUMES.wuthering, pages = null, love = 2, at = 0, side = 1, busy = false, queued = 0, run = null, one = false; // at: the left page that is open; side: which one a phone shows

  // break the text into lines and the lines into pages
  function lay(text) {
    const x = document.createElement('canvas').getContext('2d'); x.font = FONT; const wide = new Map(), measure = (w) => { let v = wide.get(w); if (v === undefined) wide.set(w, (v = x.measureText(w).width)); return v; }, space = measure(' ');
    const out = [{ kind: 'title' }, { kind: 'quote' }]; let page = null; const fresh = () => { page = { lines: [] }; out.push(page); }, put = (l) => { if (page.lines.length >= ROWS) fresh(); page.lines.push(l); return out.length - 1; };
    for (const para of text.split('\n')) {
      if (/^(CHAPTER [IVXL\d]+|LETTER \d+|PREFACE)$/.test(para)) { fresh(); page.lines.push({}, { t: para, kind: 'head' }, {}); continue; }
      const words = para.split(' '), marked = para.indexOf(vol.mark); let row = [], used = 22, first = true, chars = 0, from = 0;
      const flush = (last) => { const t = row.join(' '), l = { t, first, last }; if (marked >= 0) { const a = Math.max(0, marked - from), b = Math.min(t.length, marked + vol.mark.length - from); if (b > a && a < t.length) l.mark = [a, b]; } const n = put(l); if (l.mark) love = n; from = chars; row = []; used = 0; first = false; };
      for (const w of words) { const v = measure(w); if (row.length && used + space + v > WIDTH) flush(false); used += (row.length ? space : 0) + v; row.push(w); chars += w.length + 1; } flush(true);
    }
    return out;
  }
  function fill(el, n) {
    el.replaceChildren(); const p = pages[n]; el.classList.toggle('none', !p); if (!p) return; const add = (cls, text, to = el) => { const d = document.createElement(cls === 'mark' ? 'mark' : 'div'); if (cls !== 'mark') d.className = cls; d.textContent = text; to.append(d); return d; };
    if (p.kind === 'title') { add('big', vol.title); add('by', vol.by); add('by small', vol.year); return; }
    if (p.kind === 'quote') { add('love', vol.line); add('by', '♥'); add('by small', vol.from); return; }
    for (const l of p.lines) { const d = add('line' + (l.kind ? ' ' + l.kind : '') + (l.first ? ' first' : '') + (l.t && !l.last && !l.kind ? ' full' : ''), ''); if (l.mark) { d.append(l.t.slice(0, l.mark[0])); add('mark', l.t.slice(...l.mark), d); d.append(l.t.slice(l.mark[1])); } else d.textContent = l.t ?? ''; }
    add('no', n + 1);
  }
  const show = () => { fill(left, at); fill(right, at + 1); tome.classList.toggle('left', one && side === 0); $('.back').disabled = at === 0 && (!one || side === 0); $('.next').disabled = at + 2 >= pages.length && (!one || side === 1); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function open(to) { // turn one leaf, however many pages it skips
    to -= to % 2; if (busy || to === at || to < 0 || to >= pages.length) return; onTurn(); const ahead = to > at; if (calm) { at = to; return show(); } busy = true;
    if (ahead) { fill(front, at + 1); fill(back, to); fill(right, to + 1); } else { fill(front, to + 1); fill(back, at); fill(left, to); } leaf.hidden = false;
    run = leaf.animate([{ transform: `rotateY(${ahead ? 0 : -180}deg)` }, { transform: `rotateY(${ahead ? -180 : 0}deg)` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }); run.onfinish = run.oncancel = () => { if (!busy) return; busy = false; at = to; show(); leaf.hidden = true; more(); };
  }
  // clicks that came while a page was still turning
  function more() { if (!queued) return; const d = Math.sign(queued), rest = queued - d; queued = 0; turn(d); queued = rest; if (!rest) return; if (busy) run.updatePlaybackRate(3); else more(); }
  function turn(d) { if (!pages || busy) { queued += d; run?.updatePlaybackRate(3); return; } if (one && ((d > 0 && side === 0) || (d < 0 && side === 1))) { side = d > 0 ? 1 : 0; onTurn(); return show(); } if (one && at + d * 2 >= 0 && at + d * 2 < pages.length) side = d > 0 ? 0 : 1; open(at + d * 2); }
  const fit = () => { one = innerWidth < innerHeight * 0.95; const w = one ? 470 : 1010, s = Math.min((innerWidth - (one ? 16 : 60)) / w, (innerHeight - (one ? 150 : 90)) / 640, 1.5); tome.style.setProperty('--s', s); tome.classList.toggle('one', one); if (pages) show(); };
  addEventListener('resize', () => root.hidden || fit());
  $('.next').onclick = () => turn(1); $('.back').onclick = () => turn(-1); $('.ribbon').onclick = () => { if (!pages) return; const n = at === love - (love % 2) ? 0 : love; side = n ? love % 2 : 1; if (n - (n % 2) === at) show(); else open(n); };
  let x0 = null; root.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); root.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (e.target.closest('button')) return; if (Math.abs(d) > 45) return turn(d < 0 ? 1 : -1); if (!e.target.closest('.tome')) return onClose(); const r = tome.getBoundingClientRect(), middle = one ? innerWidth * 0.4 : r.left + r.width / 2; turn(at === 0 || e.clientX > middle ? 1 : -1); });
  root.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 20) turn(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  return {
    root, turn, get at() { return at; }, get pages() { return pages; }, get love() { return love; },
    async show(id = 'wuthering') {
      const v = vol = VOLUMES[id], front2 = [{ kind: 'title' }, { kind: 'quote' }]; root.setAttribute('aria-label', v.title); root.style.setProperty('--cover', v.cover); root.style.setProperty('--ink2', v.ink); root.hidden = false; at = 0; side = 1; busy = false; queued = 0; run = null; leaf.getAnimations().forEach((a) => a.cancel()); leaf.hidden = true;
      if (!laid[id]) { pages = front2; fit(); pages = null; try { const r = await fetch(`${SITE}/books/${v.file}.txt`); if (!r.ok) throw new Error(r.status); const text = await r.text(); await document.fonts?.load(FONT); const now = vol; vol = v; laid[id] = { pages: lay(text), love }; vol = now; } catch { return; } if (vol !== v || root.hidden) return; }
      ({ pages, love } = laid[id]); fit(); more();
    },
    hide() { root.hidden = true; },
  };
}
