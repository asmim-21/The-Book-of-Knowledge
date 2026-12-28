// Local preview with live reload:  npm run dev  →  http://localhost:4321
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { serve } from "./serve.mjs";
import { esc } from "./templates.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, ".preview"); // separate from dist/, so npm run build never clashes with a running preview
const PORT = +process.env.PORT || 4321;
const clients = new Set();
let lastError = null;

const rebuild = () => {
  // fresh process each time, so edits to the build scripts and templates are picked up too
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/build.mjs"), "--dev"], { encoding: "utf8" });
  process.stdout.write(r.stdout);
  if (r.status === 0) { lastError = null; process.stderr.write(r.stderr); }
  else { lastError = r.stderr || "Build failed"; console.error(lastError); }
  for (const c of clients) c.write("data: reload\n\n");
};
rebuild();

let timer;
const rebuildSoon = () => { clearTimeout(timer); timer = setTimeout(rebuild, 120); };
for (const dir of ["content", "site", "scripts"]) fs.watch(path.join(ROOT, dir), { recursive: true }, rebuildSoon);
fs.watch(path.join(ROOT, "site.config.json"), rebuildSoon);

const DEV_JS = `new EventSource("/__reload").onmessage = () => location.reload();`;

serve({
  dir: OUT,
  port: PORT,
  handle(url, req, res) {
    if (url === "/__reload") {
      res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
      res.write("\n");
      clients.add(res);
      req.on("close", () => clients.delete(res));
      return true;
    }
    if (url === "/__dev.js") {
      res.writeHead(200, { "Content-Type": "text/javascript" });
      res.end(DEV_JS);
      return true;
    }
    if (lastError) {
      res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
      res.end(`<!doctype html><meta charset=utf-8><title>Build error</title><body style="font:16px/1.6 system-ui;padding:40px;max-width:900px"><h1>Build error</h1><pre style="white-space:pre-wrap">${esc(lastError)}</pre><script src="/__dev.js"></script>`);
      return true;
    }
    return false;
  },
  onReady: () => console.log(`\n  Preview: http://localhost:${PORT}\n  Edit anything in content/ and the page reloads.\n`),
});
