// Build statis untuk Vercel: menyalin frontend ke dist/ dan menulis env.js dari variabel SIGAP_API_BASE.
// Contoh: SIGAP_API_BASE=https://sigap-production.up.railway.app node scripts/build.js
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
let api = (process.env.SIGAP_API_BASE || "").trim().replace(/\/+$/, "");

if (!api) {
  console.error("GAGAL: variabel SIGAP_API_BASE belum diisi (mis. https://nama-app.up.railway.app). Set di Vercel > Settings > Environment Variables.");
  process.exit(1);
}
if (!/^https?:\/\/[^\s'"\\]+$/.test(api)) {
  console.error(`GAGAL: SIGAP_API_BASE tidak valid: ${api}`);
  process.exit(1);
}
if (!api.startsWith("https://") && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(api)) {
  console.error("GAGAL: SIGAP_API_BASE harus https:// (kecuali localhost), agar tidak diblokir browser (mixed content).");
  process.exit(1);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const item of ["index.html", "assets"]) fs.cpSync(path.join(root, item), path.join(dist, item), { recursive: true });
fs.writeFileSync(path.join(dist, "env.js"), `window.SIGAP_API_BASE = ${JSON.stringify(api)};\n`);
console.log(`OK: dist/ siap, API = ${api}`);
