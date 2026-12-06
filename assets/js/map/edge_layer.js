import { map } from "./map_ini.js";
import { layers } from "./map_layers.js";
import { esc, kuadranKey } from "../utils/helpers.js";
import { KUADRAN_COLOR } from "../config.js";
import { dec } from "../utils/formatters.js";

export function renderKelurahanPrioritas(geojson) {
  layers.kelurahan.clearLayers();
  L.geoJSON(geojson, {
    style: (f) => ({ color: "#475569", weight: 0.8, fillColor: KUADRAN_COLOR[kuadranKey(f.properties.kuadran_prioritas)] || "#94a3b8", fillOpacity: 0.35 }),
    onEachFeature: (f, l) => { const p = f.properties; l.bindTooltip(`<b>${esc(p.kelurahan)}</b> (${esc(p.kecamatan)})<br>${esc(p.kuadran_prioritas)}<br>Kejadian 2025: ${p.kejadian} · Jalan ≤15 mnt (padat): ${dec(p.pct_jalan_15mnt_padat)}%`); },
  }).addTo(layers.kelurahan);
}
export function renderBatasKelurahan(geometry) {
  layers.batas.clearLayers();
  if (!geometry) return;
  L.geoJSON(geometry, { style: { fillColor: "#f87171", color: "#b91c1c", weight: 1.6, fillOpacity: 0.22 }, interactive: false }).addTo(layers.batas);
}
