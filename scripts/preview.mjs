// Serve the real built site from dist/, exactly as GitHub Pages would:  npm run preview  →  http://localhost:4322
// Builds first (skip with --no-build), then serves dist/ under the site's base path from site.config.json.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { serve } from "./serve.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const PORT = +process.env.PORT || 4322; // not 4321, so it can run alongside npm run dev
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.config.json"), "utf8"));
const BASE = new URL(config.url.replace(/\/?$/, "/")).pathname; // e.g. /The-Book-of-Knowledge/

if (!process.argv.includes("--no-build")) {
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/build.mjs")], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("✗ dist/index.html is missing — run npm run build first.");
  process.exit(1);
}

serve({
  dir: DIST,
  base: BASE,
  port: PORT,
  onReady: () => console.log(`\n  Built site: http://localhost:${PORT}${BASE}\n  This is dist/ as it will go live. It doesn't reload — re-run after editing.\n`),
});
