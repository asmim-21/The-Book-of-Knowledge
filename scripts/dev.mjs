// Local preview with live reload:  npm run dev  →  http://localhost:4321
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, ".preview"); // separate from dist/, so npm run build never clashes with a running preview
const PORT = +process.env.PORT || 4321;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain" };
const clients = new Set();
let lastError = null;

const rebuild = () => {
  // fresh process each time, so edits to the build scripts and templates are picked up too
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/build.mjs"), "--dev"], { encoding: "utf8" });
  process.stdout.write(r.stdout);
  if (r.status === 0) { lastError = null; process.stderr.write(r.stderr); }
  else { lastError = r.stderr || "Build failed"; console.error(lastError); }
  for (const c of clients) c.write(`data: reload\n\n`);
};
rebuild();

let timer;
for (const dir of ["content", "site", "scripts"]) {
  fs.watch(path.join(ROOT, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(rebuild, 120); });
}
fs.watch(path.join(ROOT, "site.config.json"), () => { clearTimeout(timer); timer = setTimeout(rebuild, 120); });

const DEV_JS = `new EventSource("/__reload").onmessage = () => location.reload();`;

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/__reload") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
    res.write("\n"); clients.add(res); req.on("close", () => clients.delete(res)); return;
  }
  if (url === "/__dev.js") { res.writeHead(200, { "Content-Type": "text/javascript" }); return res.end(DEV_JS); }
  if (lastError) {
    res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(`<!doctype html><meta charset=utf-8><title>Build error</title><body style="font:16px/1.6 system-ui;padding:40px;max-width:900px"><h1>Build error</h1><pre style="white-space:pre-wrap">${lastError.replace(/</g, "&lt;")}</pre><script>${DEV_JS}</script>`);
  }
  let file = path.join(OUT, url);
  if (!file.startsWith(OUT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith("/")) { res.writeHead(301, { Location: url + "/" }); return res.end(); }
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file)) { res.writeHead(404, { "Content-Type": TYPES[".html"] }); return res.end(fs.readFileSync(path.join(OUT, "404.html"))); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`\n  Preview: http://localhost:${PORT}\n  Edit anything in content/ and the page reloads.\n`));
