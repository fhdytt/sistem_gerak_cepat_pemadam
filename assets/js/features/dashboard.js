import { $, esc, clamp } from "../utils/helpers.js";
import { dec, approx } from "../utils/formatters.js";
import { RULER_MAX } from "../config.js";

export function renderEmptyDashboard() {
  $("#banner").innerHTML = `<div class="banner"><div><div class="pos">Belum ada perhitungan</div><div class="eta"><small>Isi laporan kejadian lalu tekan “Hitung pengerahan”.</small></div></div></div>`;
  $("#kpis").innerHTML = "";
}

export function renderDashboard(r) {
  const u = r.gelombang[0], s = r.ringkasan, b = r.bantuan || {};
  const pl = clamp((r.eta.lancar / RULER_MAX) * 100, 5, 95), pp = clamp((r.eta.padat / RULER_MAX) * 100, 5, 95);
  $("#banner").innerHTML = `
  <div class="banner">
    <div>
      <div class="pos">Pos Utama: <b>${esc(u.nama_pos)}</b></div>
      <div class="eta">${dec(r.eta.utama)} <small>menit saat lalu lintas ${esc(r.kondisi)}</small></div>
      <span class="badge ${r.spm.memenuhi ? "ok" : "bad"}">${esc(r.spm.label)}</span>
      <div class="sub">Lancar ${dec(r.eta.lancar)} mnt · Padat ${dec(r.eta.padat)} mnt</div>
    </div>
    <div class="ruler">
      <div class="lim">Batas SPM ${Math.round(r.spm.batas_menit)} menit</div>
      <div class="track"><i></i><div class="spm"></div>
        <div class="lb" style="left:${pl}%;color:#cbd5e1">Lancar ${dec(r.eta.lancar)}</div><div class="pt l" style="left:${pl}%"></div>
        <div class="lb" style="left:${pp}%;color:#fff">Padat ${dec(r.eta.padat)}</div><div class="pt p" style="left:${pp}%"></div></div>
      <div class="ticks"><span>0</span><span>5</span><span>10</span><span>15</span><span>20 menit</span></div>
    </div>
  </div>`;
  $("#kpis").innerHTML = `
    <div class="kpi"><div class="t">ETA terjauh</div><div class="v">${approx(r.eta.terjauh).replace(" menit", "")} <small>menit</small></div><div class="s">Pos pendukung terakhir tiba</div></div>
    <div class="kpi"><div class="t">Mobil pompa</div><div class="v">${s.total_pompa} <small>dari target ${r.target_pompa}</small></div><div class="s">${s.pompa_utama} Pos Utama, ${s.pompa_pendukung} pendukung</div></div>
    <div class="kpi"><div class="t">Unit dikerahkan</div><div class="v">${s.total_unit} <small>di ${s.jumlah_pos} pos</small></div><div class="s">${s.total_pompa} pompa, ${s.unit_pendukung} pendukung</div></div>
    <div class="kpi"><div class="t">Ambulans & komando terdekat</div>
      <div class="line"><span>Ambulans</span><b>${b.ambulans ? approx(b.ambulans.waktu_menit) : "-"}</b></div>
      <div class="line"><span>Komando</span><b>${b.komando ? approx(b.komando.waktu_menit) : "-"}</b></div></div>`;
  const k = r.lokasi.kelurahan;
  $("#map-foot").innerHTML = k ? `<b>${esc(k.nama)}</b><span class="muted">${dec(k.pct_jalan_15mnt_padat)}% jalan terjangkau 15 menit saat padat</span>` : `<span class="muted">Titik di luar poligon kelurahan prioritas.</span>`;
}
