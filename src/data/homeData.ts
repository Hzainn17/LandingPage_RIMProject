export const COMPANY_INFO = {
  name: "RIM Projects",
  shortName: "RIM Projects",
  foundedYear: 2019,
  city: "Bandung",
  whatsappNumber: "6282118570531",
  phoneDisplay: "+62 821-1857-0531",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "BERANDA", href: "#beranda", active: true },
  { label: "LAYANAN", href: "#layanan", active: false },
  { label: "PORTOFOLIO", href: "#layanan", active: false },
  { label: "TENTANG", href: "#tentang", active: false },
  { label: "KONTAK", href: "#layanan", active: false },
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
    name: "FOUNDER RIM PROJECTS",
    role: "Founder & Principal Architect",
    cutoutSrc: "/team/founder-real-cutout.png",
    width: 562,
    height: 802,
    portraitPositionClass: "-bottom-[18%] left-1/2 h-[103%]",
    alt: "Founder & Principal Architect CV RIM PROJECTS",
  },
  {
    id: "cofounder",
    badge: "CO-FOUNDER",
    tags: ["#manajemen_proyek"],
    name: "CO-FOUNDER RIM PROJECTS",
    role: "Co-Founder",
    cutoutSrc: "/team/cofounder-real-cutout.png",
    width: 503,
    height: 774,
    portraitPositionClass: "-bottom-[22%] left-1/2 h-[101%]",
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
      "RAB dirinci per item pekerjaan, tanpa mark-up material yang disembunyikan.",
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
      "RAB & Berkas PBG",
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
    previewImage: "/project-covers/interior-kafe.png",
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
