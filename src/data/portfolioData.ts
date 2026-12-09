import { FEATURED_PROJECTS, type FeaturedProject } from "./homeData";

export type PortfolioFilter = "semua" | "perencanaan" | "interior" | "pembangunan";

export interface ProjectGalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface EnrichedPortfolioItem extends FeaturedProject {
  disciplineFilter: Exclude<PortfolioFilter, "semua">;
  stageLabel: "Konsep & Visual 3D" | "Terbangun di Lapangan";
  highlights: string[];
  aspectHint: "wide" | "tall" | "balanced";
  categoryTags: string;
  teamLabel: string;
  assetDirectory: string;
  skipCoverInGallery?: boolean;
  photoOrder?: string[];
  photoCaptions?: Record<string, string>;
  extraPhotos: ProjectGalleryPhoto[];
}

const PROJECT_EXTRAS: Record<
  string,
  Pick<
    EnrichedPortfolioItem,
    | "disciplineFilter"
    | "stageLabel"
    | "highlights"
    | "aspectHint"
    | "categoryTags"
    | "teamLabel"
    | "assetDirectory"
    | "skipCoverInGallery"
    | "photoOrder"
    | "photoCaptions"
    | "extraPhotos"
  >
> = {
  "hunian-kontemporer-01": {
    disciplineFilter: "perencanaan",
    stageLabel: "Konsep & Visual 3D",
    highlights: [
      "Fasad pelana 2 lantai",
      "Kisi kayu & roster bernomor 01",
      "Carport lapang 2 mobil",
    ],
    aspectHint: "wide",
    categoryTags: "Desain Perencanaan, Fasad 2 Lantai, Residensial",
    teamLabel: "Tim Perencana CV RIM PROJECTS",
    assetDirectory: "portfolio/perencanaan/hunian-kontemporer",
    skipCoverInGallery: true,
    photoOrder: [
      "01-fasad-utama.jpg",
      "02-carport-foyer.jpg",
      "03-taman-dalam.jpg",
      "04-ruang-keluarga.jpg",
      "05-area-tv-makan.jpg",
      "06-dapur-tangga.jpg",
      "07-kamar-tidur-utama.jpg",
    ],
    photoCaptions: {
      "01-fasad-utama.jpg": "Fasad Utama — Tampak Depan Simetris",
      "02-carport-foyer.jpg": "Area Carport 2 Mobil & Foyer Masuk",
      "03-taman-dalam.jpg": "Taman Dalam (Inner Courtyard) & Dek Kayu",
      "04-ruang-keluarga.jpg": "Ruang Keluarga, Ruang Makan & Tangga",
      "05-area-tv-makan.jpg": "Area TV Wall & Ruang Makan Terbuka",
      "06-dapur-tangga.jpg": "Dapur Terintegrasi & Kabinet Bawah Tangga",
      "07-kamar-tidur-utama.jpg": "Kamar Tidur Utama — Tampak Penuh",
    },
    extraPhotos: [],
  },
  "h-house-bsd": {
    disciplineFilter: "perencanaan",
    stageLabel: "Konsep & Visual 3D",
    highlights: [
      "Atap pelana kontemporer",
      "Balkon kaca tersembunyi",
      "Pagar beton & kisi kayu",
    ],
    aspectHint: "tall",
    categoryTags: "Desain Perencanaan, Arsitektur Kontemporer, Residensial",
    teamLabel: "Tim Perencana CV RIM PROJECTS",
    assetDirectory: "portfolio/perencanaan/h-house",
    extraPhotos: [],
  },
  "interior-kamar-tidur-utama": {
    disciplineFilter: "interior",
    stageLabel: "Konsep & Visual 3D",
    highlights: [
      "Wall panel walnut vertikal",
      "Walk-in closet kaca berbingkai",
      "Cove ceiling LED & sudut baca",
    ],
    aspectHint: "tall",
    categoryTags: "Desain Interior, Master Bedroom, Custom Furniture",
    teamLabel: "Tim Desain Interior CV RIM PROJECTS",
    assetDirectory: "portfolio/perencanaan/interior-ruang-tidur",
    extraPhotos: [],
  },
  "fasad-minimalis-komersial": {
    disciplineFilter: "pembangunan",
    stageLabel: "Terbangun di Lapangan",
    highlights: [
      "Fasad kisi vertikal hangat",
      "Blok roster beton geometris",
      "Pintu lipat mesh & area carport",
    ],
    aspectHint: "wide",
    categoryTags: "Desain & Bangun, Renovasi Fasad, Komersial & Hunian",
    teamLabel: "Tim Desain & Pelaksana CV RIM PROJECTS",
    assetDirectory: "portfolio/pembangunan/fasad-minimalis",
    photoOrder: [
      "cover.jpg",
      "01-fasad-kanopi-carport.jpg",
      "02-detail-fasad-keramik.jpg",
      "03-teras-roster-bangku.jpg",
      "04-koridor-pintu-partisi.jpg",
    ],
    photoCaptions: {
      "cover.jpg": "Fasad Utama — Kisi Vertikal, Roster & Pintu Lipat",
      "01-fasad-kanopi-carport.jpg": "Fasad Samping, Pintu Lipat Mesh & Kanopi Carport",
      "02-detail-fasad-keramik.jpg": "Detail Keramik Kotak, Lis Kayu & Jendela Nako",
      "03-teras-roster-bangku.jpg": "Area Teras Semi-Outdoor, Roster Beton & Bangku",
      "04-koridor-pintu-partisi.jpg": "Koridor Akses, Pintu Kayu & Jendela Partisi",
    },
    extraPhotos: [],
  },
  "rumah-skandinavia-ujungberung": {
    disciplineFilter: "pembangunan",
    stageLabel: "Terbangun di Lapangan",
    highlights: [
      "Pelana asimetris Skandinavia",
      "Perencanaan DED hingga struktur",
      "Serah kunci siap huni",
    ],
    aspectHint: "balanced",
    categoryTags: "Desain & Bangun, Arsitektur Skandinavia, Residensial",
    teamLabel: "Tim Desain & Pelaksana CV RIM PROJECTS",
    assetDirectory: "portfolio/pembangunan/rumah-skandinavia",
    photoOrder: [
      "cover.jpg",
      "01-ruang-keluarga.jpg",
      "02-dapur-island.jpg",
      "03-taman-kering-tangga.jpg",
      "04-detail-tangga-kaca.jpg",
      "05-area-wastafel.jpg",
    ],
    photoCaptions: {
      "cover.jpg": "Fasad Depan — Pelana Asimetris Skandinavia",
      "01-ruang-keluarga.jpg": "Ruang Keluarga — Panel Semen Ekspos & Kisi Oak",
      "02-dapur-island.jpg": "Dapur & Island Bar — Kabinet Kayu & Pintu Geser",
      "03-taman-kering-tangga.jpg": "Taman Kering Bawah Tangga & Bench Lengkung",
      "04-detail-tangga-kaca.jpg": "Detail Tangga Kayu & Railing Kaca Tempered",
      "05-area-wastafel.jpg": "Area Wastafel & Pintu Kaca Reeded",
    },
    extraPhotos: [],
  },
  "interior-ruang-keluarga": {
    disciplineFilter: "pembangunan",
    stageLabel: "Terbangun di Lapangan",
    highlights: [
      "Void skylight & bukaan maksimal",
      "Partisi roster beton & pintu kaca geser",
      "Serah kunci siap huni",
    ],
    aspectHint: "balanced",
    categoryTags: "Desain & Bangun, Arsitektur Modern, Summarecon Bandung",
    teamLabel: "Tim Desain & Pelaksana CV RIM PROJECTS",
    assetDirectory: "portfolio/pembangunan/interior-ruang-keluarga",
    photoOrder: [
      "cover.jpg",
      "01-ruang-makan-dapur.jpg",
      "02-ruang-keluarga-roster.jpg",
      "03-void-skylight.jpg",
      "04-kamar-mandi-minimalis.jpg",
      "05-koridor-samping-taman.jpg",
    ],
    photoCaptions: {
      "cover.jpg": "Fasad Depan — Try House Summarecon Bandung",
      "01-ruang-makan-dapur.jpg": "Area Ruang Makan Terbuka, Pintu Geser & Dapur",
      "02-ruang-keluarga-roster.jpg": "Ruang Keluarga, Partisi Roster & Pencahayaan Void",
      "03-void-skylight.jpg": "Detail Void & Skylight Pencahayaan Alami",
      "04-kamar-mandi-minimalis.jpg": "Kamar Mandi Minimalis — Subway Tile & Kaca",
      "05-koridor-samping-taman.jpg": "Akses Samping, Dinding Ekspos & Taman Belakang",
    },
    extraPhotos: [],
  },
  "m-a-house-renovasi": {
    disciplineFilter: "pembangunan",
    stageLabel: "Terbangun di Lapangan",
    highlights: [
      "Fasad klasik-modern & kanopi carport",
      "TV wall kisi kayu LED & dapur custom",
      "Area servis & tangga dengan skylight",
    ],
    aspectHint: "balanced",
    categoryTags: "Renovasi & Interior, Klasik Modern, Residensial",
    teamLabel: "Tim Desain & Pelaksana CV RIM PROJECTS",
    assetDirectory: "portfolio/pembangunan/m-a-house-renovasi",
    photoOrder: [
      "cover.jpg",
      "01-ruang-keluarga-tv-wall.jpg",
      "02-ruang-makan-tangga.jpg",
      "03-dapur-modern.jpg",
      "04-tangga-skylight-lt2.jpg",
      "05-service-area-laundry.jpg",
    ],
    photoCaptions: {
      "cover.jpg": "Fasad Depan — Renovasi Klasik-Modern & Kanopi Carport",
      "01-ruang-keluarga-tv-wall.jpg": "Ruang Keluarga — Panel Kisi Kayu & TV Wall LED",
      "02-ruang-makan-tangga.jpg": "Ruang Makan & Kabinet Bawah Tangga Custom",
      "03-dapur-modern.jpg": "Area Dapur — Kabinet Putih & Backlit Kayu",
      "04-tangga-skylight-lt2.jpg": "Tangga Lantai 2 & Pencahayaan Alami Skylight",
      "05-service-area-laundry.jpg": "Area Servis & Laundry Beratap Kaca Skylight",
    },
    extraPhotos: [],
  },
  "n-house-design-build": {
    disciplineFilter: "pembangunan",
    stageLabel: "Terbangun di Lapangan",
    highlights: [
      "Gerbang mesh sage & jendela bulat",
      "Atap clerestory pencahayaan alami",
      "Area mezzanine & railing custom",
    ],
    aspectHint: "balanced",
    categoryTags: "Desain & Bangun, Compact House, Mezzanine",
    teamLabel: "Tim Desain & Pelaksana CV RIM PROJECTS",
    assetDirectory: "portfolio/pembangunan/n-house",
    photoOrder: [
      "cover.jpg",
      "01-detail-gerbang-fasad.jpg",
      "02-perspektif-carport.jpg",
      "03-tangga-mezzanine-lt2.jpg",
    ],
    photoCaptions: {
      "cover.jpg": "Fasad Depan — Gerbang Mesh Sage, Jendela Bulat & Clerestory",
      "01-detail-gerbang-fasad.jpg": "Detail Gerbang Lipat Mesh, Kanopi & Teras Masuk",
      "02-perspektif-carport.jpg": "Perspektif Carport & Area Taman Depan",
      "03-tangga-mezzanine-lt2.jpg": "Tangga & Railing Mesh Mezzanine Lantai 2",
    },
    extraPhotos: [],
  },
};

export const PORTFOLIO_ITEMS: EnrichedPortfolioItem[] = FEATURED_PROJECTS.map(
  (project) => {
    const extra = PROJECT_EXTRAS[project.id];
    return {
      ...project,
      disciplineFilter:
        extra?.disciplineFilter ??
        (project.category === "perencanaan" ? "perencanaan" : "pembangunan"),
      stageLabel:
        extra?.stageLabel ??
        (project.category === "perencanaan"
          ? "Konsep & Visual 3D"
          : "Terbangun di Lapangan"),
      highlights: extra?.highlights ?? [project.scope],
      aspectHint: extra?.aspectHint ?? "balanced",
      categoryTags: extra?.categoryTags ?? project.scope,
      teamLabel: extra?.teamLabel ?? "CV RIM PROJECTS",
      assetDirectory: extra?.assetDirectory ?? "",
      skipCoverInGallery: extra?.skipCoverInGallery,
      photoOrder: extra?.photoOrder,
      photoCaptions: extra?.photoCaptions,
      extraPhotos: extra?.extraPhotos ?? [],
    };
  }
);

export const PORTFOLIO_FILTERS: {
  id: PortfolioFilter;
  label: string;
  count: number;
}[] = [
  { id: "semua", label: "Semua Karya", count: PORTFOLIO_ITEMS.length },
  {
    id: "perencanaan",
    label: "Desain Perencanaan",
    count: PORTFOLIO_ITEMS.filter((i) => i.disciplineFilter === "perencanaan")
      .length,
  },
  {
    id: "interior",
    label: "Desain Interior",
    count: PORTFOLIO_ITEMS.filter((i) => i.disciplineFilter === "interior")
      .length,
  },
  {
    id: "pembangunan",
    label: "Desain & Bangun",
    count: PORTFOLIO_ITEMS.filter((i) => i.disciplineFilter === "pembangunan")
      .length,
  },
];

export const CRAFT_PILLARS = [
  {
    index: "01",
    title: "Proporsi Tropis Kontemporer",
    caption: "Permainan pelana tegas, kisi kayu hangat, dan bukaan silang alami.",
    image: "/portfolio/perencanaan/hunian-kontemporer/cover.jpg",
    alt: "Detail fasad pelana kontemporer ER House Bandung",
  },
  {
    index: "02",
    title: "Material Custom Interior",
    caption: "Perpaduan walnut, semen ekspos, kaca tempered gelap & hidden LED.",
    image: "/portfolio/perencanaan/interior-ruang-tidur/cover.jpg",
    alt: "Detail material interior kamar tidur utama K House",
  },
  {
    index: "03",
    title: "Eksekusi Konstruksi Terukur",
    caption: "Presisi gambar DED diterjemahkan langsung tim lapangan berpengalaman.",
    image: "/portfolio/pembangunan/fasad-minimalis/cover.jpg",
    alt: "Hasil pembangunan nyata fasad minimalis H House Baleendah",
  },
] as const;
