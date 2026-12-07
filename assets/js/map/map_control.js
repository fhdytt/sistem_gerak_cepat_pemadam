import { map } from "./map_ini.js";
import { layers } from "./map_layers.js";

export function fitToDispatch(lat, lon, gelombang, unitKhusus = []) {
  map.invalidateSize();
  const pts = [[lat, lon], ...gelombang.flatMap((g) => g.rute), ...(unitKhusus || []).flatMap((u) => u.rute || [])];
  map.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 16 });
}
export const flyTo = (lat, lon, z = 15) => map.flyTo([lat, lon], z, { duration: 0.6 });
export function bindToggle(id, layer) {
  document.getElementById(id).addEventListener("change", (e) => (e.target.checked ? layer.addTo(map) : map.removeLayer(layer)));
}
export function onMapClick(fn) { map.on("click", (e) => fn(e.latlng.lat, e.latlng.lng)); }
