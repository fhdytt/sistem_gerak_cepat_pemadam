import { $, $$, emit } from "../utils/helpers.js";
import { jam } from "../utils/formatters.js";
import { health } from "../api/dispatch_api.js";
import { showGuideModal } from "./guide_modal.js";
import { syncRouteTheme } from "../map/route_layer.js";

const sunIco = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const moonIco = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
const fsEnterIco = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
const fsExitIco = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/></svg>`;

function syncFullscreenBtn() {
  const btn = $("#btn-fullscreen");
  if (!btn) return;
  const active = !!document.fullscreenElement;
  btn.innerHTML = active ? fsExitIco : fsEnterIco;
  btn.title = active ? "Keluar Layar Penuh" : "Layar Penuh (Command Center)";
}

function syncThemeBtn() {
  const isDark = document.documentElement.classList.contains("dark");
  const btn = $("#btn-theme");
  if (btn) {
    btn.innerHTML = isDark ? sunIco : moonIco;
    btn.title = isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap (Command Center)";
  }
  const meta = $("#meta-theme");
  if (meta) meta.setAttribute("content", isDark ? "#111827" : "#162235");
}

export function mountHeader() {
  $("#app-header").innerHTML = `
    <img class="brand-logo w-20 h-[60px] max-md:w-10 max-md:h-[34px] max-md:object-contain" src="/assets/images/LogoPemadam.png">
    <div class="brand flex items-baseline gap-2"><b class="text-[19px] tracking-[0.14em] max-md:text-base">SIGAP</b><span class="text-[11px] text-slate-400 max-[1100px]:hidden">Sistem Gerak Cepat Pemadam · DKI Jakarta</span></div>
    <nav class="nav flex gap-1 ml-3 max-md:hidden"><button data-view="dispatch" class="active">Pengerahan</button><button data-view="stats">Statistik</button></nav>
    <div class="hdr-right ml-auto flex items-center gap-3 text-[11.5px] text-slate-300 max-md:min-w-0 max-md:flex-1 max-md:justify-end max-md:gap-1.5 max-md:text-[11px]"><span class="max-md:min-w-0 max-md:flex max-md:items-center"><i class="dot" id="api-dot"></i><span id="api-txt" class="whitespace-nowrap overflow-hidden text-ellipsis max-md:max-w-[140px] max-[380px]:max-w-[100px]">Menghubungkan…</span></span><span id="clock" class="max-[600px]:hidden"></span><button id="btn-fullscreen" type="button" class="w-7 h-7 rounded-full bg-white/12 hover:bg-white/25 text-slate-100 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 max-md:hidden" aria-label="Layar Penuh"></button><button id="btn-guide" type="button" class="w-7 h-7 max-md:w-6 max-md:h-6 rounded-full bg-white/12 hover:bg-white/25 text-slate-100 font-bold text-xs max-md:text-[11px] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95" title="Panduan Penggunaan" aria-label="Panduan Penggunaan">?</button><button id="btn-theme" type="button" class="w-7 h-7 max-md:w-6 max-md:h-6 rounded-full bg-white/12 hover:bg-white/25 text-slate-100 flex items-center justify-center transition-all duration-200 hover:scale-105 hover:rotate-12 active:scale-95" aria-label="Ganti tema"></button></div>`;
  syncThemeBtn();
  syncFullscreenBtn();
  $("#btn-fullscreen").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {}
  });
  document.addEventListener("fullscreenchange", syncFullscreenBtn);
  $("#btn-guide").addEventListener("click", showGuideModal);
  $("#btn-theme").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("sigap-theme", isDark ? "dark" : "light");
    syncThemeBtn();
    syncRouteTheme();
  });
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
