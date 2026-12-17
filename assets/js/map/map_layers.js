import { map } from "./map_ini.js";

const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" });

export const layers = {
  pos: L.layerGroup(), kelurahan: L.layerGroup(), batas: L.layerGroup(), rute: L.layerGroup(), marker: L.layerGroup(), insiden: L.layerGroup(), rutePos: L.layerGroup(),
};
export function mountLayers() {
  osm.addTo(map);
  ["kelurahan", "batas", "pos", "rute", "rutePos", "marker", "insiden"].forEach((k) => layers[k].addTo(map));
  map.removeLayer(layers.kelurahan);
  const legend = L.control({ position: "bottomright" });
  legend.onAdd = () => {
    const d = L.DomUtil.create("div", "legend");
    d.innerHTML = `<div><i style="background:#b91c1c"></i>Lokasi kejadian</div><div><i class="lg-utama"></i>Pos dikerahkan</div>
      <div><i style="background:#94a3b8"></i>Pos lain</div><div><i class="lg-utama" style="border-radius:2px"></i>Ambulans (A), komando (K)</div>
      <div><i style="background:#f59e0b;border-radius:2px"></i>Unit khusus tambahan (T, S, B, …)</div>`;
    return d;
  };
  legend.addTo(map);
}