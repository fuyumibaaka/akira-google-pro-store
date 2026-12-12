export interface BundleItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  useCases: string[];
  accent: 'blue' | 'red' | 'yellow' | 'green';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AccountOption {
  id: 'own-email' | 'admin-email';
  label: string;
  shortLabel: string;
  badge: string;
  price: number;
  description: string;
  highlights: string[];
  needsCustomerEmail: boolean;
}

export const STORE_CONFIG = {
  // =========================================================================
  // GANTI NOMOR WHATSAPP DI BAWAH INI DENGAN NOMOR ANDA (format 628xxxxxxxx)
  // Tanpa tanda +, tanpa spasi, tanpa angka 0 di depan.
  // =========================================================================
  whatsappNumber: '6282248931967',

  storeName: 'Akira Google Pro',
  storeTagline: 'Paket Google Pro All-in-One',
  packageName: 'Paket Google Pro Lengkap',
  durationLabel: 'Aktif 6/12 Bulan Full Akses',
  priceOriginal: 309000,
  pricePromo: 50000,
  pricePromoAdminEmail: 38000,
  responseTimeLabel: 'Proses cepat 5–15 menit setelah konfirmasi',
  operatingHours: '08.00 – 22.00 WIB setiap hari',
};

export const ACCOUNT_OPTIONS: AccountOption[] = [
  {
    id: 'own-email',
    label: 'Pakai Email Pembeli Sendiri',
    shortLabel: 'Email Sendiri',
    badge: 'Diskon 84%',
    price: STORE_CONFIG.pricePromo,
    description: 'Aktivasi langsung ke akun Gmail pribadi milikmu. Data Drive & Photos tetap di akunmu.',
    highlights: [
      'Langsung aktif di akun Gmail pribadimu',
      'Semua fitur Google Pro 5 TB lengkap',
      'Garansi penuh selama masa aktif',
    ],
    needsCustomerEmail: true,
  },
  {
    id: 'admin-email',
    label: 'Akun Siap Pakai dari Admin',
    shortLabel: 'Akun dari Admin',
    badge: 'Paling Hemat · -88%',
    price: STORE_CONFIG.pricePromoAdminEmail,
    description:
      'Mau lebih murah? Pakai email/akun Google Pro siap pakai yang disediakan langsung oleh admin. Fitur 100% sama lengkap, tinggal login!',
    highlights: [
      'Lebih hemat Rp12.000 (cuma Rp38.000 dari normal Rp309.000)',
      'Akun Google siap pakai langsung dikirim via WhatsApp, tinggal login',
      'Fitur 100% sama: Google One 5 TB, Gemini Pro, Flow, Antigravity Pro & NotebookLM Plus',
      'Proses lebih cepat tanpa perlu kirim email pribadi & tetap garansi penuh',
    ],
    needsCustomerEmail: false,
  },
];

export const BUNDLE_ITEMS: BundleItem[] = [
  {
    id: 'gemini-pro',
    name: 'Google Gemini Pro',
    category: 'AI Asisten & Riset',
    tagline: 'Model AI tercanggih Google untuk kerja, riset, dan konten harian.',
    description:
      'Akses model Gemini kelas Pro dengan konteks panjang untuk menganalisis dokumen besar, meriset topik mendalam lewat Deep Research, menulis artikel/skrip, hingga membaca gambar dan kode.',
    useCases: [
      'Deep Research otomatis dengan ringkasan sumber terstruktur',
      'Tulis skrip konten, copywriting jualan, email, dan laporan kerja',
      'Analisis file PDF panjang, spreadsheet, dan gambar dalam satu chat',
      'Terintegrasi langsung di Gmail, Google Docs, Sheets, dan Slides',
    ],
    accent: 'blue',
  },
  {
    id: 'google-flow',
    name: 'Google Flow (Veo)',
    category: 'Video & Animasi AI',
    tagline: 'Buat video sinematik dan animasi AI dari teks atau gambar.',
    description:
      'Studio pembuatan film dan video AI berbasis Google Veo. Ubah ide tertulis atau gambar referensi menjadi klip video halus dengan kontrol pergerakan kamera, pencahayaan, dan alur adegan.',
    useCases: [
      'Generate video & animasi AI untuk YouTube Shorts, Reels, dan TikTok',
      'Ubah gambar produk atau ilustrasi statis menjadi video bergerak',
      'Atur pergerakan kamera, sudut pandang, dan kontinuitas antar adegan',
      'Cocok untuk kreator konten, iklan produk UMKM, dan storytelling visual',
    ],
    accent: 'red',
  },
  {
    id: 'antigravity-pro',
    name: 'Antigravity Pro',
    category: 'Agentic AI Coding',
    tagline: 'Asisten coding otonom untuk bangun aplikasi dan website lebih cepat.',
    description:
      'Workspace coding bertenaga AI agentic dengan kuota prioritas Pro. Bantu merancang arsitektur, menulis kode multi-file, memperbaiki bug, menjalankan perintah terminal, sampai siap deploy.',
    useCases: [
      'Bangun website, landing page, dan aplikasi full-stack dari nol',
      'Debugging error otomatis lengkap dengan penjelasan dan perbaikan',
      'Otomasi skrip, pengolahan data, dan workflow harian tanpa ribet',
      'Kuota model AI lebih lega untuk proyek coding intensif',
    ],
    accent: 'blue',
  },
  {
    id: 'google-one',
    name: 'Google One Pro 5 TB',
    category: 'Cloud Storage 5.000 GB',
    tagline: 'Penyimpanan cloud lega untuk Drive, Photos, dan Gmail.',
    description:
      'Kapasitas penyimpanan awan 5 TB (5.000 GB) yang terhubung ke seluruh ekosistem Google. Simpan video mentah, file desain, dokumen penting, dan foto resolusi asli tanpa khawatir memori penuh.',
    useCases: [
      'Backup foto & video kualitas asli otomatis di Google Photos',
      'Simpan aset video Flow, proyek kerja, dan arsip besar di Google Drive',
      'Gmail bebas penuh untuk email bisnis dan lampiran besar',
      'Akses file aman dari HP Android, iPhone, maupun laptop',
    ],
    accent: 'green',
  },
  {
    id: 'notebooklm-plus',
    name: 'NotebookLM Plus',
    category: 'Riset & Audio Overview',
    tagline: 'Ubah PDF, materi kuliah, dan YouTube jadi catatan & podcast AI.',
    description:
      'Asisten riset berbasis sumber milikmu sendiri. Unggah puluhan PDF, dokumen Google Docs, atau tautan YouTube lalu tanya jawab akurat berdasarkan materi tersebut.',
    useCases: [
      'Rangkum buku PDF, jurnal, atau dokumen kerja ratusan halaman',
      'Buat Audio Overview bergaya diskusi podcast untuk belajar sambil jalan',
      'Bikin peta pikiran, FAQ, dan panduan belajar otomatis dari catatanmu',
      'Batas notebook dan jumlah sumber lebih tinggi dibanding versi gratis',
    ],
    accent: 'yellow',
  },
  {
    id: 'whisk-workspace',
    name: 'Whisk & Bonus Ekosistem',
    category: 'Visual & Produktivitas',
    tagline: 'Remix ide gambar instan plus fitur AI tambahan di Workspace.',
    description:
      'Selain layanan utama di atas, paket Google Pro juga membuka akses eksplorasi visual cepat dengan Google Whisk dan berbagai peningkatan fitur AI di seluruh layanan Google.',
    useCases: [
      'Remix gaya visual, subjek, dan latar gambar tanpa prompt rumit di Whisk',
      'Buat ilustrasi konsep, thumbnail, dan referensi desain dengan cepat',
      'Prioritas akses fitur AI baru yang dirilis di ekosistem Google Pro',
      'Semua fitur aktif dalam satu paket tanpa perlu langganan terpisah',
    ],
    accent: 'green',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Isi detail order singkat',
    description:
      'Masukkan nama panggilan, jumlah paket, dan catatan jika ada. Tidak perlu daftar akun atau kode OTP.',
  },
  {
    step: '02',
    title: 'Kirim langsung ke WhatsApp',
    description:
      'Klik tombol pesan. Format order otomatis terisi lengkap di chat WhatsApp admin untuk konfirmasi pembayaran.',
  },
  {
    step: '03',
    title: 'Paket aktif & siap digunakan',
    description:
      'Setelah konfirmasi beres, paket Google Pro langsung diproses dalam 5–15 menit dan seluruh fitur siap dipakai.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Apa bedanya paket Rp50.000 (email sendiri) dan Rp38.000 (akun dari admin)?',
    answer:
      'Semua fitur Google Pro 5 TB yang didapat 100% sama (Google One 5 TB, Gemini Pro, Google Flow, Antigravity Pro, NotebookLM Plus, dan Whisk). Bedanya hanya di akun: Rp50.000 diaktifkan langsung di Gmail pribadimu, sedangkan Rp38.000 memakai akun Google siap pakai yang disediakan langsung oleh admin — lebih hemat Rp12.000 dan tinggal login.',
  },
  {
    question: 'Bagaimana proses aktivasi setelah saya order di WhatsApp?',
    answer:
      'Setelah kamu mengirim pesan order ke WhatsApp dan menyelesaikan pembayaran, admin akan langsung memproses aktivasi dalam 5–15 menit di jam operasional. Panduan singkat pemakaian juga dikirimkan di chat.',
  },
  {
    question: 'Apakah ada garansi selama masa aktif paket?',
    answer:
      'Ada. Paket dilengkapi garansi penuh selama masa aktif berjalan. Jika ada kendala teknis atau akses terganggu, cukup hubungi nomor WhatsApp yang sama untuk dibantu sampai beres.',
  },
  {
    question: 'Apakah Google Flow bisa dipakai dari HP maupun laptop?',
    answer:
      'Bisa. Google Flow, Gemini Pro, NotebookLM Plus, dan Google One berjalan langsung melalui browser modern di laptop maupun HP, sedangkan Google One dan Gemini juga tersedia di aplikasi Android & iOS.',
  },
  {
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer:
      'Pembayaran bisa lewat QRIS, transfer bank (BCA, BRI, Mandiri, BNI), atau e-wallet (DANA, GoPay, OVO, ShopeePay). Detail pembayaran diberikan langsung oleh admin di WhatsApp.',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(params: {
  customerName: string;
  email: string;
  quantity: number;
  note: string;
  optionId?: AccountOption['id'];
}): string {
  const { customerName, email, quantity, note, optionId = 'own-email' } = params;
  const selectedOption =
    ACCOUNT_OPTIONS.find((opt) => opt.id === optionId) ?? ACCOUNT_OPTIONS[0];
  const total = selectedOption.price * quantity;
  const originalTotal = STORE_CONFIG.priceOriginal * quantity;

  const lines = [
    `Halo admin ${STORE_CONFIG.storeName}, saya mau order:`,
    '',
    `Paket: ${STORE_CONFIG.packageName}`,
    `Opsi Akun: ${selectedOption.label} (${formatRupiah(selectedOption.price)})`,
    `Isi: Google One 5 TB, Gemini Pro, Google Flow, Antigravity Pro, NotebookLM Plus`,
    `Jumlah: ${quantity} paket`,
    `Total Promo: ${formatRupiah(total)} (Normal ${formatRupiah(originalTotal)})`,
  ];

  if (customerName.trim()) {
    lines.push(`Nama: ${customerName.trim()}`);
  }
  if (selectedOption.needsCustomerEmail && email.trim()) {
    lines.push(`Email Google: ${email.trim()}`);
  }
  if (note.trim()) {
    lines.push(`Catatan: ${note.trim()}`);
  }

  lines.push('', 'Mohon info pembayaran dan proses aktivasinya ya.');

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
}
