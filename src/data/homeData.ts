export const COMPANY_INFO = {
  name: "RIM PROJECTS",
  shortName: "RIM Projects",
  foundedYear: 2019,
  city: "Bandung",
  whatsappNumber: "6282118570531",
  phoneDisplay: "+62 821-1857-0531",
  email: "rimprojects89@gmail.com",
  addressLine1: "Jl Edelweiss Blok D2 Komplek Permata",
  addressLine2: "Biru, Cinunuk, Cibiru, Bandung 40624",
  hours: "Senin – Jumat · 08.00 – 17.00 WIB",
  googleMapsUrl: "https://maps.app.goo.gl/iff8Y87kmukRfwf67",
  instagramUrl: "https://www.instagram.com/rimprojects89_/",
  instagramHandle: "@rimprojects89_",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "BERANDA", href: "/", active: true },
  { label: "PORTOFOLIO", href: "/portofolio", active: false },
  { label: "LAYANAN", href: "/layanan", active: false },
  { label: "TENTANG", href: "/tentang", active: false },
  { label: "KONTAK", href: "/kontak", active: false },
] as const;

export interface LeaderProfile {
  id: string;
  badge: string;
  tags: string[];
  name: string;
  role: string;
  cutoutSrc: string;
  width: number;
  height: number;
  portraitPositionClass: string;
  alt: string;
}

export const LEADERS: LeaderProfile[] = [
  {
    id: "founder",
    badge: "FOUNDER",
    tags: ["#arsitektur", "#kontraktor"],
    name: "RAHMAN HAKIM",
    role: "Founder & Principal Architect",
    cutoutSrc: "/team/founder-real-cutout.png",
    width: 612,
    height: 820,
    portraitPositionClass: "inset-0 h-full w-full",
    alt: "Founder & Principal Architect CV RIM PROJECTS",
  },
  {
    id: "cofounder",
    badge: "CO-FOUNDER",
    tags: ["#konstruksi", "#manajemen_proyek"],
    name: "ANNISA INTAN KENCANA",
    role: "Co-Founder & Construction Lead",
    cutoutSrc: "/team/cofounder-real-cutout.png",
    width: 612,
    height: 820,
    portraitPositionClass: "inset-0 h-full w-full",
    alt: "Co-Founder & Construction Lead CV RIM PROJECTS",
  },
];

export const STUDIO_PRINCIPLES = [
  {
    title: "Fungsi sebelum bentuk",
    description:
      "Denah disusun dari kebiasaan keluarga Anda, baru kemudian fasadnya.",
  },
  {
    title: "Biaya yang terbuka",
    description:
      "RAB dirinci per item pekerjaan, transparan tanpa biaya tersembunyi.",
  },
  {
    title: "Satu tim, satu tanggung jawab",
    description:
      "Arsitek yang merancang ikut mengawasi sampai bangunan diserahkan.",
  },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortScope: string;
  description: string;
  chips: string[];
  previewImage: string;
  previewMetaRight: string;
  previewAlt: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "desain-perencanaan",
    index: "01",
    title: "Desain Perencanaan",
    shortScope: "Denah, pemodelan 3D eksterior, DED & RAB detail",
    description:
      "Perancangan menyeluruh dari penggalian kebutuhan ruang, denah fungsional, pemodelan 3D eksterior, gambar kerja DED, hingga perhitungan struktur & RAB detail.",
    chips: [
      "Denah & 3D Eksterior",
      "Gambar Kerja DED",
      "Struktur & MEP",
      "RAB",
    ],
    previewImage: "/services/desain-perencanaan.jpg",
    previewMetaRight: "DED · 3D · RAB Transparan",
    previewAlt: "Karya Desain Perencanaan CV RIM PROJECTS",
  },
  {
    id: "desain-interior",
    index: "02",
    title: "Desain Interior",
    shortScope: "3D interior, gambar kerja furnitur kustom & RAB detail interior",
    description:
      "Perancangan tata ruang dalam yang ergonomis dan berkarakter untuk hunian maupun komersial, lengkap dengan visualisasi 3D, gambar kerja furnitur kustom, dan RAB detail interior.",
    chips: [
      "Moodboard & Konsep Ruang",
      "Render 3D Interior",
      "Gambar Kerja Furnitur",
      "RAB Detail Interior",
    ],
    previewImage: "/services/desain-interior.jpg",
    previewMetaRight: "3D Interior · Furnitur Kustom · Material",
    previewAlt: "Karya Desain Interior CV RIM PROJECTS",
  },
  {
    id: "desain-dan-pengawasan",
    index: "03",
    title: "Desain dan Pengawasan",
    shortScope: "Dokumen DED lengkap beserta supervisi berkala lapangan",
    description:
      "Seluruh kelengkapan dokumen perencanaan dipadukan dengan kunjungan supervisi berkala arsitek ke lokasi proyek untuk memastikan mutu struktur, fasad, dan spesifikasi material presisi sesuai gambar.",
    chips: [
      "Seluruh Dokumen DED & RAB",
      "Kunjungan Supervisi Berkala",
      "Quality Control Material",
      "Koordinasi Tim Pelaksana",
    ],
    previewImage: "/services/desain-pengawasan.jpg",
    previewMetaRight: "DED Lengkap · Supervisi Berkala · QC",
    previewAlt: "Arsitek CV RIM PROJECTS melakukan supervisi berkala di lokasi proyek konstruksi",
  },
  {
    id: "desain-dan-bangun",
    index: "04",
    title: "Desain dan Bangun",
    shortScope: "Pelaksanaan terima beres hingga serah kunci & garansi 90 hari",
    description:
      "Solusi satu pintu terima beres (Design & Build) dengan tim arsitek dan pelaksana kami menangani keseluruhan proses dari perancangan, pembangunan struktur, finishing interior, utilitas MEP, hingga serah kunci.",
    chips: [
      "Perencanaan Arsitektur & RAB",
      "Pelaksanaan Konstruksi Fisik",
      "Finishing & Utilitas MEP",
      "Serah Kunci & Garansi 90 Hari",
    ],
    previewImage: "/services/desain-bangun.jpg",
    previewMetaRight: "Design & Build · Garansi 90 Hari",
    previewAlt: "Proyek Desain dan Bangun CV RIM PROJECTS",
  },
];

export const MARQUEE_ITEMS = [
  "Desain Perencanaan",
  "Desain Interior",
  "Desain & Pengawasan",
  "Desain & Bangun",
  "Visualisasi 3D",
  "Gambar Kerja DED",
  "RAB Transparan",
] as const;

export type ProjectCategory = "perencanaan" | "pembangunan";

export interface FeaturedProject {
  id: string;
  category: ProjectCategory;
  title: string;
  location: string;
  description: string;
  area: string;
  year: string;
  scope: string;
  image: string;
  alt: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "hunian-kontemporer-01",
    category: "perencanaan",
    title: "ER House",
    location: "Podomoro Park, Kota Bandung",
    description:
      "Perencanaan fasad dua lantai beratap pelana curam - aksen kisi kayu hangat, balkon kaca dengan planter menjuntai, roster depan bernomor 01, serta carport lapang dua mobil.",
    area: "128 m²",
    year: "2026",
    scope: "Desain Perencanaan",
    image: "/portfolio/perencanaan/hunian-kontemporer/cover.jpg",
    alt: "Render Desain Perencanaan Hunian Pelana Kontemporer karya CV RIM PROJECTS",
  },
  {
    id: "h-house-bsd",
    category: "perencanaan",
    title: "H House",
    location: "BSD, Jakarta",
    description:
      "Perencanaan hunian kontemporer dua lantai di BSD, Jakarta - atap pelana kisi kayu vertikal, balkon kaca tersembunyi, serta pagar beton dan kisi kayu terintegrasi.",
    area: "220 m²",
    year: "2025",
    scope: "Desain Perencanaan",
    image: "/portfolio/perencanaan/h-house/cover.jpg",
    alt: "Render Desain Perencanaan H House Kontemporer BSD karya CV RIM PROJECTS",
  },
  {
    id: "interior-kamar-tidur-utama",
    category: "perencanaan",
    title: "K House - Master Bedroom Design",
    location: "Pontianak",
    description:
      "Perancangan interior suite utama bernuansa hangat - wall panel walnut vertikal, walk-in closet kaca berbingkai gelap dengan pencahayaan internal, cove ceiling LED, serta kursi lounge baca.",
    area: "42 m²",
    year: "2025",
    scope: "Desain Interior",
    image: "/portfolio/perencanaan/interior-ruang-tidur/cover.jpg",
    alt: "Render Desain Interior Kamar Tidur Utama karya CV RIM PROJECTS",
  },
  {
    id: "fasad-minimalis-komersial",
    category: "pembangunan",
    title: "H House - Design & Build",
    location: "Baleendah, Kota Bandung",
    description:
      "Pembangunan & renovasi fasad beraksen kisi vertikal hangat, blok roster beton geometris, pintu lipat mesh abu, serta area carport terbuka.",
    area: "145 m²",
    year: "2025",
    scope: "Desain & Bangun",
    image: "/portfolio/pembangunan/fasad-minimalis/cover.jpg",
    alt: "Hasil Pembangunan Fasad Minimalis & Ruang Usaha oleh CV RIM PROJECTS",
  },
  {
    id: "rumah-skandinavia-ujungberung",
    category: "pembangunan",
    title: "R & D House - Design & Build",
    location: "Kota Bandung",
    description:
      "Hunian minimalis berpelana asimetris yang dibangun lengkap dari perencanaan DED, struktur, hingga serah kunci siap huni.",
    area: "165 m²",
    year: "2025",
    scope: "Desain & Bangun",
    image: "/portfolio/pembangunan/rumah-skandinavia/cover.jpg",
    alt: "Hasil Pembangunan Rumah Skandinavia Modern oleh CV RIM PROJECTS",
  },
  {
    id: "interior-ruang-keluarga",
    category: "pembangunan",
    title: "Try House - Design & Build",
    location: "Summarecon Bandung",
    description:
      "Pembangunan dan penataan interior hunian modern di Summarecon Bandung — area terbuka dengan void skylight, partisi roster beton, pintu kaca geser, hingga dapur terintegrasi.",
    area: "145 m²",
    year: "2026",
    scope: "Desain & Bangun",
    image: "/portfolio/pembangunan/interior-ruang-keluarga/cover.jpg",
    alt: "Hasil Pembangunan Try House - Design & Build di Summarecon Bandung oleh CV RIM PROJECTS",
  },
  {
    id: "m-a-house-renovasi",
    category: "pembangunan",
    title: "M & A House - Renovasi",
    location: "Kota Bandung",
    description:
      "Renovasi menyeluruh fasad klasik-modern, penataan ruang keluarga berpanel kisi kayu LED, dapur terintegrasi, hingga area servis beratap skylight.",
    area: "135 m²",
    year: "2026",
    scope: "Renovasi & Interior",
    image: "/portfolio/pembangunan/m-a-house-renovasi/cover.jpg",
    alt: "Hasil Renovasi M & A House di Bandung oleh CV RIM PROJECTS",
  },
  {
    id: "n-house-design-build",
    category: "pembangunan",
    title: "N House - Design & Build",
    location: "Kota Bandung",
    description:
      "Pembangunan hunian compact berkarakter hangat — gerbang lipat mesh sage, jendela bulat, atap clerestory pencahayaan alami, serta area mezzanine lantai 2.",
    area: "110 m²",
    year: "2026",
    scope: "Desain & Bangun",
    image: "/portfolio/pembangunan/n-house/cover.jpg",
    alt: "Hasil Pembangunan N House - Design & Build di Bandung oleh CV RIM PROJECTS",
  },
];

export interface StudioStat {
  id: string;
  target: number;
  suffix: string;
  formatRaw?: boolean;
  label: string;
  detail: string;
}

export const STUDIO_STATS: StudioStat[] = [
  {
    id: "founded",
    target: 2019,
    suffix: "",
    formatRaw: true,
    label: "Berdiri di Bandung",
    detail: "Melayani Seluruh Indonesia",
  },
  {
    id: "projects",
    target: 80,
    suffix: "+",
    label: "Proyek diselesaikan",
    detail: "Hunian, kafe & ruang komersial",
  },
  {
    id: "satisfaction",
    target: 98,
    suffix: "%",
    label: "Klien merekomendasikan",
    detail: "Akurasi gambar DED & anggaran",
  },
  {
    id: "warranty",
    target: 90,
    suffix: " hr",
    label: "Garansi pemeliharaan",
    detail: "Jaminan mutu pasca serah terima kunci",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "Tahap 01",
    title: "Konsultasi & Survei",
    description:
      "Diskusi kebutuhan, gaya, dan anggaran, lalu pengukuran lahan langsung (site reading).",
  },
  {
    step: "Tahap 02",
    title: "Desain 3D & RAB",
    description:
      "Konsep layout, render 3D realistis, gambar kerja DED, dan rincian RAB sebelum membangun.",
  },
  {
    step: "Tahap 03",
    title: "Konstruksi & Pengawasan",
    description:
      "Pembangunan oleh tim berpengalaman dengan laporan progres foto & biaya berkala.",
  },
  {
    step: "Tahap 04",
    title: "QC & Serah Kunci",
    description:
      "Pemeriksaan struktur, finishing & utilitas — lalu serah terima dengan garansi 90 hari.",
    highlight: true,
  },
];

export interface ClientTestimonial {
  id: string;
  quote: string;
  name: string;
  timeAgo: string;
}

export const GOOGLE_MAPS_REVIEWS_META = {
  rating: "5.0",
  totalCount: 30,
  mapsUrl:
    "https://www.google.com/maps/place/RIM+PROJECTS+%7C+Kontraktor+%26+Arsitek/@-6.9475501,107.7262038,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68ddd779dc5905:0xad71dc162f397212!8m2!3d-6.9475501!4d107.7287787!16s%2Fg%2F11y1w03wdg?entry=ttu",
} as const;

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "anggi-handayani",
    quote:
      "Puas bgt renov rumah pakai jasa ini, dari awal konsultasi sampai finishing dikerjakan dgn rapi dan tepat waktu, hasil interiornya sama kayak desainnya, pelayanannya ramah banget.",
    name: "anggi handayani",
    timeAgo: "Seminggu lalu · Google Maps",
  },
  {
    id: "ceriya-tv",
    quote:
      "Alhamdulillah bisa nemu jasa kontraktor yg MasyaAllah sabar dan amanah d setiap proses perenovasian rumah kami, chat malem2 balesnya gercep udh pasti yg bales ownernya.",
    name: "Ceriya TV",
    timeAgo: "2 minggu lalu · Google Maps",
  },
  {
    id: "reynaldi",
    quote:
      "Salah satu vendor design interior terbaik di jawa barat. Design designnya minimalist, modern, dan hasilnya memuaskan. Wajib cobain jasanya.",
    name: "Reynaldi",
    timeAgo: "6 bulan lalu · Google Maps",
  },
  {
    id: "arni-efani",
    quote:
      "Alhamdulillah puas banget dengan keramahan dan kerja samanya RIM PROJECT. Di dalam grup kami bebas tanya bahkan setelah desain selesai kami masih bisa minta solusi saat pembangunan berlangsung.",
    name: "Arni Efani",
    timeAgo: "Setahun lalu · Google Maps",
  },
  {
    id: "aris-sutrisna",
    quote:
      "Harga terjangkau, design bagus, detail, sipil pun mudah mengikuti gambar teknisnya.. silahkan yang mau design rumahnya merapat kesini.",
    name: "Aris Sutrisna",
    timeAgo: "2 tahun lalu · Google Maps",
  },
  {
    id: "yogi-marlo",
    quote:
      "Hasil denah design 3D nya sangat puas, sangat sesuai kebutuhan dan sangat terbantu dengan kondisi sekitar ketika di survei. Dan hasilnya diluar ekspektasi, langsung ok tidak perlu revisi.",
    name: "Yogi Marlo",
    timeAgo: "2 tahun lalu · Google Maps",
  },
  {
    id: "wildan-fathurrahman",
    quote:
      "DED & RAB nya selesai... tim nya gercep... ownernya sabar sekali dengan countless discussion... customer oriented sekali... jangan ragu untuk pakai jasa desain arsiteknya.",
    name: "Wildan Fathurrahman",
    timeAgo: "2 tahun lalu · Google Maps",
  },
  {
    id: "nizar-euy",
    quote:
      "Sy minta bantuan RIM project untuk mendisain rumah sampai dapat DED.... Kang Rahman sangat komunikatif dan menjelaskannya sangat enak, harga disainnya sangat terjangkau.... maju terus RIM project.",
    name: "nizar euy",
    timeAgo: "2 tahun lalu · Google Maps",
  },
  {
    id: "yugi-samudra",
    quote:
      "Renovasi rumah tipe 36/72 menjadi 2 lantai diselesaikan sesuai jadwal, biaya masuk akal, dan hasil memuaskan. Kurang dari 6 bulan sudah bisa ditempati. Hal yg paling sulit adalah mencari kontraktor yg AMANAH.",
    name: "Yugi Samudra",
    timeAgo: "3 tahun lalu · Google Maps",
  },
];
