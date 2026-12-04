/* ===== KONFIGURASI RURUSTORE (edit di sini) ===== */
window.SITE = {
  name: "RURUSTORE",
  orderNumber: "6281234567890", // nomor WhatsApp untuk pesan, format 62xxxxxxxxxx
  links: {
    "wa-group": "https://chat.whatsapp.com/ISI_LINK_GRUP",
    discord: "https://discord.gg/ISI_LINK",
    tiktok: "https://www.tiktok.com/@ISI_USERNAME",
    youtube: "https://www.youtube.com/@ISI_CHANNEL",
    contact: "https://wa.me/6281234567890"
  }
};

/* ===== DAFTAR PACK =====
   type: "premium" atau "free"
   buyers: jumlah pembeli. Pack Terpopuler hanya menampilkan premium,
           diurutkan dari jumlah terbesar ke terkecil (kiri ke kanan).
   price: harga setelah diskon / harga jual saat ini (angka tanpa titik).
   originalPrice: harga awal sebelum diskon (opsional). Isi hanya jika sedang diskon.
   discount dihitung otomatis dari originalPrice dan price.
   isNew: true untuk menampilkan label NEW (opsional).
   isPopular: true untuk menampilkan label POPULAR (opsional).
   downloadUrls: link terpisah untuk platform yang didukung, contoh:
     downloadUrls: { bedrock: "https://...", java: "https://..." }
   downloadUrl: link lama satu platform (tetap didukung untuk kompatibilitas).
   videos: daftar link YouTube opsional, contoh: ["https://youtu.be/VIDEO_ID"]
   previews: gambar preview; bisa berupa string path atau object { type: "youtube", url: "..." }.
   desc: boleh teks biasa, atau { id: "...", en: "..." }
   fileSize: ukuran unduhan sebenarnya (opsional), misalnya "12.5 MB" atau "850 KB".
   Nambah pack baru: salin satu blok { ... }, tambah koma di antara blok. */
window.PACKS = [
  {
    id: "red",
    type: "premium",
    buyers: 0,
    // isNew: true,      // tampilkan label NEW
    // isPopular: true,  // tampilkan label POPULAR
    kind: "Texture Pack",
    name: "RED - Dark Premium V2",
    price: 10000,
    desc: {
      id: "Tema gelap dengan aksen merah. Pedang, armor, dan item punya warna yang tegas.",
      en: "Dark theme with red accents. Swords, armor, and items have bold colors."
    },
    version: "1.21",
    fileSize: "",
    platform: "Java",
    previews: ["img/red-1.jpg", "img/red-2.jpg"]
  },
  {
    id: "purple",
    type: "premium",
    buyers: 0,
    kind: "Texture Pack",
    name: "PURPLE - Dark Premium V2 (Void)",
    price: 10000,
    desc: {
      id: "Tema gelap dengan aksen ungu ala void.",
      en: "Dark theme with void-style purple accents."
    },
    version: "1.21",
    fileSize: "",
    platform: "Java",
    previews: ["img/purple-1.jpg"]
  },
  {
    id: "free-pack",
    type: "free",
    buyers: 0,
    kind: "Texture Pack",
    name: "Texture Gratis",
    desc: {
      id: "Texture pack gratis buat dicoba.",
      en: "A free texture pack to try out."
    },
    version: "1.21",
    fileSize: "",
    platform: "Java",
    // Untuk platform Bedrock & Java, gunakan dua link yang terpisah:
    // downloadUrls: { bedrock: "https://...", java: "https://..." },
    downloadUrl: "https://www.mediafire.com/file/ISI_LINK",
    previews: ["img/free-1.jpg"]
  }
];
