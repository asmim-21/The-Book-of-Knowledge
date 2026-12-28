// HTML templates. Every page is plain HTML that works without JavaScript;
// scripts only add search, the theme switch, read-aloud and the interactive map.

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
const plain = s => String(s ?? "").replace(/\*+/g, "");
const dot = c => `<i class="dot" style="--c:${esc(c)}"></i>`;
const words = s => (s.match(/\S+/g) || []).length;

function layout(ctx, { title, description, root, url = "", body, accent, page = "entry", scripts = [] }) {
  const { config } = ctx;
  const full = config.title;
  const canonical = config.url.replace(/\/$/, "") + "/" + url;
  const desc = plain(description || config.description);
  return `<!DOCTYPE html>
<html lang="en" data-root="${root}" data-page="${page}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:site_name" content="${esc(config.title)}">
<meta property="og:title" content="${esc(plain(title) || config.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${page === "home" ? "website" : "article"}">
<meta property="og:url" content="${esc(canonical)}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#fbfaf7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1114" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/style.css">
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<script src="${root}assets/site.js" defer></script>
${scripts.map(s => `<script src="${root}assets/${s}" defer></script>`).join("\n")}
${ctx.dev ? `<script src="/__dev.js" defer></script>` : ""}
</head>
<body${accent ? ` style="--c:${esc(accent)}"` : ""}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="container head-row">
    <a class="brand" href="${root || "./"}" aria-label="${esc(config.title)} — home">
      <img src="${root}assets/favicon.svg" alt="" width="28" height="28">
      <span>The Book of <i>Knowledge</i></span>
    </a>
    <nav class="head-nav" aria-label="Main">
      <a href="${root}map/"${page === "map" ? ` aria-current="page"` : ""}>Map</a>
      <a href="${root}#subjects">Subjects</a>
      ${ctx.book.library ? `<a href="${root}${ctx.book.library.url}"${page === "library" ? ` aria-current="page"` : ""}>Library</a>` : ""}
    </nav>
    <div class="search" role="search">
      <svg class="search-ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg>
      <input id="q" type="search" placeholder="Search ideas…" autocomplete="off" spellcheck="false" aria-label="Search the book" aria-controls="sug" aria-expanded="false" role="combobox">
      <kbd aria-hidden="true">/</kbd>
      <div class="sug" id="sug" role="listbox" hidden></div>
    </div>
    <button class="icon-btn search-toggle" id="searchbtn" type="button" aria-label="Search" aria-expanded="false" aria-controls="q">
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg>
    </button>
    <button class="icon-btn" id="theme" type="button" aria-label="Switch light or dark theme" title="Switch theme">
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor"/></svg>
    </button>
  </div>
</header>
<main id="main">
${body}
</main>
${config.author ? `<footer class="site-foot"><div class="container">Built by ${esc(config.author)}</div></footer>` : ""}
</body>
</html>
`;
}

const card = (root, o, text, color) => `<a class="card" href="${root}${o.url}" style="--c:${esc(color)}">
  <b>${dot(color)}${esc(o.title)}</b><span>${inl(text)}</span></a>`;

// Hidden until listen.js finds that the browser can speak.
const listenButton = `<button class="btn ghost" id="listen" type="button" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8v4h3l4 3.5v-11L6 8zM13 7.5a3.5 3.5 0 0 1 0 5M15.2 5a7 7 0 0 1 0 10"/></svg><span>Listen</span></button>`;

const byline = b => [b.author && `by ${b.author}`, b.published, b.shelf].filter(Boolean).join(" · ");

// The books linked to a page. A subject gathers the books linked to anything inside it.
function booksTouching(book, e) {
  const from = e.kind === "subject" ? [e, ...e.ideas.flatMap(i => [i, ...i.concepts])] : [e];
  const linked = new Set(from.flatMap(x => x.links.map(l => l.other)));
  return book.books.filter(b => linked.has(b));
}

export function entryPage(ctx, e, { root, html, toc }) {
  const { book } = ctx;
  const subj = book.byId.get(e.subject);
  const parent = e.parent && book.byId.get(e.parent);
  const colour = o => book.byId.get(o.subject).color;

  const crumbs = [`<a href="${root}">Home</a>`];
  if (e.kind !== "subject") crumbs.push(`<a href="${root}${subj.url}">${esc(subj.title)}</a>`);
  if (parent) crumbs.push(`<a href="${root}${parent.url}">${esc(parent.title)}</a>`);
  crumbs.push(`<span aria-current="page">${esc(e.title)}</span>`);

  const kicker = e.kind === "subject" ? "Subject" : e.kind !== "concept" ? subj.title : `${subj.title} · ${parent.title}`;
  const mins = Math.max(1, Math.round(words(e.body) / 230));

  let sections = "";
  if (e.kind === "subject" && e.ideas.length)
    sections += `<section class="block"><h2>The great ideas of ${esc(e.title)} <small>${e.ideas.length}</small></h2>
    <div class="cards">${e.ideas.map(i => card(root, i, i.summary + (i.concepts.length ? ` **${i.concepts.length} inner ${i.concepts.length == 1 ? "page" : "pages"}.**` : ""), e.color)).join("")}</div></section>`;
  if (e.kind === "idea" && e.concepts.length)
    sections += `<section class="block"><h2>Inside this idea <small>${e.concepts.length}</small></h2>
    <div class="cards">${e.concepts.map(c => card(root, c, c.summary, subj.color)).join("")}</div></section>`;
  if (e.kind === "subject") {
    // which subjects this one talks to most
    const count = {};
    for (const s of e.ideas.flatMap(i => [i, ...i.concepts]))
      for (const l of s.links) if (l.other.subject !== e.id && l.other.subject !== "library") count[l.other.subject] = (count[l.other.subject] || 0) + 1;
    const top = Object.entries(count).sort((a, b) => b[1] - a[1]);
    if (top.length) sections += `<section class="block"><h2>Most connected to</h2><div class="tags">${top.map(([s, n]) => {
      const o = book.byId.get(s); return `<a class="tag" href="${root}${o.url}">${dot(o.color)}${esc(o.title)} <small>${n}</small></a>`;
    }).join("")}</div></section>`;
  } else {
    // on other pages books have their own section, below
    const threads = e.kind === "book" ? e.links : e.links.filter(l => l.other.kind !== "book");
    const cross = threads.filter(l => l.other.subject !== e.subject), inner = threads.filter(l => l.other.subject === e.subject);
    if (cross.length) sections += `<section class="block"><h2>${e.kind === "book" ? "Threads to ideas" : "Threads to other subjects"} <small>${cross.length}</small></h2>
      <div class="cards">${cross.map(l => card(root, l.other, l.why, colour(l.other))).join("")}</div></section>`;
    if (inner.length) sections += `<section class="block"><h2>${e.kind === "book" ? "Threads to other books" : `Threads within ${esc(subj.title)}`} <small>${inner.length}</small></h2>
      <div class="cards">${inner.map(l => card(root, l.other, l.why, colour(l.other))).join("")}</div></section>`;
  }

  const touching = e.kind === "book" ? [] : booksTouching(book, e);
  if (touching.length) sections += `<section class="block"><h2>Books that touch this <small>${touching.length}</small></h2>
    <div class="cards">${touching.map(b => card(root, b, b.author, colour(b))).join("")}</div></section>`;

  const sib = e.kind === "subject" ? book.subjects : e.kind === "book" ? book.books : e.kind === "idea" ? subj.ideas : parent.concepts;
  const i = sib.indexOf(e), pv = sib[i - 1], nx = sib[i + 1];
  const pager = `<nav class="pager" aria-label="Previous and next">
    ${pv ? `<a href="${root}${pv.url}" rel="prev"><small>Previous</small>← ${esc(pv.title)}</a>` : "<span></span>"}
    ${nx ? `<a href="${root}${nx.url}" rel="next" class="next"><small>Next</small>${esc(nx.title)} →</a>` : "<span></span>"}</nav>`;

  const body = `<div class="entry container">
  <nav class="crumbs" aria-label="Breadcrumb">${crumbs.join('<span class="sep" aria-hidden="true">/</span>')}</nav>
  <header class="entry-head">
    <p class="kicker">${dot(subj.color)}${esc(kicker)}${e.body ? `<span class="meta">${mins} min read</span>` : ""}</p>
    <h1>${esc(e.title)}</h1>
    ${e.kind === "book" ? `<p class="lead">${esc(byline(e))}</p>` : e.summary ? `<p class="lead">${inl(e.summary)}</p>` : ""}
    <a class="btn ghost" href="${root}map/#${e.id}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="7"/></svg>See it on the map</a>
    ${e.body ? listenButton : ""}
  </header>
  <div class="entry-grid${toc.length >= 3 ? " has-toc" : ""}">
    <article class="prose">${e.body ? html : `<div class="soon"><b>This page is still being written.</b> The summary above and the threads below are already in place.</div>`}</article>
    ${toc.length >= 3 ? `<aside class="toc" aria-label="On this page"><p>On this page</p><ol>${toc.map(t => `<li><a href="#${t.id}">${t.text}</a></li>`).join("")}</ol></aside>` : ""}
  </div>
  ${sections}
  ${pager}
</div>`;
  return layout(ctx, { title: e.title, description: e.summary, root, url: e.url, body, accent: subj.color, scripts: e.body ? ["listen.js"] : [] });
}

export function libraryPage(ctx, e, { root, html }) {
  const { books, library } = ctx.book;
  const shelves = library.shelves.filter(s => s.books.length);
  const body = `<div class="entry container">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">Home</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(e.title)}</span></nav>
  <header class="entry-head">
    <p class="kicker">${dot(e.color)}${books.length} ${books.length === 1 ? "book" : "books"}</p>
    <h1>${esc(e.title)}</h1>
    ${e.summary ? `<p class="lead">${inl(e.summary)}</p>` : ""}
  </header>
  <article class="prose">${html}</article>
  ${shelves.map(s => `<section class="block shelf"><h2>${esc(s.name || "Unshelved")} <small>${s.books.length}</small></h2>
    ${s.about ? `<p>${inl(s.about)}</p>` : ""}
    <div class="cards">${s.books.map(b => `<a class="card" href="${root}${b.url}" style="--c:${esc(e.color)}">
  <b>${dot(e.color)}${esc(b.title)}</b>${b.author ? `<small>${esc(b.author)}</small>` : ""}<span>${inl(b.summary)}</span></a>`).join("")}</div></section>`).join("\n  ")}
</div>`;
  return layout(ctx, { title: e.title, description: e.summary, root, url: e.url, body, accent: e.color, page: "library" });
}

export function homePage(ctx) {
  const { book, config } = ctx;
  const ideas = book.entries.filter(e => e.kind === "idea").length;
  const concepts = book.entries.filter(e => e.kind === "concept").length;
  const written = book.entries.filter(e => e.body).length;
  const stat = (n, l) => `<div><b>${n}</b><span>${l}</span></div>`;

  const body = `<section class="hero container">
  <div>
    <h1>The Book of <i>Knowledge</i></h1>
    <p class="lead">${esc(config.tagline)} Each coloured cluster is a subject and each star a great idea inside it. The arcs that cross the centre are the places where one field shaped, borrowed from or argued with another.</p>
  </div>
  <div class="stats">${stat(book.subjects.length, "subjects")}${stat(ideas, "great ideas")}${stat(concepts, "inner concepts")}${stat(book.cross, "threads across fields")}</div>
</section>

${mapBlock({ full: false, library: book.library })}

<section class="contents container" id="subjects">
  <div class="section-head">
    <h2>Index of subjects</h2>
    <p>Every chapter of the book and the ideas filed inside it.</p>
  </div>
  <div class="subject-grid">${book.subjects.map(s => `<article class="subject" style="--c:${esc(s.color)}">
    <h3><a href="${s.url}">${esc(s.title)}</a></h3>
    <p>${inl(s.summary)}</p>
    <ul class="tags">${s.ideas.map(i => `<li><a class="tag${i.body ? " full" : ""}" href="${i.url}">${esc(i.title)}${i.concepts.length ? ` <small>${i.concepts.length}</small>` : ""}</a></li>`).join("")}</ul>
  </article>`).join("")}</div>
</section>`;
  return layout(ctx, { root: "", body, page: "home", scripts: ["map.js"] });
}

// The interactive map: a preview on the home page, and the whole window at /map/.
const ICON = {
  expand: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6"/></svg>`,
  shrink: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 9h-5V4M4 11h5v5M11 9l6-6M9 11l-6 6"/></svg>`,
  side: `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M12 4v12"/></svg>`,
  reset: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3h3"/></svg>`,
};
function mapBlock({ full, library }) {
  return `<section class="explore${full ? " full" : " container"}" id="map" aria-label="Interactive map">
  <div class="fig" id="fig">
    <canvas id="mapcv" tabindex="0" role="img" aria-label="Star map of every subject, idea and concept, and the threads between them. Use the arrow keys to move and plus or minus to zoom." aria-describedby="hint"></canvas>
    <div class="loading" id="loading">Opening the book…</div>
    <noscript><div class="loading">The interactive map needs JavaScript — every page is listed ${full ? `on the <a href="../#subjects">index of subjects</a>` : "below"}.</div></noscript>
    <div class="tools">
      ${library ? `<div class="pill seg" id="mode" role="group" aria-label="What the map shows">
        <button type="button" data-mode="knowledge" aria-pressed="true">Knowledge</button>
        <button type="button" data-mode="library" aria-pressed="false">Library</button>
      </div>` : ""}
      <button type="button" class="pill" id="rand">Pull a random thread</button>
    </div>
    <div class="tools right">
      ${full
        ? `<button type="button" class="round" id="sidebtn" aria-label="Show or hide the details panel" aria-controls="side" aria-expanded="true" title="Details panel">${ICON.side}</button>
      <a class="round" id="expand" href="../" aria-label="Leave the full-screen map" title="Leave full screen">${ICON.shrink}</a>`
        : `<a class="round" id="expand" href="map/" aria-label="Open the map full screen" title="Full screen">${ICON.expand}</a>`}
    </div>
    <div class="hint" id="hint">Scroll or pinch to zoom · drag to move · double-click to dive in</div>
    <div class="nudge" id="nudge" hidden></div>
    <div class="peek" id="peek" hidden></div>
    <div class="zoom">
      <button type="button" id="zi" aria-label="Zoom in" title="Zoom in">+</button>
      <button type="button" id="zo" aria-label="Zoom out" title="Zoom out">−</button>
      <button type="button" id="zr" aria-label="Show the whole map" title="Show the whole map">${ICON.reset}</button>
    </div>
  </div>
  <div class="side" id="side">
    <button type="button" class="sheet-x" id="sheetx" aria-label="Close details">×</button>
    <aside class="panel" id="panel" aria-live="polite"></aside>
  </div>
</section>`;
}

export function mapPage(ctx) {
  return layout(ctx, { title: "The map", description: "Every subject, idea and concept in the book, and the threads between them, on one zoomable map.", root: "../", url: "map/", body: `<h1 class="sr-only">The map of the book</h1>\n${mapBlock({ full: true, library: ctx.book.library })}`, page: "map", scripts: ["map.js"] });
}

export function notFoundPage(ctx) {
  const root = new URL(ctx.config.url.replace(/\/?$/, "/")).pathname;
  const body = `<section class="container notfound">
  <p class="kicker">404</p>
  <h1>This page isn't in the book — yet.</h1>
  <p class="lead">It may have moved, or it hasn't been written. Try searching above, or start from the map.</p>
  <a class="btn" href="${root}">Back to the map</a>
</section>`;
  return layout({ ...ctx, dev: ctx.dev }, { title: "Page not found", root: ctx.dev ? "/" : root, body, page: "404" });
}
