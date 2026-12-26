/**
 * ============================================================
 *  KONFIGURASI HADIAH ULANG TAHUN (GAMPANG DIEDIT!)
 *  Edit nama, pesan, foto, dan voucher LDR di file ini aja.
 * ============================================================
 */
export const BIRTHDAY_CONFIG = {
  // Nama panggilan cewek kamu
  recipientName: "Sayang",
  // Nama panggilan kamu (pengirim)
  senderName: "Aku",
  // Tanggal spesial
  specialDate: "9 Januari",
  // Judul di layar pembuka
  gameTitle: "Petualangan Itik",
  gameSubtitle: "Kado kecil spesial untukmu di 9 Januari",

  // Ucapan di layar pembuka
  introMessage:
    "Hai! Ada itik kecil yang nyimpen 3 kado spesial buat kamu di taman ini. Ajak dia jalan-jalan buat nemuin semuanya ya!",

  // ==========================================================
  // REWARD 1: FOTO KENANGAN + CERITA SINGKAT
  // Tip: Taruh foto asli di folder "public/photos/", lalu isi
  // path-nya di "image", misal: "/photos/foto1.jpg"
  // Kalau masih kosong (""), otomatis tampil ilustrasi lucu.
  // ==========================================================
  memories: {
    title: "Album Kenangan Kita",
    subtitle: "Beberapa momen kecil yang selalu bikin aku senyum sendiri",
    items: [
      {
        image: "", // Contoh: "/photos/kenangan-1.jpg"
        date: "Momen Favorit #1",
        caption:
          "Meskipun kita lagi LDR, setiap kali lihat foto ini rasanya jarak langsung jadi dekat lagi."
      },
      {
        image: "", // Contoh: "/photos/kenangan-2.jpg"
        date: "Momen Favorit #2",
        caption:
          "Makasih ya udah selalu sabar dan tetap jadi rumah paling nyaman buat aku cerita apa aja."
      },
      {
        image: "", // Contoh: "/photos/kenangan-3.jpg"
        date: "Momen Favorit #3",
        caption:
          "Nanti kalau ketemu lagi, kita tambahin foto-foto baru yang lebih banyak lagi ya!"
      }
    ]
  },

  // ==========================================================
  // REWARD 2: PESAN & DOA BAIK
  // ==========================================================
  notes: {
    title: "Pesan & Doa Kecil",
    subtitle: "Hal-hal yang pengen kamu ingat setiap hari",
    cards: [
      {
        tag: "Doa Untukmu",
        text: "Semoga Allah selalu memberkahi usiamu, melimpahkan kesehatan, ketenangan hati, dan keberkahan di setiap langkahmu."
      },
      {
        tag: "Kenapa Aku Sayang Kamu",
        text: "Kamu selalu punya cara sederhana buat bikin hari-hariku terasa hangat, bahkan cuma lewat chat atau suara kamu di telepon."
      },
      {
        tag: "Buat Kamu di Hari Lelah",
        text: "Kalau suatu hari kamu lagi capek atau ngerasa berat, ingat ya kamu nggak sendirian. Aku selalu bangga sama kamu."
      }
    ]
  },

  // ==========================================================
  // REWARD 3: VOUCHER HADIAH (RAMAH LDR & BISA DIKLAIM PAS GAJIAN)
  // ==========================================================
  vouchers: {
    title: "Voucher Spesial LDR",
    subtitle: "Klik buat klaim ya! Bisa dipakai kapan aja kamu mau",
    items: [
      {
        id: "v-jajan",
        badge: "LDR DELIVERY",
        title: "Voucher Jajan Bebas Pilih",
        desc: "Bebas pilih makanan / minuman favorit kamu via GoFood / ShopeeFood, langsung dikirim ke tempat kamu pas aku udah gajian nanti!",
        code: "JAJAN-09JAN"
      },
      {
        id: "v-nonton",
        badge: "QUALITY TIME",
        title: "Voucher Nonton Bareng",
        desc: "Bebas pilih film atau drakor apa aja buat kita tonton bareng (watch party) + ditemenin ngobrol sampai puas.",
        code: "NOBAR-LDR"
      },
      {
        id: "v-wishlist",
        badge: "SPECIAL GIFT",
        title: "Voucher Kado Wishlist",
        desc: "Satu barang lucu yang lagi kamu pengenin (termasuk pernak-pernik itik!) buat aku kirim ke alamat kamu.",
        code: "BEBEK-PUTIH"
      }
    ]
  },

  // ==========================================================
  // GRAND ENDING: RANGKAIAN BUNGA MAWAR + KEMBANG API + SURAT
  // ==========================================================
  ending: {
    headline: "Doa Terbaik Untukmu, Sayang",
    subheadline: "Rangkaian mawar ini khusus buat kamu di 9 Januari",
    letterTitle: "Surat Kecil dari Jauh",
    letterParagraphs: [
      "Assalamu'alaikum. Semoga Allah selalu memberkahi usiamu, melimpahkan lebih banyak kebahagiaan, kemudahan rezeki, dan mengabulkan semua hal baik yang selama ini kamu doakan.",
      "Maaf ya di tanggal 9 Januari ini aku belum bisa hadir langsung di sebelahmu dan belum bisa kasih kado fisik tepat di hari ini. Tapi aku pengen kamu tahu, kamu selalu jadi prioritas dan orang yang sangat berarti buat aku.",
      "Jadi aku bikinin taman kecil dan itik ini sebagai kenang-kenangan yang bisa kamu buka kapan aja—pas lagi kangen, pas lagi capek, atau pas pengen senyum-senyum sendiri.",
      "Terima kasih udah bertahan dan berjuang bareng di LDR ini. Tunggu aku ya, nanti semua voucher di taman ini aku penuhin satu-satu. Sehat selalu ya, kesayangan."
    ],
    letterClosing: "Dengan penuh doa & sayang,",
    quackLines: [
      "Kwek! Doa terbaik buat kamu hari ini!",
      "Kwek kwek! Kamu lucu banget hari ini!",
      "Kwek! Ada kado tersembunyi di taman ini~",
      "Kwek! Jangan lupa senyum ya!",
      "Kwek kwek! Aku itik utusan dia~"
    ]
  },

  // ==========================================================
  // DIALOG NPC HEWAN LUCU & PAPAN PESAN DI TIAP STAGE
  // (Gampang diedit kalau mau masukin inside jokes kalian!)
  // ==========================================================
  npcs: {
    "npc-cat": {
      name: "Kucing Oren Taman",
      emoji: "🐱",
      text: "Meong~ Halo itik! Katanya hari ini ada yang ulang tahun ya? Coba jalan ke kiri sedikit, ada Album Kenangan nungguin kamu~"
    },
    "sign-1": {
      name: "Papan Taman Kenangan",
      emoji: "🪧",
      text: "Selamat datang di Taman Kenangan! Taman kecil ini dibikin khusus buat kamu di 9 Januari. Santai aja jalan-jalannya ya 🤍"
    },
    "npc-frog": {
      name: "Kodok Teratai",
      emoji: "🐸",
      text: "Krok krok! Air kolamnya seger banget kan? Itik boleh nyebur berenang lho! Di pulau tengah ada Pesan & Doa kecil buat kamu~"
    },
    "sign-2": {
      name: "Papan Jembatan",
      emoji: "🪧",
      text: "Walau kita lagi LDR, doa baiknya nggak pernah kehalang jarak kok. Tetap semangat ya! ✨"
    },
    "npc-bunny": {
      name: "Kelinci Senja",
      emoji: "🐰",
      text: "Halo itik! Lenteranya dinyalain semua khusus buat kamu malam ini. Di sisi kanan sana ada kado Voucher LDR yang bisa kamu klaim!"
    },
    "sign-3": {
      name: "Papan Lentera",
      emoji: "🪧",
      text: "Jangan lupa klaim semua vouchernya ya! Berlaku kapan aja pas aku udah gajian nanti hehe 😆"
    },
    "npc-rose-cat": {
      name: "Kucing Penjaga Mawar",
      emoji: "🐱",
      text: "Meong~ Akhirnya kamu sampai di Taman Mawar! Langsung aja jalan ke Gerbang Mawar di depan, hadiah utamanya udah siap mekar buat kamu 🌹"
    }
  }
};
