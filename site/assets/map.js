// The interactive star map: a preview on the home page, and the whole window at /map/.
// Star positions are worked out at build time (scripts/layout.mjs); this file only draws them.
// Everything is painted on one <canvas>, at most once per animation frame and only when something changed,
// so panning and zooming stay smooth however many stars the book holds.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const $ = id => document.getElementById(id);
  const html = document.documentElement, root = html.dataset.root || "";
  const FULL = html.dataset.page == "map";
  const cv = $("mapcv"); if (!cv) return;

  window.bookData().then(build, () => { $("loading").textContent = "The map couldn't load. Every page is still listed in the index of subjects."; });

  function build(D) {
    $("loading").remove();
    const g = cv.getContext("2d");
    const fig = $("fig"), panel = $("panel"), side = $("side"), explore = $("map");
    const C = Object.fromEntries(D.subjects.map(s => [s.id, s]));
    const P = D.pos || {};
    const N = {}, nodes = [];
    const at = id => P[id] || [0, 0];
    nodes.push(N.core = { id: "core", kind: "core", name: "Knowledge", x: 0, y: 0, deg: 0 });
    D.subjects.forEach(s => { const [x, y] = at(s.id); nodes.push(N[s.id] = { id: s.id, kind: "hub", sub: s.id, name: s.name, desc: s.summary, url: s.url, written: s.written, x, y, deg: 0 }); });
    D.ideas.forEach(t => { if (!N[t.subject]) return; const [x, y] = at(t.id); nodes.push(N[t.id] = { id: t.id, kind: "t", sub: t.subject, name: t.name, desc: t.summary, url: t.url, written: t.written, x, y, deg: 0, kids: [] }); });
    D.concepts.forEach(c => {
      const p = N[c.parent]; if (!p || p.kind != "t") return; const [x, y] = at(c.id);
      const n = { id: c.id, kind: "s", sub: p.sub, parent: p.id, name: c.name, desc: c.summary, url: c.url, written: c.written, x, y, deg: 0 };
      p.kids.push(n); nodes.push(N[c.id] = n);
    });
    // books stand on an outer ring and only show in the Library view
    const books = D.books.map(b => { const [x, y] = at(b.id); return N[b.id] = { id: b.id, kind: "b", sub: "library", shelf: b.shelf, name: b.name, desc: `by ${b.author}`, url: b.url, written: true, x, y, deg: 0 }; });
    if (D.library) C.library = D.library;
    const isBook = n => n.kind == "b";
    const allLinks = D.links.filter(l => N[l[0]] && N[l[1]] && l[0] != l[1] && N[l[0]].kind != "core" && N[l[1]].kind != "core");
    const ideaLinks = allLinks.filter(l => !isBook(N[l[0]]) && !isBook(N[l[1]]));
    ideaLinks.forEach(l => { N[l[0]].deg++; N[l[1]].deg++; });
    allLinks.forEach(l => { for (const id of [l[0], l[1]]) if (isBook(N[id])) N[id].deg++; });
    const hubs = nodes.filter(n => n.kind == "hub"), ts = nodes.filter(n => n.kind == "t"), ss = nodes.filter(n => n.kind == "s");
    const col = n => n.kind == "core" ? T.ink : C[n.sub].color;

    /* ---------- edges, grouped so each group is one stroke ---------- */
    const bySub = {};
    hubs.forEach(h => bySub[h.id] = { color: C[h.id].color, h: [], s: [] });
    ts.forEach(n => bySub[n.sub].h.push([N[n.sub], n]));
    ss.forEach(n => bySub[n.sub].s.push([N[n.parent], n]));
    const curve = (a, b) => [(a.x + b.x) / 2 * .35, (a.y + b.y) / 2 * .35]; // threads bow towards the centre
    const xGroups = new Map(); // one group per pair of subjects, shaded from one subject's colour to the other's
    const thread = (a, b) => {
      const [cx, cy] = curve(a, b);
      return { a, b, cx, cy, x0: Math.min(a.x, b.x, cx), y0: Math.min(a.y, b.y, cy), x1: Math.max(a.x, b.x, cx), y1: Math.max(a.y, b.y, cy) };
    };
    ideaLinks.forEach(l => {
      const a = N[l[0]], b = N[l[1]], [sa, sb] = a.sub <= b.sub ? [a.sub, b.sub] : [b.sub, a.sub], k = sa + "|" + sb;
      let gr = xGroups.get(k); if (!gr) xGroups.set(k, gr = { a: N[sa], b: N[sb], list: [] });
      gr.list.push(thread(a, b));
    });
    const xs = [...xGroups.values()], ideaX = xs.flatMap(gr => gr.list);
    const bookX = allLinks.filter(l => isBook(N[l[0]]) || isBook(N[l[1]])).map(l => thread(N[l[0]], N[l[1]]));

    /* ---------- sizes ---------- */
    const baseR = n => n.kind == "core" ? 16 : n.kind == "hub" ? 12 : n.kind == "b" ? 7 + Math.sqrt(n.deg) * 1.5 : n.kind == "s" ? 2.6 + Math.sqrt(n.deg) * .8 : 4.5 + Math.sqrt(n.deg) * 1.5;
    const everything = [...nodes, ...books];
    everything.forEach(n => n.r = baseR(n));

    /* ---------- the two views: Knowledge (books hidden) and Library (books lit, the rest dimmed) ---------- */
    const CELL = 40, ck = (i, j) => i * 65536 + j;
    let lib = false, shownNodes, links, allX, home, grid; // what the current view holds; grid: spatial index for hit-testing
    function useView(library) {
      lib = library && books.length > 0;
      shownNodes = lib ? everything : nodes; links = lib ? allLinks : ideaLinks; allX = lib ? [...ideaX, ...bookX] : ideaX;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      shownNodes.forEach(n => { x0 = Math.min(x0, n.x - n.r); y0 = Math.min(y0, n.y - n.r); x1 = Math.max(x1, n.x + n.r); y1 = Math.max(y1, n.y + n.r); });
      home = { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
      grid = new Map();
      shownNodes.forEach(n => { const k = ck(Math.floor(n.x / CELL), Math.floor(n.y / CELL)); (grid.get(k) || grid.set(k, []).get(k)).push(n); });
      document.querySelectorAll("#mode button").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.mode == "library") == lib)));
    }
    let saved = null; try { saved = localStorage.getItem("mapMode"); } catch (e) {}
    useView(saved == "library");

    /* ---------- theme ---------- */
    const probe = document.createElement("i"); probe.hidden = true; fig.append(probe);
    const cssColor = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
    const rootStyle = getComputedStyle(html);
    const SERIF = rootStyle.getPropertyValue("--serif").trim() || "Georgia, serif", SANS = rootStyle.getPropertyValue("--sans").trim() || "system-ui, sans-serif";
    const FONT = { core: `italic 600 23px ${SERIF}`, hub: `700 18px ${SERIF}`, b: `600 13px ${SANS}`, t: `600 12.5px ${SANS}`, s: `400 11px ${SANS}` };
    let T = {};
    const readTheme = () => { T = { map: cssColor("--map"), ink: cssColor("--ink"), soft: cssColor("--soft"), card: cssColor("--card"), line: cssColor("--line"), shadow: cssColor("--shadow") }; dirty = true; kick(); };
    new MutationObserver(readTheme).observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", readTheme);
    const widths = new Map();
    const textW = n => { let w = widths.get(n); if (w == null) { g.font = FONT[n.kind]; widths.set(n, w = g.measureText(n.name).width); } return w; };
    document.fonts?.ready.then(() => { widths.clear(); if (sized) resize(); });

    /* ---------- camera ---------- */
    // screen = (world - cam) * k + centre of the canvas
    let W = 0, H = 0, dpr = 1, kFit = 1;
    const cam = { x: home.x, y: home.y, k: 1 };
    const kMin = () => kFit * .45, kMax = () => kFit * 30;
    const clampK = k => Math.min(kMax(), Math.max(kMin(), k));
    const toWorld = (sx, sy) => [(sx - W / 2) / cam.k + cam.x, (sy - H / 2) / cam.k + cam.y];
    const local = e => { const B = cv.getBoundingClientRect(); return [e.clientX - B.left, e.clientY - B.top]; };
    const zoomAt = (k, sx, sy) => { const [wx, wy] = toWorld(sx, sy); cam.k = clampK(k); cam.x = wx - (sx - W / 2) / cam.k; cam.y = wy - (sy - H / 2) / cam.k; };
    // radius on screen: grows with zoom, but more slowly once past the overview, so stars never balloon
    const zoomOf = () => cam.k / kFit;
    const rScreen = n => { const z = zoomOf(), s = kFit * (z <= 1 ? z : Math.pow(z, .62)); return Math.max(n.r * s, n.kind == "s" ? 1.3 : n.kind == "t" ? 2.4 : n.kind == "b" ? 3.6 : 5); };

    /* ---------- the frame loop ---------- */
    let dirty = true, raf = 0, lastT = 0;
    let fly = null, wheelTo = null, glide = null, hoverAt = null;
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const stopMotion = () => { fly = null; wheelTo = null; glide = null; };
    const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    function flyTo(x, y, k, ms = 650) {
      stopMotion(); k = clampK(k);
      if (reduced.matches || !W) { cam.x = x; cam.y = y; cam.k = k; dirty = true; return kick(); }
      // a longer trip gets a little more time, so far jumps don't feel abrupt
      const far = Math.hypot(x - cam.x, y - cam.y) * Math.min(cam.k, k) / Math.max(W, H);
      fly = { from: { ...cam }, to: { x, y, k }, t0: performance.now(), ms: ms * Math.min(1.6, 1 + far * .5) };
      kick();
    }

    function tick(t) {
      raf = 0;
      const dt = Math.min(48, lastT ? t - lastT : 16); lastT = t;
      let more = false;
      if (fly) {
        const p = Math.min(1, (t - fly.t0) / fly.ms), e = ease(p), a = fly.from, b = fly.to;
        cam.k = Math.exp(Math.log(a.k) + (Math.log(b.k) - Math.log(a.k)) * e);
        cam.x = a.x + (b.x - a.x) * e; cam.y = a.y + (b.y - a.y) * e;
        if (p < 1) more = true; else fly = null;
        dirty = true;
      }
      if (wheelTo) {
        const lk = Math.log(cam.k), lt = Math.log(wheelTo.k), s = 1 - Math.exp(-dt / 75);
        zoomAt(Math.exp(lk + (lt - lk) * s), wheelTo.sx, wheelTo.sy);
        if (Math.abs(lt - Math.log(cam.k)) < .002) { zoomAt(wheelTo.k, wheelTo.sx, wheelTo.sy); wheelTo = null; } else more = true;
        dirty = true;
      }
      if (glide) {
        cam.x -= glide.vx * dt / cam.k; cam.y -= glide.vy * dt / cam.k;
        const f = Math.exp(-dt / 280); glide.vx *= f; glide.vy *= f;
        if (Math.hypot(glide.vx, glide.vy) < .02) glide = null; else more = true;
        dirty = true;
      }
      if (hoverAt) {
        const n = hoverAt.out ? null : hit(...hoverAt.p, false); hoverAt = null;
        if (n !== hover) { hover = n; cv.style.cursor = n ? "pointer" : ""; dirty = true; }
      }
      if (dirty && draw(dt)) { dirty = true; more = true; } // labels still fading
      if (more) { kick(); } else lastT = 0;
    }

    /* ---------- drawing ---------- */
    let focus = null, sel = null, hover = null; // focus: { ids: Set, x: [thread], s: [[a, b]] }
    function draw(dt = 16) {
      dirty = false;
      if (!W) return false;
      const k = cam.k, z = zoomOf(), ox = W / 2 - cam.x * k, oy = H / 2 - cam.y * k, px = 1 / k;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
      const m = 60 * px, vx0 = cam.x - W / 2 * px - m, vy0 = cam.y - H / 2 * px - m, vx1 = cam.x + W / 2 * px + m, vy1 = cam.y + H / 2 * px + m;
      const inView = n => n.x > vx0 && n.x < vx1 && n.y > vy0 && n.y < vy1;
      const segIn = (a, b) => Math.max(a.x, b.x) > vx0 && Math.min(a.x, b.x) < vx1 && Math.max(a.y, b.y) > vy0 && Math.min(a.y, b.y) < vy1;
      const lw = w => w * Math.min(1.7, .55 + .28 * z) * px; // line widths are set in screen pixels
      const dim = focus ? .1 : lib ? .3 : 1;
      g.lineCap = "round"; g.lineJoin = "round";

      // spokes from the centre to each subject
      g.globalAlpha = .4 * (focus ? .2 : lib ? .5 : 1); g.strokeStyle = T.soft; g.lineWidth = .8 * px; g.setLineDash([2 * px, 5 * px]);
      g.beginPath(); hubs.forEach(h => { g.moveTo(0, 0); g.lineTo(h.x, h.y); }); g.stroke(); g.setLineDash([]);

      // threads between ideas, one gradient per pair of subjects
      // threads recede as you zoom in, so the stars and their names stay readable up close
      g.globalAlpha = Math.max(.07, Math.min(.28, .28 - (z - 1.3) * .055)) * dim; g.lineWidth = Math.min(lw(1), 1.1 * px);
      for (const gr of xs) {
        let any = false;
        for (const l of gr.list) {
          if (l.x1 < vx0 || l.x0 > vx1 || l.y1 < vy0 || l.y0 > vy1) continue;
          if (!any) { any = true; g.beginPath(); }
          g.moveTo(l.a.x, l.a.y); g.quadraticCurveTo(l.cx, l.cy, l.b.x, l.b.y);
        }
        if (!any) continue;
        if (gr.a === gr.b) g.strokeStyle = C[gr.a.id].color;
        else { const lg = g.createLinearGradient(gr.a.x, gr.a.y, gr.b.x, gr.b.y); lg.addColorStop(0, C[gr.a.id].color); lg.addColorStop(1, C[gr.b.id].color); g.strokeStyle = lg; }
        g.stroke();
      }

      // threads from books, all in the library's colour
      if (lib) {
        g.globalAlpha = focus ? .06 : .5; g.strokeStyle = C.library.color; g.lineWidth = Math.min(lw(1.2), 1.4 * px); g.beginPath();
        for (const l of bookX) if (l.x1 >= vx0 && l.x0 <= vx1 && l.y1 >= vy0 && l.y0 <= vy1) { g.moveTo(l.a.x, l.a.y); g.quadraticCurveTo(l.cx, l.cy, l.b.x, l.b.y); }
        g.stroke();
      }

      // subject → idea, idea → concept
      for (const id in bySub) {
        const b = bySub[id]; g.strokeStyle = b.color;
        g.globalAlpha = .5 * dim; g.lineWidth = lw(.9); g.beginPath();
        for (const [a, n] of b.h) if (segIn(a, n)) { g.moveTo(a.x, a.y); g.lineTo(n.x, n.y); }
        g.stroke();
        g.globalAlpha = .55 * dim; g.lineWidth = lw(.7); g.beginPath();
        for (const [a, n] of b.s) if (segIn(a, n)) { g.moveTo(a.x, a.y); g.lineTo(n.x, n.y); }
        g.stroke();
      }

      // highlighted threads for the chosen star, each with its own gradient
      if (focus) {
        g.globalAlpha = .9; g.lineWidth = 1.8 * px;
        for (const [a, n] of focus.s) { g.strokeStyle = col(n); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(n.x, n.y); g.stroke(); }
        g.lineWidth = 2.2 * px; g.globalAlpha = 1;
        for (const l of focus.x) {
          if (l.x1 < vx0 || l.x0 > vx1 || l.y1 < vy0 || l.y0 > vy1) continue;
          const lg = g.createLinearGradient(l.a.x, l.a.y, l.b.x, l.b.y); lg.addColorStop(0, col(l.a)); lg.addColorStop(1, col(l.b));
          g.strokeStyle = lg; g.beginPath(); g.moveTo(l.a.x, l.a.y); g.quadraticCurveTo(l.cx, l.cy, l.b.x, l.b.y); g.stroke();
        }
      }

      // stars, one fill per subject; a ring in the map colour keeps neighbours apart
      const visible = shownNodes.filter(inView);
      const paint = (list, alpha) => {
        const groups = {};
        for (const n of list) (groups[n.kind == "core" ? "" : n.sub] ||= []).push(n);
        g.globalAlpha = alpha;
        for (const s in groups) {
          g.beginPath();
          for (const n of groups[s]) { const r = rScreen(n) * px; g.moveTo(n.x + r, n.y); g.arc(n.x, n.y, r, 0, Math.PI * 2); }
          g.fillStyle = s ? C[s].color : T.ink; g.fill();
          g.strokeStyle = T.map; g.lineWidth = 1.5 * px; g.stroke();
        }
      };
      if (focus) { paint(visible.filter(n => !focus.ids.has(n.id)), .2); paint(visible.filter(n => focus.ids.has(n.id)), 1); }
      else if (lib) { paint(visible.filter(n => !isBook(n)), .35); paint(visible.filter(isBook), 1); }
      else paint(visible, 1);
      const ring = (n, w, c) => { g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = w * px; g.beginPath(); g.arc(n.x, n.y, rScreen(n) * px + w * px, 0, Math.PI * 2); g.stroke(); };
      if (hover && hover !== sel) ring(hover, 1.6, T.ink);
      if (sel) { ring(sel, 2.4, T.ink); }

      const fading = labels(visible, z, dt);
      g.globalAlpha = 1;
      return fading;
    }

    // Labels go on in order of importance and are skipped where they would collide,
    // so the map stays legible at every zoom: subjects first, then the best-connected ideas, then concepts.
    // Names already showing keep their place, and every name fades rather than pops, so nothing jitters.
    // Hovering never moves a label: the hovered star's name is drawn as a tag on top.
    const order = [N.core, ...hubs, ...[...books].sort((a, b) => b.deg - a.deg), ...[...ts].sort((a, b) => b.deg - a.deg), ...[...ss].sort((a, b) => b.deg - a.deg)];
    const LH = { core: 24, hub: 20, b: 16, t: 15, s: 13 };
    function spotsFor(n, sx, sy, r) {
      const w = textW(n), h = LH[n.kind];
      if (n.kind == "core") return [[sx - w / 2, sy - r - 8 - h]];
      if (n.kind == "hub" || n.kind == "b") {
        const d = Math.hypot(n.x, n.y) || 1, ux = n.x / d, uy = n.y / d;
        const out = ux > 0 ? sx + r + 7 : sx - r - 7 - w, inn = ux > 0 ? sx - r - 7 - w : sx + r + 7;
        const above = [sx - w / 2, sy - r - 5 - h], below = [sx - w / 2, sy + r + 5];
        return Math.abs(ux) < .12 ? [uy > 0 ? below : above, [out, sy - h / 2], [inn, sy - h / 2], uy > 0 ? above : below]
          : [[out, sy - h / 2], uy > 0 ? below : above, uy > 0 ? above : below, [inn, sy - h / 2]];
      }
      return [[sx + r + 5, sy - h / 2], [sx - r - 5 - w, sy - h / 2], [sx - w / 2, sy + r + 3], [sx - w / 2, sy - r - 3 - h]];
    }
    const screenOf = n => [(n.x - cam.x) * cam.k + W / 2, (n.y - cam.y) * cam.k + H / 2];
    const shown = new Map(); // node → { dx, dy, a (current opacity), t (target opacity), spot }
    let tag = null;          // the hover tag: { n, a }
    function labels(visible, z, dt) {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const vis = new Set(visible), boxes = new Map(), BC = 64;
      const clash = (x, y, w, h) => {
        for (let i = Math.floor(x / BC); i <= Math.floor((x + w) / BC); i++) for (let j = Math.floor(y / BC); j <= Math.floor((y + h) / BC); j++)
          for (const b of boxes.get(i * 4096 + j) || []) if (x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1]) return true;
        return false;
      };
      const take = (x, y, w, h) => {
        const b = [x, y, w, h];
        for (let i = Math.floor(x / BC); i <= Math.floor((x + w) / BC); i++) for (let j = Math.floor(y / BC); j <= Math.floor((y + h) / BC); j++) {
          const key = i * 4096 + j; (boxes.get(key) || boxes.set(key, []).get(key)).push(b);
        }
      };
      for (const b of chrome) take(...b);
      const fade = z0 => Math.max(0, Math.min(1, (z - z0) / .5));
      const want = new Map();
      const place = (n, force, alpha) => {
        if (want.has(n)) return;
        const [sx, sy] = screenOf(n), w = textW(n), h = LH[n.kind];
        const spots = spotsFor(n, sx, sy, rScreen(n)), prev = shown.get(n)?.spot;
        // its best spot if free; otherwise where it was last time, so names don't hop between alternatives
        const tries = prev ? [0, prev, ...[...spots.keys()].slice(1)] : [...spots.keys()];
        const onScreen = ([x, y]) => !(x + w < -20 || x > W + 20 || y + h < -20 || y > H + 20);
        const inside = ([x, y]) => x >= 4 && x + w <= W - 4 && y >= 4 && y + h <= H - 4;
        // subjects' names would rather move round their star than be cut off by the frame
        // and a book's long title is left out until it fits (hovering or choosing the book still shows it)
        const passes = isBook(n) && !force ? [inside] : n.kind == "hub" || n.kind == "b" || n.kind == "core" ? [inside, onScreen] : [onScreen];
        for (const ok of passes) for (const i of tries) {
          const [x, y] = spots[i];
          if (!ok(spots[i])) continue;
          if (force || !clash(x - 2, y - 1, w + 4, h + 2)) { take(x - 2, y - 1, w + 4, h + 2); want.set(n, { dx: x - sx, dy: y + h / 2 - sy, t: alpha, spot: i }); return; }
        }
      };
      const was = n => (shown.get(n)?.t || 0) > 0;
      // names on screen last frame go first within each tier, so they hold their places
      const tier = (list, fn) => { for (const n of list) if (was(n)) fn(n); for (const n of list) if (!was(n)) fn(n); };
      if (sel) place(sel, true, 1);
      tier(hubs, n => { if (vis.has(n)) place(n, false, (focus ? !focus.ids.has(n.id) : lib) ? .45 : 1); });
      if (focus) tier(order, n => { if (n.kind != "hub" && n.kind != "core" && vis.has(n) && focus.ids.has(n.id)) place(n, false, 1); });
      let budget = 500;
      tier(order, n => {
        if (budget <= 0 || !vis.has(n) || n.kind == "hub" || (focus && focus.ids.has(n.id))) return;
        let a = 1;
        if (n.kind == "t") { a = fade(1.25); if (!a) return; }
        else if (n.kind == "s") { a = fade(2.9); if (!a) return; }
        if (focus && n.kind != "core") return;
        if (focus || (lib && n.kind != "b")) a *= .45;
        place(n, n.kind == "core", a); budget--;
      });

      // ease every label towards its target opacity
      const step = reduced.matches ? 1 : dt / 160;
      let fading = false;
      for (const [n, w] of want) { const s = shown.get(n); if (s) Object.assign(s, w); else shown.set(n, { ...w, a: 0 }); }
      for (const [n, s] of shown) {
        if (!want.has(n)) s.t = 0;
        const d = s.t - s.a; s.a += Math.sign(d) * Math.min(Math.abs(d), step);
        if (s.a !== s.t) fading = true;
        if (s.a <= 0 && s.t === 0) shown.delete(n);
      }
      g.textBaseline = "middle"; g.lineJoin = "round"; g.strokeStyle = T.map; g.fillStyle = T.ink;
      for (const [n, s] of shown) {
        if (n === tag?.n || s.a <= 0) continue;
        const [sx, sy] = screenOf(n);
        g.font = FONT[n.kind]; g.globalAlpha = s.a; g.lineWidth = n.kind == "hub" || n.kind == "core" ? 5 : 4;
        g.strokeText(n.name, sx + s.dx, sy + s.dy); g.fillText(n.name, sx + s.dx, sy + s.dy);
      }

      // the hover tag
      const hv = hover && hover !== sel ? hover : null;
      if (hv && tag?.n !== hv) tag = { n: hv, a: shown.get(hv)?.a > .5 ? 1 : 0 };
      if (!hv) tag = null;
      if (tag) {
        tag.a = Math.min(1, tag.a + (reduced.matches ? 1 : dt / 110)); if (tag.a < 1) fading = true;
        const n = tag.n, [sx, sy] = screenOf(n), w = textW(n), h = LH[n.kind], s = shown.get(n);
        let x, y;
        if (s) { x = sx + s.dx; y = sy + s.dy; }
        else {
          const sp = spotsFor(n, sx, sy, rScreen(n)).find(([px, py]) => px > 6 && px + w < W - 6 && py > 6 && py + h < H - 6) || spotsFor(n, sx, sy, rScreen(n))[0];
          x = sp[0]; y = sp[1] + h / 2;
        }
        g.globalAlpha = tag.a; g.font = FONT[n.kind];
        g.shadowColor = "rgba(0,0,0,.22)"; g.shadowBlur = 14; g.shadowOffsetY = 3;
        g.fillStyle = T.card; g.beginPath(); g.roundRect ? g.roundRect(x - 7, y - h / 2 - 4, w + 14, h + 8, 7) : g.rect(x - 7, y - h / 2 - 4, w + 14, h + 8); g.fill();
        g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0;
        g.strokeStyle = T.line; g.lineWidth = 1; g.stroke();
        g.fillStyle = T.ink; g.fillText(n.name, x, y);
      }
      return fading;
    }

    /* ---------- hit-testing ---------- */
    function hit(sx, sy, touch) {
      const [wx, wy] = toWorld(sx, sy), slop = (touch ? 16 : 7) / cam.k, reach = (40 / cam.k) + slop;
      let best = null, bd = Infinity;
      const i0 = Math.floor((wx - reach) / CELL), i1 = Math.floor((wx + reach) / CELL), j0 = Math.floor((wy - reach) / CELL), j1 = Math.floor((wy + reach) / CELL);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const n of grid.get(ck(i, j)) || []) {
        const d = Math.hypot(n.x - wx, n.y - wy) - rScreen(n) / cam.k;
        if (d < slop && d < bd) { bd = d; best = n; }
      }
      if (best && bd <= 0) return best; // right on a star
      // a name on the map is as clickable as its star
      const pad = touch ? 6 : 2;
      for (const [n, s] of shown) {
        if (n.kind == "core" || s.t <= 0 || s.a < .2) continue; // dimmed names (while something is selected) count too
        const [nx, ny] = screenOf(n), x = nx + s.dx, y = ny + s.dy, w = textW(n), h = LH[n.kind];
        if (sx >= x - pad && sx <= x + w + pad && sy >= y - h / 2 - pad && sy <= y + h / 2 + pad) return n;
      }
      return best;
    }

    /* ---------- size ---------- */
    let sized = false, atFit = true, chrome = []; // chrome: the floating buttons, which labels steer around
    // The overview. Pick the largest zoom at which every star and every subject's name fits, centred on what is drawn;
    // but never shrink below 80% of the stars-only fit just to keep a long name outside: such names move inside the edge instead.
    const fitC = { x: home.x, y: home.y };
    function fitScale() {
      const M = 12;
      const extent = (k, withLabels) => {
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        const add = (x, y, w = 0, h = 0) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); };
        for (const n of shownNodes) add((n.x - home.x) * k, (n.y - home.y) * k);
        if (withLabels) for (const n of lib ? books : hubs) { const [x, y] = spotsFor(n, (n.x - home.x) * k, (n.y - home.y) * k, Math.max(n.r * k, 5))[0]; add(x, y, textW(n), LH[n.kind]); }
        return [x0, y0, x1, y1];
      };
      const solve = withLabels => {
        let lo = 1e-4, hi = 20;
        for (let i = 0; i < 40; i++) { const mid = Math.sqrt(lo * hi), [x0, y0, x1, y1] = extent(mid, withLabels); if (x1 - x0 <= W - 2 * M && y1 - y0 <= H - 2 * M) lo = mid; else hi = mid; }
        return lo;
      };
      const kStars = solve(false), kAll = solve(true), k = Math.max(kAll, kStars * .8);
      const [x0, y0, x1, y1] = extent(k, k === kAll);
      fitC.x = home.x + (x0 + x1) / 2 / k; fitC.y = home.y + (y0 + y1) / 2 / k;
      return k;
    }
    const resize = () => {
      const B = fig.getBoundingClientRect();
      if (!B.width || !B.height) return;
      const wasFit = !sized || Math.abs(cam.k - kFit) / kFit < .02;
      W = B.width; H = B.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      // smaller frames get slightly smaller subject names, so all of them fit at the overview
      const hubPx = W < 520 ? 14 : W < 760 ? 15.5 : 18;
      if (LH.hub != hubPx + 2) { FONT.hub = `700 ${hubPx}px ${SERIF}`; LH.hub = hubPx + 2; for (const h of hubs) widths.delete(h); }
      const F = fig.getBoundingClientRect();
      chrome = [...fig.querySelectorAll(".tools > *, .zoom, .hint")].map(el => { const r = el.getBoundingClientRect(); return [r.left - F.left - 4, r.top - F.top - 4, r.width + 8, r.height + 8]; });
      kFit = fitScale();
      if (!sized || (wasFit && atFit)) { cam.x = fitC.x; cam.y = fitC.y; cam.k = kFit; }
      sized = true; if (draw()) { dirty = true; kick(); }
    };
    new ResizeObserver(resize).observe(fig);

    /* ---------- wheel: mouse wheels zoom, trackpads scroll to move and pinch to zoom ---------- */
    let gesture = null, gestureT = 0;
    const isTrackpad = e => {
      if (e.timeStamp - gestureT < 220 && gesture) return gesture == "pad";
      const pad = e.deltaMode == 0 && (e.deltaX != 0 || (e.wheelDeltaY ? e.wheelDeltaY == -3 * e.deltaY : !Number.isInteger(e.deltaY)));
      gesture = pad ? "pad" : "wheel"; return pad;
    };
    const nudge = $("nudge"); let nudgeT = 0;
    const tellNudge = () => {
      nudge.textContent = `Hold ${/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"} while scrolling to zoom — or open the full-screen map`;
      nudge.hidden = false; clearTimeout(nudgeT); nudgeT = setTimeout(() => nudge.hidden = true, 1600);
    };
    cv.addEventListener("wheel", e => {
      const pad = isTrackpad(e); gestureT = e.timeStamp;
      const zoomKey = e.ctrlKey || e.metaKey;
      // on the home page the map is part of a long page, so plain scrolling keeps scrolling the page
      if (!FULL && !zoomKey) { tellNudge(); return; }
      e.preventDefault(); glide = null; fly = null;
      const [sx, sy] = local(e), unit = e.deltaMode == 1 ? 16 : e.deltaMode == 2 ? H : 1, dx = e.deltaX * unit, dy = e.deltaY * unit;
      if (gs) return; // Safari is already pinching through its gesture events
      if (e.ctrlKey && pad) { wheelTo = null; zoomAt(cam.k * Math.exp(-dy * .012), sx, sy); }         // trackpad pinch
      else if (pad && !zoomKey) { wheelTo = null; cam.x += dx / cam.k; cam.y += dy / cam.k; $("hint").textContent = "Pinch to zoom · scroll or drag to move · double-click to dive in"; }
      else { const from = wheelTo ? wheelTo.k : cam.k; wheelTo = { k: clampK(from * Math.exp(-Math.max(-160, Math.min(160, dy)) * .0028)), sx, sy }; }
      atFit = false; dirty = true; kick();
    }, { passive: false });
    // Safari's own pinch events
    let gs = null;
    cv.addEventListener("gesturestart", e => { e.preventDefault(); gs = { k: cam.k }; });
    cv.addEventListener("gesturechange", e => { e.preventDefault(); if (!gs || ptrs.size > 1) return; const [sx, sy] = local(e); zoomAt(gs.k * e.scale, sx, sy); atFit = false; dirty = true; kick(); });
    cv.addEventListener("gestureend", e => { e.preventDefault(); gs = null; });

    /* ---------- pointers: drag with momentum, pinch, tap, double-tap ---------- */
    const ptrs = new Map(); let drag = null, pinch = null, lastTap = null;
    cv.addEventListener("pointerdown", e => {
      if (e.button > 0) return;
      cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, local(e)); stopMotion();
      if (ptrs.size == 2) {
        const [a, b] = [...ptrs.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; drag = null;
      } else if (ptrs.size == 1) {
        const [x, y] = local(e); drag = { x, y, lx: x, ly: y, moved: 0, trail: [[e.timeStamp, x, y]], touch: e.pointerType != "mouse" };
      }
    });
    cv.addEventListener("pointermove", e => {
      const p = local(e);
      if (!ptrs.has(e.pointerId)) { if (e.pointerType == "mouse") { hoverAt = { p }; kick(); } return; }
      ptrs.set(e.pointerId, p);
      if (pinch && ptrs.size == 2) {
        const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        cam.x -= (mid[0] - pinch.m[0]) / cam.k; cam.y -= (mid[1] - pinch.m[1]) / cam.k;
        zoomAt(cam.k * d / pinch.d, ...mid); pinch.d = d; pinch.m = mid;
        atFit = false; dirty = true; return kick();
      }
      if (!drag) return;
      const [x, y] = p;
      drag.moved = Math.max(drag.moved, Math.hypot(x - drag.x, y - drag.y));
      if (drag.moved > (drag.touch ? 8 : 4)) {
        if (!fig.classList.contains("dragging")) { fig.classList.add("dragging"); hover = null; }
        cam.x -= (x - drag.lx) / cam.k; cam.y -= (y - drag.ly) / cam.k; atFit = false; dirty = true; kick();
      }
      drag.lx = x; drag.ly = y;
      drag.trail.push([e.timeStamp, x, y]); while (drag.trail.length > 2 && e.timeStamp - drag.trail[0][0] > 90) drag.trail.shift();
    });
    const up = e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId); fig.classList.remove("dragging");
      if (pinch) { if (ptrs.size < 2) pinch = null; drag = null; return; }
      if (!drag) return;
      const d = drag; drag = null;
      if (e.type != "pointerup") return;
      if (d.moved <= (d.touch ? 8 : 4)) {
        const [x, y] = local(e), now = e.timeStamp;
        if (lastTap && now - lastTap.t < 320 && Math.hypot(x - lastTap.x, y - lastTap.y) < 24) {
          lastTap = null; const [wx, wy] = toWorld(x, y), k = cam.k * (e.shiftKey || e.altKey ? 1 / 2.2 : 2.2);
          // zoom about the tapped point
          atFit = false; flyTo(wx - (x - W / 2) / clampK(k), wy - (y - H / 2) / clampK(k), k, 420);
          return;
        }
        lastTap = { t: now, x, y };
        const n = hit(x, y, d.touch);
        select(n ? n.id : null);
        return;
      }
      // let the map coast a little after a flick
      const [t0, ax, ay] = d.trail[0], [t1, bx, by] = d.trail[d.trail.length - 1], dt = t1 - t0;
      if (dt > 0 && e.timeStamp - t1 < 60 && !reduced.matches) {
        const vx = (bx - ax) / dt, vy = (by - ay) / dt;
        if (Math.hypot(vx, vy) > .15) { glide = { vx, vy }; kick(); }
      }
    };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("pointerleave", e => { if (e.pointerType == "mouse") { hoverAt = { out: true, p: [0, 0] }; kick(); } });
    cv.addEventListener("contextmenu", e => { if (ptrs.size) e.preventDefault(); });

    /* ---------- buttons and keys ---------- */
    const zoomBy = f => { atFit = false; flyTo(cam.x, cam.y, cam.k * f, 300); };
    const showAll = () => { atFit = true; flyTo(fitC.x, fitC.y, kFit, 600); };
    $("zi").onclick = () => zoomBy(1.8); $("zo").onclick = () => zoomBy(1 / 1.8); $("zr").onclick = showAll;
    const onKey = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const step = 90 / cam.k;
      const k = { "+": () => zoomBy(1.6), "=": () => zoomBy(1.6), "-": () => zoomBy(1 / 1.6), "_": () => zoomBy(1 / 1.6), "0": showAll,
        ArrowLeft: () => flyTo(cam.x - step, cam.y, cam.k, 180), ArrowRight: () => flyTo(cam.x + step, cam.y, cam.k, 180),
        ArrowUp: () => flyTo(cam.x, cam.y - step, cam.k, 180), ArrowDown: () => flyTo(cam.x, cam.y + step, cam.k, 180),
        Escape: () => select(null) }[e.key];
      if (k) { e.preventDefault(); atFit = false; k(); }
    };
    cv.addEventListener("keydown", onKey);
    // on the full-screen map the keys work anywhere except while typing
    if (FULL) document.addEventListener("keydown", e => { if (e.target === cv || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return; if (e.target.closest?.("a,button") && (e.key == " " || e.key == "Enter")) return; onKey(e); });

    /* ---------- the side panel ---------- */
    const dotOf = n => `<i class="dot" style="--c:${col(n)}"></i>`;
    const other = (l, id) => N[l[0] == id ? l[1] : l[0]];
    const subjName = n => C[n.sub].name;
    const kindName = n => n.kind == "hub" ? "Subject" : n.kind == "t" ? subjName(n) : isBook(n) ? `${subjName(n)} · ${n.shelf}` : `${subjName(n)} · ${N[n.parent].name}`;
    const row = (o, why) => `<button type="button" class="th" data-go="${o.id}"><b>${dotOf(o)}${esc(o.name)}</b><span>${inl(why)}</span></button>`;
    const linksOf = id => links.filter(l => l[0] == id || l[1] == id);
    const readBtn = n => `<a class="btn primary block" href="${root}${n.url}">${n.written ? "Read the full page" : "Open this page"} <span aria-hidden="true">→</span></a>`;

    function centreOn(n) {
      const want = n.kind == "s" ? 5 : n.kind == "t" || isBook(n) ? 2.6 : n.kind == "hub" ? 1.6 : 1;
      atFit = false; flyTo(n.x, n.y, Math.max(cam.k, kFit * want));
    }
    const expand = $("expand");
    const setHash = id => {
      try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch (e) {}
      if (expand) expand.href = (FULL ? "../" : "map/") + (id ? "#" + id : FULL ? "#map" : "");
    };

    function select(id, opts = {}) {
      const n = id && N[id];
      if (n && isBook(n) && !lib) setView(true); // a book from search or a link: show it where it can be seen
      if (!n || n.kind == "core") { focus = null; sel = null; dirty = true; kick(); intro(); peek(null); setHash(null); return; }
      setHash(id);
      sel = n;
      if (n.kind == "hub") {
        const mine = ts.filter(t => t.sub == id), ids = new Set([id, ...mine.map(t => t.id)]), cnt = {};
        const x = allX.filter(l => l.a.sub == id || l.b.sub == id);
        const touching = books.filter(b => x.some(l => l.a === b || l.b === b));
        x.forEach(l => { ids.add(l.a.id); ids.add(l.b.id); if (l.a.sub != l.b.sub && !isBook(l.a) && !isBook(l.b)) { const o = l.a.sub == id ? l.b : l.a; cnt[o.sub] = (cnt[o.sub] || 0) + 1; } });
        focus = { ids, x, s: mine.map(t => [n, t]) };
        const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
        panel.innerHTML = `<p class="kicker">${dotOf(n)}Subject</p><h2>${esc(n.name)}</h2><p class="lead">${inl(n.desc)}</p>${readBtn(n)}
          <h3>Great ideas <small>${mine.length}</small></h3>${mine.map(t => row(t, t.desc)).join("")}
          ${top.length ? `<h3>Most connected to</h3><div class="tags">${top.map(([s, c]) => `<button type="button" class="tag" data-go="${s}"><i class="dot" style="--c:${C[s].color}"></i>${esc(C[s].name)} <small>${c}</small></button>`).join("")}</div>` : ""}
          ${touching.length ? `<h3>Books that touch this <small>${touching.length}</small></h3>${touching.map(b => row(b, b.desc)).join("")}` : ""}`;
      } else if (isBook(n)) {
        const mine = linksOf(id), ids = new Set([id, ...mine.flatMap(l => [l[0], l[1]])]);
        focus = { ids, x: allX.filter(l => l.a === n || l.b === n), s: [] };
        const ideas = mine.filter(l => !isBook(other(l, id))), more = mine.filter(l => isBook(other(l, id)));
        panel.innerHTML = `<p class="kicker">${dotOf(n)}${esc(kindName(n))}</p><h2>${esc(n.name)}</h2><p class="lead">${esc(n.desc)}</p>${readBtn(n)}
          ${ideas.length ? `<h3>Threads to ideas <small>${ideas.length}</small></h3>${ideas.map(l => row(other(l, id), l[2])).join("")}` : ""}
          ${more.length ? `<h3>Threads to other books <small>${more.length}</small></h3>${more.map(l => row(other(l, id), l[2])).join("")}` : ""}`;
      } else {
        const mine = linksOf(id), parent = n.kind == "s" ? N[n.parent] : N[n.sub], ids = new Set([id, parent.id]);
        mine.forEach(l => { ids.add(l[0]); ids.add(l[1]); });
        const s = [[parent, n]];
        if (n.kind == "t") n.kids.forEach(c => { ids.add(c.id); s.push([n, c]); });
        focus = { ids, x: allX.filter(l => l.a === n || l.b === n), s };
        const touching = mine.filter(l => isBook(other(l, id)));
        const cross = mine.filter(l => N[l[0]].sub != N[l[1]].sub && !isBook(other(l, id))), inner = mine.filter(l => N[l[0]].sub == N[l[1]].sub);
        const crumb = n.kind == "s"
          ? `<button type="button" class="kicker" data-go="${n.parent}">${dotOf(n)}${esc(subjName(n))} · ${esc(N[n.parent].name)}</button>`
          : `<button type="button" class="kicker" data-go="${n.sub}">${dotOf(n)}${esc(subjName(n))}</button>`;
        panel.innerHTML = `${crumb}<h2>${esc(n.name)}</h2><p class="lead">${inl(n.desc)}</p>${readBtn(n)}
          ${n.kind == "t" && n.kids.length ? `<h3>Inside this idea <small>${n.kids.length}</small></h3>${n.kids.map(k => row(k, k.desc)).join("")}` : ""}
          ${cross.length ? `<h3>Threads to other subjects <small>${cross.length}</small></h3>${cross.map(l => row(other(l, id), l[2])).join("")}` : ""}
          ${inner.length ? `<h3>Within ${esc(subjName(n))} <small>${inner.length}</small></h3>${inner.map(l => row(other(l, id), l[2])).join("")}` : ""}
          ${touching.length ? `<h3>Books that touch this <small>${touching.length}</small></h3>${touching.map(l => row(other(l, id), other(l, id).desc)).join("")}` : ""}`;
      }
      peek(n);
      panel.scrollTop = 0;
      dirty = true; kick();
      if (opts.centre) centreOn(n);
    }

    // small screens: the chosen star shows in a bar on the map; its details open below (home) or in a sheet (full screen)
    const peekEl = $("peek"), small = matchMedia("(max-width: 960px)");
    const sheet = on => { side.classList.toggle("open", on); fig.classList.toggle("sheet-open", on); };
    function peek(n) {
      fig.classList.toggle("has-peek", !!n);
      peekEl.hidden = !n;
      if (!n) { sheet(false); return; }
      const count = n.kind == "hub" ? `${ts.filter(t => t.sub == n.id).length} ideas` : `${linksOf(n.id).length} threads`;
      peekEl.innerHTML = `<button type="button" class="peek-text" data-more aria-label="Show details for ${esc(n.name)}">${dotOf(n)}<span><b>${esc(n.name)}</b><small>${esc(kindName(n))} · ${count} <span aria-hidden="true">${FULL ? "↑" : "↓"}</span></small></span></button>
        <a class="btn primary" href="${root}${n.url}">Open</a>`;
    }
    peekEl.addEventListener("click", e => {
      if (!e.target.closest("[data-more]")) return;
      if (FULL) sheet(true); else panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("sheetx").onclick = () => sheet(false);
    if (!FULL) $("hint").textContent = `Pinch or ${/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"}-scroll to zoom · drag to move · or open it full screen`;
    if (matchMedia("(pointer: coarse)").matches) $("hint").textContent = FULL ? "Pinch to zoom · drag to move · tap a star" : "Pinch to zoom · drag to move · tap a star · or go full screen";

    // full screen, large screens: the details panel can be folded away
    const sideBtn = $("sidebtn");
    if (sideBtn) {
      const setSide = on => { explore.classList.toggle("no-side", !on); sideBtn.setAttribute("aria-expanded", String(on)); try { localStorage.setItem("mapSide", on ? "1" : "0"); } catch (e) {} };
      try { if (localStorage.getItem("mapSide") == "0" && !small.matches) setSide(false); } catch (e) {}
      sideBtn.onclick = () => small.matches ? sheet(!side.classList.contains("open")) : setSide(explore.classList.contains("no-side"));
    }

    // the Knowledge / Library switch
    function setView(library) {
      if (library == lib) return;
      const fit = atFit;
      useView(library); hover = null;
      if (W) kFit = fitScale();
      atFit = fit; dirty = true; kick();
    }
    $("mode")?.addEventListener("click", e => {
      const b = e.target.closest("[data-mode]"); if (!b) return;
      const library = b.dataset.mode == "library";
      try { localStorage.setItem("mapMode", b.dataset.mode); } catch (e) {}
      if (library == lib) return;
      setView(library);
      const keep = sel && (lib || !isBook(sel)) ? sel.id : null;
      select(keep); // redraws the panel and highlights for this view
      if (!keep) showAll();
    });

    function intro() {
      if (lib) {
        const top = [...books].sort((a, b) => b.deg - a.deg).slice(0, 6);
        panel.innerHTML = `<p class="kicker"><i class="dot" style="--c:${C.library.color}"></i>${esc(C.library.name)}</p><h2>Books around the web</h2>
          <p class="lead">Each star on the outer ring is a book, grouped by shelf. Its threads reach inward to the ideas it touches. Click a book to see them.</p>
          <a class="btn primary block" href="${root}${C.library.url}">Browse the library <span aria-hidden="true">→</span></a>
          <button type="button" class="btn block" id="rand2">Pull a random thread</button>
          <h3>The most connected books</h3>${top.map(b => row(b, `${b.deg} threads · ${b.desc}`)).join("")}`;
        return;
      }
      const top = [...ts].sort((a, b) => b.deg - a.deg).slice(0, 6);
      panel.innerHTML = `<p class="kicker">How to read the map</p><h2>All knowledge is one web</h2>
        <p class="lead">Each coloured cluster is a subject. Each star is a great idea, and the tiny stars around it are the concepts inside it. Zoom in and their names appear; click any star to see its threads, and open its page to read it in full.</p>
        <button type="button" class="btn block" id="rand2">Pull a random thread</button>
        <h3>The most connected ideas</h3>${top.map(t => row(t, `${t.deg} threads · ${subjName(t)}`)).join("")}
        <h3>Start with a subject</h3><div class="tags">${D.subjects.map(s => `<button type="button" class="tag" data-go="${s.id}"><i class="dot" style="--c:${s.color}"></i>${esc(s.name)}</button>`).join("")}</div>`;
    }

    function randomThread() {
      const pool = lib ? bookX : ideaX.filter(l => l.a.sub != l.b.sub); if (!pool.length) return;
      const l = pool[Math.floor(Math.random() * pool.length)], a = l.a, b = l.b;
      const why = links.find(k => (k[0] == a.id && k[1] == b.id) || (k[0] == b.id && k[1] == a.id))?.[2] || "";
      sel = null; focus = { ids: new Set([a.id, b.id]), x: [l], s: [] };
      panel.innerHTML = `<p class="kicker">A random thread</p><h2>${esc(a.name)} <i>&amp;</i> ${esc(b.name)}</h2>
        <p class="lead">${inl(why)}</p>${row(a, kindName(a) + " — " + a.desc)}${row(b, kindName(b) + " — " + b.desc)}
        <button type="button" class="btn block" id="rand2">Pull another thread</button>`;
      peek(null); setHash(null); panel.scrollTop = 0;
      if (FULL && small.matches) sheet(true);
      const bx0 = Math.min(a.x, b.x, l.cx), bx1 = Math.max(a.x, b.x, l.cx), by0 = Math.min(a.y, b.y, l.cy), by1 = Math.max(a.y, b.y, l.cy);
      atFit = false; flyTo((bx0 + bx1) / 2, (by0 + by1) / 2, Math.min(W / (bx1 - bx0 + 260), H / (by1 - by0 + 260), kFit * 3));
    }
    $("rand").onclick = randomThread;
    panel.addEventListener("click", e => {
      if (e.target.closest("#rand2")) return randomThread();
      const b = e.target.closest("[data-go]"); if (b) select(b.dataset.go, { centre: true });
    });

    window.mapSelect = id => { select(id, { centre: true }); if (!FULL) explore.scrollIntoView({ behavior: "smooth", block: "start" }); };

    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (N[id]) select(id, { centre: true }); else if (!panel.innerHTML) intro(); };
    readTheme(); resize(); fromHash();
    if (!FULL && N[decodeURIComponent(location.hash.slice(1))]) explore.scrollIntoView({ block: "start" });
    window.addEventListener("hashchange", fromHash);
  }
})();
