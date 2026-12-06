import { MAP_CENTER, MAP_ZOOM } from "../config.js";

export let map;
export function initMap() {
  map = L.map("map", { zoomControl: true, preferCanvas: true }).setView(MAP_CENTER, MAP_ZOOM);
  new ResizeObserver(() => map.invalidateSize()).observe(document.getElementById("map"));
  return map;
}
