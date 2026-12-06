import { esc } from "../utils/helpers.js";
export function confirmModal(title, text) {
  return new Promise((resolve) => {
    const bg = document.createElement("div"); bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="btn-row"><button class="btn ghost" data-v="0">Batal</button><button class="btn primary" data-v="1">Lanjut</button></div></div>`;
    bg.addEventListener("click", (e) => { const v = e.target.dataset?.v; if (v != null) { bg.remove(); resolve(v === "1"); } });
    document.body.appendChild(bg);
  });
}
