import { API_BASE } from "../config.js";

export class ApiError extends Error { constructor(msg, status) { super(msg); this.status = status; } }

export async function request(path, { method = "GET", body, params } = {}) {
  const qs = params ? "?" + new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== "")) : "";
  let res;
  try {
    res = await fetch(`${API_BASE}${path}${qs}`, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
  } catch { throw new ApiError("Server tidak dapat dihubungi  (Silahkan Hubungi Petugas)", 0); }
  if (!res.ok) {
    let msg = `Permintaan gagal (${res.status})`;
    try { const j = await res.json(); msg = typeof j.detail === "string" ? j.detail : j.detail?.[0]?.msg || msg; } catch { /* abaikan */ }
    throw new ApiError(msg, res.status);
  }
  return res.json();
}
