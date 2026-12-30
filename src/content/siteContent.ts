import { ModeId } from '../config/site';

export const siteContent = {
  meta: {
    brand: 'SOY-ASOY',
    tagline: 'Pelapis Benih Kedelai Cair',
    preloaderLabel: 'Menyiapkan panggung 3D SOY-ASOY',
  },
  nav: {
    switchModeLabel: 'Switch mode',
    links: [
      { label: 'Produk', href: '#bab-produk' },
      { label: 'Tentang', href: '#bab-formula' },
    ],
    floatingCta: 'Minta Penawaran · 1 L / 5 L',
  },
  modes: {
    proteksi: {
      headline: 'BENIH TERLINDUNGI. TUMBUH LEBIH SERAGAM',
      subtitle:
        'Pelapis benih kedelai cair berbasis natrium alginat rumput laut dan PVP K30 yang menjaga inokulan melekat merata sebelum tanam.',
      benefit: 'Lapisan biopolimer membantu melindungi viabilitas inokulan pada kulit benih.',
    },
    pertumbuhan: {
      headline: 'AKAR KUAT. TAJUK TUMBUH LEBIH VIGOR',
      subtitle:
        'Membawa Bradyrhizobium japonicum langsung di permukaan benih untuk mendukung simbiosis bintil akar dan fiksasi nitrogen alami.',
      benefit: 'Mendukung pembentukan bintil akar sejak fase awal perkecambahan kedelai.',
    },
    profit: {
      headline: 'NILAI TAMBAH. DARI PESISIR KE PETANI',
      subtitle:
        'Menghubungkan hilirisasi rumput laut Sargassum siliquosum lokal dengan efisiensi budidaya kedelai bagi petani dan industri tahu-tempe.',
      benefit: 'Mendorong efisiensi input tanam sekaligus memberdayakan rantai pasok lokal.',
    },
  } satisfies Record<
    ModeId,
    { headline: string; subtitle: string; benefit: string }
  >,
  hero: {
    primaryCta: 'Lihat produk →',
    availabilityNote: 'Mulai dari 1 L · 5 L',
  },
  chapter02: {
    id: 'bab-produk',
    kicker: '02 — PRODUK',
    title: 'FORMULASI CAIR SIAP APLIKASI.',
    specs: [
      {
        label: 'Bahan Aktif',
        value: 'Bradyrhizobium japonicum',
        detail: 'Inokulan simbiotik spesifik kedelai untuk membantu penambatan nitrogen alami.',
      },
      {
        label: 'Matriks Pelapis',
        value: 'Alginat + PVP K30',
        detail: 'Kombinasi biopolimer rumput laut lokal dan polimer perekat larut air.',
      },
      {
        label: 'Bentuk Sediaan',
        value: 'Cair, siap aplikasi',
        detail: 'Mudah dicampur langsung pada benih tanpa peralatan pelapisan yang rumit.',
      },
    ],
  },
  chapter03: {
    id: 'bab-formula',
    kicker: '03 — ISI FORMULA',
    title: 'DARI RUMPUT LAUT LOKAL. TANPA DIBUAT-BUAT.',
    subtitle:
      'Tiga komponen inti bekerja sinergis: melekatkan mikroba di kulit benih sekaligus menjaganya tetap aktif menuju zona perakaran.',
    cards: [
      {
        name: 'Natrium Alginat',
        source: 'Sargassum siliquosum',
        role: 'Matriks Biopolimer',
        description:
          'Diekstrak dari rumput laut cokelat pesisir Indonesia, membentuk selubung gel tipis yang ramah lingkungan di permukaan benih.',
      },
      {
        name: 'PVP K30',
        source: 'Polivinilpirolidon',
        role: 'Perekat & Stabilisator',
        description:
          'Membantu daya lekat suspensi pada kulit benih kedelai yang licin serta menjaga kestabilan larutan selama penyimpanan.',
      },
      {
        name: 'Bradyrhizobium japonicum',
        source: 'Inokulan Hayati',
        role: 'Fiksasi Nitrogen',
        description:
          'Bakteri pengikat nitrogen yang bersimbiosis dengan akar kedelai untuk mendukung ketersediaan hara alami tanaman.',
      },
    ],
  },
  studioScene: {
    id: 'adegan-studio',
    kicker: 'APLIKASI NYATA',
    title: 'SATU LAPISAN. BENIH SIAP TUMBUH.',
    subtitle:
      'Dirancang agar setiap butir benih kedelai terbalut merata sebelum menyentuh tanah.',
  },
  chapter04: {
    id: 'bab-turntable',
    kicker: '04 — LIHAT LEBIH DEKAT',
    title: 'PUTAR. PERHATIKAN.',
    dragHint: 'Seret untuk memutar',
    hotspots: [
      {
        id: 'cap',
        label: 'Tutup bersegel',
        description: 'Tutup ulir bergerigi dengan cincin segel pengaman untuk menjaga keutuhan formula cair.',
      },
      {
        id: 'label',
        label: 'Label + kode batch/QR',
        description: 'Identitas kemasan tahan lembap berisi informasi varian, komposisi, dan penanda batch.',
      },
      {
        id: 'handle',
        label: 'Gagang ergonomis (5 L)',
        description: 'Pegangan terintegrasi pada jerigen 5 L untuk memudahkan penuangan di gudang benih maupun lahan.',
      },
    ],
  },
  chapter05: {
    id: 'bab-varian',
    kicker: '05 — PILIH VARIAN',
    title: 'PILIH KAPASITAS TANAM.',
    priceLabel: 'Harga rencana',
    priceDisclaimer: 'Estimasi awal kemitraan B2B; penawaran final menyesuaikan volume.',
    specsTitle: 'Target Pengembangan Spesifikasi',
    specsDisclaimer:
      'Catatan: Angka di bawah adalah target pengembangan awal yang belum diverifikasi laboratorium final, bukan klaim hasil panen.',
    specs: [
      { label: 'Alginat', value: '0,20%', tag: 'Target pengembangan' },
      { label: 'PVP K30', value: '1,80%', tag: 'Target pengembangan' },
      { label: 'Inokulan', value: '≥ 1×10⁹ CFU/mL', tag: 'Target pengembangan' },
      { label: 'Masa Simpan', value: '≥ 6 bulan', tag: 'Target pengembangan' },
    ],
    ctaButton: 'Minta Penawaran',
  },
  partnership: {
    id: 'bab-kemitraan',
    kicker: 'KEMITRAAN B2B',
    title: 'TUMBUH BERSAMA EKOSISTEM KEDELAI.',
    subtitle:
      'Terbuka untuk kolaborasi uji adaptasi, distribusi sarana tani, hingga penguatan rantai pasok bahan baku lokal.',
    partners: [
      {
        id: 'seed-producer',
        title: 'Produsen Benih',
        description:
          'Integrasi pelapisan benih siap tanam untuk meningkatkan nilai tambah benih kedelai bersertifikat.',
      },
      {
        id: 'distributor',
        title: 'Distributor Sarana Pertanian',
        description:
          'Kemitraan distribusi wilayah dengan kemasan praktis 1 L dan 5 L untuk jaringan kios tani.',
      },
      {
        id: 'farmer-group',
        title: 'Kelompok Tani',
        description:
          'Pendampingan aplikasi pelapisan benih pada demplot dan hamparan budidaya kedelai daerah.',
      },
      {
        id: 'seaweed-supplier',
        title: 'Pemasok Rumput Laut',
        description:
          'Kolaborasi pasokan biomassa Sargassum siliquosum berkelanjutan dari pembudidaya pesisir.',
      },
    ],
  },
  innovators: {
    id: 'bab-innovator',
    kicker: 'TIM INOVATOR',
    title: 'ORANG-ORANG DI BALIK SOY-ASOY.',
    subtitle:
      'Dikembangkan oleh tim multidisiplin yang memadukan bioteknologi rumput laut, rekayasa produk, dan strategi kemitraan agribisnis.',
    members: [
      {
        name: 'Fadhli Ramadhan',
        role: 'CEO',
        roleFull: 'Chief Executive Officer',
        image: '/assets/CEO-Fadhli Ramadhan.png',
        focus: 'Visi bisnis, kemitraan strategis ekosistem kedelai, dan pengembangan rantai pasok.',
      },
      {
        name: 'Rifqi Adli Hernawan',
        role: 'CPO',
        roleFull: 'Chief Product Officer',
        image: '/assets/CPO-Rifqi Adli Hernawan.png',
        focus: 'Formulasi alginat–PVP, integrasi inokulan hayati, dan desain kemasan fungsional.',
      },
      {
        name: 'Rizeki Yuhendri',
        role: 'CMO',
        roleFull: 'Chief Marketing Officer',
        image: '/assets/CMO-Rizeki Yuhendri.png',
        focus: 'Edukasi pasar B2B, jaringan distributor sarana tani, dan adopsi kelompok tani.',
      },
    ],
  },
  manifesto: {
    id: 'bab-manifesto',
    title: 'BENIH ADALAH AWAL.',
    columns: [
      {
        kicker: 'GAGASAN',
        text: 'Mengubah potensi rumput laut pesisir Indonesia menjadi teknologi pelapis benih yang praktis.',
      },
      {
        kicker: 'LAPISAN',
        text: 'Menyatukan alginat, PVP K30, dan Bradyrhizobium japonicum dalam satu cairan siap pakai.',
      },
      {
        kicker: 'JANGKAUAN',
        text: 'Mendukung petani, penangkar benih, dan industri tahu-tempe menuju kemandirian kedelai lokal.',
      },
    ],
  },
  quoteModal: {
    title: 'Minta Penawaran B2B',
    subtitle:
      'Lengkapi data singkat untuk membuka pesan WhatsApp terstruktur ke tim SOY-ASOY. Tanpa keranjang atau pembayaran online.',
    fields: {
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Budi Santoso',
      organizationLabel: 'Instansi / Perusahaan / Kelompok Tani',
      organizationPlaceholder: 'Contoh: PT Benih Nusantara',
      variantLabel: 'Varian Kemasan',
      quantityLabel: 'Jumlah Unit',
      whatsappLabel: 'No. WhatsApp Anda',
      whatsappPlaceholder: '081234567890',
    },
    submitLabel: 'Lanjutkan ke WhatsApp',
  },
  footer: {
    modeHeading: 'Mode',
    exploreHeading: 'Jelajah',
    exploreLinks: [
      { label: 'Produk', href: '#bab-produk' },
      { label: 'Isi Formula', href: '#bab-formula' },
      { label: 'Turntable 3D', href: '#bab-turntable' },
      { label: 'Pilih Varian', href: '#bab-varian' },
      { label: 'Kemitraan', href: '#bab-kemitraan' },
      { label: 'Inovator', href: '#bab-innovator' },
    ],
    note: 'Produk dalam pengembangan; spesifikasi adalah target awal.',
    copyright: '© 2026 SOY-ASOY. Seluruh hak cipta dilindungi.',
  },
  chapterNav: [
    { id: 'hero', label: '01 Hero' },
    { id: 'bab-produk', label: '02 Produk' },
    { id: 'bab-formula', label: '03 Formula' },
    { id: 'adegan-studio', label: 'Studio' },
    { id: 'bab-turntable', label: '04 Turntable' },
    { id: 'bab-varian', label: '05 Varian' },
    { id: 'bab-kemitraan', label: 'Kemitraan' },
    { id: 'bab-innovator', label: 'Inovator' },
    { id: 'bab-manifesto', label: 'Manifesto' },
  ],
};
