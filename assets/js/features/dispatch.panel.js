import { $, $$, esc } from "../utils/helpers.js";
import { dec, approx } from "../utils/formatters.js";
import { map } from "../map/map_ini.js";
import { bindVehiclePopover } from "../components/vehicle_popover.js";
import { loadVehicleImage } from "../utils/vehicle_image.js";

let bound = false;

export function renderEmptyPanel() { $("#right").innerHTML = `<div class="panel p-6 text-center text-slate-500">Rincian kendaraan akan tampil di sini.</div>`; }

export function renderPanel(r) {
  const isRescue = r.jenis_operasi === "penyelamatan";
  const total = r.ringkasan.total_unit;
  const waves = r.gelombang.map((g) => {
    const unitInfo = isRescue ? `${g.mobil_rescue_baik || 1} rescue` : `${g.mobil_pompa_baik} pompa`;
    const sub = g.gelombang === 1 ? `Pos Utama, tiba ${dec(g.eta_menit)} menit` : `${unitInfo}, tiba ${approx(g.eta_menit)}`;
    const groups = g.kendaraan.map((k) => `<div class="grp">${esc(k.kelompok)} (${k.unit.length})</div>` +
      k.unit.map((u) => `<div class="unit" data-jenis="${esc(u.jenis)}" data-plat="${esc(u.plat_nomor)}"><img class="thumb" alt=""><b>${esc(u.plat_nomor)}</b><span>${esc(u.jenis)}</span><em>${esc(u.kondisi)}</em></div>`).join("")).join("");
    return `<div class="wave"><div class="wh" data-lat="${g.latitude}" data-lon="${g.longitude}"><b>▾ Gelombang ${g.gelombang}: ${esc(g.nama_pos)}</b><span>${esc(sub)}</span></div>${groups}</div>`;
  }).join("");
  const bant = ["ambulans", "komando"].map((k) => r.bantuan?.[k]).filter(Boolean).map((i) =>
    `<div class="unit" data-jenis="${esc(i.jenis_kendaraan)}" data-plat="${esc(i.plat_nomor)}"><img class="thumb" alt=""><b>${esc(i.plat_nomor)}</b><span><b style="min-width:0">${esc(i.jenis_kendaraan)}</b>, ${esc(i.penempatan)}</span><span style="flex:none;font-weight:700">${approx(i.waktu_menit)}</span></div>`).join("");

  // Unit khusus 
  const kh = r.unit_khusus || [];
  const khusus = kh.length ? `<div class="wave"><div class="wh kh"><b>▾ Unit khusus: ${esc(r.objek?.label)}</b><span>sesuai jenis objek</span></div>` + kh.map((u) => {
    if (!u.tersedia) return `<div class="unit"><b class="sp">${esc(u.singkat)}</b><span>${esc(u.label)}</span><span class="badge bad">Tidak tersedia</span></div>`;
    const ket = u.sumber === "sudah_dikerahkan" ? `<span class="badge ok">Sudah ikut</span>` : `<span class="badge warn">+ ±${Math.round(u.waktu_menit)} mnt</span>`;
    return `<div class="unit khusus" data-jenis="${esc(u.jenis_kendaraan)}" data-plat="${esc(u.plat_nomor)}"><img class="thumb" alt=""><b>${esc(u.plat_nomor)}</b><span>${esc(u.label)}<small>${esc(u.nama_pos)}</small></span>${ket}</div>`;
  }).join("") + `</div>` : "";

  const bantNote = r.butuh_ambulans === false
    ? `<div class="text-[10.5px] text-slate-500 mb-1">Ambulans Damkar tidak dikerahkan pada skala ringan/sedang.</div>`
    : "";
  if (!bound) { bindVehiclePopover($("#right")); bound = true; }
  $("#right").innerHTML = `<div class="panel"><div class="ph"><b>Rincian kendaraan dikirim</b><span class="muted" style="font-size:11px">${total} unit dari ${r.gelombang.length} pos</span></div>${waves}${khusus}
    <div class="wave"><div class="wh"><b>▾ Bantuan terdekat</b><span>Ambulans Damkar & komando</span></div>${bantNote}${bant || '<div class="muted">Tidak tersedia.</div>'}</div></div>`;
  $$("#right .unit[data-jenis]").forEach((el) => loadVehicleImage(el.querySelector(".thumb"), el.dataset.jenis));
  $$(".wh[data-lat]").forEach((el) => el.addEventListener("click", () => map.flyTo([+el.dataset.lat, +el.dataset.lon], 15, { duration: 0.5 })));
}