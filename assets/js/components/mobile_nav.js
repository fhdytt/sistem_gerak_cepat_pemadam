import { $, $$ } from "../utils/helpers.js";
import { map } from "../map/map_ini.js";

// Navigasi tab bawah untuk layar kecil. Di desktop elemen ini disembunyikan CSS dan tidak berpengaruh.
// Batas 768 harus sama dengan breakpoint di responsive.css.
export const isMobile = () => matchMedia("(max-width:768px)").matches;

const ico = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TABS = [
  ["laporan", "Laporan", ico('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>')],
  ["peta", "Peta", ico('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>')],
  ["rincian", "Rincian", ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>')],
  ["stats", "Statistik", ico('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')],
];

export function goTab(tab) {
  const d = $("#view-dispatch");
  if (tab === "stats") $('.nav button[data-view="stats"]').click();
  else {
    if (!d.classList.contains("active")) $('.nav button[data-view="dispatch"]').click();
    d.dataset.tab = tab; d.scrollTop = 0;
    if (tab === "peta") map?.invalidateSize();
  }
  $$("#mobile-nav button").forEach((b) => b.classList.toggle("active", b.dataset.go === tab));
}

export function mountMobileNav() {
  const nav = document.createElement("nav");
  nav.id = "mobile-nav"; nav.setAttribute("aria-label", "Navigasi utama");
  nav.innerHTML = TABS.map(([k, l, i], n) => `<button type="button" data-go="${k}" class="${n ? "" : "active"}">${i}<span>${l}</span></button>`).join("");
  nav.addEventListener("click", (e) => { const b = e.target.closest("button[data-go]"); if (b) goTab(b.dataset.go); });
  $("#app").appendChild(nav);
  $("#view-dispatch").dataset.tab = "laporan";
  // Ketuk judul gelombang di tab Rincian: pindah ke Peta dulu agar flyTo terlihat.
  document.addEventListener("click", (e) => { if (isMobile() && e.target.closest(".wh[data-lat]")) goTab("peta"); }, true);
}