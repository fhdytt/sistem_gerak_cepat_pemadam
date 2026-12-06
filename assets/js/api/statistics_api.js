import { request } from "./client.js";
export const getRingkasan = (kota) => request("/api/statistics/summary", { params: { kota } });
