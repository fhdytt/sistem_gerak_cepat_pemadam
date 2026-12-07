import { request } from "./client.js";
export const getPos = () => request("/api/map/pos");
export const getObjek = () => request("/api/lookup/objek");
export const getKelurahan = (params) => request("/api/map/kelurahan", { params });
export const getKota = () => request("/api/lookup/kota");
export const getKecamatan = (kota) => request("/api/lookup/kecamatan", { params: { kota } });
export const getKelurahanList = (kota, kecamatan) => request("/api/lookup/kelurahan", { params: { kota, kecamatan } });
export const cariJalan = (q, wilayah = {}) => request("/api/lookup/jalan", { params: { q, ...wilayah } });
