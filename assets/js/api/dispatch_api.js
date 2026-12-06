import { request } from "./client.js";
export const hitungPengerahan = (payload) => request("/api/dispatch", { method: "POST", body: payload });
export const geocode = (alamat) => request("/api/geocode", { method: "POST", body: alamat });
export const health = () => request("/api/health");
