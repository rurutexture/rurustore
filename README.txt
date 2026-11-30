RURUSTORE — UI Preview

UPLOAD KE GITHUB
1. Upload semua isi folder ini ke root repository (jangan upload folder pembungkusnya).
2. Pastikan index.html, pack.html, packs.js, app.js, style.css berada di root.
3. Pastikan folder img ikut di-upload, termasuk subfolder img/icons.
4. GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).

EDIT DATA TOKO
- packs.js: nomor WhatsApp, tautan grup, Discord, TikTok, YouTube, produk, harga, deskripsi, tautan MediaFire.
- Setiap item pack memiliki properti buyers. Ubah angka buyers untuk mengatur ranking Pack Terpopuler. Angka paling besar tampil paling depan.
- Harga hanya dipakai untuk item premium.
- Gambar produk diletakkan di folder img dan ditulis pada array previews.
- Icon yang digunakan berada di img/icons.

CATATAN
- Thumbnail, banner, foto profil, dan gambar galeri ditampilkan dengan warna asli. CSS tidak menggunakan grayscale pada gambar.
- Search Pack mencari nama, jenis, platform, versi, resolusi, dan deskripsi.
- Tombol Store memfilter pack premium; tombol Free memfilter pack gratis.
- Pembelian dan download tetap dilakukan dari halaman pack.html?id=...
- Ganti nomor/link contoh sebelum website dipublikasikan.
