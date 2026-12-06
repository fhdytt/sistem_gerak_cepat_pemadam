import { esc } from "../utils/helpers.js";
export function fillSelect(sel, items, value) {
  sel.innerHTML = items.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join("");
  if (value && items.includes(value)) sel.value = value;
  else if (items.length) sel.value = items[0];
}
export function fillPosSelect(sel, posList) {
  const sorted = [...posList].sort((a, b) => a.nama_pos.localeCompare(b.nama_pos));
  sel.innerHTML = sorted.map((p) => `<option value="${esc(p.pos_id)}">${esc(p.nama_pos)} (${esc(p.pos_id)})</option>`).join("");
}
