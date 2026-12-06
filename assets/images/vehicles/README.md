# Gambar kendaraan (preview saat hover)

Default: ilustrasi SVG per kategori. Untuk memakai FOTO SENDIRI:

1. Taruh file foto di folder ini (jpg/png/webp), mis. `pompa-2500.jpg`. Rasio 16:9 paling pas (mis. 800x450), ukuran < 200 KB agar cepat.
2. Daftarkan di `photos.json` (hapus tanda `_` di depan contoh, lalu sesuaikan).
3. Refresh browser (Ctrl+F5). Tidak perlu restart server.

Kunci bisa berupa:
- **Nama jenis persis** (tidak peka huruf besar/kecil), prioritas tertinggi:
  Mobil Pompa 2.500 L, Mobil Pompa 4.000 L, Mobil Pompa 10.000 L, Mobil Pemadam Kebakaran Busa,
  Mobil Tangga, Mobil Pendobrak, Mobil Penyelamatan Ringan, Mobil Penyelamatan Berat Dan Sedang,
  Mobil Selang Kebakaran, Mobil Penghisap Air, Mobil Meriam Air, Mobil Watermist,
  Mobil Ambulance, Mobil Komando, Mobil Pendorong Asap, dst. (sesuai kolom jenis_kendaraan di CSV).
- **Kategori**, dipakai bila jenisnya tidak didaftarkan:
  pompa, busa, tangga, rescue, selang, penghisap, meriam, watermist, ambulans, komando, umum.

Bila file tidak ditemukan, otomatis kembali ke SVG. Pastikan Mii punya hak pakai atas foto yang dipasang.
