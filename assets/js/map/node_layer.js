import { map } from "./map_ini.js";
import { layers } from "./map_layers.js";
import { esc } from "../utils/helpers.js";
import { dec } from "../utils/formatters.js";

const badge = (cls, n, label) => L.divIcon({ className: "", iconSize: [190, 22], iconAnchor: [10, 10],
  html: `<div class="mk-badge ${cls}"><span class="n">${esc(n)}</span><span class="l">${esc(label)}</span></div>` });

export function renderPosLain(posList, excludeIds = new Set()) {
  layers.pos.clearLayers();
  posList.filter((p) => !excludeIds.has(p.pos_id)).forEach((p) => {
    L.circleMarker([p.latitude, p.longitude], { radius: 3.4, color: "#475569", weight: 1, fillColor: "#64748b", fillOpacity: 0.65 })
      .bindTooltip(`${esc(p.pos_id)} · ${esc(p.nama_pos)}<br>${p.mobil_pompa_baik} mobil pompa baik`).addTo(layers.pos);
  });
}

export function renderDeployed(gelombang, bantuan, unitKhusus = []) {
  layers.marker.clearLayers();
  gelombang.forEach((g) => {
    const tip = `${esc(g.peran)}: ${esc(g.nama_pos)} (${dec(g.eta_menit)} mnt)`;
    L.marker([g.latitude, g.longitude], { icon: badge("", g.urutan, g.nama_pos), zIndexOffset: 500 }).bindTooltip(tip).addTo(layers.marker);
  });
  const grouped = {};
  [["A", bantuan?.ambulans], ["K", bantuan?.komando]].forEach(([code, it]) => {
    if (!it) return;
    const e = (grouped[it.pos_id] ??= { lat: it.latitude, lon: it.longitude, label: it.penempatan || it.nama_pos, codes: [], tips: [] });
    e.codes.push(code); e.tips.push(`${esc(it.jenis_kendaraan)} (${esc(it.plat_nomor)}, ±${Math.round(it.waktu_menit)} mnt)`);
  });
  Object.values(grouped).forEach((g) => {
    const html = g.codes.map((c) => `<span class="n">${c}</span>`).join("");
    L.marker([g.lat, g.lon], { icon: L.divIcon({ className: "", iconSize: [195, 20], iconAnchor: [8, 8],
      html: `<div class="mk-badge mk-sup">${html}<span class="l">${esc(g.label)}</span></div>` }) })
      .bindTooltip(`${esc(g.label)}: ${g.tips.join(", ")}`).addTo(layers.marker);
  });

  const khusus = {};
  (unitKhusus || []).filter((u) => u.sumber === "tambahan" && u.latitude != null).forEach((u) => {
    const e = (khusus[u.pos_id] ??= { lat: u.latitude, lon: u.longitude, label: u.nama_pos, codes: [], tips: [] });
    e.codes.push(u.singkat); e.tips.push(`${esc(u.label)} (${esc(u.plat_nomor)}, ±${Math.round(u.waktu_menit)} mnt)`);
  });
  Object.values(khusus).forEach((g) => {
    const html = g.codes.map((c) => `<span class="n">${esc(c)}</span>`).join("");
    L.marker([g.lat, g.lon], { icon: L.divIcon({ className: "", iconSize: [195, 20], iconAnchor: [8, 8],
      html: `<div class="mk-badge mk-sup mk-khusus">${html}<span class="l">${esc(g.label)}</span></div>` }) })
      .bindTooltip(`Unit khusus dari ${esc(g.label)}: ${g.tips.join(", ")}`).addTo(layers.marker);
  });
}
