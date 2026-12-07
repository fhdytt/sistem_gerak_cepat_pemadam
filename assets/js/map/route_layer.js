import { map } from "./map_ini.js";
import { layers } from "./map_layers.js";
import { esc } from "../utils/helpers.js";
import { dec } from "../utils/formatters.js";

let incident = null;
export function renderRoutes(gelombang, unitKhusus = []) {
  layers.rute.clearLayers();
  gelombang.forEach((g, i) => {
    const utama = i === 0;
    L.polyline(g.rute, { color: utama ? "#162235" : "#334155", weight: utama ? 4.5 : 2.8, opacity: utama ? 0.95 : 0.85, dashArray: utama ? null : "6 6" })
      .bindTooltip(`${esc(g.peran)}: ${esc(g.nama_pos)} (${dec(g.eta_menit)} mnt)`).addTo(layers.rute);
  });
  const sudah = new Set();
  (unitKhusus || []).filter((u) => u.sumber === "tambahan" && u.rute && !sudah.has(u.pos_id)).forEach((u) => {
    sudah.add(u.pos_id);
    L.polyline(u.rute, { color: "#d97706", weight: 3, opacity: 0.9, dashArray: "2 8" })
      .bindTooltip(`Unit khusus: ${esc(u.label)} dari ${esc(u.nama_pos)} (${dec(u.waktu_menit)} mnt)`).addTo(layers.rute);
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
