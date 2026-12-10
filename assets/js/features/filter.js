import { $ } from "../utils/helpers.js";
import { fillSelect } from "../components/dropdown.js";
import { getKota, getKecamatan, getKelurahanList } from "../api/map_api.js";
import { DEFAULTS } from "../config.js";

export async function initFilter() {
  const kota = await getKota();
  fillSelect($("#f-kota"), kota, DEFAULTS.kota);
  await loadKec(DEFAULTS.kecamatan, DEFAULTS.kelurahan);
  $("#f-kota").addEventListener("change", () => loadKec());
  $("#f-kec").addEventListener("change", () => loadKel());
}
async function loadKec(kec, kel) { fillSelect($("#f-kec"), await getKecamatan($("#f-kota").value), kec); await loadKel(kel); }
async function loadKel(kel) { fillSelect($("#f-kel"), await getKelurahanList($("#f-kota").value, $("#f-kec").value), kel); }
export const getAlamat = () => ({ kota: $("#f-kota").value, kecamatan: $("#f-kec").value, kelurahan: $("#f-kel").value, jalan: $("#f-jalan").value,
  rt: $("#f-rt").value.trim(), rw: $("#f-rw").value.trim(), titik_kenal: $("#f-titik-kenal").value.trim() });
