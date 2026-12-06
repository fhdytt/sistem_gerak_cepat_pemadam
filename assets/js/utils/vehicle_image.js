// Memetakan jenis kendaraan -> gambar.
// Urutan prioritas: (1) foto per JENIS persis, (2) foto per KATEGORI, (3) ilustrasi SVG bawaan.
// Foto didaftarkan di assets/images/vehicles/photos.json (lihat README di folder itu).
const RULES = [
  [/AMBULAN/i, "ambulans"], [/KOMANDO|KOMUNIKASI/i, "komando"], [/BUSA/i, "busa"], [/TANGGA|PENDOBRAK/i, "tangga"],
  [/PENYELAMATAN|RESCUE|B3|RUNTUH/i, "rescue"], [/SELANG/i, "selang"], [/PENGHISAP|TANKI/i, "penghisap"],
  [/MERIAM/i, "meriam"], [/WATERMIST|MIST/i, "watermist"], [/POMPA/i, "pompa"],
];
const BASE = "assets/images/vehicles/";
const norm = (s) => String(s || "").toUpperCase().replace(/\s+/g, " ").trim();
let photos = {};
fetch(`${BASE}photos.json`, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {}))
  .then((j) => (photos = Object.fromEntries(Object.entries(j || {}).filter(([k]) => !k.startsWith("_")).map(([k, v]) => [norm(k), v]))))
  .catch(() => {});

export const vehicleSlug = (jenis) => (RULES.find(([re]) => re.test(jenis || "")) || [, "umum"])[1];
export const vehicleSvg = (jenis) => `${BASE}${vehicleSlug(jenis)}.svg`;
export const vehicleImageUrl = (jenis) => {
  const file = photos[norm(jenis)] || photos[norm(vehicleSlug(jenis))];
  return file ? BASE + file : vehicleSvg(jenis);
};
export function loadVehicleImage(img, jenis) {
  img.onerror = () => { img.onerror = null; img.src = vehicleSvg(jenis); };
  img.src = vehicleImageUrl(jenis);
}
