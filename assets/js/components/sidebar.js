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
      <label class="f">Alamat lengkap</label><input id="f-jalan" list="dl-jalan" value="${DEFAULTS.jalan}" placeholder="mis. Jl. Meruya Ilir No. 12" autocomplete="off"><datalist id="dl-jalan"></datalist>
      <div class="grid grid-cols-2 gap-2">
        <div><label class="f">RT</label><input id="f-rt" placeholder="mis. 001" maxlength="5"></div>
        <div><label class="f">RW</label><input id="f-rw" placeholder="mis. 002" maxlength="5"></div>
      </div>
      <label class="f">Titik kenal</label><input id="f-titik-kenal" placeholder="mis. Depan Pasar / Masjid">
    </div>

    <div id="box-koordinat" class="hidden">
      <div class="grid grid-cols-2 gap-2"><div><label class="f">Latitude</label><input id="f-lat" type="number" step="0.0001" value="${DEFAULTS.lat}"></div>
      <div><label class="f">Longitude</label><input id="f-lon" type="number" step="0.0001" value="${DEFAULTS.lon}"></div></div>
      <div class="text-slate-500 text-[10.5px] mt-1.5">Atau klik langsung pada peta / seret penanda kejadian.</div>
    </div>

    <label class="f">Jenis operasi</label>
    <div class="seg" id="seg-operasi">
      <button class="on" data-v="kebakaran">Kebakaran</button>
      <button data-v="penyelamatan">Penyelamatan</button>
    </div>

    <div id="box-kebakaran">
      <div id="box-objek">
        <label class="f">Jenis kebakaran / objek</label>
        <select id="f-objek"><option value="umum">Umum / permukiman</option></select>
        <div id="objek-info" class="text-slate-500 text-[10.5px] mt-1"></div>
      </div>

      <div id="box-kendaraan-terbakar" class="hidden mt-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
        <label class="f !mt-0 text-amber-900 dark:text-amber-200">Jenis kendaraan terbakar</label>
        <select id="f-jenis-kendaraan">
          <option value="mobil">Mobil penumpang</option>
          <option value="motor">Sepeda motor</option>
          <option value="truk_bus">Truk / Bus</option>
          <option value="tangki_bbm">Tangki BBM / bahan bakar</option>
          <option value="kendaraan_listrik">Kendaraan listrik (EV)</option>
        </select>
        <div class="text-amber-800 dark:text-amber-300 text-[10.5px] mt-1">Menentukan kebutuhan unit khusus (Busa / Watermist / SCBA).</div>
      </div>

      <label class="f">Tingkat keparahan kebakaran</label>
      <div class="seg" id="seg-keparahan">
        <button data-v="ringan">Ringan</button>
        <button data-v="sedang">Sedang</button>
        <button class="on" data-v="berat">Berat</button>
      </div>
      <div id="keparahan-info" class="text-slate-500 dark:text-slate-400 text-[10.5px] mt-1">Skala berat: target tinggi + siaga Ambulans Damkar.</div>

      <label class="f">Target mobil pompa (Pusat)</label>
      <div class="seg" id="seg-pompa">${[1,2,3,4,5,6,7,8].map((n) => `<button data-v="${n}" class="${n === 5 ? "on" : ""}">${n}</button>`).join("")}</div>
    </div>

    <div id="box-penyelamatan" class="hidden mt-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
      <label class="f !mt-0">Jenis penyelamatan</label>
      <select id="f-objek-rescue"><option value="penyelamatan_umum">Evakuasi / penyelamatan umum</option></select>
      <div id="objek-rescue-info" class="text-slate-500 dark:text-slate-400 text-[10.5px] mt-1"></div>
      <label class="f">Jumlah korban jiwa / terjebak</label>
      <input id="f-korban" type="number" min="1" max="500" value="1">
      <div id="rescue-info" class="text-slate-600 dark:text-slate-300 text-[11px] mt-1.5 leading-snug"></div>
    </div>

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
