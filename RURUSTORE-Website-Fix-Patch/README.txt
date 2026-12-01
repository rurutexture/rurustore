RURUSTORE — FIXED WEBSITE PACKAGE

PERBAIKAN UTAMA
- Gambar title sekarang berada di tengah area banner. File title dan banner tetap terpisah, jadi ukuran title dapat diatur sendiri untuk desktop dan mobile.
- Animasi title naik-turun memakai loop ease-in-out dengan posisi awal dan akhir sama.
- Kartu profile tidak lagi memotong dropdown menu titik tiga.
- Menu titik tiga dipindahkan ke awal baris sosial agar dropdown dapat terbuka ke kanan pada layar HP. Jika ruang kanan tidak cukup, menu otomatis diarahkan ke kiri agar tidak keluar layar.
- Daftar pack membaca ulang window.PACKS saat halaman siap, menormalkan huruf besar/kecil tipe pack, dan menampilkan pesan jelas bila packs.js gagal dimuat atau tidak berisi produk.
- URL CSS dan JavaScript diberi versi baru untuk menghindari cache browser lama.

CARA UPDATE DI GITHUB
1. Ekstrak ZIP.
2. Unggah dan timpa file: index.html, pack.html, app.js, style.css, serta folder img.
3. PENTING: Pertahankan packs.js yang sekarang ada di repository apabila kamu sudah mengisi data produk sendiri. ZIP perbaikan khusus website tidak perlu menimpa packs.js.
4. Pastikan packs.js berada satu folder dengan index.html dan berisi deklarasi window.PACKS = [...].
5. Setelah GitHub Pages selesai deploy, buka ulang situs dan lakukan refresh paksa / hapus cache browser bila masih melihat tampilan lama.

DATA PRODUK
- Jangan menghapus packs.js. File itu berisi data nama pack, harga, jenis, tautan download, preview, dan jumlah pembeli.
- Jika muncul pesan bahwa data pack gagal dimuat, periksa nama file harus persis packs.js (huruf kecil) dan lokasinya harus di root yang sama dengan index.html.
