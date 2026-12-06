import { $, $$, emit } from "../utils/helpers.js";
import { jam } from "../utils/formatters.js";
import { health } from "../api/dispatch_api.js";

export function mountHeader() {
  $("#app-header").innerHTML = `
    <img class="brand-logo" src="/assets/images/LogoPemadam.png" style="width:80px;height:60px">
    <div class="brand"><b>SIGAP</b><span>Sistem Gerak Cepat Pemadam · DKI Jakarta</span></div>
    <nav class="nav"><button data-view="dispatch" class="active">Pengerahan</button><button data-view="stats">Statistik</button></nav>
    <div class="hdr-right"><span><i class="dot" id="api-dot"></i><span id="api-txt">Menghubungkan…</span></span><span id="clock"></span></div>`;
  $$(".nav button").forEach((b) => b.addEventListener("click", () => {
    $$(".nav button").forEach((x) => x.classList.toggle("active", x === b));
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${b.dataset.view}`));
    emit("nav", b.dataset.view);
  }));
  const tick = () => ($("#clock").textContent = jam());
  tick(); setInterval(tick, 30000);
  checkApi();
}
export async function checkApi() {
  // Backend di paket gratis bisa "tidur"; coba beberapa kali sambil memberi tahu pengguna.
  for (let i = 0; i < 12; i++) {
    try {
      const h = await health();
      $("#api-dot").className = "dot on"; $("#api-txt").textContent = `${h.pos} pos · ${h.kelurahan} kelurahan`;
      return true;
    } catch {
      $("#api-dot").className = "dot"; $("#api-txt").textContent = i === 0 ? "Menghubungkan ke server…" : "Membangunkan server, mohon tunggu…";
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  $("#api-dot").className = "dot off"; $("#api-txt").textContent = "Server tidak terhubung";
  return false;
}
