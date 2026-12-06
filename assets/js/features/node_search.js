import { $, debounce, esc } from "../utils/helpers.js";
import { cariJalan } from "../api/map_api.js";
import { getAlamat } from "./filter.js";

// Autocomplete nama jalan dari graf jalan, dibatasi ke kelurahan terpilih.
export function initNodeSearch() {
  const run = debounce(async () => {
    const q = $("#f-jalan").value.trim().replace(/^(jalan|jl\.?)\s+/i, "");
    if (q.length < 3) return;
    const a = getAlamat();
    try {
      const r = await cariJalan(q, { kota: a.kota, kecamatan: a.kecamatan, kelurahan: a.kelurahan });
      $("#dl-jalan").innerHTML = r.map((x) => `<option value="${esc(x.nama_jalan)}"></option>`).join("");
    } catch { /* autocomplete bersifat opsional */ }
  }, 300);
  $("#f-jalan").addEventListener("input", run);
}
