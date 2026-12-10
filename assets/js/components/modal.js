import { esc } from "../utils/helpers.js";
export function confirmModal(title, text) {
  return new Promise((resolve) => {
    const bg = document.createElement("div"); bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal"><h3 class="text-sm font-bold mb-1.5">${esc(title)}</h3><p class="text-xs text-slate-600 dark:text-slate-300 mb-3">${esc(text)}</p><div class="flex gap-2 mt-3"><button class="btn ghost flex-1" data-v="0">Batal</button><button class="btn primary flex-[2]" data-v="1">Lanjut</button></div></div>`;
    bg.addEventListener("click", (e) => { const v = e.target.dataset?.v; if (v != null) { bg.remove(); resolve(v === "1"); } });
    document.body.appendChild(bg);
  });
}
