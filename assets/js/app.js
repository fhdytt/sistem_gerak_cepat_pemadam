import { $, $$, on } from "./utils/helpers.js";
import { DEFAULTS } from "./config.js";
import { jam } from "./utils/formatters.js";
import { validateAlamat, validateKoordinat } from "./utils/validators.js";
import { esc } from "./utils/helpers.js";
import { mountHeader } from "./components/header.js";
import { mountSidebar } from "./components/sidebar.js";
import { mountMobileNav, goTab, isMobile } from "./components/mobile_nav.js";
import { withLoading } from "./components/loading.js";
import { initMap, map } from "./map/map_ini.js";
import { mountLayers, layers } from "./map/map_layers.js";
import { renderPosLain, renderDeployed } from "./map/node_layer.js";
import { renderRoutes, setIncident } from "./map/route_layer.js";
import { renderKelurahanPrioritas, renderBatasKelurahan } from "./map/edge_layer.js";
import { fitToDispatch, bindToggle, onMapClick } from "./map/map_control.js";
import { hitungPengerahan } from "./api/dispatch_api.js";
import { getPos, getKelurahan, getObjek } from "./api/map_api.js";
import { initFilter, getAlamat } from "./features/filter.js";
import { initNodeSearch } from "./features/node_search.js";
import { renderDashboard, renderEmptyDashboard } from "./features/dashboard.js";
import { renderPanel, renderEmptyPanel } from "./features/dispatch.panel.js";
import { initRoutePlanner } from "./features/route_planner.js";
import { initStatistics } from "./features/statistics.js";
import { notifyError, toast } from "./features/notifications.js";

const state = { metode: "alamat", kondisi: "padat", pompa: 5, pos: [], point: null, log: [] };

function seg(id, cb) {
  $$(`#${id} button`).forEach((b) => b.addEventListener("click", () => { $$(`#${id} button`).forEach((x) => x.classList.toggle("on", x === b)); cb(b.dataset.v); }));
}
function setPoint(lat, lon, fromMap = false) {
  state.point = { lat, lon };
  $("#f-lat").value = lat.toFixed(6); $("#f-lon").value = lon.toFixed(6);
  setIncident(lat, lon, (la, lo) => setPoint(la, lo, true));
  if (fromMap) { seg_select("seg-metode", "koordinat"); }
}
function seg_select(id, v) { $(`#${id} button[data-v="${v}"]`).click(); }

function buildPayload() {
  if (state.metode === "alamat") {
    const a = getAlamat(), err = validateAlamat(a);
    if (err) throw new Error(err);
    return { alamat: a, kondisi: state.kondisi, target_pompa: state.pompa, objek: $("#f-objek").value };
  }
  const lat = parseFloat($("#f-lat").value), lon = parseFloat($("#f-lon").value), err = validateKoordinat(lat, lon);
  if (err) throw new Error(err);
  return { lat, lon, kondisi: state.kondisi, target_pompa: state.pompa, objek: $("#f-objek").value };
}

function showResult(r) {
  if (isMobile()) goTab("peta");
  const { lat, lon } = r.lokasi;
  setPoint(lat, lon);
  const ids = new Set(r.gelombang.map((g) => g.pos_id));
  renderPosLain(state.pos, ids); renderDeployed(r.gelombang, r.bantuan, r.unit_khusus); renderRoutes(r.gelombang, r.unit_khusus);
  renderBatasKelurahan(r.lokasi.kelurahan?.geometry);
  renderDashboard(r); renderPanel(r); fitToDispatch(lat, lon, r.gelombang, r.unit_khusus);
  const kel = r.lokasi.kelurahan?.nama || "-";
  state.log.unshift({ waktu: jam(), kel, ok: r.spm.memenuhi, label: r.spm.label });
  $("#loc-read").innerHTML = `<div class="loc-read"><b>Lokasi terbaca:</b> ${esc(r.lokasi.teks)}<br><span class="muted">Titik: ${lat.toFixed(6)}, ${lon.toFixed(6)} · Ruas: ${esc(r.lokasi.ruas)}</span></div>`;
  $("#log").innerHTML = state.log.slice(0, 5).map((x) => `<div class="log-row"><span class="muted">${esc(x.waktu)}</span><b>${esc(x.kel)}</b><span class="badge ${x.ok ? "ok" : "bad"}">${esc(x.label)}</span></div>`).join("");
}

async function initObjek() {
  try {
    const daftar = await getObjek(), sel = $("#f-objek");
    sel.innerHTML = daftar.map((o) => `<option value="${esc(o.kode)}">${esc(o.label)}</option>`).join("");
    const info = () => { const o = daftar.find((x) => x.kode === sel.value); $("#objek-info").textContent = o?.kebutuhan.length ? `Unit khusus dicari: ${o.kebutuhan.join(", ")}` : ""; };
    sel.addEventListener("change", info); info();
  } catch { $("#box-objek").classList.add("hidden"); }
}

async function main() {
  mountHeader(); mountMobileNav(); mountSidebar(); initMap(); mountLayers(); renderEmptyDashboard(); renderEmptyPanel(); initStatistics();
  seg("seg-metode", (v) => { state.metode = v; $("#box-alamat").classList.toggle("hidden", v !== "alamat"); $("#box-koordinat").classList.toggle("hidden", v === "alamat"); });
  seg("seg-pompa", (v) => (state.pompa = +v)); seg("seg-lalin", (v) => (state.kondisi = v));
  bindToggle("tg-pos", layers.pos);
  $("#tg-kel").addEventListener("change", async (e) => {
    if (e.target.checked) { try { if (!layers.kelurahan.getLayers().length) renderKelurahanPrioritas(await getKelurahan()); layers.kelurahan.addTo(map); } catch (x) { notifyError(x); } }
    else map.removeLayer(layers.kelurahan);
  });
  onMapClick((la, lo) => setPoint(la, lo, true));
  const hitung = withLoading($("#btn-hitung"), async () => { try { showResult(await hitungPengerahan(buildPayload())); } catch (e) { notifyError(e); } });
  $("#btn-hitung").addEventListener("click", hitung);
  $("#btn-reset").addEventListener("click", () => { $("#f-jalan").value = ""; $("#f-pdetail").value = ""; $("#loc-read").innerHTML = ""; });
  $("#btn-gmaps").addEventListener("click", () => {
    const la = parseFloat($("#f-lat").value), lo = parseFloat($("#f-lon").value);
    if (state.point || (Number.isFinite(la) && Number.isFinite(lo))) window.open(`https://www.google.com/maps/search/?api=1&query=${state.point?.lat ?? la},${state.point?.lon ?? lo}`, "_blank", "noopener");
    else toast("Belum ada titik koordinat.", "error");
  });
  try {
    await initFilter(); initNodeSearch(); await initObjek();
    state.pos = await getPos(); renderPosLain(state.pos);
    initRoutePlanner(state.pos, () => state.point, () => state.kondisi);
  } catch (e) { notifyError(e); }
  setPoint(DEFAULTS.lat, DEFAULTS.lon);
}
main();
