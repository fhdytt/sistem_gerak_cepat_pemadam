// Server statis sederhana untuk pengembangan lokal (tanpa dependensi). Jalankan: npm start  → http://localhost:5173
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT) || 5173;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".md": "text/plain; charset=utf-8",
};
const hidden = ["scripts", "docker", "node_modules", ".git", "dist"];

http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(req.url.split("?")[0]); } catch { res.writeHead(400); return res.end("400"); }
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(root, rel));
  const first = path.relative(root, file).split(path.sep)[0];
  if (!file.startsWith(root + path.sep) || hidden.includes(first)) { res.writeHead(403); return res.end("403"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("404 Not Found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}).listen(port, () => console.log(`SIGAP frontend: http://localhost:${port}  (backend: lihat env.js)`));
