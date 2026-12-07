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
      <div class="row2"><div><label class="f">Patokan</label><select id="f-pjenis"><option>Masjid</option><option>Pasar</option><option>Sekolah</option><option>Perumahan</option><option>Kantor</option><option>Lainnya</option></select></div>
      <div><label class="f">Detail patokan</label><input id="f-pdetail" placeholder="mis. gang depan masjid"></div></div>
    </div>

    <div id="box-koordinat" class="hidden">
      <div class="row2"><div><label class="f">Latitude</label><input id="f-lat" type="number" step="0.0001" value="${DEFAULTS.lat}"></div>
      <div><label class="f">Longitude</label><input id="f-lon" type="number" step="0.0001" value="${DEFAULTS.lon}"></div></div>
      <div class="muted" style="font-size:10.5px;margin-top:5px">Atau klik langsung pada peta / seret penanda kejadian.</div>
    </div>

    <div id="box-objek"><label class="f">Jenis objek terbakar</label><select id="f-objek"><option value="umum">Umum / permukiman</option></select>
    <div id="objek-info" class="muted" style="font-size:10.5px;margin-top:4px"></div></div>

    <label class="f">Target mobil pompa</label><div class="seg" id="seg-pompa">${[1,2,3,4,5,6,7,8].map((n) => `<button data-v="${n}" class="${n === 5 ? "on" : ""}">${n}</button>`).join("")}</div>
    <label class="f">Lalu lintas</label><div class="seg" id="seg-lalin"><button class="on" data-v="padat">Padat (jam sibuk)</button><button data-v="lancar">Lancar (normal)</button></div>

    <div class="btn-row"><button class="btn ghost" id="btn-reset">Kosongkan</button><button class="btn primary" id="btn-hitung">Hitung pengerahan</button></div>
    <button class="btn blue" id="btn-gmaps" style="width:100%;margin-top:8px">Buka Google Maps</button>
    <div id="loc-read"></div>
  </div>

  <div class="side-card">
    <h3>Rute dari pos tertentu</h3>
    <div class="muted" style="font-size:10.5px;margin-bottom:4px">Rute tercepat dari satu pos ke titik kejadian saat ini.</div>
    <select id="rp-pos"></select>
    <div class="btn-row"><button class="btn ghost" id="rp-clear">Hapus</button><button class="btn blue" id="rp-go" style="flex:2">Tampilkan rute</button></div>
    <div id="rp-out"></div>
  </div>

  <div class="side-card"><h3>Laporan sesi ini</h3><div id="log"><div class="muted">Belum ada perhitungan.</div></div></div>`;
}
