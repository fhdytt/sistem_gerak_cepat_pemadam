import { $, esc, on } from "../utils/helpers.js";
import { num, dec, bulan } from "../utils/formatters.js";
import { getRingkasan } from "../api/statistics_api.js";
import { getKota } from "../api/map_api.js";
import { notifyError } from "./notifications.js";
import * as C from "./statistics_charts.js";

let loaded = false, kotaList = [];
export function initStatistics() { on("nav", (v) => { if (v === "stats" && !loaded) load(); }); }

async function load(kota) {
  $("#view-stats").style.opacity = ".55";
  try {
    if (!kotaList.length) kotaList = await getKota();
    render(await getRingkasan(kota), kota); loaded = true;
  } catch (e) { notifyError(e); } finally { $("#view-stats").style.opacity = ""; }
}

const kpi = (t, v, s = "", tone = "") => `<div class="kpi ${tone}"><div class="t">${t}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
const panel = (title, body, note = "", cls = "") => `<div class="panel ${cls}"><div class="ph"><b>${title}</b>${note ? `<span class="muted" style="font-size:10.5px">${note}</span>` : ""}</div>${body}</div>`;

function render(s, kota) {
  const a = s.armada, k = s.kuadran.find((x) => x.kuadran.startsWith("Kuadran I:"));
  const kritis = C.table([
    { h: "Kelurahan", f: (r) => `<b>${esc(C.titleCase(r.kelurahan))}</b><br><span class="muted">${esc(C.titleCase(r.kecamatan))}</span>` },
    { h: "Kejadian", cls: "r", f: (r) => r.kejadian }, { h: "Jalan ≤10 mnt", cls: "r", f: (r) => `${dec(r.p10_padat)}%` },
    { h: "Median (mnt)", cls: "r", f: (r) => dec(r.median_padat) }, { h: "Pos utama", f: (r) => esc(r.pos_utama) }, { h: "Skor", cls: "r", f: (r) => dec(r.skor, 2) },
  ], s.kelurahan_kritis);
  const kotaTbl = C.table([
    { h: "Kota", f: (r) => esc(C.shortKota(r.kota)) }, { h: "Pos", cls: "r", f: (r) => r.pos }, { h: "Unit", cls: "r", f: (r) => r.unit },
    { h: "Baik", cls: "r", f: (r) => `${dec((r.baik / r.unit) * 100, 0)}%` }, { h: "Pompa baik", cls: "r", f: (r) => `${r.pompa_baik}/${r.pompa}` },
  ], a.per_kota);

  $("#view-stats").innerHTML = `
  <div class="flex justify-between items-start gap-3 flex-wrap"><div><h2 class="text-base font-bold">Statistik kebakaran & cakupan layanan 2025</h2><div class="muted">Data kejadian, waktu tempuh jaringan jalan, dan kesiapan armada</div></div>
    <select id="st-kota" class="w-auto min-w-[240px] max-md:w-full max-md:min-w-0"><option value="">Seluruh DKI Jakarta</option>${kotaList.map((x) => `<option ${x === kota ? "selected" : ""} value="${esc(x)}">${esc(x)}</option>`).join("")}</select></div>

  <div class="grid grid-cols-4 gap-2.5 max-[900px]:grid-cols-2">
    ${kpi("Total kejadian", num(s.total_kejadian), `Puncak: ${s.bulan_puncak ? bulan[s.bulan_puncak - 1] : "-"}`)}
    ${kpi("Kelurahan dianalisis", num(s.jumlah_kelurahan), `${s.kelurahan_tanpa_kejadian} tanpa kejadian`)}
    ${kpi("Median waktu tempuh", `${dec(s.median_menit_padat)} <small>mnt</small>`, "Lalu lintas padat")}
    ${kpi("Jalan ≤15 mnt (padat)", `${dec(s.rata_jalan_15mnt_padat)}%`, `Lancar ${dec(s.rata_jalan_15mnt_lancar)}%`)}
    ${kpi("Jalan ≤10 mnt (padat)", `${dec(s.rata_jalan_10mnt_padat)}%`, "Rata-rata kelurahan")}
    ${kpi("Kelurahan kritis", k ? k.jumlah : 0, "Kuadran I", "warn")}
    ${kpi("Kesiapan armada", `${dec(a.kesiapan_pct)}%`, `${a.unit_baik} baik dari ${a.total_unit} unit`)}
    ${kpi("Mobil pompa baik", `${a.pompa_baik}<small>/${a.total_pompa}</small>`, `${a.jumlah_pos} pos, ${a.pos_tanpa_pompa_baik} tanpa pompa baik`)}
  </div>

  <div class="grid grid-cols-[repeat(auto-fit,minmax(380px,1fr))] gap-3 items-stretch max-md:grid-cols-1">
    ${panel("Kejadian per bulan", C.columns(s.kejadian_per_bulan, { peak: s.bulan_puncak }), "Bulan puncak ditandai merah")}
    ${panel("Peta panas kejadian: kota × bulan", C.heatmap(s.heatmap))}
  </div>


  <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3 items-stretch max-md:grid-cols-1">
    ${panel("Kesiapan armada", C.donut(a.kesiapan_pct, "unit baik", `<b>${a.unit_baik}</b> baik · <b style="color:#dc2626">${a.unit_rusak}</b> rusak`))}
    ${panel("Armada per klasifikasi", C.stacked(a.per_klasifikasi))}
    ${panel("Jenis kendaraan terbanyak", C.stacked(a.per_jenis))}
  </div>


  <div class="grid grid-cols-[repeat(auto-fit,minmax(380px,1fr))] gap-3 items-stretch max-md:grid-cols-1">
    ${panel("10 kelurahan dengan kejadian terbanyak", C.hbars(s.kelurahan_teratas.map((r) => ({ ...r, nama: C.titleCase(r.kelurahan) })), "nama", "jumlah"))}
    ${panel("Kecamatan dengan kejadian terbanyak", C.hbars(s.kecamatan_teratas.map((r) => ({ ...r, nama: C.titleCase(r.kecamatan) })), "nama", "jumlah", { color: "var(--chart-red)" }))}
  </div>`;
  $("#st-kota").addEventListener("change", (e) => load(e.target.value || undefined));
}
