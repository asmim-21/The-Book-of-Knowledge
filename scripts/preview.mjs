// Serve the real built site from dist/, exactly as GitHub Pages would:  npm run preview  →  http://localhost:4322
// Builds first (skip with --no-build), then serves dist/ under the site's base path from site.config.json.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const PORT = +process.env.PORT || 4322; // not 4321, so it can run alongside npm run dev
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.config.json"), "utf8"));
const BASE = new URL(config.url.replace(/\/?$/, "/")).pathname; // e.g. /The-Book-of-Knowledge/
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain" };

if (!process.argv.includes("--no-build")) {
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/build.mjs")], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("✗ dist/index.html is missing — run npm run build first.");
  process.exit(1);
}

const notFound = res => {
  res.writeHead(404, { "Content-Type": TYPES[".html"] });
  const page = path.join(DIST, "404.html");
  res.end(fs.existsSync(page) ? fs.readFileSync(page) : "Not found");
};

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/" || url === BASE.slice(0, -1)) { res.writeHead(302, { Location: BASE }); return res.end(); }
  if (!url.startsWith(BASE)) return notFound(res);
  let file = path.join(DIST, url.slice(BASE.length));
  if (!file.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith("/")) { res.writeHead(301, { Location: url + "/" }); return res.end(); }
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file)) return notFound(res);
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`\n  Built site: http://localhost:${PORT}${BASE}\n  This is dist/ as it will go live. It doesn't reload — re-run after editing.\n`));
