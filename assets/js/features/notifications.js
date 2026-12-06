import { $, esc } from "../utils/helpers.js";
export function toast(msg, type = "info", ms = 4500) {
  const t = document.createElement("div"); t.className = `toast ${type}`; t.innerHTML = esc(msg);
  $("#toasts").appendChild(t); setTimeout(() => t.remove(), ms);
}
export const notifyError = (e) => toast(e?.message || String(e), "error", 6500);
