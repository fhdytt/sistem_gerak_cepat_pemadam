import { $, esc, clamp } from "../utils/helpers.js";
import { dec, approx } from "../utils/formatters.js";
import { RULER_MAX } from "../config.js";

export function renderEmptyDashboard() {
  $("#banner").innerHTML = `<div class="bg-navy text-white rounded-[10px] px-4.5 py-3.5 flex justify-between items-center gap-4.5 flex-wrap max-md:px-3.5 max-md:py-3"><div><div class="text-[11.5px] text-slate-300">Belum ada perhitungan</div><div class="text-[30px] font-extrabold leading-[1.1] my-0.5 max-md:text-[26px]"><small class="text-[13px] font-normal text-slate-300">Isi laporan kejadian lalu tekan “Hitung pengerahan”.</small></div></div></div>`;
  $("#kpis").innerHTML = "";
}

export function renderDashboard(r) {
  const u = r.gelombang[0], s = r.ringkasan, b = r.bantuan || {};
  const pl = clamp((r.eta.lancar / RULER_MAX) * 100, 5, 95), pp = clamp((r.eta.padat / RULER_MAX) * 100, 5, 95);
  $("#banner").innerHTML = `
  <div class="bg-navy text-white rounded-[10px] px-4.5 py-3.5 flex justify-between items-center gap-4.5 flex-wrap shadow-sm max-md:px-3.5 max-md:py-3">
    <div>
      <div class="text-[11.5px] text-slate-300">Pos Utama: <b>${esc(u.nama_pos)}</b></div>
      <div class="text-[30px] font-extrabold leading-[1.1] my-0.5 max-md:text-[26px]">${dec(r.eta.utama)} <small class="text-[13px] font-normal text-slate-300">menit saat lalu lintas ${esc(r.kondisi)}</small></div>
      <span class="badge ${r.spm.memenuhi ? "ok" : "bad"}">${esc(r.spm.label)}</span>
      <div class="text-[11px] text-slate-400 mt-1">Lancar ${dec(r.eta.lancar)} mnt · Padat ${dec(r.eta.padat)} mnt</div>
    </div>
    <div class="min-w-[230px] max-w-[290px] flex-1">
      <div class="text-right text-[11px] font-semibold text-red-300 mb-1.5">Batas SPM ${Math.round(r.spm.batas_menit)} menit</div>
      <div class="relative h-[22px] flex items-center">
        <i class="block w-full h-[3px] bg-white/20 rounded-xs"></i>
        <div class="absolute left-[75%] top-0 bottom-0 w-0.5 bg-red-400"></div>
        <div class="absolute -top-3.5 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap text-slate-300" style="left:${pl}%">Lancar ${dec(r.eta.lancar)}</div>
        <div class="absolute top-1/2 w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 border-2 border-white bg-navy" style="left:${pl}%"></div>
        <div class="absolute -top-3.5 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap text-white" style="left:${pp}%">Padat ${dec(r.eta.padat)}</div>
        <div class="absolute top-1/2 w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 border-2 border-white bg-white" style="left:${pp}%"></div>
      </div>
      <div class="flex justify-between text-[10px] text-slate-400 mt-0.5"><span>0</span><span>5</span><span>10</span><span>15</span><span>20 menit</span></div>
    </div>
  </div>`;
  const isRescue = r.jenis_operasi === "penyelamatan";
  const ambTxt = b.ambulans ? approx(b.ambulans.waktu_menit) : (r.butuh_ambulans === false ? "Tidak dikerahkan" : "-");
  $("#kpis").innerHTML = `
    <div class="kpi"><div class="t">ETA terjauh</div><div class="v">${approx(r.eta.terjauh).replace(" menit", "")} <small>menit</small></div><div class="s">Pos pendukung terakhir tiba</div></div>
    ${isRescue
      ? `<div class="kpi"><div class="t">Mobil penyelamatan</div><div class="v">${s.total_rescue} <small>dari target ${r.target_rescue}</small></div><div class="s">${s.rescue_utama} Pos Utama, ${s.rescue_pendukung} pendukung</div></div>`
      : `<div class="kpi"><div class="t">Mobil pompa</div><div class="v">${s.total_pompa} <small>dari target ${r.target_pompa}</small></div><div class="s">${s.pompa_utama} Pos Utama, ${s.pompa_pendukung} pendukung</div></div>`}
    <div class="kpi"><div class="t">Unit dikerahkan</div><div class="v">${s.total_unit} <small>di ${s.jumlah_pos} pos</small></div><div class="s">${isRescue ? `${s.total_rescue} penyelamatan (${r.keparahan || "-"})` : `${s.total_pompa} pompa, ${s.unit_pendukung} pendukung`}</div></div>
    <div class="kpi"><div class="t">Ambulans Damkar & komando</div>
      <div class="line"><span>Ambulans</span><b>${ambTxt}</b></div>
      <div class="line"><span>Komando</span><b>${b.komando ? approx(b.komando.waktu_menit) : "-"}</b></div></div>`;
  const k = r.lokasi.kelurahan;
  $("#map-foot").innerHTML = k ? `<b>${esc(k.nama)}</b><span class="muted">${dec(k.pct_jalan_15mnt_padat)}% jalan terjangkau 15 menit saat padat</span>` : `<span class="muted">Titik di luar poligon kelurahan prioritas.</span>`;
}
