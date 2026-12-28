// Runs on every page: theme switch, "/" shortcut and site-wide search. Also holds the helpers map.js shares.
(() => {
  const html = document.documentElement;
  const root = html.dataset.root || "";
  const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // Builds an element. Children are added as text, never as HTML, so nothing in the content can inject markup.
  //   el("p", { class: "lead" }, "Some text", el("b", null, "bold"))      null, false and "" children are skipped
  const el = (tag, attrs, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    node.append(...children.flat(Infinity).filter(c => c || c === 0));
    return node;
  };
  // **bold** and *italic* in summaries → elements
  const rich = s => {
    const out = [];
    let at = 0;
    for (const m of s.matchAll(/\*\*(.+?)\*\*|\*((?:\*\*.+?\*\*|[^*])+)\*/g)) {
      out.push(s.slice(at, m.index), m[1] ? el("strong", null, rich(m[1])) : el("em", null, rich(m[2])));
      at = m.index + m[0].length;
    }
    return [...out, s.slice(at)];
  };
  // a dot in the colour of a subject (the c-… classes are in colors.css)
  const dot = subject => el("i", { class: `dot c-${subject}` });
  window.bookDom = { el, rich, dot };

  // shared, cached data for the map and search
  let dataP = null;
  window.bookData = () => dataP || (dataP = fetch(root + "data.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }));

  /* theme */
  document.getElementById("theme")?.addEventListener("click", () => {
    const cur = html.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    html.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage is blocked: the choice lasts until the next page */ }
  });

  /* search */
  const q = document.getElementById("q"), sug = document.getElementById("sug");
  if (!q || !sug) return;

  // on small screens the search box folds into a button in the header
  const head = document.querySelector(".site-head"), sbtn = document.getElementById("searchbtn");
  const openSearch = on => { head.classList.toggle("searching", on); sbtn?.setAttribute("aria-expanded", String(on)); if (on) q.focus(); };
  sbtn?.addEventListener("click", () => openSearch(!head.classList.contains("searching")));
  q.addEventListener("blur", () => setTimeout(() => { if (!q.value.trim() && document.activeElement !== q) openSearch(false); }, 150));
  let items = null, active = -1;

  const load = () => items ? Promise.resolve(items) : window.bookData().then(d => {
    const subj = Object.fromEntries(d.subjects.map(s => [s.id, s]));
    const idea = Object.fromEntries(d.ideas.map(i => [i.id, i]));
    items = [
      ...d.subjects.map(s => ({ ...s, where: "Subject", subject: s.id })),
      ...d.ideas.map(i => ({ ...i, where: subj[i.subject].name })),
      ...d.concepts.map(c => ({ ...c, where: `${subj[c.subject].name} · ${idea[c.parent]?.name ?? ""}` })),
      ...d.books.map(b => ({ ...b, where: b.author, subject: "library" })),
    ].map(x => ({ ...x, n: norm(x.name), s: norm(x.summary ?? x.author) }));
    return items;
  });

  const score = (x, t) => x.n === t ? 5 : x.n.startsWith(t) ? 4 : new RegExp("\\b" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(x.n) ? 3 : x.n.includes(t) ? 2 : x.s.includes(t) ? 1 : 0;
  const close = () => { sug.hidden = true; q.setAttribute("aria-expanded", "false"); active = -1; };
  const setActive = i => {
    active = i;
    [...sug.querySelectorAll("[role=option]")].forEach((o, j) => o.setAttribute("aria-selected", j === i ? "true" : "false"));
  };

  const render = async () => {
    const t = norm(q.value.trim());
    if (!t) return close();
    const all = await load().catch(() => []);
    const shown = all.map(x => [x, score(x, t)]).filter(([, s]) => s).sort((a, b) => b[1] - a[1] || a[0].n.length - b[0].n.length).slice(0, 8).map(([x]) => x);
    sug.replaceChildren(...shown.length
      ? shown.map((x, i) => el("a", { role: "option", id: `opt${i}`, href: root + x.url, "data-id": x.id, "aria-selected": "false" },
        dot(x.subject), el("span", null, x.name, el("small", null, x.where))))
      : [el("p", { class: "empty" }, "Nothing by that name yet.")]);
    sug.hidden = false; q.setAttribute("aria-expanded", "true"); setActive(shown.length ? 0 : -1);
  };

  const go = (option, e) => {
    if (window.mapSelect && option) { e?.preventDefault(); window.mapSelect(option.dataset.id); q.value = ""; close(); q.blur(); openSearch(false); }
  };

  q.addEventListener("input", render);
  q.addEventListener("focus", () => { load(); if (q.value.trim()) render(); });
  q.addEventListener("keydown", e => {
    const opts = sug.querySelectorAll("[role=option]");
    if (e.key === "ArrowDown" && opts.length) { e.preventDefault(); setActive((active + 1) % opts.length); }
    else if (e.key === "ArrowUp" && opts.length) { e.preventDefault(); setActive((active - 1 + opts.length) % opts.length); }
    else if (e.key === "Enter" && opts[active]) { e.preventDefault(); window.mapSelect ? go(opts[active], e) : (location.href = opts[active].href); }
    else if (e.key === "Escape") { close(); q.value = ""; q.blur(); openSearch(false); }
  });
  sug.addEventListener("click", e => go(e.target.closest("[role=option]"), e));
  document.addEventListener("click", e => { if (!e.target.closest(".search")) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) { e.preventDefault(); openSearch(true); }
  });
})();
