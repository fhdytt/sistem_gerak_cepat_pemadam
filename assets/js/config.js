// Kosongkan API_BASE jika frontend disajikan oleh FastAPI (satu origin). Contoh dev terpisah: "http://localhost:8000"
export const API_BASE = String(window.SIGAP_API_BASE ?? "").replace(/\/+$/, "");
export const SPM_LIMIT = 15;
export const RULER_MAX = 20;
export const MAP_CENTER = [-6.2, 106.82];
export const MAP_ZOOM = 11;
export const DEFAULTS = { kota: "KOTA ADM. JAKARTA BARAT", kecamatan: "KEMBANGAN", kelurahan: "MERUYA UTARA", jalan: "Jalan Meruya Ilir", lat: -6.1957, lon: 106.7243 };
export const KUADRAN_COLOR = { I: "#b91c1c", II: "#ea580c", III: "#ca8a04", IV: "#16a34a" };
