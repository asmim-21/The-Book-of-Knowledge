// The small static file server shared by dev.mjs and preview.mjs. For this computer only: it isn't meant to face the internet.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif",
  ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
};

const redirect = (res, status, url) => { res.writeHead(status, { Location: encodeURI(url) }); res.end(); };

// Serves the folder `dir` under the path `base`. `handle(url, req, res)` may answer a request first by returning true.
export function serve({ dir, base = "/", port, handle = () => false, onReady }) {
  const notFound = res => {
    const page = path.join(dir, "404.html");
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    res.end(fs.existsSync(page) ? fs.readFileSync(page) : "Not found");
  };

  const server = http.createServer((req, res) => {
    let url;
    try { url = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end("Bad request"); }
    if (handle(url, req, res)) return;
    if (base !== "/" && (url === "/" || url === base.slice(0, -1))) return redirect(res, 302, base);
    if (!url.startsWith(base) || url.includes("\0")) return notFound(res);

    let file = path.join(dir, url.slice(base.length));
    if (file !== dir && !file.startsWith(dir + path.sep)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!url.endsWith("/")) return redirect(res, 301, url + "/");
      file = path.join(file, "index.html");
    }
    if (!fs.existsSync(file)) return notFound(res);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(file).pipe(res);
  });
  // only this computer can connect, unless HOST says otherwise (HOST=0.0.0.0 npm run dev, to test on a phone)
  server.listen(port, process.env.HOST || "localhost", onReady);
}
