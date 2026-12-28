// Builds the site from content/ into dist/.
//   node scripts/build.mjs          build the site into dist/
//   node scripts/build.mjs --dev    build the live-reload preview into .preview/ (used by npm run dev)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import * as T from "./templates.mjs";
import { frontmatter } from "./frontmatter.mjs";
import { layout } from "./layout.mjs";
import { escapeMarkdown, isExternal, renderMarkdown } from "./markdown.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const CONTENT = path.join(ROOT, "content");
const SITE = path.join(ROOT, "site");
const DIST = path.join(ROOT, "dist");          // the real site (npm run build)
const PREVIEW = path.join(ROOT, ".preview");  // the dev server's own copy, so the two never collide

const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const RESERVED = new Set(["assets", "map", "subjects", "main", "core", "data", "sitemap", "robots", "404"]);
const COLOR_RE = /^#[0-9a-f]{6}$/i; // colours are written into colors.css, so nothing else may get through
const IMAGE_RE = /\.(png|jpe?g|gif|webp|avif)$/i; // the only files copied from content/ (an .svg or .html could carry scripts)
const WIKI_RE = /\[\[([^\]|]+?)(?:\|([^\]]+))?\]\]/g;
const rel = f => path.relative(ROOT, f).split(path.sep).join("/");
const byOrder = (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title);

/* ---------- loading ---------- */

function load() {
  const errors = [], warnings = [];
  const entries = [];

  const read = (file, kind, extra) => {
    let parsed;
    try {
      parsed = frontmatter(fs.readFileSync(file, "utf8"));
    } catch (e) {
      errors.push(`${rel(file)}: the --- header block isn't valid (${e.reason || e.message}). Tip: wrap values containing ": " or "#" in "double quotes".`);
      return null;
    }
    const d = parsed.data;
    const { body, threads } = splitThreads(parsed.content.replace(/<!--[\s\S]*?-->/g, ""), rel(file), warnings);
    const e = {
      kind, file: rel(file), dir: path.dirname(rel(file)).replace(/^content\/?/, ""),
      title: d.title, summary: String(d.summary ?? "").trim(), order: typeof d.order === "number" ? d.order : undefined,
      color: String(d.color ?? ""), body, threads, ...extra,
    };
    if (kind === "book") for (const k of ["author", "published", "shelf"]) e[k] = (d[k] instanceof Date ? d[k].toISOString().slice(0, 10) : String(d[k] ?? "")).trim();
    if (RESERVED.has(e.id)) errors.push(`${e.file}: "${e.id}" is reserved by the site — please choose another file name.`);
    if (!ID_RE.test(e.id)) errors.push(`${e.file}: "${e.id}" isn't a valid name — use lowercase letters, numbers and dashes only.`);
    if (!e.title) errors.push(`${e.file}: missing "title" in the --- header.`);
    if (!e.summary) warnings.push(`${e.file}: no "summary" — add a one-sentence summary for the map and cards.`);
    e.title = String(e.title ?? e.id);
    entries.push(e);
    return e;
  };

  // the library: index.md plus one flat .md file per book
  const loadLibrary = (dir, index) => {
    const lib = read(index, "library", { id: "library", subject: "library", url: "library/" });
    if (lib && !COLOR_RE.test(lib.color)) errors.push(`${lib.file}: the library needs a "color" like "#7b4fd6".`);
    if (lib) Object.assign(lib, splitShelves(lib.body));
    for (const name of fs.readdirSync(dir).filter(visible).sort()) {
      const full = path.join(dir, name);
      if (isDir(full)) {
        if (fs.readdirSync(full).some(f => f.endsWith(".md"))) errors.push(`content/library/${name}/ is a folder with pages inside — books are single files directly in content/library/.`);
      } else if (name.endsWith(".md") && name !== "index.md") {
        const id = name.slice(0, -3);
        read(full, "book", { id, subject: "library", url: `library/${id}/` });
      }
    }
  };

  const isDir = p => fs.statSync(p).isDirectory();
  const visible = n => !n.startsWith(".") && !n.startsWith("_");

  for (const sname of fs.readdirSync(CONTENT).filter(visible).sort()) {
    const sdir = path.join(CONTENT, sname);
    if (!isDir(sdir)) continue;
    const sindex = path.join(sdir, "index.md");
    if (!fs.existsSync(sindex)) { errors.push(`content/${sname}/ needs an index.md describing the ${sname === "library" ? "library" : "subject"}.`); continue; }
    if (sname === "library") { loadLibrary(sdir, sindex); continue; }
    const subj = read(sindex, "subject", { id: sname, subject: sname, url: `${sname}/` });
    if (subj && !COLOR_RE.test(subj.color)) errors.push(`${subj.file}: subjects need a "color" like "#7b4fd6".`);

    for (const name of fs.readdirSync(sdir).filter(visible).sort()) {
      const full = path.join(sdir, name);
      if (name === "index.md") continue;
      if (isDir(full)) {
        const iindex = path.join(full, "index.md");
        if (!fs.existsSync(iindex)) {
          if (fs.readdirSync(full).some(f => f.endsWith(".md"))) errors.push(`content/${sname}/${name}/ has pages inside but no index.md for the idea itself.`);
          continue;
        }
        read(iindex, "idea", { id: name, subject: sname, url: `${sname}/${name}/` });
        for (const cname of fs.readdirSync(full).filter(visible).sort()) {
          if (cname === "index.md" || !cname.endsWith(".md")) continue;
          const cid = cname.slice(0, -3);
          read(path.join(full, cname), "concept", { id: cid, subject: sname, parent: name, url: `${sname}/${name}/${cid}/` });
        }
      } else if (name.endsWith(".md")) {
        const iid = name.slice(0, -3);
        read(full, "idea", { id: iid, subject: sname, url: `${sname}/${iid}/` });
      }
    }
  }

  // ids must be unique across the whole book
  const byId = new Map();
  for (const e of entries) {
    if (byId.has(e.id)) errors.push(`Two pages share the name "${e.id}": ${byId.get(e.id).file} and ${e.file}. Rename one file.`);
    else byId.set(e.id, e);
  }

  // threads → de-duplicated, undirected links
  const links = [], seen = new Set();
  for (const e of entries) {
    for (const t of e.threads) {
      if (!byId.has(t.to)) { warnings.push(`${e.file}: thread to "${t.to}" skipped — no page has that name (yet).`); continue; }
      if (t.to === e.id) continue;
      const key = [e.id, t.to].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      links.push({ a: e.id, b: t.to, why: t.why });
    }
  }

  const subjects = entries.filter(e => e.kind === "subject").sort((a, b) => a.title.localeCompare(b.title));
  for (const s of subjects) {
    s.ideas = entries.filter(e => e.kind === "idea" && e.subject === s.id).sort(byOrder);
    for (const i of s.ideas) i.concepts = entries.filter(e => e.kind === "concept" && e.parent === i.id).sort(byOrder);
  }
  for (const e of entries) e.links = links.filter(l => l.a === e.id || l.b === e.id).map(l => ({ other: byId.get(l.a === e.id ? l.b : l.a), why: l.why }));

  // books, shelf by shelf: shelves in the order the library's index.md lists them, then any it doesn't mention
  const library = byId.get("library")?.kind === "library" ? byId.get("library") : null;
  const books = [];
  if (library) {
    const all = entries.filter(e => e.kind === "book").sort(byOrder);
    for (const name of new Set(all.map(b => b.shelf))) if (!library.shelves.some(s => s.name === name)) library.shelves.push({ name, about: "" });
    for (const s of library.shelves) books.push(...(s.books = all.filter(b => b.shelf === s.name)));
  }
  // threads from one subject to another (books aren't a subject)
  const cross = links.map(l => [byId.get(l.a), byId.get(l.b)]).filter(([a, b]) => a.subject !== b.subject && a.subject !== "library" && b.subject !== "library").length;

  const byFile = new Map(entries.map(e => [e.file, e]));
  return { entries, byId, byFile, subjects, library, books, links, cross, errors, warnings };
}

// Pulls the "## Shelves" list out of the library's index.md; the library page shows each line above its shelf.
// Each line:  - **Shelf name** — what's on it   (or  - **Shelf name:** what's on it)
function splitShelves(src) {
  const lines = src.split("\n");
  const start = lines.findIndex(l => /^##\s+shelves\s*$/i.test(l.trim()));
  if (start < 0) return { body: src, shelves: [] };
  let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
  if (end < 0) end = lines.length;
  const shelves = [], rest = [];
  for (const line of lines.slice(start + 1, end)) {
    const m = line.match(/^\s*[-*]\s+\*\*(.+?)\*\*\s*(?:[—–:-]+\s*)?(.*)$/);
    if (m) shelves.push({ name: m[1].replace(/:\s*$/, "").trim(), about: m[2].trim() }); else rest.push(line);
  }
  return { body: [...lines.slice(0, start), ...rest, ...lines.slice(end)].join("\n").trim(), shelves };
}

// Pulls the "## Threads" section out of a page body.
// Each line:  - [[other-page]] — why the two ideas are connected
function splitThreads(src, file, warnings) {
  const lines = src.split("\n");
  const start = lines.findIndex(l => /^##\s+threads\s*$/i.test(l.trim()));
  if (start < 0) return { body: src.trim(), threads: [] };
  let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
  if (end < 0) end = lines.length;
  const threads = [];
  for (const line of lines.slice(start + 1, end)) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*[-*]\s*\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]\s*(?:[—–:-]+\s*)?(.*)$/);
    if (m) threads.push({ to: m[1].trim(), why: m[2].trim() });
    else if (threads.length && /^\s+\S/.test(line)) threads.at(-1).why += " " + line.trim();
    else warnings.push(`${file}: couldn't read thread line "${line.trim().slice(0, 60)}" — use "- [[page-name]] — why".`);
  }
  return { body: [...lines.slice(0, start), ...lines.slice(end)].join("\n").trim(), threads };
}

/* ---------- rendering ---------- */

const slug = s => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function renderBody(entry, root, book) {
  const warn = text => book.warnings.push(`${entry.file}: ${text}`);
  // images & links relative to the .md file keep working from the page's URL
  const resolve = href => {
    if (href.startsWith("wiki:")) return root + href.slice(5);
    if (isExternal(href) || /^[/#]/.test(href)) return href;
    const [p, hash] = href.split("#");
    const local = path.posix.join(entry.dir, p);
    // a link to another .md file goes to that file's page
    const page = p.endsWith(".md") && (book.byFile.get(`content/${local}`) || book.byFile.get(`content/${local.slice(0, -3)}/index.md`));
    if (p.endsWith(".md") && !page) warn(`link to "${p}" doesn't match any page.`);
    return root + (page ? page.url : local) + (hash ? "#" + hash : "");
  };
  const md = entry.body.replace(WIKI_RE, (all, id, label) => {
    const target = book.byId.get(id.trim());
    if (!target) { warn(`[[${id}]] doesn't match any page — shown as plain text.`); return label || id; }
    return `[${label ? label.replace(/[[\]]/g, "") : escapeMarkdown(target.title)}](wiki:${target.url})`;
  });
  let html = renderMarkdown(md, { resolve, warn });
  const toc = [];
  const used = new Set(["main", "q", "sug", "theme", "mapcv", "listen"]); // ids already used by the page layout
  html = html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (all, lvl, inner) => {
    const level = Math.max(2, +lvl); // the page title is the only h1
    let id = slug(inner) || "section";
    while (used.has(id)) id += "-";
    used.add(id);
    if (level === 2) toc.push({ id, text: inner.replace(/<[^>]+>/g, "") });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html, toc };
}

function copyDir(from, to, keep = () => true) {
  for (const name of fs.readdirSync(from)) {
    if (name.startsWith(".")) continue;
    const a = path.join(from, name), b = path.join(to, name);
    if (fs.statSync(a).isDirectory()) copyDir(a, b, keep);
    else if (keep(a)) { fs.mkdirSync(to, { recursive: true }); fs.copyFileSync(a, b); }
  }
}

export function build({ dev = false, quiet = false } = {}) {
  const t0 = Date.now();
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.config.json"), "utf8"));
  const book = load();
  if (book.errors.length) {
    const err = new Error("Build failed:\n  ✗ " + book.errors.join("\n  ✗ "));
    err.book = book;
    throw err;
  }

  const OUT = dev ? PREVIEW : DIST;
  fs.rmSync(OUT, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  fs.mkdirSync(OUT, { recursive: true });
  copyDir(path.join(SITE, "assets"), path.join(OUT, "assets"));
  // each subject's colour as a class (.c-physics), because the security policy doesn't allow style="…" in the pages
  const coloured = [...book.subjects, ...(book.library ? [book.library] : [])];
  fs.writeFileSync(path.join(OUT, "assets", "colors.css"), coloured.map(s => `.c-${s.id} { --c: ${s.color}; }\n`).join(""));
  // images next to the pages that use them
  copyDir(CONTENT, OUT, file => {
    if (IMAGE_RE.test(file)) return true;
    if (!file.endsWith(".md")) book.warnings.push(`${rel(file)}: not published — only .png, .jpg, .gif, .webp and .avif images are copied to the site.`);
    return false;
  });

  const ctx = { config, book, dev };
  const write = (url, html) => {
    const file = path.join(OUT, url, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  };

  for (const e of book.entries) {
    const root = "../".repeat(e.url.split("/").filter(Boolean).length);
    const { html, toc } = renderBody(e, root, book);
    write(e.url, e.kind === "library" ? T.libraryPage(ctx, e, { root, html }) : T.entryPage(ctx, e, { root, html, toc }));
  }
  write("", T.homePage(ctx));
  write("map/", T.mapPage(ctx));
  fs.writeFileSync(path.join(OUT, "404.html"), T.notFoundPage(ctx));

  // compact data for the map and search
  const mapSubjects = [...book.subjects].sort(byOrder); // the map keeps each subject's `order`; lists are alphabetical
  const data = {
    subjects: mapSubjects.map(s => ({ id: s.id, name: s.title, color: s.color, summary: s.summary, url: s.url, written: !!s.body })),
    ideas: book.entries.filter(e => e.kind === "idea").map(e => ({ id: e.id, subject: e.subject, name: e.title, summary: e.summary, url: e.url, written: !!e.body })),
    concepts: book.entries.filter(e => e.kind === "concept").map(e => ({ id: e.id, parent: e.parent, subject: e.subject, name: e.title, summary: e.summary, url: e.url, written: !!e.body })),
    library: book.library && { name: book.library.title, color: book.library.color, url: book.library.url },
    books: book.books.map(b => ({ id: b.id, name: b.title, author: b.author, shelf: b.shelf, url: b.url })),
    links: book.links.map(l => [l.a, l.b, l.why]),
  };
  // keep idea order as in the book
  data.ideas.sort((a, b) => mapSubjects.findIndex(s => s.id === a.subject) - mapSubjects.findIndex(s => s.id === b.subject) || byOrder(book.byId.get(a.id), book.byId.get(b.id)));
  data.concepts.sort((a, b) => data.ideas.findIndex(i => i.id === a.parent) - data.ideas.findIndex(i => i.id === b.parent) || byOrder(book.byId.get(a.id), book.byId.get(b.id)));
  data.pos = layout(data); // star positions, worked out here so the browser only has to draw
  fs.writeFileSync(path.join(OUT, "data.json"), JSON.stringify(data).replace(/</g, "\\u003c")); // same data, but can never be read as HTML

  const base = T.esc(config.url.replace(/\/$/, ""));
  fs.writeFileSync(path.join(OUT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ["", "map/", ...book.entries.map(e => e.url)].map(u => `  <url><loc>${base}/${u}</loc></url>`).join("\n") + `\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

  if (!quiet) {
    for (const w of book.warnings) console.warn("  ! " + w);
    const n = k => book.entries.filter(e => e.kind === k).length;
    console.log(`✓ Built ${book.entries.length + 1} pages — ${n("subject")} subjects, ${n("idea")} ideas, ${n("concept")} concepts, ${n("book")} books, ${book.cross} threads across fields (${book.links.length} in all)${book.warnings.length ? `, ${book.warnings.length} warning${book.warnings.length > 1 ? "s" : ""}` : ""} (${Date.now() - t0} ms)`);
  }
  return book;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { build({ dev: process.argv.includes("--dev") }); } catch (e) { console.error(e.message); process.exit(1); }
}
