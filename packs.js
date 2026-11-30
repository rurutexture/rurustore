/* ===== KONFIGURASI RURUSTORE (edit di sini) ===== */
window.SITE = {
  name: "rurustore",
  orderNumber: "6281234567890", // nomor WhatsApp buat order, format 62xxxxxxxxxx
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
   price: angka tanpa titik (premium saja)
   downloadUrl: link MediaFire (free saja)
   desc: boleh teks biasa, atau { id: "...", en: "..." }
   previews: daftar gambar preview (gambar pertama jadi gambar utama)
   Nambah pack baru: salin satu blok { ... }, tambah koma di antara blok. */
window.PACKS = [
  {
    id: "red",
    type: "premium",
    kind: "Texture Pack",
    name: "RED - Dark Premium V2",
    price: 10000,
    desc: {
      id: "Tema gelap dengan aksen merah. Pedang, armor, dan item punya warna yang tegas.",
      en: "Dark theme with red accents. Swords, armor, and items have bold colors."
    },
    version: "1.21",
    resolution: "16x",
    platform: "Java",
    previews: ["img/red-1.jpg", "img/red-2.jpg"]
  },
  {
    id: "myl",
    type: "premium",
    kind: "Texture Pack",
    name: "MYL - Premium Pack",
    price: 20000,
    desc: {
      id: "Resource Pack pvp hitam putih.",
      en: "Resource pack pvp white and black theme."
    },
    version: "1.21",
    resolution: "16x",
    platform: "Bedrock",
    previews: ["img/myl-1.jpg"]
  },
  {
    id: "tung",
    type: "free",
    kind: "Texture Pack",
    name: "Triple T pack",
    desc: {
      id: "Texture pack gratis buat dicoba.",
      en: "A free texture pack to try out."
    },
    version: "1.21",
    resolution: "16x",
    platform: "Java",
    downloadUrl: "https://www.mediafire.com/file/ISI_LINK",
    previews: ["img/free-1.jpg"]
  },
    {
    id: "huss",
    type: "free",
    kind: "Texture Pack",
    name: "Huss Sound Pack",
    desc: {
      id: "Menambahkan suara Huss.",
      en: "Added Huss sound."
    },
    version: "1.21",
    resolution: "16x",
    platform: "Java/Bedrock",
    downloadUrl: "https://www.mediafire.com/file/ISI_LINK",
    previews: ["img/free-1.jpg"]
  }
];
