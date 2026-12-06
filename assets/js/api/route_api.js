import { request } from "./client.js";
export const rutePos = (payload) => request("/api/route", { method: "POST", body: payload });
