# SIGAP (Sistem Gerak Cepat Pemadam)

**SIGAP** adalah Sistem Pendukung Keputusan (SPK) untuk penentuan rute tercepat dan paling optimal bagi unit pemadam kebakaran berbasis analisis jaringan jalan di wilayah **Provinsi DKI Jakarta**.

![Tampilan Antarmuka SIGAP](assets/images/interface_Web.png)

## Arsitektur Proyek

Repositori ini merupakan bagian **Frontend** dari ekosistem SIGAP yang dipisahkan untuk skalabilitas:
* **Frontend:** Di-*deploy* menggunakan **Vercel** 
* **Backend:** Di-*deploy* menggunakan **Railway**

---

## Menjalankan Secara Lokal

1. **Jalankan Backend** terlebih dahulu dan pastikan server aktif.
2. **Konfigurasi Endpoint** di file `env.js` agar mengarah ke alamat lokal backend Anda.
3. **Jalankan Frontend:**
   ```bash
   npm start
   ```
4. Buka aplikasi melalui browser pada alamat `http://localhost` sesuai port yang tampil di terminal.

---

## Deployment ke Vercel

1. **Import** repositori ini ke dashboard Vercel *(biarkan pengaturan **Root Directory** default, konfigurasi sudah diatur di `vercel.json`)*.
2. Tambahkan **Environment Variable** berikut:
   * **Key:** `SIGAP_API_BASE`
   * **Value:** URL produksi backend Anda, contoh: `https://sigap-backend-production.up.railway.app` *(tanpa tanda `/` di akhir)*.
3. Klik **Deploy**.
4. Pada pengaturan backend di **Railway**, atur variabel `SIGAP_CORS` dengan URL domain Vercel Anda yang baru saja dibuat.

> **Catatan Build:** Skrip `scripts/build.js` akan otomatis menghasilkan file `dist/env.js` dari nilai `SIGAP_API_BASE`. Proses build akan **digagalkan** jika variabel kosong, tidak valid, atau tidak menggunakan protokol `https://`. Setiap perubahan pada `SIGAP_API_BASE` memerlukan proses **Redeploy**.

---

## Struktur Direktori

```text
├── assets/
│   ├── css/                # Gaya tampilan antarmuka
│   ├── images/vehicles/    # Aset ikon & foto kendaraan pemadam
│   ├── js/                 # Logika utama (api/, map/, components/, features/, utils/)
│   └── vendor/leaflet/     # Pustaka peta Leaflet (lokal, tanpa CDN)
├── docker/
│   └── 40-env.sh           # Injeksi environment variable saat container Docker berjalan
├── scripts/
│   ├── build.js            # Skrip build statis untuk Vercel
│   └── serve.js            # Server pengembangan lokal
├── Dockerfile              # Konfigurasi image Nginx untuk produksi
├── docker-compose*.yml     # Orkestrasi container (Frontend / Fullstack)
├── env.js                  # Konfigurasi alamat API backend
├── index.html              # Halaman utama aplikasi
├── package.json            # Daftar dependensi dan skrip (start, build)
└── vercel.json             # Konfigurasi routing & build Vercel
```

---

## 🛠️ Pemecahan Masalah (Troubleshooting)

| Gejala / Error | Penyebab & Solusi |
| :--- | :--- |
| **Header "Server tidak terhubung"** | Pastikan layanan backend aktif dan `env.js` mengarah ke URL yang tepat. *(Catatan: Layanan gratis Railway yang dalam mode sleep membutuhkan waktu ±36 detik untuk bangun).* |
| **`blocked by CORS policy` di Console** | Pastikan variabel `SIGAP_CORS` di backend sudah diisi dengan URL frontend yang digunakan. |
| **Error `Mixed Content`** | Frontend yang berjalan di `https://` wajib memanggil endpoint backend yang juga menggunakan `https://`. |
| **Build Vercel gagal (`SIGAP_API_BASE` kosong)** | Tambahkan variabel `SIGAP_API_BASE` di pengaturan Vercel, lalu lakukan **Redeploy**. |
| **Peta tidak muncul / kosong** | Jalankan aplikasi melalui web server (`http://localhost`), jangan membuka file `index.html` secara langsung (`file://`). |
