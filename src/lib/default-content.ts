import type { ProgramItem, SiteContent } from "@/types/content";

const WA_GENERAL =
  "https://wa.me/62881011617077?text=Hi%2C%20I%20want%20to%20ask%20about%20the%20English%20Map%20classes.";
const WA_MASTERCLASS =
  "https://wa.me/62881011617077?text=Halo%20English%20Map%2C%20saya%20mau%20amankan%20slot%20Presale%20Masterclass%20Rp99.000%20untuk%20batch%2025%20Januari.";
const WA_SPEAKING =
  "https://wa.me/62881011617077?text=Hi%2C%20I%20want%20to%20book%20the%20Speaking%20Class.";

export const masterclassProgram: ProgramItem = {
  id: "masterclass-english-map",
  slug: "masterclass-english-map",
  isActive: true,
  isFeatured: true,
  badge: "POP-UP PROGRAM • MULAI 25 JANUARI",
  title: "Masterclass English Map",
  shortDescription:
    "Bangun pondasi bahasa Inggris yang kuat dari nol dalam 12 pertemuan live class interaktif + akses penuh LMS. Dirancang khusus untuk pemula.",
  normalPrice: "Rp129.000",
  promoPrice: "Rp99.000",
  promoNote: "Harga presale berlaku s.d. 18 Januari",
  scheduleSummary: "Senin, Rabu, Jumat • 20.00 WIB",
  formatSummary: "12x Live Class Interaktif + Akses Penuh LMS + E-Certificate",
  cardHighlights: [
    "12x Sesi Live Class Interaktif bersama Tutor",
    "Akses Penuh LMS English Map (Materi, Kuis, & Rekaman Kelas)",
    "Modul & Worksheet Praktik Terstruktur",
    "Evaluasi Pre-test & Post-test + E-Certificate Resmi",
  ],
  detailButtonText: "Lihat Detail Program",
  registerButtonText: "Amankan Presale Rp99.000",
  registerButtonLink: WA_MASTERCLASS,
  detail: {
    hero: {
      eyebrow: "MASTERCLASS ENGLISH MAP • MULAI 25 JANUARI",
      headline:
        "Awal Tahun, Waktunya Wujudkan Mimpimu Menguasai Bahasa Inggris dan Buka Lebih Banyak Peluang.",
      subheadline:
        "Berhenti belajar secara acak. Bangun pondasi bahasa Inggris yang kuat dari nol dalam 12 pertemuan live class interaktif + akses penuh LMS. Dirancang khusus untuk pemula yang ingin membuka pintu beasiswa, karier, dan kesempatan baru di tahun ini.",
      primaryCtaText: "Amankan Harga Presale Rp99.000",
      primaryCtaLink: WA_MASTERCLASS,
      microCopy:
        "Mulai 25 Januari • Senin, Rabu, Jumat (20.00 WIB) • Harga presale berlaku s.d. 18 Januari",
    },
    problem: {
      headline:
        'Jangan Biarkan "Bisa Bahasa Inggris" Cuma Jadi Resolusi yang Terulang Lagi Tahun Ini.',
      intro:
        "Banyak peluang besar—dari beasiswa, pekerjaan impian, sampai jejaring global—sering terlewat hanya karena kendala bahasa. Kebanyakan pemula stuck bukan karena tidak mampu, tapi karena belajar tanpa peta:",
      points: [
        {
          title: "Bingung mulai dari mana",
          description:
            "Terlalu banyak materi gratis di internet yang justru bikin overwhelmed.",
        },
        {
          title: "Hafal kosakata, tapi buntu saat merangkai kalimat",
          description:
            "Tahu artinya satu per satu, tapi langsung blank saat harus bicara atau menulis.",
        },
        {
          title: "Trauma dengan grammar",
          description:
            "Merasa aturan bahasa Inggris terlalu rumit dan menakutkan.",
        },
        {
          title: "Tidak konsisten",
          description:
            "Semangat di awal tahun, lalu hilang arah di minggu kedua karena tidak ada sistem dan jadwal yang mengikat.",
        },
      ],
    },
    solution: {
      headline: "Kenalkan: Masterclass English Map",
      intro:
        "Kami merancang ulang cara pemula belajar bahasa Inggris. Alih-alih langsung memaksamu menghafal ratusan aturan, Masterclass ini fokus membangun pondasi yang utuh—mulai dari cara berpikir dalam bahasa Inggris, struktur kalimat inti, hingga keberanian menggunakannya secara aktif.",
      subheading: "Kenapa Sistem Ini Bekerja?",
      pillars: [
        {
          title: "12 Pertemuan Live Class Terarah",
          description:
            "Belajar langsung dengan tutor yang sabar, interaktif, dan ramah pemula. Bisa tanya langsung saat bingung, bukan cuma nonton rekaman.",
        },
        {
          title: "Akses Penuh ke LMS (Learning Management System)",
          description:
            "Materi rapi, rekaman kelas, latihan soal, dan rangkuman bisa diakses kapan saja. Tidak ada lagi cerita tertinggal materi.",
        },
        {
          title: "Kurikulum Anti-Bingung",
          description:
            "Setiap pertemuan saling terhubung. Kamu selalu tahu apa yang dipelajari hari ini dan kenapa itu penting untuk tahap berikutnya.",
        },
      ],
    },
    curriculum: {
      headline: "Peta Perjalananmu Selama 12 Pertemuan",
      subtitle:
        "Kurikulum disusun bertahap dari pondasi paling dasar hingga praktik aktif.",
      phases: [
        {
          phase: "Fase 1",
          sessions: "Pertemuan 1–3",
          title: "Reset Mindset & Pondasi Dasar",
          description:
            "Memahami cara kerja kalimat bahasa Inggris tanpa pusing, pronunciation dasar, dan kosakata esensial sehari-hari.",
        },
        {
          phase: "Fase 2",
          sessions: "Pertemuan 4–6",
          title: "Merangkai Kalimat dengan Percaya Diri",
          description:
            "Menguasai pola tenses yang paling sering dipakai di dunia nyata (bukan semua 16 tenses sekaligus) agar kamu bisa bercerita tentang masa lalu, sekarang, dan rencana ke depan.",
        },
        {
          phase: "Fase 3",
          sessions: "Pertemuan 7–9",
          title: "Ekspansi & Pemahaman Konteks",
          description:
            "Melatih listening dan reading untuk menangkap makna secara utuh, serta menyambung ide menjadi paragraf atau percakapan yang mengalir.",
        },
        {
          phase: "Fase 4",
          sessions: "Pertemuan 10–12",
          title: "Praktik Aktif & Evaluasi",
          description:
            "Simulasi penggunaan bahasa Inggris untuk situasi nyata (perkenalan, diskusi ringan, hingga kebutuhan akademik/kerja) plus feedback personal dari tutor.",
        },
      ],
    },
    scheduleAudience: {
      scheduleTitle: "Jadwal Belajar",
      scheduleSubtitle: "Ramah untuk Mahasiswa & Pekerja",
      startDate: "25 Januari",
      days: "Setiap Senin, Rabu, dan Jumat",
      time: "Mulai pukul 20.00 WIB",
      audienceTitle: "Masterclass Ini Dirancang Khusus Untukmu Jika:",
      audienceItems: [
        "Kamu merasa kemampuan bahasa Inggrismu masih di titik nol atau sangat dasar.",
        "Kamu ingin menjadikan tahun ini sebagai titik balik untuk mengejar peluang karier, beasiswa, atau pengembangan diri.",
        "Kamu butuh jadwal malam yang konsisten, lingkungan belajar yang suportif, dan sistem yang jelas.",
      ],
    },
    offer: {
      headline: "Investasi Terjangkau untuk Pondasi Seumur Hidup",
      subheading: "Yang Kamu Dapatkan:",
      benefits: [
        "12x Sesi Live Class Interaktif bersama Tutor (Senin, Rabu, Jumat — 20.00 WIB)",
        "Akses Penuh LMS English Map (Materi, Kuis, & Rekaman Kelas)",
        "Modul & Worksheet Praktik Terstruktur",
        "Evaluasi Perkembangan Belajar (Pre-test & Post-test)",
        "E-Certificate Resmi dari English Map",
      ],
      priceLabel: "Harga Spesial Presale",
      normalPrice: "Rp129.000",
      promoPrice: "Rp99.000",
      promoNote:
        "Promo presale hanya berlaku sampai 18 Januari. Setelah tanggal tersebut, harga kembali normal.",
      ctaText: "Daftar Presale Rp99.000 Sekarang",
      ctaLink: WA_MASTERCLASS,
    },
    faq: {
      headline: "FAQ Singkat",
      items: [
        {
          question: "Apakah benar-benar bisa diikuti dari nol?",
          answer:
            "Sangat bisa. Seluruh materi dan ritme mengajar dirancang khusus untuk pemula tanpa asumsi kamu sudah paham grammar sebelumnya.",
        },
        {
          question: "Bagaimana jika saya berhalangan hadir di sesi pukul 20.00 WIB?",
          answer:
            "Semua rekaman kelas, slide, dan latihan soal otomatis tersedia di LMS sehingga kamu bisa mengejar materi kapan saja.",
        },
        {
          question: "Apakah ini kelas khusus speaking?",
          answer:
            "Bukan hanya speaking. Kelas ini membangun pondasi menyeluruh (struktur kalimat, kosakata, pemahaman, dan keberanian praktik) agar kamu siap melangkah ke level mana pun setelah lulus.",
        },
      ],
    },
    finalCta: {
      headline: "Satu Keputusan di Awal Tahun Bisa Membuka Ratusan Kesempatan Baru.",
      description:
        "Jangan tunggu sampai tahun ini berlalu begitu saja. Mulai bangun pondasi bahasa Inggrismu dari nol bersama English Map sebelum harga presale berakhir pada 18 Januari.",
      ctaText: "Amankan Slot Sekarang (Rp99.000)",
      ctaLink: WA_MASTERCLASS,
      badgeText: "Promo presale berakhir 18 Januari",
    },
  },
};

export const speakingClassDraft: ProgramItem = {
  id: "speaking-class",
  slug: "speaking-class",
  isActive: false, // Draft by default — can be enabled anytime from Admin
  isFeatured: false,
  badge: "COCOK UNTUK PEMULA",
  title: "Speaking Class",
  shortDescription:
    "Bangun fondasi bahasa Inggris Anda dan tingkatkan keberanian berbicara di lingkungan yang interaktif dan suportif.",
  normalPrice: "",
  promoPrice: "Rp299.000",
  promoNote: "Paket Penuh 8 Sesi • Maksimal 10 murid/kelas",
  scheduleSummary: "8 Sesi • 90 Menit/Sesi",
  formatSummary: "8 Sessions | 90 Minutes/Session | Maksimal 10 murid dalam 1 kelas",
  cardHighlights: [
    "Modul Belajar",
    "Speaking Prompt untuk latihan di luar kelas",
    "Grammar Worksheet",
    "Laporan Evaluasi Belajar",
  ],
  detailButtonText: "Lihat Detail Program",
  registerButtonText: "Pesan & Jadwalkan Sekarang",
  registerButtonLink: WA_SPEAKING,
  detail: {
    hero: {
      eyebrow: "SPEAKING CLASS • MAKSIMAL 10 MURID",
      headline: "Berani Bicara Bahasa Inggris dengan Percaya Diri di Lingkungan yang Suportif.",
      subheadline:
        "Kelas kecil maksimal 10 peserta agar setiap orang mendapat porsi praktik berbicara yang maksimal selama 8 sesi intensif.",
      primaryCtaText: "Pesan & Jadwalkan Sekarang",
      primaryCtaLink: WA_SPEAKING,
      microCopy: "8 Sesi • 90 Menit/Sesi • Paket Penuh Rp299.000",
    },
    problem: {
      headline: "Tahu Banyak Kosakata, Tapi Tetap Gugup Saat Harus Berbicara?",
      intro:
        "Kebanyakan kelas terlalu padat atau terlalu banyak teori sehingga kamu tidak punya ruang aman untuk praktik berbicara.",
      points: [
        {
          title: "Takut salah dan di-judge",
          description: "Kurangnya lingkungan latihan yang suportif bikin lidah kaku saat mulai bicara.",
        },
        {
          title: "Minim jam terbang praktik",
          description: "Terlalu banyak mendengar penjelasan tanpa kesempatan ngobrol langsung.",
        },
      ],
    },
    solution: {
      headline: "Kenalkan: Speaking Class English Map",
      intro:
        "Kelas interaktif berkapasitas maksimal 10 murid yang fokus pada porsi speaking tinggi, pronunciation, dan skenario sehari-hari.",
      subheading: "Keunggulan Speaking Class",
      pillars: [
        {
          title: "Small Group (Maks. 10 Murid)",
          description: "Setiap peserta mendapat giliran bicara dan feedback langsung dari tutor.",
        },
        {
          title: "Speaking Prompt & Worksheet",
          description: "Latihan terstruktur di dalam dan di luar kelas agar progres terasa cepat.",
        },
        {
          title: "Laporan Evaluasi Belajar",
          description: "Feedback personal atas kekuatan dan area yang perlu ditingkatkan.",
        },
      ],
    },
    curriculum: {
      headline: "Alur Belajar 8 Sesi",
      subtitle: "Fokus pada kelancaran berbicara dan kepercayaan diri.",
      phases: [
        {
          phase: "Sesi 1–4",
          sessions: "Fondasi & Kelancaran",
          title: "Daily Conversation & Pronunciation",
          description: "Membangun kenyamanan berbicara untuk topik sehari-hari dan pelafalan jelas.",
        },
        {
          phase: "Sesi 5–8",
          sessions: "Ekspansi & Praktik Nyata",
          title: "Storytelling, Diskusi & Evaluasi",
          description: "Berlatih menyampaikan opini dan simulasi percakapan dunia nyata.",
        },
      ],
    },
    scheduleAudience: {
      scheduleTitle: "Format Kelas",
      scheduleSubtitle: "Interaktif & Terukur",
      startDate: "Batch Reguler",
      days: "8 Pertemuan",
      time: "90 Menit / Sesi",
      audienceTitle: "Cocok Untuk Kamu Jika:",
      audienceItems: [
        "Ingin melatih keberanian berbicara di grup kecil yang suportif.",
        "Butuh feedback langsung pada pronunciation dan pilihan kata.",
      ],
    },
    offer: {
      headline: "Investasi Paket Penuh 8 Sesi",
      subheading: "Benefit yang Kamu Dapatkan:",
      benefits: [
        "8x Live Speaking Session (90 Menit/Sesi, maks. 10 murid)",
        "Modul Belajar Lengkap",
        "Speaking Prompt untuk latihan di luar kelas",
        "Grammar Worksheet",
        "Laporan Evaluasi Belajar",
      ],
      priceLabel: "Paket Penuh 8 Sesi",
      normalPrice: "",
      promoPrice: "Rp299.000",
      promoNote: "Kuota terbatas maksimal 10 murid per kelas.",
      ctaText: "Pesan & Jadwalkan Sekarang",
      ctaLink: WA_SPEAKING,
    },
    faq: {
      headline: "FAQ Speaking Class",
      items: [
        {
          question: "Berapa maksimal peserta dalam 1 kelas?",
          answer: "Maksimal 10 murid agar semua peserta mendapat porsi praktik bicara yang maksimal.",
        },
      ],
    },
    finalCta: {
      headline: "Siap Mulai Berani Bicara Bahasa Inggris?",
      description: "Hubungi kami via WhatsApp untuk cek jadwal batch terdekat dan amankan slotmu.",
      ctaText: "Pesan & Jadwalkan Sekarang",
      ctaLink: WA_SPEAKING,
      badgeText: "Konsultasi via WhatsApp",
    },
  },
};

export const defaultSiteContent: SiteContent = {
  global: {
    brandName: "English Map",
    tagline: "Navigasi Bahasa Inggrismu",
    navCtaText: "Amankan Slot Anda",
    navCtaLink: WA_GENERAL,
    whatsappLink: WA_GENERAL,
    instagramUrl: "https://www.instagram.com/englishmap.id/",
  },
  promoBar: {
    enabled: true,
    badge: "PRESALE MASTERCLASS",
    text: "Masterclass English Map (12 Live Class + LMS) mulai 25 Januari — Presale Rp99.000 s.d. 18 Januari!",
    ctaText: "Lihat Detail",
    ctaLink: "/program/masterclass-english-map",
  },
  opening: {
    title: "English Map",
    subtitle: "Navigasi Bahasa Inggrismu",
  },
  intro: {
    headlineLine1: "Navigate",
    headlineLine2: "Your English",
    subtitle: "Competency-based, hyper-specific language acquisition.",
  },
  valueProp: {
    headlineLine1: "Bahasa Inggris yang",
    headlineHighlight: "Langsung Terpakai",
    description:
      "Dirancang untuk aplikasi dunia nyata. Dibuat bagi mereka yang benar-benar ingin belajar, bukan sekadar pemburu sertifikat.",
    primaryCtaText: "Lihat Program Tersedia",
    primaryCtaLink: "#classes",
    secondaryCtaText: "Konsultasi via WhatsApp",
    secondaryCtaLink: WA_GENERAL,
  },
  classesSection: {
    headline: "Kelas Tersedia",
    subtitle: "Dirancang untuk hasil nyata. Pilih jalur Anda.",
  },
  programs: [masterclassProgram, speakingClassDraft],
  testimonialsSection: {
    enabled: true,
    headline: "Hasil Nyata",
    subtitle: "Testimoni langsung dari para pembelajar sejati.",
    items: [
      {
        text: "Kelasnya seru dan nyaman, jadi aku lebih pede buat speaking tanpa takut salah. Aku juga dapat banyak kosakata baru dan lebih paham cara pakai bahasa Inggris sehari-hari.",
        author: "Muhammad Luthfy",
        role: "Employee",
      },
      {
        text: "Kelasnya seru dan bikin aku lebih pede buat speaking English. Suasananya nyaman, nggak takut di-judge, dan sesi pronunciation-nya benar-benar membantu.",
        author: "Fatimah",
        role: "Undergraduate Student",
      },
      {
        text: "Seru banget kelasnya! Interaktif, banyak kesempatan buat sharing pakai bahasa Inggris, jadi makin pede buat speaking. Ditambah ketemu teman-teman yang positif vibes. Recommended banget!",
        author: "Nailah Hasita",
        role: "Undergraduate Student",
      },
      {
        text: "Kelasnya seru, fun, dan interaktif! Selalu ada kesempatan buat speaking dan tanya jawab, jadi makin percaya diri. Senang juga bisa dapat teman baru. Terima kasih, 90/100!",
        author: "Muhammad Habib Haddad",
        role: "Employee",
      },
      {
        text: "Kelasnya seru banget dan bikin happy! Kakaknya baik dan cara ngajarnya menyenangkan. Aku jadi belajar banyak kosakata baru dan lebih percaya diri buat melatih kemampuan bahasa Inggrisku. Terima kasih, Kak!",
        author: "Kautsar",
        role: "Elementary Student",
      },
    ],
  },
  instagramSection: {
    enabled: true,
    headline: "Terhubung di Instagram",
    subtitle: "Insight harian, cuplikan kelas, dan sorotan komunitas.",
    handle: "@englishmap.id",
    posts: [
      {
        url: "https://www.instagram.com/reel/DXl3FXID_EK/",
        title: "Cara Bangun Pondasi Bahasa Inggris dari Nol",
        caption: "Berhenti belajar acak — mulai dari struktur kalimat inti yang paling sering dipakai sehari-hari.",
        tag: "REELS • TIPS",
        thumbnailUrl: "",
      },
      {
        url: "https://www.instagram.com/reel/DXjjL5KlBUs/",
        title: "Cuplikan Keseruan Live Class English Map",
        caption: "Suasana kelas interaktif yang ramah pemula, bebas rasa takut salah, dan langsung praktik bareng tutor.",
        tag: "REELS • KELAS",
        thumbnailUrl: "",
      },
      {
        url: "https://www.instagram.com/reel/DXbiVo0FufR/",
        title: "Kenapa Banyak Orang Stuck Meski Hafal Kosakata?",
        caption: "Tahu artinya satu-satu tapi blank pas ngomong? Ini cara melatih pola pikir langsung dalam bahasa Inggris.",
        tag: "REELS • INSIGHT",
        thumbnailUrl: "",
      },
    ],
  },
  faqSection: {
    enabled: true,
    headline: "FAQ",
    items: [
      {
        question: "Apa yang membedakan metode English Map?",
        answer:
          "Kami menghilangkan metode pasif satu arah. Ekosistem kami berfokus pada pondasi yang terstruktur dan praktik langsung dengan skenario dunia nyata.",
      },
      {
        question: "Apakah pemula dari nol bisa ikut?",
        answer:
          "Sangat bisa. Program kami seperti Masterclass English Map dirancang khusus untuk pemula tanpa asumsi kamu sudah menguasai grammar sebelumnya.",
      },
      {
        question: "Untuk siapa program English Map dirancang?",
        answer:
          "Untuk Anda yang mencari kompetensi nyata, bukan sekadar sertifikat—baik mahasiswa, pekerja, maupun pemula yang ingin membuka peluang beasiswa dan karier.",
      },
      {
        question: "Bagaimana cara mendaftar atau konsultasi kelas?",
        answer:
          "Pilih program yang tersedia di bagian Kelas Tersedia untuk melihat detail lengkapnya, atau langsung klik tombol WhatsApp untuk konsultasi bersama tim kami.",
      },
    ],
  },
  finalCta: {
    headline: "Siap melangkah?",
    description: "Kompetensi profesional Anda menanti. Amankan slot Anda hari ini.",
    ctaText: "Amankan Slot Anda",
    ctaLink: WA_GENERAL,
    badgeText: "Konsultasi via WhatsApp",
  },
};
