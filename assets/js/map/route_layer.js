import { map } from "./map_ini.js";
import { layers } from "./map_layers.js";
import { esc } from "../utils/helpers.js";
import { dec } from "../utils/formatters.js";

let incident = null;
const isDark = () => document.documentElement.classList.contains("dark");

export function syncRouteTheme() {
  const d = isDark();
  layers.rute.eachLayer((l) => {
    const cls = l.options?.className;
    if (cls === "route-utama") l.setStyle({ color: d ? "#22d3ee" : "#162235", weight: d ? 5.5 : 4.5, opacity: d ? 1 : 0.95 });
    else if (cls === "route-pendukung") l.setStyle({ color: d ? "#f8fafc" : "#334155", weight: d ? 3.5 : 2.8, opacity: d ? 0.95 : 0.85 });
    else if (cls === "route-khusus") l.setStyle({ color: d ? "#fbbf24" : "#d97706", weight: d ? 3.5 : 3, opacity: d ? 1 : 0.9 });
  });
}

export function renderRoutes(gelombang, unitKhusus = []) {
  layers.rute.clearLayers();
  const d = isDark();
  gelombang.forEach((g, i) => {
    const utama = i === 0;
    L.polyline(g.rute, {
      className: utama ? "route-utama" : "route-pendukung",
      color: utama ? (d ? "#22d3ee" : "#162235") : (d ? "#f8fafc" : "#334155"),
      weight: utama ? (d ? 5.5 : 4.5) : (d ? 3.5 : 2.8),
      opacity: utama ? (d ? 1 : 0.95) : (d ? 0.95 : 0.85),
      dashArray: utama ? null : "6 6",
    }).bindTooltip(`${esc(g.peran)}: ${esc(g.nama_pos)} (${dec(g.eta_menit)} mnt)`).addTo(layers.rute);
  });
  const sudah = new Set();
  (unitKhusus || []).filter((u) => u.sumber === "tambahan" && u.rute && !sudah.has(u.pos_id)).forEach((u) => {
    sudah.add(u.pos_id);
    L.polyline(u.rute, {
      className: "route-khusus",
      color: d ? "#fbbf24" : "#d97706",
      weight: d ? 3.5 : 3,
      opacity: d ? 1 : 0.9,
      dashArray: "2 8",
    }).bindTooltip(`Unit khusus: ${esc(u.label)} dari ${esc(u.nama_pos)} (${dec(u.waktu_menit)} mnt)`).addTo(layers.rute);
  });
}
export function renderRutePos(r) {
  layers.rutePos.clearLayers();
  if (!r) return;
  const l = L.polyline(r.rute, { color: "#2563eb", weight: 4, opacity: 0.9 }).bindTooltip(`${esc(r.nama_pos)} · ${dec(r.eta_menit)} mnt`).addTo(layers.rutePos);
  map.fitBounds(l.getBounds(), { padding: [40, 40] });
}
export function setIncident(lat, lon, onDrag) {
  layers.insiden.clearLayers();
  incident = L.marker([lat, lon], { draggable: !!onDrag, zIndexOffset: 1000, icon: L.divIcon({ className: "", iconSize: [100, 26], iconAnchor: [11, 11],
    html: `<div class="mk-badge"><span class="mk-inc"><i></i></span><span class="l">Lokasi<br>kejadian</span></div>` }) })
    .bindTooltip(`Lokasi kejadian (${lat.toFixed(6)}, ${lon.toFixed(6)})`).addTo(layers.insiden);
  if (onDrag) incident.on("dragend", () => { const p = incident.getLatLng(); onDrag(p.lat, p.lng); });
}
