// All the music of the room in one list: the real songs from content.js, in YouTube's own player,
// and after them the songs that the browser makes itself (music.js).
import { songs } from './content.js';
import { makeMusic } from './music.js';

export function makeJukebox(ctx, out) {
  const own = makeMusic(ctx, out), count = songs.length + own.count, bars = new Uint8Array(32); let song = 0, playing = false, hushed = false, frame = null, live = false, at = 0, length = 0, timer = 0;
  const card = document.createElement('div'); card.id = 'tube'; card.className = 'song'; card.hidden = true;
  card.innerHTML = '<section aria-label="Now playing"><header><span></span><button class="pill icon" aria-label="Stop the music"><svg viewBox="0 0 24 24"><path class="wave" d="M6 6l12 12M18 6L6 18"/></svg></button></header><div></div></section>';
  document.body.append(card); const slot = card.querySelector('section > div'), real = () => songs[song];

  // YouTube's player and this page talk in messages
  const say = (m) => frame?.contentWindow?.postMessage(JSON.stringify({ id: 1, channel: 'widget', ...m }), 'https://www.youtube-nocookie.com'), tell = (func) => say({ event: 'command', func, args: [] });
  function unload() { clearInterval(timer); slot.replaceChildren(); frame = null; live = false; at = length = 0; card.hidden = true; }
  function load() {
    const s = real(); unload(); card.hidden = false; card.querySelector('span').textContent = `${s.artist} - ${s.title}`; frame = document.createElement('iframe');
    frame.title = `${s.artist} - ${s.title}`; frame.allow = 'autoplay; encrypted-media; picture-in-picture'; frame.referrerPolicy = 'strict-origin-when-cross-origin'; frame.src = `https://www.youtube-nocookie.com/embed/${s.youtube}?${new URLSearchParams({ autoplay: 1, start: s.start ?? 0, playsinline: 1, rel: 0, enablejsapi: 1, origin: location.origin })}`; slot.replaceChildren(frame);
    timer = setInterval(() => (live ? clearInterval(timer) : say({ event: 'listening' })), 400);
  }
  addEventListener('message', (e) => {
    if (!frame || e.source !== frame.contentWindow || e.origin !== 'https://www.youtube-nocookie.com') return; let m; try { m = JSON.parse(e.data); } catch { return; } live = true; const i = m.info; if (!i || typeof i !== 'object') return;
    if (i.currentTime !== undefined) at = i.currentTime; if (i.duration) length = i.duration; if (i.playerState === 1) playing = true; else if (i.playerState === 2 && !hushed) playing = false; else if (i.playerState === 0) { song = (song + 1) % count; begin(); }
  });
  function begin() { playing = true; hushed = false; if (real()) { own.stop(); load(); } else { unload(); own.skip(song - songs.length - own.song); own.start(); } }
  const box = {
    get playing() { return real() ? playing : own.playing; }, get song() { return real() ? song : songs.length + own.song; }, count, get title() { return real() ? real().file : own.title; }, get artist() { return real()?.artist ?? ''; }, get at() { return real() ? (length ? at / length : 0) : own.at; },
    start() { if (this.playing && !hushed) return; if (real() && frame && live) { playing = true; hushed = false; card.hidden = false; tell('playVideo'); } else begin(); },
    stop() { playing = hushed = false; own.stop(); if (frame && live) { tell('pauseVideo'); card.hidden = true; } else unload(); },
    skip(by) { const on = this.playing; own.stop(); song = (this.song + by + count) % count; unload(); if (on) begin(); else if (!real()) own.skip(song - songs.length - own.song); },
    // one song from the list, from its start
    pick(title) { const i = songs.findIndex((s) => s.title === title); if (i < 0) return; own.stop(); unload(); song = i; begin(); },
    // the sound button
    hush(quiet) { if (!real() || !playing || quiet === hushed) return; hushed = quiet; if (live) tell(quiet ? 'pauseVideo' : 'playVideo'); else if (quiet) unload(); else load(); card.hidden = quiet; },
    // YouTube gives no sound to measure, so the bars of the real songs dance to a beat of their own
    levels() { if (!real()) return own.levels(); const t = performance.now() / 1000, beat = Math.exp(-((t * 2) % 1) * 3.2); for (let i = 0; i < 32; i++) bars[i] = 255 * Math.min(1, Math.max(0.06, (0.25 + beat * 0.65 * (1 - i / 22) + Math.sin(t * (3.1 + i * 0.73) + i * 2.1) * 0.2) * (1 - i / 30))); return bars; },
    closed: () => {},
  };
  card.querySelector('button').onclick = () => { box.stop(); box.closed(); }; return box;
}
