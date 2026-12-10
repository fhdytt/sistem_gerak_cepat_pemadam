import { $, $$, emit } from "../utils/helpers.js";
import { jam } from "../utils/formatters.js";
import { health } from "../api/dispatch_api.js";

const sunIco = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const moonIco = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

function syncThemeBtn() {
  const isDark = document.documentElement.classList.contains("dark");
  const btn = $("#btn-theme");
  if (btn) {
    btn.innerHTML = isDark ? sunIco : moonIco;
    btn.title = isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap (Command Center)";
  }
  const meta = $("#meta-theme");
  if (meta) meta.setAttribute("content", isDark ? "#0b1120" : "#162235");
}

export function mountHeader() {
  $("#app-header").innerHTML = `
    <img class="brand-logo w-20 h-[60px] max-md:w-10 max-md:h-[34px] max-md:object-contain" src="/assets/images/LogoPemadam.png">
    <div class="brand flex items-baseline gap-2"><b class="text-[19px] tracking-[0.14em] max-md:text-base">SIGAP</b><span class="text-[11px] text-slate-400 max-[1100px]:hidden">Sistem Gerak Cepat Pemadam · DKI Jakarta</span></div>
    <nav class="nav flex gap-1 ml-3 max-md:hidden"><button data-view="dispatch" class="active">Pengerahan</button><button data-view="stats">Statistik</button></nav>
    <div class="hdr-right ml-auto flex items-center gap-3.5 text-[11.5px] text-slate-300 max-md:min-w-0 max-md:flex-1 max-md:justify-end max-md:gap-2 max-md:text-[11px]"><span class="max-md:min-w-0 max-md:flex max-md:items-center"><i class="dot" id="api-dot"></i><span id="api-txt" class="whitespace-nowrap overflow-hidden text-ellipsis max-md:max-w-[150px] max-[380px]:max-w-[110px]">Menghubungkan…</span></span><span id="clock" class="max-[600px]:hidden"></span><button id="btn-theme" type="button" class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors" aria-label="Ganti tema"></button></div>`;
  syncThemeBtn();
  $("#btn-theme").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("sigap-theme", isDark ? "dark" : "light");
    syncThemeBtn();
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
