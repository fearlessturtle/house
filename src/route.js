// Finds a way around things: a grid over the floor, and the shortest path through its free cells.
const CELL = 0.3;
export function makeGrid([x0, z0, x1, z1], blocks, room = 0.3) {
  const w = Math.ceil((x1 - x0) / CELL) + 1, h = Math.ceil((z1 - z0) / CELL) + 1, free = new Uint8Array(w * h).fill(1), X = (i) => x0 + i * CELL, Z = (j) => z0 + j * CELL;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) for (const [a, b, c, d] of blocks) if (X(i) > a - room && X(i) < c + room && Z(j) > b - room && Z(j) < d + room) { free[j * w + i] = 0; break; }
  const cell = (x, z) => { const i = Math.max(0, Math.min(w - 1, Math.round((x - x0) / CELL))), j = Math.max(0, Math.min(h - 1, Math.round((z - z0) / CELL))); if (free[j * w + i]) return j * w + i; let best = -1, d = 1e9; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) { const q = (a - i) ** 2 + (b - j) ** 2; if (q < d && free[b * w + a]) { d = q; best = b * w + a; } } return best; };
  const clear = (a, b) => { const ax = a % w, ay = Math.floor(a / w), bx = b % w, by = Math.floor(b / w), n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) * 2; for (let i = 1; i < n; i++) { const u = i / n; if (!free[Math.round(ay + (by - ay) * u) * w + Math.round(ax + (bx - ax) * u)]) return false; } return true; };
  return (from, to) => {
    const s = cell(...from), e = cell(...to); if (s === e || s < 0) return [to]; const cost = new Float32Array(w * h).fill(1e9), came = new Int32Array(w * h).fill(-1), open = [[0, s]]; cost[s] = 0;
    while (open.length) { let m = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[m][0]) m = i; const [, c] = open[m]; open[m] = open[open.length - 1]; open.pop(); if (c === e) break; const i = c % w, j = Math.floor(c / w);
      for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const p = i + a, q = j + b, n = q * w + p; if ((!a && !b) || p < 0 || q < 0 || p >= w || q >= h || !free[n] || (a && b && !(free[j * w + p] && free[q * w + i]))) continue; const g = cost[c] + (a && b ? 1.414 : 1); if (g < cost[n] - 1e-4) { cost[n] = g; came[n] = c; open.push([g + Math.hypot(p - (e % w), q - Math.floor(e / w)), n]); } } }
    if (came[e] < 0) return [to]; const cells = [e]; while (cells[0] !== s) cells.unshift(came[cells[0]]); const out = []; let at = 0; while (at < cells.length - 1) { let n = cells.length - 1; while (n > at + 1 && !clear(cells[at], cells[n])) n--; out.push([X(cells[n] % w), Z(Math.floor(cells[n] / w))]); at = n; } out[out.length - 1] = to; return out;
  };
}
