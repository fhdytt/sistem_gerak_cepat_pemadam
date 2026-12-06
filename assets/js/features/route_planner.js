import { $, esc } from "../utils/helpers.js";
import { dec } from "../utils/formatters.js";
import { rutePos } from "../api/route_api.js";
import { renderRutePos } from "../map/route_layer.js";
import { fillPosSelect } from "../components/dropdown.js";
import { notifyError, toast } from "./notifications.js";

export function initRoutePlanner(posList, getPoint, getKondisi) {
  fillPosSelect($("#rp-pos"), posList);
  $("#rp-go").addEventListener("click", async () => {
    const pt = getPoint();
    if (!pt) return toast("Tentukan titik kejadian terlebih dahulu.", "error");
    try {
      const r = await rutePos({ pos_id: $("#rp-pos").value, lat: pt.lat, lon: pt.lon, kondisi: getKondisi() });
      renderRutePos(r);
      $("#rp-out").innerHTML = `<div class="loc-read"><b>${esc(r.nama_pos)}</b>: ${dec(r.eta_menit)} menit via ${esc(r.ruas)} <span class="badge ${r.spm.memenuhi ? "ok" : "bad"}">${esc(r.spm.label)}</span></div>`;
    } catch (e) { notifyError(e); }
  });
  $("#rp-clear").addEventListener("click", () => { renderRutePos(null); $("#rp-out").innerHTML = ""; });
}
