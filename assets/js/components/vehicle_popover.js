import { esc } from "../utils/helpers.js";
import { loadVehicleImage } from "../utils/vehicle_image.js";

// Popover gambar kendaraan saat hover (desktop) atau tap (layar sentuh) pada baris .unit[data-jenis].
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
  pop.style.left = `${Math.max(8, x)}px`; pop.style.top = `${Math.min(Math.max(8, y), innerHeight - h - 8)}px`;
}
function show(el, e) {
  ensure(); const jenis = el.dataset.jenis;
  if (pop.dataset.jenis !== jenis) { loadVehicleImage(img, jenis); pop.dataset.jenis = jenis; }
  cap.innerHTML = `<b>${esc(jenis)}</b><br><span>${esc(el.dataset.plat || "")}</span>`;
  pop.classList.remove("hidden"); place(e);
}
const hide = () => pop && pop.classList.add("hidden");

export function bindVehiclePopover(container) {
  container.addEventListener("mouseover", (e) => { const u = e.target.closest(".unit[data-jenis]"); if (u) show(u, e); });
  container.addEventListener("mousemove", (e) => { if (pop && !pop.classList.contains("hidden") && e.target.closest(".unit[data-jenis]")) place(e); });
  container.addEventListener("mouseout", (e) => { if (e.target.closest(".unit[data-jenis]")) hide(); });
  container.addEventListener("click", (e) => { const u = e.target.closest(".unit[data-jenis]"); if (u && matchMedia("(hover: none)").matches) show(u, e); else hide(); });
  document.addEventListener("scroll", hide, true);
}
