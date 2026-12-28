// Lays out the star map once, at build time, so the browser only has to draw it.
// Subjects sit on a ring; ideas orbit their subject; concepts orbit their idea; threads pull gently together.
// Books stand on an outer ring around everything, shelf by shelf.
// Repulsion uses a spatial grid, so the cost grows with the number of stars rather than its square.

const CUT = 200, CUT2 = CUT * CUT;

export function layout({ subjects, ideas, concepts, links, books = [] }) {
  const N = {}, nodes = [];
  nodes.push(N.core = { id: "core", kind: "core", x: 0, y: 0, fx: 1 });
  const total = subjects.length + ideas.length + concepts.length;
  const R = Math.max(440, subjects.length * 28, Math.sqrt(total) * 24);
  subjects.forEach((s, i) => {
    const a = i / subjects.length * Math.PI * 2 - Math.PI / 2;
    nodes.push(N[s.id] = { id: s.id, kind: "hub", x: Math.cos(a) * R, y: Math.sin(a) * R, fx: 1 });
  });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const t of ideas) {
    const h = N[t.subject]; if (!h) continue;
    nodes.push(N[t.id] = { id: t.id, kind: "t", sub: t.subject, x: h.x * 1.3 + (rnd() - .5) * 80, y: h.y * 1.3 + (rnd() - .5) * 80, vx: 0, vy: 0 });
  }
  for (const c of concepts) {
    const p = N[c.parent]; if (!p) continue;
    nodes.push(N[c.id] = { id: c.id, kind: "s", parent: c.parent, x: p.x + (rnd() - .5) * 30, y: p.y + (rnd() - .5) * 30, vx: 0, vy: 0 });
  }
  const L = links.map(l => [N[l[0]], N[l[1]]]).filter(([a, b]) => a && b && a !== b);
  const ts = nodes.filter(n => n.kind === "t"), ss = nodes.filter(n => n.kind === "s"), mv = [...ts, ...ss];

  const ITER = 420, grid = new Map(), key = (i, j) => i * 100003 + j;
  for (let it = 0; it < ITER; it++) {
    const al = 1 - it / ITER;
    grid.clear();
    for (const n of nodes) {
      const k = key(Math.floor(n.x / CUT), Math.floor(n.y / CUT));
      let cell = grid.get(k); if (!cell) grid.set(k, cell = []); cell.push(n);
    }
    for (const a of nodes) {
      const ci = Math.floor(a.x / CUT), cj = Math.floor(a.y / CUT);
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        const cell = grid.get(key(ci + di, cj + dj)); if (!cell) continue;
        for (const b of cell) {
          if (b === a || a.fx) continue; // each node only pushes itself; pairs are visited from both sides
          let dx = b.x - a.x, dy = b.y - a.y; const d2 = dx * dx + dy * dy + .01; if (d2 > CUT2) continue;
          const f = ((a.kind === "s" || b.kind === "s") ? 380 : 1400) / d2, d = Math.sqrt(d2);
          a.vx -= dx / d * f; a.vy -= dy / d * f;
        }
      }
    }
    for (const n of ts) { const h = N[n.sub]; n.vx += (h.x * 1.34 - n.x) * .03; n.vy += (h.y * 1.34 - n.y) * .03; }
    for (const n of ss) { const p = N[n.parent]; n.vx += (p.x - n.x) * .07; n.vy += (p.y - n.y) * .07; }
    for (const [a, b] of L) {
      const k = .0012, dx = (b.x - a.x) * k, dy = (b.y - a.y) * k;
      if (!a.fx) { a.vx += dx; a.vy += dy; } if (!b.fx) { b.vx -= dx; b.vy -= dy; }
    }
    for (const n of mv) {
      n.vx *= .6; n.vy *= .6;
      const m = Math.hypot(n.vx, n.vy), cap = 12 * al + 1;
      if (m > cap) { n.vx *= cap / m; n.vy *= cap / m; }
      n.x += n.vx; n.y += n.vy;
    }
  }
  const pos = {};
  for (const n of nodes) if (n.kind !== "core") pos[n.id] = [Math.round(n.x * 10) / 10, Math.round(n.y * 10) / 10];

  // books go on last, so they never move the stars of the main map
  if (books.length) {
    const GAP = 1.5; // empty places between two shelves
    const slots = books.length + GAP * new Set(books.map(b => b.shelf)).size;
    const far = Math.max(...nodes.map(n => Math.hypot(n.x, n.y)));
    const ring = Math.max(far + 150, slots * 30 / (Math.PI * 2));
    let at = 0;
    books.forEach((b, i) => { // books arrive sorted by shelf
      if (i && b.shelf !== books[i - 1].shelf) at += GAP;
      const a = at++ / slots * Math.PI * 2 - Math.PI / 2;
      pos[b.id] = [Math.round(Math.cos(a) * ring * 10) / 10, Math.round(Math.sin(a) * ring * 10) / 10];
    });
  }
  return pos;
}
