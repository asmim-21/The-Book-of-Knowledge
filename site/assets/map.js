// The interactive star map on the home page.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const $ = id => document.getElementById(id);

  window.bookData().then(build, () => { $("loading").textContent = "The map couldn't load. Every page is still listed below."; });

  function build(D) {
    $("loading").remove();
    const C = Object.fromEntries(D.subjects.map(s => [s.id, s]));
    const N = {}, nodes = [];
    nodes.push(N.core = { id: "core", kind: "core", name: "Knowledge", x: 0, y: 0, fx: 1 });

    const R = Math.max(440, D.subjects.length * 28);
    D.subjects.forEach((s, i) => {
      const a = i / D.subjects.length * Math.PI * 2 - Math.PI / 2;
      nodes.push(N[s.id] = { id: s.id, kind: "hub", sub: s.id, name: s.name, desc: s.summary, url: s.url, written: s.written, x: Math.cos(a) * R, y: Math.sin(a) * R, fx: 1 });
    });
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    D.ideas.forEach(t => {
      const h = N[t.subject];
      nodes.push(N[t.id] = { id: t.id, kind: "t", sub: t.subject, name: t.name, desc: t.summary, url: t.url, written: t.written, x: h.x * 1.3 + (rnd() - .5) * 80, y: h.y * 1.3 + (rnd() - .5) * 80, vx: 0, vy: 0, deg: 0, kids: [] });
    });
    D.concepts.forEach(s => {
      const p = N[s.parent]; if (!p) return;
      const n = { id: s.id, kind: "s", sub: p.sub, parent: p.id, name: s.name, desc: s.summary, url: s.url, written: s.written, x: p.x + (rnd() - .5) * 30, y: p.y + (rnd() - .5) * 30, vx: 0, vy: 0, deg: 0 };
      p.kids.push(n); nodes.push(N[s.id] = n);
    });
    const links = D.links.filter(l => N[l[0]] && N[l[1]] && l[0] != l[1]);
    links.forEach(l => { N[l[0]].deg++; N[l[1]].deg++; });

    // gentle force layout: ideas orbit their subject, concepts orbit their idea, threads pull together
    const ts = nodes.filter(n => n.kind == "t"), ss = nodes.filter(n => n.kind == "s"), mv = [...ts, ...ss];
    for (let it = 0; it < 420; it++) {
      const al = 1 - it / 420;
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; let dx = b.x - a.x, dy = b.y - a.y; const d2 = dx * dx + dy * dy + .01; if (d2 > 40000) continue;
        const k = (a.kind == "s" || b.kind == "s") ? 380 : 1400, f = k / d2, d = Math.sqrt(d2); dx /= d; dy /= d;
        if (!a.fx) { a.vx -= dx * f; a.vy -= dy * f; } if (!b.fx) { b.vx += dx * f; b.vy += dy * f; }
      }
      ts.forEach(n => { const h = N[n.sub]; n.vx += (h.x * 1.34 - n.x) * .03; n.vy += (h.y * 1.34 - n.y) * .03; });
      ss.forEach(n => { const p = N[n.parent]; n.vx += (p.x - n.x) * .07; n.vy += (p.y - n.y) * .07; });
      links.forEach(l => { const a = N[l[0]], b = N[l[1]], k = .0012; a.vx += (b.x - a.x) * k; a.vy += (b.y - a.y) * k; b.vx += (a.x - b.x) * k; b.vy += (a.y - b.y) * k; });
      mv.forEach(n => { n.vx *= .6; n.vy *= .6; const m = Math.hypot(n.vx, n.vy), cap = 12 * al + 1; if (m > cap) { n.vx *= cap / m; n.vy *= cap / m; } n.x += n.vx; n.y += n.vy; });
    }

    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    nodes.forEach(n => { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); });
    const pad = 70, home = { x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 };
    const col = n => n.kind == "core" ? "var(--ink)" : C[n.sub].color;
    const r = n => n.kind == "core" ? 16 : n.kind == "hub" ? 12 : n.kind == "s" ? 2.6 + Math.sqrt(n.deg) * .8 : 4.5 + Math.sqrt(n.deg) * 1.5;
    const f1 = x => x.toFixed(1);

    const svg = $("mapsvg");
    let h = "<defs>";
    links.forEach((l, i) => { const a = N[l[0]], b = N[l[1]]; h += `<linearGradient id="gr${i}" gradientUnits="userSpaceOnUse" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}"><stop offset="0" stop-color="${col(a)}"/><stop offset="1" stop-color="${col(b)}"/></linearGradient>`; });
    h += "</defs><g>";
    D.subjects.forEach(s => { const n = N[s.id]; h += `<path class="e c" data-a="core" data-b="${n.id}" d="M0 0L${f1(n.x)} ${f1(n.y)}"/>`; });
    ts.forEach(n => { const hb = N[n.sub]; h += `<path class="e h" data-a="${hb.id}" data-b="${n.id}" stroke="${col(n)}" d="M${f1(hb.x)} ${f1(hb.y)}L${f1(n.x)} ${f1(n.y)}"/>`; });
    ss.forEach(n => { const p = N[n.parent]; h += `<path class="e s" data-a="${p.id}" data-b="${n.id}" stroke="${col(n)}" d="M${f1(p.x)} ${f1(p.y)}L${f1(n.x)} ${f1(n.y)}"/>`; });
    links.forEach((l, i) => { const a = N[l[0]], b = N[l[1]], cx = (a.x + b.x) / 2 * .35, cy = (a.y + b.y) / 2 * .35; h += `<path class="e x" data-a="${a.id}" data-b="${b.id}" stroke="url(#gr${i})" d="M${f1(a.x)} ${f1(a.y)}Q${f1(cx)} ${f1(cy)} ${f1(b.x)} ${f1(b.y)}"/>`; });
    nodes.forEach(n => {
      const out = Math.hypot(n.x, n.y) || 1, ux = n.x / out, uy = n.y / out, rr = r(n);
      let lx = ux * (rr + 5), ly = uy * (rr + 5) + 4, anchor = Math.abs(ux) < .3 ? "middle" : ux > 0 ? "start" : "end";
      if (n.kind == "core") { lx = 0; ly = -26; anchor = "middle"; } else if (Math.abs(ux) < .3 && uy > 0) ly = uy * (rr + 13);
      h += `<g class="n ${n.kind}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.name)}"><circle cx="${f1(n.x)}" cy="${f1(n.y)}" r="${f1(rr)}" fill="${col(n)}"/><text x="${f1(n.x + lx)}" y="${f1(n.y + ly)}" text-anchor="${anchor}">${esc(n.name)}</text></g>`;
    });
    svg.innerHTML = h + "</g>";

    /* pan & zoom */
    let v = { ...home };
    const setV = () => { svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`); const z = home.w / v.w; svg.classList.toggle("zin", z > 1.7); svg.classList.toggle("zin2", z > 3.4); };
    const fit = () => { const B = svg.getBoundingClientRect(); if (!B.width) return; const ar = B.width / B.height, har = home.w / home.h; v = { ...home }; if (ar > har) { v.w = home.h * ar; v.x = home.x - (v.w - home.w) / 2; } else { v.h = home.w / ar; v.y = home.y - (v.h - home.h) / 2; } setV(); };
    const zoomAt = (k, px, py) => { const nw = Math.min(Math.max(v.w * k, home.w / 14), home.w * 2); const f = nw / v.w; v.x = px - (px - v.x) * f; v.y = py - (py - v.y) * f; v.w = nw; v.h *= f; setV(); };
    const toSvg = (cx, cy) => { const B = svg.getBoundingClientRect(); return [v.x + (cx - B.left) / B.width * v.w, v.y + (cy - B.top) / B.height * v.h]; };
    svg.addEventListener("wheel", e => { e.preventDefault(); const [p, q] = toSvg(e.clientX, e.clientY); zoomAt(Math.exp(e.deltaY * .0015), p, q); }, { passive: false });

    const ptrs = new Map(); let drag = null, pinch = null;
    svg.addEventListener("pointerdown", e => {
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); svg.setPointerCapture(e.pointerId);
      if (ptrs.size == 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; drag = null; }
      else drag = { x: e.clientX, y: e.clientY, vx: v.x, vy: v.y, m: 0, t: e.target.closest(".n") };
    });
    svg.addEventListener("pointermove", e => {
      if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && ptrs.size == 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); const [p, q] = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2); zoomAt(pinch.d / d, p, q); pinch.d = d; return; }
      if (!drag) return;
      const B = svg.getBoundingClientRect(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.m = Math.max(drag.m, Math.abs(dx) + Math.abs(dy));
      if (drag.m > 4) { svg.classList.add("drag"); v.x = drag.vx - dx / B.width * v.w; v.y = drag.vy - dy / B.height * v.h; setV(); }
    });
    const up = e => {
      ptrs.delete(e.pointerId); svg.classList.remove("drag");
      if (drag && drag.m <= 4 && e.type == "pointerup") drag.t ? select(drag.t.dataset.id) : select(null);
      drag = null; if (ptrs.size < 2) pinch = null;
    };
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
    svg.addEventListener("keydown", e => { const g = e.target.closest(".n"); if (g && (e.key == "Enter" || e.key == " ")) { e.preventDefault(); select(g.dataset.id); } });
    const cz = k => zoomAt(k, v.x + v.w / 2, v.y + v.h / 2);
    $("zi").onclick = () => cz(.7); $("zo").onclick = () => cz(1.4); $("zr").onclick = fit;
    // on resize keep the current centre and zoom, only adapting to the new shape
    let box = svg.getBoundingClientRect();
    new ResizeObserver(() => {
      const B = svg.getBoundingClientRect();
      if (!B.width || (B.width == box.width && B.height == box.height)) return;
      if (!box.width) { box = B; return fit(); }
      const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
      v.w *= B.width / box.width; v.h = v.w * B.height / B.width; v.x = cx - v.w / 2; v.y = cy - v.h / 2;
      box = B; setV();
    }).observe(svg);

    /* the side panel */
    const panel = $("panel");
    const dotOf = n => `<i class="dot" style="--c:${col(n)}"></i>`;
    const other = (l, id) => N[l[0] == id ? l[1] : l[0]];
    const subjName = n => C[n.sub].name;
    const kindName = n => n.kind == "hub" ? "Subject" : n.kind == "t" ? subjName(n) : `${subjName(n)} · ${N[n.parent].name}`;
    const row = (o, why) => `<button type="button" class="th" data-go="${o.id}"><b>${dotOf(o)}${esc(o.name)}</b><span>${inl(why)}</span></button>`;
    const linksOf = id => links.filter(l => l[0] == id || l[1] == id);
    const readBtn = n => `<a class="btn primary block" href="${n.url}">${n.written ? "Read the full page" : "Open this page"} <span aria-hidden="true">→</span></a>`;

    function mark(ids, edgeTest) {
      svg.classList.toggle("focus", !!ids);
      svg.querySelectorAll(".n").forEach(g => { g.classList.toggle("on", !!ids && ids.has(g.dataset.id)); g.classList.remove("sel"); });
      svg.querySelectorAll(".e").forEach(p => p.classList.toggle("on", !!ids && edgeTest(p)));
    }
    function centreOn(n) {
      const want = n.kind == "s" ? 3.6 : n.kind == "t" ? 1.9 : 1.3;
      if (home.w / v.w < want) { const k = (home.w / want) / v.w; v.w *= k; v.h *= k; }
      v.x = n.x - v.w / 2; v.y = n.y - v.h / 2; setV();
    }

    function select(id, opts = {}) {
      const n = id && N[id];
      if (!n || n.kind == "core") { mark(null); intro(); peek(null); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} return; }
      try { history.replaceState(null, "", "#" + id); } catch (e) {}
      if (n.kind == "hub") {
        const mine = ts.filter(t => t.sub == id), set = new Set([id, ...mine.map(t => t.id)]), cnt = {};
        links.filter(l => N[l[0]].sub == id || N[l[1]].sub == id).forEach(l => {
          set.add(l[0]); set.add(l[1]); const a = N[l[0]], b = N[l[1]];
          if (a.sub != b.sub) { const o = a.sub == id ? b : a; cnt[o.sub] = (cnt[o.sub] || 0) + 1; }
        });
        mark(set, p => p.dataset.a == id || (p.classList.contains("x") && (N[p.dataset.a].sub == id || N[p.dataset.b].sub == id)));
        const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
        panel.innerHTML = `<p class="kicker">${dotOf(n)}Subject</p><h2>${esc(n.name)}</h2><p class="lead">${inl(n.desc)}</p>${readBtn(n)}
          <h3>Great ideas <small>${mine.length}</small></h3>${mine.map(t => row(t, t.desc)).join("")}
          ${top.length ? `<h3>Most connected to</h3><div class="tags">${top.map(([s, c]) => `<button type="button" class="tag" data-go="${s}"><i class="dot" style="--c:${C[s].color}"></i>${esc(C[s].name)} <small>${c}</small></button>`).join("")}</div>` : ""}`;
      } else {
        const mine = linksOf(id), set = new Set([id, n.kind == "s" ? n.parent : n.sub]);
        mine.forEach(l => { set.add(l[0]); set.add(l[1]); });
        if (n.kind == "t") n.kids.forEach(k => set.add(k.id));
        mark(set, p => p.dataset.a == id || p.dataset.b == id);
        const cross = mine.filter(l => N[l[0]].sub != N[l[1]].sub), inner = mine.filter(l => N[l[0]].sub == N[l[1]].sub);
        const crumb = n.kind == "s"
          ? `<button type="button" class="kicker" data-go="${n.parent}">${dotOf(n)}${esc(subjName(n))} · ${esc(N[n.parent].name)}</button>`
          : `<button type="button" class="kicker" data-go="${n.sub}">${dotOf(n)}${esc(subjName(n))}</button>`;
        panel.innerHTML = `${crumb}<h2>${esc(n.name)}</h2><p class="lead">${inl(n.desc)}</p>${readBtn(n)}
          ${n.kind == "t" && n.kids.length ? `<h3>Inside this idea <small>${n.kids.length}</small></h3>${n.kids.map(k => row(k, k.desc)).join("")}` : ""}
          ${cross.length ? `<h3>Threads to other subjects <small>${cross.length}</small></h3>${cross.map(l => row(other(l, id), l[2])).join("")}` : ""}
          ${inner.length ? `<h3>Within ${esc(subjName(n))} <small>${inner.length}</small></h3>${inner.map(l => row(other(l, id), l[2])).join("")}` : ""}`;
      }
      svg.querySelector(`.n[data-id="${id}"]`)?.classList.add("sel");
      peek(n);
      panel.scrollTop = 0;
      if (opts.centre) centreOn(n);
    }

    // small screens: the panel sits below the map, so show the chosen star in a bar on the map itself
    const peekEl = $("peek"), fig = $("fig");
    function peek(n) {
      fig.classList.toggle("has-peek", !!n);
      peekEl.hidden = !n;
      if (!n) return;
      const count = n.kind == "hub" ? `${ts.filter(t => t.sub == n.id).length} ideas` : `${linksOf(n.id).length} threads`;
      peekEl.innerHTML = `<button type="button" class="peek-text" data-more aria-label="Show details for ${esc(n.name)}">${dotOf(n)}<span><b>${esc(n.name)}</b><small>${esc(kindName(n))} · ${count} <span aria-hidden="true">↓</span></small></span></button>
        <a class="btn primary" href="${n.url}">Open</a>`;
    }
    peekEl.addEventListener("click", e => { if (e.target.closest("[data-more]")) panel.scrollIntoView({ behavior: "smooth", block: "start" }); });
    peekEl.addEventListener("pointerdown", e => e.stopPropagation());
    if (matchMedia("(pointer: coarse)").matches) $("hint").textContent = "Pinch to zoom · drag to move · tap a star";

    function intro() {
      const top = [...ts].sort((a, b) => b.deg - a.deg).slice(0, 6);
      panel.innerHTML = `<p class="kicker">How to read the map</p><h2>All knowledge is one web</h2>
        <p class="lead">Each coloured cluster is a subject. Each star is a great idea, and the tiny stars around it are the concepts inside it. Click any star to see its threads; open its page to read it in full.</p>
        <button type="button" class="btn block" id="rand2">Pull a random thread</button>
        <h3>The most connected ideas</h3>${top.map(t => row(t, `${t.deg} threads · ${subjName(t)}`)).join("")}
        <h3>Start with a subject</h3><div class="tags">${D.subjects.map(s => `<button type="button" class="tag" data-go="${s.id}"><i class="dot" style="--c:${s.color}"></i>${esc(s.name)}</button>`).join("")}</div>`;
    }

    function randomThread() {
      const xs = links.filter(l => N[l[0]].sub != N[l[1]].sub); if (!xs.length) return;
      const l = xs[Math.floor(Math.random() * xs.length)], a = N[l[0]], b = N[l[1]];
      mark(new Set([a.id, b.id]), p => (p.dataset.a == a.id && p.dataset.b == b.id) || (p.dataset.a == b.id && p.dataset.b == a.id));
      panel.innerHTML = `<p class="kicker">A random thread</p><h2>${esc(a.name)} <i>&amp;</i> ${esc(b.name)}</h2>
        <p class="lead">${inl(l[2])}</p>${row(a, kindName(a) + " — " + a.desc)}${row(b, kindName(b) + " — " + b.desc)}
        <button type="button" class="btn block" id="rand2">Pull another thread</button>`;
      peek(null); panel.scrollTop = 0; v.x = (a.x + b.x) / 2 - v.w / 2; v.y = (a.y + b.y) / 2 - v.h / 2; setV();
    }
    $("rand").onclick = randomThread;
    panel.addEventListener("click", e => {
      if (e.target.closest("#rand2")) return randomThread();
      const b = e.target.closest("[data-go]"); if (b) select(b.dataset.go, { centre: true });
    });

    window.mapSelect = id => { select(id, { centre: true }); $("map").scrollIntoView({ behavior: "smooth", block: "start" }); };

    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (N[id]) select(id, { centre: true }); else if (!panel.innerHTML) intro(); };
    fit(); fromHash();
    if (N[decodeURIComponent(location.hash.slice(1))]) $("map").scrollIntoView({ block: "start" });
    window.addEventListener("hashchange", fromHash);
  }
})();
