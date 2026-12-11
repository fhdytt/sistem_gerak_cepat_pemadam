// Helper chart SVG/HTML murni (tanpa library) untuk halaman Statistik.
import { esc } from "../utils/helpers.js";
import { num, dec, bulan } from "../utils/formatters.js";
import { KUADRAN_COLOR } from "../config.js";

export const shortKota = (k) => String(k).replace("KOTA ADM. ", "").replace("KAB. ADM. ", "").replace("JAKARTA ", "Jak. ");
export const titleCase = (s) => String(s).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export function hbars(rows, label, val, { color = "var(--chart-bar)", fmt = num, labelW = 150 } = {}) {
  const max = Math.max(1, ...rows.map((r) => r[val]));
  return `<div class="bars">${rows.map((r) => `<div class="bar"><span class="n" style="width:${labelW}px" title="${esc(r[label])}">${esc(r[label])}</span>
    <div style="width:${(r[val] / max) * 52}%;background:${color}"></div><b>${fmt(r[val])}</b></div>`).join("")}</div>`;
}

export function columns(rows, { peak } = {}) {
  const max = Math.max(1, ...rows.map((r) => r.jumlah));
  return `<div class="cols">${rows.map((r) => `<div class="c"><span>${r.jumlah}</span><div style="height:${(r.jumlah / max) * 110}px;background:${r.bulan === peak ? "var(--chart-red)" : "var(--chart-bar)"}"></div><span>${bulan[r.bulan - 1]}</span></div>`).join("")}</div>`;
}

export function heatmap(rows) {
  const max = Math.max(1, ...rows.flatMap((r) => r.bulan));
  const cell = (v) => `<td style="background:rgba(185,28,28,${v === 0 ? 0.03 : 0.12 + (v / max) * 0.78});color:${v / max > 0.55 ? "#fff" : "var(--ink)"}">${v}</td>`;
  return `<div class="tbl-wrap"><table class="heat"><thead><tr><th></th>${bulan.map((b) => `<th>${b}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr><th>${esc(shortKota(r.kota))}</th>${r.bulan.map(cell).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function groupedBars(rows, a, b, { labelA, labelB, colorA = "#94a3b8", colorB = "var(--chart-bar)" }) {
  return `<div class="gb">${rows.map((r) => `<div class="gb-row"><span class="n">${esc(shortKota(r.kota))}</span><div class="gb-bars">
      <div title="${labelA}"><i style="width:${r[a]}%;background:${colorA}"></i><b>${dec(r[a])}%</b></div>
      <div title="${labelB}"><i style="width:${r[b]}%;background:${colorB}"></i><b>${dec(r[b])}%</b></div></div></div>`).join("")}
    <div class="lg"><span><i style="background:${colorA}"></i>${labelA}</span><span><i style="background:${colorB}"></i>${labelB}</span></div></div>`;
}

export function donut(pct, label, sub) {
  const R = 46, C = 2 * Math.PI * R, d = (Math.max(0, Math.min(100, pct)) / 100) * C;
  return `<svg viewBox="0 0 120 120" class="donut"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#fee2e2" stroke-width="14"/>
    <circle cx="60" cy="60" r="${R}" fill="none" stroke="#15803d" stroke-width="14" stroke-dasharray="${d} ${C - d}" transform="rotate(-90 60 60)" stroke-linecap="butt"/>
    <text x="60" y="58" text-anchor="middle" font-size="19" font-weight="800" fill="var(--ink)">${dec(pct)}%</text><text x="60" y="74" text-anchor="middle" font-size="9" fill="var(--muted)">${esc(label)}</text></svg>
    <div class="donut-sub">${sub}</div>`;
}

export function stacked(rows) {
  const max = Math.max(1, ...rows.map((r) => r.total));
  return `<div class="bars">${rows.map((r) => `<div class="bar"><span class="n" style="width:170px" title="${esc(r.nama)}">${esc(titleCase(r.nama))}</span>
    <div class="stk" style="width:${(r.total / max) * 48}%"><i style="flex:${r.baik};background:#15803d"></i><i style="flex:${r.total - r.baik || 0};background:#dc2626"></i></div><b>${r.baik}/${r.total}</b></div>`).join("")}
    <div class="lg"><span><i style="background:#15803d"></i>Baik</span><span><i style="background:#dc2626"></i>Rusak</span></div></div>`;
}

export function scatter(points) {
  const W = 520, H = 300, m = { l: 40, r: 14, t: 12, b: 34 };
  const maxY = Math.max(10, ...points.map((p) => p.kejadian)), iw = W - m.l - m.r, ih = H - m.t - m.b;
  const X = (v) => m.l + (v / 100) * iw, Y = (v) => m.t + ih - (v / maxY) * ih;
  const dots = points.map((p) => `<circle cx="${X(p.p10_padat).toFixed(1)}" cy="${Y(p.kejadian).toFixed(1)}" r="3.3" fill="${KUADRAN_COLOR[p.kuadran] || "#94a3b8"}" fill-opacity=".72" stroke="#fff" stroke-width=".6"><title>${esc(titleCase(p.kelurahan))}: ${p.kejadian} kejadian, ${dec(p.p10_padat)}% jalan ≤10 mnt</title></circle>`).join("");
  const xt = [0, 25, 50, 75, 100].map((v) => `<text x="${X(v)}" y="${H - 16}" text-anchor="middle" font-size="9.5" fill="var(--muted)">${v}%</text>`).join("");
  const yt = [0, 0.25, 0.5, 0.75, 1].map((f) => { const v = Math.round(maxY * f); return `<text x="${m.l - 6}" y="${Y(v) + 3}" text-anchor="end" font-size="9.5" fill="var(--muted)">${v}</text><line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid-line)"/>`; }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="scatter">${yt}${xt}
    <rect x="${m.l}" y="${m.t}" width="${X(75) - m.l}" height="${Y(6) - m.t}" fill="#b91c1c" fill-opacity=".06"/>
    <line x1="${X(75)}" x2="${X(75)}" y1="${m.t}" y2="${m.t + ih}" stroke="#b91c1c" stroke-dasharray="4 3"/><line x1="${m.l}" x2="${W - m.r}" y1="${Y(6)}" y2="${Y(6)}" stroke="#b91c1c" stroke-dasharray="4 3"/>
    <text x="${X(75) - 4}" y="${m.t + 10}" text-anchor="end" font-size="9" fill="#b91c1c">Defisit ≥25% ←</text><text x="${W - m.r}" y="${Y(6) - 4}" text-anchor="end" font-size="9" fill="#b91c1c">Kejadian ≥6 ↑</text>
    ${dots}<text x="${m.l + iw / 2}" y="${H - 2}" text-anchor="middle" font-size="10" fill="var(--muted)">% jalan terjangkau ≤10 menit (lalu lintas padat)</text>
    <text transform="translate(10 ${m.t + ih / 2}) rotate(-90)" text-anchor="middle" font-size="10" fill="var(--muted)">Kejadian 2025</text></svg>
    <div class="lg">${Object.entries({ I: "I Kritis", II: "II Kerentanan spasial", III: "III Beban tinggi", IV: "IV Relatif terlayani" }).map(([k, t]) => `<span><i style="background:${KUADRAN_COLOR[k]}"></i>${t}</span>`).join("")}</div>`;
}

export function table(cols, rows) {
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr>${cols.map((c) => `<th class="${c.cls || ""}">${esc(c.h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${cols.map((c) => `<td class="${c.cls || ""}">${c.f(r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
