export interface ServiceIndexItem {
  index: string;
  id: string;
  title: string;
  badge: string;
  summary: string;
}

export interface ServiceGuarantee {
  id: "konsultasi" | "profesional" | "revisi" | "schedule";
  title: string;
  detail: string;
}

export interface PlanningDeliverable {
  label: string;
  hint: string;
  included: boolean;
}

export interface PlanningPackage {
  id: string;
  name: string;
  tagline: string;
  rateLabel: string;
  minOrder: string;
  highlighted?: boolean;
  addOnInterior?: string;
  bonusBoxTitle?: string;
  bonusBoxItems?: string[];
  deliverables: PlanningDeliverable[];
  waMessage: string;
}

export interface InteriorDeliverable {
  index: string;
  title: string;
  description: string;
}

export interface DesignProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  focusTag: string;
  deliverableNote: string;
  highlight?: boolean;
}

export interface ConstructionTier {
  name: string;
  focusLabel: string;
  recommended?: boolean;
  summary: string;
}

export const SERVICE_INDEX_ITEMS: ServiceIndexItem[] = [
  {
    index: "01",
    id: "desain-perencanaan",
    title: "Desain Perencanaan",
    badge: "3 Pilihan Paket",
    summary: "Denah layout, visual 3D, lembar kerja DED hingga RAB siap bangun.",
  },
  {
    index: "02",
    id: "desain-interior",
    title: "Desain Interior",
    badge: "Paket Lengkap",
    summary: "Penataan ruang dalam, furnitur custom, 3D visual, DED & RAB interior.",
  },
  {
    index: "03",
    id: "desain-dan-pengawasan",
    title: "Desain & Pengawasan",
    badge: "Supervisi Berkala",
    summary: "Pendampingan teknis di lapangan agar pelaksanaan sesuai gambar DED.",
  },
  {
    index: "04",
    id: "desain-dan-bangun",
    title: "Desain & Bangun",
    badge: "Design & Build",
    summary: "Paket terima beres mulai perencanaan hingga serah kunci & garansi.",
  },
];

export const SERVICE_GUARANTEES: ServiceGuarantee[] = [
  {
    id: "konsultasi",
    title: "Konsultasi Gratis",
    detail: "Tanyakan langsung kebutuhan ruang, konsep & estimasi awal proyek Anda.",
  },
  {
    id: "profesional",
    title: "Ditangani Tim Profesional",
    detail: "Dikerjakan langsung oleh arsitek, desainer interior, drafter & estimator internal.",
  },
  {
    id: "revisi",
    title: "Free 3× Revisi",
    detail: "Kesempatan revisi hingga 3 kali di setiap tahapan desain sesuai kesepakatan.",
  },
  {
    id: "schedule",
    title: "Pengerjaan On Schedule",
    detail: "Linimasa pengerjaan terukur dengan serah terima dokumen yang tertib.",
  },
];

export const PLANNING_PACKAGES: PlanningPackage[] = [
  {
    id: "paket-1",
    name: "Paket 1",
    tagline: "Konsep Ruang & Visual 3D",
    rateLabel: "Tarif per m² · Pricelist via WA",
    minOrder: "Minimum order 80 m²",
    deliverables: [
      {
        label: "Denah Layout",
        hint: "Tata letak ruang, ukuran, posisi pintu, jendela & sirkulasi.",
        included: true,
      },
      {
        label: "Design 3D Visual",
        hint: "Visualisasi realistis bentuk, warna, material & suasana ruang.",
        included: true,
      },
      {
        label: "Lembar Kerja (DED)",
        hint: "Gambar kerja teknis acuan kontraktor di lapangan.",
        included: false,
      },
      {
        label: "RAB (Rancangan Anggaran Biaya)",
        hint: "Perhitungan material, volume kerja & estimasi biaya total.",
        included: false,
      },
    ],
    waMessage:
      "Halo CV RIM PROJECTS, saya ingin meminta pricelist & simulasi biaya Jasa Desain Rumah & Bangunan — Paket 1.",
  },
  {
    id: "paket-2",
    name: "Paket 2",
    tagline: "Desain Visual & Gambar Kerja Teknis",
    rateLabel: "Tarif per m² · Pricelist via WA",
    minOrder: "Minimum order 80 m²",
    addOnInterior: "Tersedia opsi Add-on Interior Design",
    deliverables: [
      {
        label: "Denah Layout",
        hint: "Tata letak ruang, ukuran, posisi pintu, jendela & sirkulasi.",
        included: true,
      },
      {
        label: "Design 3D Visual",
        hint: "Visualisasi realistis bentuk, warna, material & suasana ruang.",
        included: true,
      },
      {
        label: "Lembar Kerja (DED)",
        hint: "Gambar kerja detail ukuran, material & konstruksi untuk kontraktor.",
        included: true,
      },
      {
        label: "RAB (Rancangan Anggaran Biaya)",
        hint: "Perhitungan material, volume kerja & estimasi biaya total.",
        included: false,
      },
    ],
    waMessage:
      "Halo CV RIM PROJECTS, saya ingin meminta pricelist & simulasi biaya Jasa Desain Rumah & Bangunan — Paket 2.",
  },
  {
    id: "paket-3",
    name: "Paket 3",
    tagline: "Paket Perencanaan Lengkap Siap Bangun",
    rateLabel: "Tarif per m² · Pricelist via WA",
    minOrder: "Minimum order 80 m²",
    highlighted: true,
    addOnInterior: "Tersedia opsi Add-on Interior Design",
    bonusBoxTitle: "Free Hard Box",
    bonusBoxItems: ["Draft Printed Out", "Flashdisk", "Merchandise"],
    deliverables: [
      {
        label: "Denah Layout",
        hint: "Tata letak ruang, ukuran, posisi pintu, jendela & sirkulasi.",
        included: true,
      },
      {
        label: "Design 3D Visual",
        hint: "Visualisasi realistis bentuk, warna, material & suasana ruang.",
        included: true,
      },
      {
        label: "Lembar Kerja (DED)",
        hint: "Gambar kerja detail ukuran, material & konstruksi untuk kontraktor.",
        included: true,
      },
      {
        label: "RAB (Rancangan Anggaran Biaya)",
        hint: "Estimasi total biaya berdasarkan volume pekerjaan & harga satuan.",
        included: true,
      },
    ],
    waMessage:
      "Halo CV RIM PROJECTS, saya ingin meminta pricelist & simulasi biaya Jasa Desain Rumah & Bangunan — Paket 3 Lengkap.",
  },
];

export const INTERIOR_PACKAGE = {
  title: "Interior Design Package",
  rateLabel: "4 Dokumen Lengkap",
  minOrder: "Minimum order 30 m²",
  promo: "Discount 50% jika pembangunan by RIM PROJECTS Team",
  footnotes: [
    "*Minimum order 30 m²",
    "*Harga belum termasuk biaya survey",
  ],
  image: "/services/desain-interior.jpg",
  imageAlt: "Visualisasi desain interior ruangan karya CV RIM PROJECTS",
  waMessage:
    "Halo CV RIM PROJECTS, saya ingin meminta pricelist & berkonsultasi mengenai Interior Design Package.",
  deliverables: [
    {
      index: "01",
      title: "Denah Layout Interior",
      description:
        "Mengatur tata letak furnitur, zonasi aktivitas, serta alur sirkulasi gerak agar ruangan terasa lega dan fungsional sebelum pengerjaan dimulai.",
    },
    {
      index: "02",
      title: "Design 3D Visual Interior",
      description:
        "Menampilkan simulasi nyata kombinasi warna, tekstur material, pencahayaan, dan gaya furnitur sebelum masuk tahap produksi.",
    },
    {
      index: "03",
      title: "Lembar Kerja (DED) Interior",
      description:
        "Panduan ukuran teknis detail untuk pembuatan furnitur custom, plafon, dinding, serta titik kelistrikan bagi pengrajin dan kontraktor.",
    },
    {
      index: "04",
      title: "RAB Interior",
      description:
        "Rincian transparan volume pekerjaan, spesifikasi material finishing, serta estimasi biaya produksi interior agar tetap terkendali.",
    },
  ] satisfies InteriorDeliverable[],
};

export const CONSTRUCTION_TIERS: ConstructionTier[] = [
  {
    name: "Standard (Minimalis)",
    focusLabel: "Hunian fungsional 1–2 lantai",
    summary:
      "Struktur beton bertulang SNI 1–2 lantai, bata ringan hebel, granite 60×60 standar, baja ringan & atap metal, cat interior Vinylex/Catylac.",
  },
  {
    name: "Menengah (Premium)",
    focusLabel: "Bentang lebar & finishing variatif",
    recommended: true,
    summary:
      "Bentang struktur lebar (ceiling 3–3,5m), kombinasi batu alam/conwood, genteng keramik/UPVC, dropceiling hidden LED & sanitasi kelas menengah.",
  },
  {
    name: "Mewah (Luxury)",
    focusLabel: "Struktur custom & material premium",
    summary:
      "Struktur khusus bentang lebar (>3,5m ceiling), granit slab besar atau marmer/parket solid, atap bitumen/dak, serta sanitasi kelas atas.",
  },
];

export const DESIGN_PROCESS_STEPS: DesignProcessStep[] = [
  {
    step: "01",
    title: "Initial Consultation",
    subtitle: "Diskusi Awal & Survey",
    description:
      "Diskusi kebutuhan ruang, konsep desain, dan gambaran awal proyek (disertai survey lokasi jika diperlukan).",
    focusTag: "Gratis Konsultasi Awal",
    deliverableNote:
      "Sampaikan luas lahan/ruangan, referensi gaya, serta kebutuhan aktivitas ruang sebelum menentukan paket.",
  },
  {
    step: "02",
    title: "Design Fee Proposal",
    subtitle: "Penawaran Biaya",
    description:
      "Penyampaian proposal rincian biaya desain serta cakupan dokumen sesuai paket yang dipilih.",
    focusTag: "Rincian Paket Jelas",
    deliverableNote:
      "Anda menerima proposal resmi beserta ruang lingkup gambar (Layout, 3D, DED, hingga RAB) dan estimasi durasi kerja.",
  },
  {
    step: "03",
    title: "Agreement & Downpayment",
    subtitle: "Kesepakatan & DP",
    description:
      "Persetujuan penawaran, pembayaran uang muka (DP), dan pembentukan grup koordinasi khusus proyek.",
    focusTag: "Grup Koordinasi Khusus",
    deliverableNote:
      "Setelah DP dikonfirmasi, Anda langsung terhubung dengan tim arsitek/desainer dan admin perencanaan dalam satu grup.",
  },
  {
    step: "04",
    title: "Design Development",
    subtitle: "Proses Perancangan",
    description:
      "Pengumpulan brief dan referensi desain, lalu dilanjutkan tahap penyusunan layout, 3D, maupun dokumen teknis.",
    focusTag: "On-Schedule Studio",
    deliverableNote:
      "Tim menyusun konsep tata ruang, visualisasi 3D realistis, gambar teknis DED, dan rincian RAB sesuai paket pilihan Anda.",
  },
  {
    step: "05",
    title: "Presentation & Revision",
    subtitle: "Presentasi & Revisi",
    description:
      "Presentasi hasil desain, sesi diskusi, serta penyempurnaan dengan kuota free 3× revisi per tahapan.",
    focusTag: "Free 3× Revisi",
    deliverableNote:
      "Setiap tahapan desain dipresentasikan agar Anda mudah mengevaluasi proporsi ruang, material, maupun estetika fasad/interior.",
  },
  {
    step: "06",
    title: "Design Finalization",
    subtitle: "Persetujuan Final",
    description:
      "Finalisasi keseluruhan gambar, detail teknis, dan kelengkapan dokumen setelah mendapat persetujuan klien.",
    focusTag: "Final Approval",
    deliverableNote:
      "Seluruh dokumen teknis diperiksa kesesuaian dimensi, material, dan kelengkapannya agar siap dipakai di lapangan.",
  },
  {
    step: "07",
    title: "Final Handover",
    subtitle: "Serah Terima Dokumen",
    description:
      "Pelunasan akhir dan penyerahan seluruh dokumen desain sesuai paket (termasuk Hard Box untuk Paket 3).",
    focusTag: "Siap Bangun",
    deliverableNote:
      "Dokumen diserahkan lengkap sesuai paket (Paket 3 dilengkapi Free Hard Box berisi Draft Printed Out, Flashdisk & Merchandise) + diskon 50% biaya desain bila dibangun bersama tim kami.",
    highlight: true,
  },
];
