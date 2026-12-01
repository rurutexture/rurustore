RURUSTORE — Website Files

UPLOAD KE GITHUB
1. Ekstrak ZIP ini.
2. Upload semua isi folder (index.html, pack.html, packs.js, app.js, style.css, dan folder img) ke root repository GitHub.
3. GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).

EDIT DATA TOKO
- packs.js: atur nama toko, nomor WhatsApp, link grup, Discord, TikTok, YouTube, dan kontak.
- Setiap pack premium punya properti buyers. Ubah angkanya untuk mengatur Most Popular Packs. Hanya pack premium yang tampil; angka terbesar berada paling kiri.
- price adalah harga jual / harga setelah diskon.
- originalPrice adalah harga awal sebelum diskon. Properti ini opsional. Contoh: price: 15000, originalPrice: 20000 akan menampilkan harga awal Rp20.000, harga setelah diskon Rp15.000, dan diskon 25%.
- Untuk pack gratis, isi downloadUrl dengan link MediaFire.
- Gambar produk dimasukkan ke folder img dan ditulis pada array previews.
- Preview video YouTube dapat ditambahkan melalui properti videos, contoh: videos: ["https://youtu.be/VIDEO_ID"]. Video dan foto akan tampil bersama di galeri detail.
- Alternatifnya, item YouTube dapat ditulis di previews sebagai object: { type: "youtube", url: "https://www.youtube.com/watch?v=VIDEO_ID" }.
- Ikon sosial PNG berada di img/icons. Menu titik tiga menampilkan YouTube, TikTok, dan Kontak.

FITUR WEBSITE
- Title image dan banner adalah dua aset terpisah; title memiliki animasi naik-turun loop yang mulus.
- Tombol Pesan membuka pilihan WhatsApp atau Discord.
- Tombol Unduh mengarahkan pack gratis ke MediaFire.
- Keterangan di bawah tombol memberi tahu tujuan pengalihan.
- Search Pack mencari nama, jenis, platform, versi, resolusi, dan deskripsi.
- Filter kategori menggunakan Premium dan Free.
- Gambar banner dan produk ditampilkan dengan warna asli; tidak ada filter grayscale.

CATATAN
- Tidak ada diskon contoh yang diaktifkan secara otomatis. Isi originalPrice pada produk yang memang sedang diskon.
- Ganti semua nomor dan tautan contoh (misalnya ISI_LINK atau ISI_USERNAME) sebelum website dipublikasikan.
