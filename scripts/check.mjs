// Checks the built site in dist/ for broken links and bad data.
//   npm run check     (run after npm run build)
import fs from "node:fs";
import path from "node:path";
import { frontmatter } from "./frontmatter.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("✗ dist/index.html is missing — run npm run build first.");
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.config.json"), "utf8"));
const BASE = new URL(config.url.replace(/\/?$/, "/")).pathname; // e.g. /The-Book-of-Knowledge/
const problems = [];
const MAPS = new Set(["index.html", path.join("map", "index.html")]); // pages where #name picks a star on the map
const data = JSON.parse(fs.readFileSync(path.join(DIST, "data.json"), "utf8"));
const stars = new Set([...data.subjects, ...data.ideas, ...data.concepts, ...data.books].map(x => x.id));

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
const files = walk(DIST);
const pages = files.filter(f => f.endsWith(".html"));
const relp = f => path.relative(DIST, f);
const ids = html => [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);

// a URL inside the site → the file the server would send
function target(fromFile, href) {
  let p = href.split("#")[0].split("?")[0];
  if (!p) return fromFile;
  p = decodeURIComponent(p);
  let abs;
  if (p.startsWith(BASE)) abs = path.join(DIST, p.slice(BASE.length));
  else if (p.startsWith("/")) return null; // outside the site's base path
  else abs = path.resolve(path.dirname(fromFile), p);
  if (abs !== DIST && !abs.startsWith(DIST + path.sep)) return null;
  if (p.endsWith("/") || (fs.existsSync(abs) && fs.statSync(abs).isDirectory())) abs = path.join(abs, "index.html");
  return abs;
}

const idCache = new Map();
const idsOf = f => idCache.get(f) ?? idCache.set(f, new Set(ids(fs.readFileSync(f, "utf8")))).get(f);

for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const where = relp(page);

  const seen = new Set();
  for (const id of ids(html)) {
    if (seen.has(id)) problems.push(`${where}: the id "${id}" is used twice`);
    seen.add(id);
  }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${where}: should have exactly one <h1>`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${where}: missing <title>`);

  // security: the policy is there, and nothing on the page needs it loosened
  if (!html.includes('<meta http-equiv="Content-Security-Policy"')) problems.push(`${where}: no Content-Security-Policy`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    const bare = tag.replace(/"[^"]*"/g, '""'); // the tag without its attribute values
    if (/\s(style|on[a-z]+)\s*=/i.test(bare)) problems.push(`${where}: inline style or event handler in ${tag.slice(0, 80)}`);
    if (/^<style/i.test(bare) || (/^<script/i.test(bare) && !/\ssrc=/.test(bare))) problems.push(`${where}: inline ${bare} — move it to site/assets/`);
    if (/^<(script|img|iframe|link rel="(stylesheet|icon)")/i.test(tag) && /\s(src|href)="(\w+:|\/\/)/i.test(tag)) problems.push(`${where}: loads a file from another site: ${tag.slice(0, 80)}`);
    if (/\starget="_blank"/i.test(tag) && !/\srel="noopener noreferrer"/i.test(tag)) problems.push(`${where}: target="_blank" without rel="noopener noreferrer"`);
  }

  for (const [, attr, href] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (!href) { problems.push(`${where}: empty ${attr}`); continue; }
    if (/^(https?:|mailto:)/i.test(href) || href === "/__dev.js") continue;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) { problems.push(`${where}: unexpected link "${href}"`); continue; }
    if (href.startsWith("#")) {
      // on a map page, #name selects a star; elsewhere it must be a heading on the page
      if (href.length > 1 && !seen.has(href.slice(1)) && !MAPS.has(where)) problems.push(`${where}: "${href}" doesn't match anything on the page`);
      continue;
    }
    const file = target(page, href);
    if (!file || !fs.existsSync(file)) { problems.push(`${where}: broken ${attr} "${href}"`); continue; }
    const hash = href.split("#")[1];
    if (hash && file.endsWith(".html") && !idsOf(file).has(hash) && !(MAPS.has(relp(file)) && stars.has(hash))) problems.push(`${where}: "${href}" — no #${hash} on that page`);
  }
}

// the data behind the map and search
const all = [...data.subjects, ...data.ideas, ...data.concepts, ...(data.library ? [{ id: "library", ...data.library }] : []), ...data.books];
const known = new Set(all.map(x => x.id));
if (known.size !== all.length) problems.push("data.json: two entries share an id");
for (const x of all) {
  if (!fs.existsSync(path.join(DIST, x.url, "index.html"))) problems.push(`data.json: "${x.id}" points to missing page ${x.url}`);
  if (!x.name) problems.push(`data.json: "${x.id}" has no name`);
}
for (const i of data.ideas) if (!data.subjects.some(s => s.id === i.subject)) problems.push(`data.json: idea "${i.id}" has unknown subject "${i.subject}"`);
for (const c of data.concepts) if (!data.ideas.some(i => i.id === c.parent)) problems.push(`data.json: concept "${c.id}" has unknown parent "${c.parent}"`);

// every book says what it is, who wrote it and where it stands
const LIBRARY = path.join(ROOT, "content", "library");
if (fs.existsSync(LIBRARY)) for (const name of fs.readdirSync(LIBRARY)) {
  if (!name.endsWith(".md") || name === "index.md" || /^[._]/.test(name)) continue;
  const head = frontmatter(fs.readFileSync(path.join(LIBRARY, name), "utf8")).data;
  for (const k of ["title", "author", "summary", "shelf"]) if (!String(head[k] ?? "").trim()) problems.push(`content/library/${name}: missing "${k}" in the --- header`);
  if (!data.books.some(b => b.id === name.slice(0, -3))) problems.push(`data.json: book "${name.slice(0, -3)}" is missing — run npm run build again`);
}

const pairs = new Set();
for (const [a, b] of data.links) {
  if (!known.has(a) || !known.has(b)) problems.push(`data.json: thread ${a} — ${b} points to a missing page`);
  const k = [a, b].sort().join("|");
  if (pairs.has(k)) problems.push(`data.json: thread ${a} — ${b} appears twice`);
  pairs.add(k);
}

// every page is in the sitemap
const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const locs = (sitemap.match(/<loc>/g) || []).length;
if (locs !== all.length + 2) problems.push(`sitemap.xml lists ${locs} pages, expected ${all.length + 2}`); // + home and the map

if (problems.length) {
  console.error(`✗ ${problems.length} problem${problems.length > 1 ? "s" : ""} in the built site:\n  ` + problems.slice(0, 50).join("\n  ") + (problems.length > 50 ? `\n  …and ${problems.length - 50} more` : ""));
  process.exit(1);
}
console.log(`✓ Checked ${pages.length} pages and ${files.length - pages.length} other files — no broken links, ${data.links.length} threads all valid`);
