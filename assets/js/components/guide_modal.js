import { isMobile } from "./mobile_nav.js";

const STEPS_DESKTOP = [
  {
    n: 1,
    color: "bg-blue-600",
    title: "Isi Laporan Kejadian",
    desc: "Pilih <b>Metode 1 (Alamat)</b> lengkap dengan RT/RW &amp; Titik kenal, atau <b>Metode 2 (Koordinat)</b> dengan klik/seret pin langsung di peta.",
  },
  {
    n: 2,
    color: "bg-amber-600",
    title: "Pilih Operasi &amp; Keparahan",
    desc: "Tentukan <b>Kebakaran</b> (jenis objek, kendaraan terbakar, keparahan, &amp; target pompa) atau <b>Penyelamatan</b> (jenis &amp; jumlah korban).",
  },
  {
    n: 3,
    color: "bg-fire-dark",
    title: "Hitung &amp; Pantau Pengerahan",
    desc: "Klik <b>Hitung pengerahan</b> untuk melihat rute Pos Utama dan Pos Pendukung di peta, serta daftar armada di panel kanan (sorot unit untuk foto).",
  },
  {
    n: 4,
    color: "bg-emerald-600",
    title: "Kontrol Peta &amp; Statistik",
    desc: "Gunakan checkbox <b>Semua pos</b> / <b>Prioritas kelurahan</b> di atas peta",
  },
];

const STEPS_MOBILE = [
  {
    n: 1,
    color: "bg-blue-600",
    title: "Isi di Tab Laporan",
    desc: "Lengkapi alamat (RT/RW &amp; Titik kenal) atau koordinat, pilih <b>Kebakaran</b> / <b>Penyelamatan</b>, lalu ketuk <b>Hitung pengerahan</b>.",
  },
  {
    n: 2,
    color: "bg-fire-dark",
    title: "Pantau Rute di Tab Peta",
    desc: "Layar otomatis pindah ke tab <b>Peta</b> untuk menampilkan rute tercepat dan estimasi tiba (SPM 15 menit).",
  },
  {
    n: 3,
    color: "bg-amber-600",
    title: "Cek Armada di Tab Rincian",
    desc: "Ketuk judul <b>Gelombang</b> untuk menyorot posisi pos di peta, dan ketuk baris unit untuk melihat foto kendaraan.",
  },
  {
    n: 4,
    color: "bg-emerald-600",
    title: "Statistik &amp; Tema",
    desc: "Buka tab <b>Statistik</b> lewat bilah bawah.",
  },
];

export function showGuideModal() {
  if (document.getElementById("guide-modal-bg")) return;

  const mobile = isMobile();
  const steps = mobile ? STEPS_MOBILE : STEPS_DESKTOP;
  const badgeTxt = mobile ? "Versi Mobile" : "Versi Desktop";

  const bg = document.createElement("div");
  bg.id = "guide-modal-bg";
  bg.className = "fixed inset-0 z-[9999] bg-slate-900/55 dark:bg-black/70 backdrop-blur-[3px] flex items-center justify-center p-4 max-md:p-3 transition-opacity duration-150";
  bg.setAttribute("role", "dialog");
  bg.setAttribute("aria-modal", "true");
  bg.setAttribute("aria-labelledby", "guide-modal-title");

  bg.innerHTML = `
    <div id="guide-modal-card" class="bg-white dark:bg-[#192338] border border-slate-200/90 dark:border-[#2a3750] rounded-2xl shadow-2xl max-w-[440px] max-md:max-w-[328px] w-full max-h-[86dvh] max-md:max-h-[76dvh] flex flex-col overflow-hidden animate-[modal-pop_0.28s_cubic-bezier(0.16,1,0.3,1)] transition-all duration-150">
      <div class="flex items-center justify-between gap-2.5 px-4 py-3 max-md:px-3.5 max-md:py-2.5 bg-gradient-to-r from-navy via-[#1e2d44] to-navy text-white border-b border-white/10 shrink-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="/assets/images/LogoPemadam.png" alt="Logo SIGAP" class="w-8 h-6 max-md:w-7 max-md:h-5 object-contain shrink-0">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <h3 id="guide-modal-title" class="text-[13.5px] max-md:text-[12.5px] font-bold !text-white leading-tight">Panduan Penggunaan</h3>
            </div>
            <p class="text-[10.5px] max-md:text-[9.5px] text-slate-300 m-0 mt-0.5">Sistem Gerak Cepat Pemadam - DKI Jakarta</p>
          </div>
        </div>
        <button id="guide-close-x" type="button" aria-label="Tutup panduan" title="Tutup panduan"
          class="w-7 h-7 max-md:w-6 max-md:h-6 rounded-full bg-white/15 hover:bg-fire text-white font-bold text-base max-md:text-sm leading-none flex items-center justify-center transition-all duration-200 hover:scale-110 hover:rotate-90 active:scale-95 shrink-0">×</button>
      </div>

      <div class="p-3.5 max-md:p-2.5 overflow-y-auto space-y-2 max-md:space-y-1.5 text-[12px] text-slate-700 dark:text-slate-300 leading-relaxed">
        ${steps.map((s) => `
          <div class="flex items-start gap-2.5 max-md:gap-2 p-2.5 max-md:p-2 rounded-xl bg-slate-50/90 dark:bg-[#222f49]/75 border border-slate-200/80 dark:border-[#30405c] hover:border-blue-300/80 dark:hover:border-sky-500/40 transition-colors duration-150">
            <span class="${s.color} text-white w-6 h-6 max-md:w-5 max-md:h-5 rounded-full flex items-center justify-center font-extrabold text-[11px] max-md:text-[10px] shrink-0 mt-0.5 shadow-xs">${s.n}</span>
            <div class="min-w-0">
              <div class="font-bold text-slate-900 dark:text-slate-100 text-[12px] max-md:text-[11.5px] mb-0.5">${s.title}</div>
              <div class="text-[11.5px] max-md:text-[10.5px] text-slate-600 dark:text-slate-300 leading-snug">${s.desc}</div>
            </div>
          </div>
        `).join("")}

        <div class="flex items-center justify-center gap-3 max-md:gap-2.5 flex-wrap px-2.5 py-2 max-md:py-1.5 rounded-xl bg-slate-100/80 dark:bg-[#141d2e] border border-slate-200/70 dark:border-[#2a3750] text-[10.5px] max-md:text-[9.5px] text-slate-600 dark:text-slate-300">
          <span class="inline-flex items-center gap-1.5"><i class="w-4 h-[3px] rounded-full bg-navy dark:bg-[#22d3ee] inline-block"></i>Pos Utama</span>
          <span class="inline-flex items-center gap-1.5"><i class="w-4 border-t-2 border-dashed border-slate-700 dark:border-slate-100 inline-block"></i>Pos Pendukung</span>
          <span class="inline-flex items-center gap-1.5"><i class="w-4 border-t-2 border-dotted border-amber-600 dark:border-amber-400 inline-block"></i>Unit Khusus</span>
        </div>
      </div>
    </div>`;

  // Sengaja hanya menutup saat tombol × ditekan (tidak menutup saat klik backdrop).
  bg.querySelector("#guide-close-x").addEventListener("click", () => {
    const card = bg.querySelector("#guide-modal-card");
    bg.classList.add("opacity-0");
    card.classList.add("scale-95", "opacity-0");
    setTimeout(() => bg.remove(), 150);
  });
  document.body.appendChild(bg);
}
