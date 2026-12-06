import { esc } from "../utils/helpers.js";
import { loadVehicleImage } from "../utils/vehicle_image.js";

// Popover gambar kendaraan: hover (desktop) atau ketuk (layar sentuh) pada baris .unit[data-jenis].
let pop, img, cap;
function ensure() {
  if (pop) return;
  pop = document.createElement("div"); pop.className = "veh-pop hidden";
  pop.innerHTML = `<img alt=""><div class="cap"></div>`; document.body.appendChild(pop);
  img = pop.querySelector("img"); cap = pop.querySelector(".cap");
}
function place(e) {
  const w = pop.offsetWidth || 190, h = pop.offsetHeight || 140, pad = 14;
  let x = e.clientX - w - pad, y = e.clientY - h / 2;
  if (x < 8) x = e.clientX + pad;
  pop.style.left = `${Math.min(Math.max(8, x), innerWidth - w - 8)}px`; pop.style.top = `${Math.min(Math.max(8, y), innerHeight - h - 8)}px`;
}
function show(el, e) {
  ensure(); const jenis = el.dataset.jenis;
  if (pop.dataset.jenis !== jenis) { loadVehicleImage(img, jenis); pop.dataset.jenis = jenis; }
  cap.innerHTML = `<b>${esc(jenis)}</b><br><span>${esc(el.dataset.plat || "")}</span>`;
  pop.classList.remove("hidden"); place(e);
}
const hide = () => pop && pop.classList.add("hidden");

export function bindVehiclePopover(container) {
  const row = (e) => e.target.closest?.(".unit[data-jenis]");
  // Sentuhan memakai pointer events (andal di Android dan iOS Safari); event mouse tiruan setelah tap diabaikan.
  let touchAt = 0, sx = 0, sy = 0;
  const fromTouch = () => Date.now() - touchAt < 800;
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    touchAt = Date.now(); sx = e.clientX; sy = e.clientY;
    if (!row(e)) hide();
  }, true);
  container.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    touchAt = Date.now();
    const u = row(e);
    if (u && Math.hypot(e.clientX - sx, e.clientY - sy) < 10) show(u, e);
  });
  // Mouse (desktop)
  container.addEventListener("mouseover", (e) => { const u = row(e); if (u && !fromTouch()) show(u, e); });
  container.addEventListener("mousemove", (e) => { if (!fromTouch() && pop && !pop.classList.contains("hidden") && row(e)) place(e); });
  container.addEventListener("mouseout", (e) => { if (row(e) && !fromTouch()) hide(); });
  container.addEventListener("click", () => { if (!fromTouch()) hide(); });
  document.addEventListener("scroll", hide, true);
}