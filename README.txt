RURUSTORE — Website Update

UPLOAD KE GITHUB
1. Extract this ZIP.
2. Upload/replace index.html, pack.html, packs.js, app.js, style.css, and the img folder in the root repository.
3. Keep the folder structure unchanged.

EDIT PACKS (packs.js)
- isNew: true shows the NEW label.
- isPopular: true shows the POPULAR label.
- buyers controls the order in the Popular section (highest first); only the top 3 premium packs are shown.
- platform accepts Java, Bedrock, or Bedrock & Java.
- fileSize stores the actual download size as text, e.g. "12.5 MB" or "850 KB". Leave it blank until the real size is known.
- For free packs, use downloadUrls: { bedrock: "https://...", java: "https://..." } to set a separate MediaFire link for each supported platform.
- Legacy downloadUrl remains supported for packs that target only one platform.
- Keep price/originalPrice and previews as before.

FITUR
- Tombol Bagikan pada halaman detail menggunakan Share bawaan perangkat; jika tidak tersedia, link disalin.
- Pack gratis menampilkan opsi unduhan sesuai platform yang diatur.
- Label platform, NEW, dan POPULAR tampil di atas kiri gambar pack.
- Premium tetap dapat dipesan melalui WhatsApp atau Discord.
- Katalog dibuat lebih ringkas dan tetap responsif.

Catatan: isi sendiri semua nomor, tautan, dan link download sebelum website dipublikasikan.
- Isi links.discord dengan link undangan SERVER Discord, misalnya https://discord.gg/KODE_SERVER. Link ini dipakai pada tombol Discord di profil toko.
- Isi links.discordOrder dengan link PROFIL AKUN Discord untuk pemesanan, misalnya https://discord.com/users/USER_ID. Link ini dipakai pada tombol Discord setelah pembeli menekan Pesan.
- Kedua link Discord diatur terpisah melalui window.SITE.links di packs.js. Jangan menukar link undangan server dengan link profil akun.

Daftar fitur pack (opsional):
features: [{ id: "Fitur dalam Bahasa Indonesia", en: "Feature in English" }]
Kelola daftar ini melalui RURUSTORE Manager. Fitur ditampilkan di halaman detail pack.


UPDATE VISUAL / AUDIO
- Semua teks memakai font pixel Silkscreen (dengan fallback monospace).
- Suara UI hanya diputar saat tombol/tautan benar-benar diklik, bukan saat layar disentuh lalu digeser. Satu file audio/click.ogg dipakai dengan beberapa variasi pitch bernuansa Minecraft. Pertahankan folder audio saat upload.
- Video banner asli sudah disertakan di img/banner.mp4 (autoplay, muted, loop).
  img/banner.png tetap menjadi poster/fallback.
- Motif abstrak berupa contour, garis diagonal, grain, dan pola pixel halus
  diterapkan pada panel profil, katalog, kartu pack, detail, dan tombol.
- Most Popular hanya menampilkan 3 pack premium teratas berdasarkan jumlah pembeli:
  peringkat 1 hijau terang, peringkat 2 hijau pudar, peringkat 3 hijau gelap pudar.
- Aksen Premium kini disamakan dengan Free: hijau pada filter, harga, badge, tombol, dan detail pack.
- Judul RURUSTORE dipertahankan dan centang verifikasi biru tetap dihapus.

UPDATE UI FEEDBACK
- Handle di bawah banner: @rurutextures.
- Label Shop pada Bahasa Indonesia menjadi Toko (label internal tab tidak berubah).
- Deskripsi Tentang diperbarui dan diakhiri atribusi dari @rurutextures.
- Menu titik tiga ditampilkan di atas elemen lain dan tidak terpotong oleh kartu profil.
- Aksen biru pada kontrol preview/detail diganti menjadi putih/monokrom.
