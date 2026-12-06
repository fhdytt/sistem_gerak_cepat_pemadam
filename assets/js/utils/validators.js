export const validLat = (v) => Number.isFinite(v) && v >= -7 && v <= -5.5;
export const validLon = (v) => Number.isFinite(v) && v >= 106 && v <= 107.5;
export function validateKoordinat(lat, lon) {
  if (!validLat(lat) || !validLon(lon)) return "Koordinat di luar wilayah DKI Jakarta (lat -7 s.d. -5,5; lon 106 s.d. 107,5).";
  return null;
}
export function validateAlamat(a) {
  if (!a.kota || !a.kecamatan || !a.kelurahan) return "Pilih kota, kecamatan, dan kelurahan.";
  if (!a.jalan.trim()) return "Isi nama jalan.";
  return null;
}
