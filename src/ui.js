// The parts of the page that are not 3D: buttons, the side panel and the projects that open on top.
import { me, projects } from './content.js';

const $ = (s) => document.querySelector(s);
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v); e.append(...kids.flat().filter((x) => x != null)); return e; };
const link = (l, cls = 'btn quiet') => el('a', { class: cls, href: l.url, ...(l.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' }) }, l.label), mine = me.links.filter((l) => l.url);
const setHash = (u) => { try { history.replaceState(null, '', u); } catch { /* fine without */ } };
const find = (id) => projects.find((p) => p.id === id);

const opener = (p) => (p.app ? el('button', { class: 'btn', onclick: () => ui.app(p.id) }, 'Open') : null);
const one = (p) => [el('p', { class: 'kind' }, p.kind), el('h2', { id: 'panel-title' }, p.title), el('p', { class: 'lead' }, p.summary), el('div', { class: 'row' }, opener(p), (p.links ?? []).map((l) => link(l))),
  p.images?.length ? el('div', { class: 'shots', tabindex: '0', 'aria-label': `Pictures of ${p.title}` }, p.images.map((i) => el('img', { src: i.src, alt: i.alt, width: 1120, height: 630, loading: 'lazy' }))) : null, (p.text ?? []).map((t) => el('p', {}, t)), p.points?.length ? el('ul', {}, p.points.map((t) => el('li', {}, t))) : null, el('p', { class: 'tech' }, `Made with ${(p.tech ?? []).join(', ')}`)];
const all = () => [el('h2', { id: 'panel-title' }, 'Projects'), projects.map((p) => el('article', {}, el('h3', {}, p.title), el('p', {}, p.summary), el('p', { class: 'tech' }, (p.tech ?? []).join(', ')), el('div', { class: 'row' }, opener(p), el('button', { class: 'btn quiet', onclick: () => ui.show(p.id) }, 'Read more'), (p.links ?? []).map((l) => link(l))))),
  el('h2', {}, 'The pink room'), el('p', {}, 'The study of this house is my first site: a pink room, and a dragon that flies between floating islands.'), el('div', { class: 'row' }, el('a', { class: 'btn quiet', href: 'https://fearlessturtle.github.io/' }, 'Go to the pink room'))];
const about = () => [el('h2', { id: 'panel-title' }, me.name), el('p', { class: 'lead' }, me.intro), el('div', { class: 'row' }, me.cvUrl ? link({ label: 'Open my CV', url: me.cvUrl }, 'btn') : null, mine.map((l) => link(l)))];
const hello = () => [el('h2', { id: 'panel-title' }, 'Say hello'), el('p', { class: 'lead' }, 'You can find me here:'), el('div', { class: 'row' }, mine.map((l) => link(l, 'btn')))];

export const ui = {
  open: null, running: false, onRun: () => {}, onClose: () => {},
  init({ door, sound }) { $('#b-door').onclick = door; $('#b-projects').onclick = () => this.show('projects'); $('#b-hello').onclick = () => this.show('hello'); $('#b-sound').onclick = sound; $('#close').onclick = () => this.hide(); if (me.cvUrl) $('#b-cv').href = me.cvUrl; else $('#b-cv').hidden = true; },
  show(id) { const p = find(id); $('#panel-body').replaceChildren(...(p ? one(p) : id === 'about' ? about() : id === 'hello' ? hello() : all()).flat().filter(Boolean)); $('#panel').hidden = false; $('#panel').scrollTop = 0; document.body.classList.add('reading'); this.open = id; setHash(`#${id}`); $('#close').focus({ preventScroll: true }); },
  hide() { if (!this.open) return; this.open = null; $('#panel').hidden = true; document.body.classList.remove('reading'); setHash(location.pathname); this.onClose(); },
  // the things that she can do right now; the number keys press them as well
  acts(list) { const box = $('#acts'); this.list = list ?? []; box.hidden = !this.list.length; document.body.classList.toggle('acting', !box.hidden); box.replaceChildren(...this.list.map((a, i) => el('button', { ...(a.off ? { disabled: '' } : {}), onclick: () => a.run?.() }, a.off ? null : el('kbd', {}, String(i + 1)), a.label))); document.body.style.setProperty('--acts', `${box.offsetHeight}px`); },
  press(n) { const a = this.list?.[n]; if (!a || a.off) return false; a.run?.(); return true; },
  figure(text) { const f = $('#figure'); f.textContent = text; f.classList.toggle('on', !!text); },
  // a project that runs on top of the house, which rests in the meantime
  app(id) { const p = find(id); this.frame(p.app, p.title); },
  frame(src, title, back = '') {
    const box = $('#inside'), frame = el('iframe', { src, title, allow: 'fullscreen; autoplay; encrypted-media' }); $('#inside-close').classList.toggle('wide', !!back); $('#inside-close').textContent = back || '×'; box.prepend(frame); box.hidden = false; this.running = true; this.onRun(true);
    const end = () => { removeEventListener('keydown', esc, true); box.hidden = true; frame.remove(); this.running = false; this.onRun(false); }, esc = (e) => { if (e.code === 'Escape') { e.stopPropagation(); end(); } }; addEventListener('keydown', esc, true); $('#inside-close').onclick = end; $('#inside-close').focus();
  },
  hint(text, ms = 7000) { const h = $('#hint'); h.textContent = text; h.classList.add('on'); clearTimeout(this.timer); this.timer = setTimeout(() => h.classList.remove('on'), ms); },
  tag(text, x, y) { const t = $('#tag'); t.classList.toggle('on', !!text); if (text) { t.textContent = text; t.style.translate = `${Math.min(x + 16, innerWidth - t.offsetWidth - 8)}px ${y + 18}px`; } },
};
