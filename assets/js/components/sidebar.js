import { $ } from "../utils/helpers.js";
import { DEFAULTS } from "../config.js";

export function mountSidebar() {
  $("#sidebar").innerHTML = `
  <div class="side-card">
    <h3>Laporan kejadian</h3>
    <div class="seg" id="seg-metode"><button class="on" data-v="alamat">Metode 1: Alamat</button><button data-v="koordinat">Metode 2: Koordinat</button></div>

    <div id="box-alamat">
      <label class="f">Kota</label><select id="f-kota"></select>
      <label class="f">Kecamatan</label><select id="f-kec"></select>
      <label class="f">Kelurahan</label><select id="f-kel"></select>
      <label class="f">Nama jalan</label><input id="f-jalan" list="dl-jalan" value="${DEFAULTS.jalan}" autocomplete="off"><datalist id="dl-jalan"></datalist>
      <div class="grid grid-cols-2 gap-2"><div><label class="f">Patokan</label><select id="f-pjenis"><option>Masjid</option><option>Pasar</option><option>Sekolah</option><option>Perumahan</option><option>Kantor</option><option>Lainnya</option></select></div>
      <div><label class="f">Detail patokan</label><input id="f-pdetail" placeholder="mis. gang depan masjid"></div></div>
    </div>

    <div id="box-koordinat" class="hidden">
      <div class="grid grid-cols-2 gap-2"><div><label class="f">Latitude</label><input id="f-lat" type="number" step="0.0001" value="${DEFAULTS.lat}"></div>
      <div><label class="f">Longitude</label><input id="f-lon" type="number" step="0.0001" value="${DEFAULTS.lon}"></div></div>
      <div class="text-slate-500 text-[10.5px] mt-1.5">Atau klik langsung pada peta / seret penanda kejadian.</div>
    </div>

    <div id="box-objek"><label class="f">Jenis objek terbakar</label><select id="f-objek"><option value="umum">Umum / permukiman</option></select>
    <div id="objek-info" class="text-slate-500 text-[10.5px] mt-1"></div></div>

    <label class="f">Target mobil pompa</label><div class="seg" id="seg-pompa">${[1,2,3,4,5,6,7,8].map((n) => `<button data-v="${n}" class="${n === 5 ? "on" : ""}">${n}</button>`).join("")}</div>
    <label class="f">Lalu lintas</label><div class="seg" id="seg-lalin"><button class="on" data-v="padat">Padat (jam sibuk)</button><button data-v="lancar">Lancar (normal)</button></div>

    <div class="flex gap-2 mt-3"><button class="btn ghost flex-1" id="btn-reset">Kosongkan</button><button class="btn primary flex-[2]" id="btn-hitung">Hitung pengerahan</button></div>
    <button class="btn blue w-full mt-2" id="btn-gmaps">Buka Google Maps</button>
    <div id="loc-read"></div>
  </div>

  <div class="side-card">
    <h3>Rute dari pos tertentu</h3>
    <div class="text-slate-500 text-[10.5px] mb-1">Rute tercepat dari satu pos ke titik kejadian saat ini.</div>
    <select id="rp-pos"></select>
    <div class="flex gap-2 mt-3"><button class="btn ghost flex-1" id="rp-clear">Hapus</button><button class="btn blue flex-[2]" id="rp-go">Tampilkan rute</button></div>
    <div id="rp-out"></div>
  </div>

  <div class="side-card"><h3>Laporan sesi ini</h3><div id="log"><div class="muted">Belum ada perhitungan.</div></div></div>`;
}
