import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  buildWhatsAppUrl,
  type FeaturedProject,
} from "../data/homeData";

const HOMEPAGE_CONSTRUCTION_IDS = [
  "rumah-skandinavia-ujungberung",
  "interior-ruang-keluarga",
  "m-a-house-renovasi",
] as const;

const PLANNING_PROJECTS = FEATURED_PROJECTS.filter(
  (p) => p.category === "perencanaan"
).slice(0, 3);
const CONSTRUCTION_PROJECTS = HOMEPAGE_CONSTRUCTION_IDS.map((id) =>
  FEATURED_PROJECTS.find((p) => p.id === id)
).filter((p): p is FeaturedProject => Boolean(p));

const PROJECT_ROWS = [
  {
    id: "perencanaan",
    indexLabel: "01 · Desain Perencanaan",
    subtitle: "Konsep tata ruang, visualisasi 3D eksterior & interior",
    items: PLANNING_PROJECTS,
  },
  {
    id: "pembangunan",
    indexLabel: "02 · Hasil Pembangunan",
    subtitle: "Realisasi konstruksi, renovasi fasad & serah kunci lapangan",
    items: CONSTRUCTION_PROJECTS,
  },
] as const;

export default function PortfolioShowcase() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const selectedProject: FeaturedProject | null =
    selectedIdx !== null ? FEATURED_PROJECTS[selectedIdx] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIdx !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIdx]);

  const handleClose = () => setSelectedIdx(null);

  const handlePrev = () => {
    setSelectedIdx((prev) =>
      prev === null
        ? 0
        : (prev - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    );
  };

  const handleNext = () => {
    setSelectedIdx((prev) =>
      prev === null ? 0 : (prev + 1) % FEATURED_PROJECTS.length
    );
  };

  return (
    <section
      id="portofolio"
      className="scroll-mt-20 px-5 pt-20 pb-14 sm:px-8 lg:px-10 lg:pt-24 lg:pb-16"
    >
      <div data-reveal className="mx-auto max-w-[1280px]">
        {/* Quiet Editorial Left-Right Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-rule/70 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[13px] font-medium text-teal">
              Portofolio pilihan
            </p>
            <h2 className="mt-2 text-4xl leading-[1.12] font-light tracking-[-0.035em] text-ink sm:text-[46px] lg:text-[52px] lg:leading-[58px]">
              Proyek Pilihan
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-[380px] text-[14.5px] leading-[22px] text-ink-muted lg:text-right">
              Terbagi menjadi karya Desain Perencanaan (baris atas) dan bukti
              Hasil Pembangunan di lapangan (baris bawah).
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="/portofolio"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-teal transition-colors hover:text-ink"
              >
                <span>Buka katalog lengkap</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="/kontak"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-teal"
              >
                <span>Diskusikan proyek Anda</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Two Curated Editorial Rows: Row 1 = Perencanaan, Row 2 = Pembangunan */}
        <div className="mt-10 space-y-12 lg:mt-12 lg:space-y-14">
          {PROJECT_ROWS.map((row, rowIdx) => (
            <div
              key={row.id}
              className={rowIdx > 0 ? "border-t border-hairline pt-10 lg:pt-12" : ""}
            >
              <div className="mb-6 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                <h3 className="text-[13px] font-medium tracking-[0.02em] text-teal">
                  {row.indexLabel}
                </h3>
                <p className="text-[13px] text-ink-subtle">{row.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {row.items.map((project) => {
                  const globalIdx = FEATURED_PROJECTS.findIndex(
                    (p) => p.id === project.id
                  );
                  return (
                    <article key={project.id} className="group">
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(globalIdx)}
                        className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-rule/50">
                          <img
                            src={`${project.image}?wm=10`}
                            alt={project.alt}
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                            loading="lazy"
                            decoding="async"
                            className="protected-media h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                          />

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          />

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-4 bottom-3.5 flex translate-y-1 items-center justify-between text-[11.5px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                          >
                            <span className="tabular-nums">
                              {project.area} · {project.year}
                            </span>
                            <span className="font-medium">Lihat detail →</span>
                          </div>
                        </div>

                        <div className="mt-3.5 flex items-baseline justify-between gap-4">
                          <h4 className="text-[17px] leading-snug font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-teal">
                            {project.title}
                          </h4>
                          <span className="shrink-0 text-[12px] text-ink-subtle">
                            {project.scope}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] text-ink-muted">
                          {project.location}
                        </p>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleClose();
        }}
        aria-labelledby="project-modal-title"
        className="m-auto w-[min(92vw,880px)] overflow-hidden rounded-[22px] bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-xs"
      >
        {selectedProject && (
          <div>
            <div className="relative aspect-[16/10] w-full bg-hero-deep">
              <img
                src={`${selectedProject.image}?wm=10`}
                alt={selectedProject.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="protected-media h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail proyek"
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink shadow-md backdrop-blur-md transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[12px] font-medium text-teal">
                    {selectedProject.category === "perencanaan"
                      ? "Desain Perencanaan"
                      : "Hasil Pembangunan"}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-light tracking-[-0.02em] text-ink sm:text-[28px]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Proyek sebelumnya"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Proyek berikutnya"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-b border-hairline pb-5 sm:grid-cols-4">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.1em] text-ink-subtle uppercase">
                    Lokasi
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink">
                    {selectedProject.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.1em] text-ink-subtle uppercase">
                    Luas bangunan
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink tabular-nums">
                    {selectedProject.area}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.1em] text-ink-subtle uppercase">
                    Selesai
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink tabular-nums">
                    {selectedProject.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.1em] text-ink-subtle uppercase">
                    Lingkup
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink">
                    {selectedProject.scope}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <p className="max-w-[440px] text-[14px] leading-[22px] text-ink-muted">
                  {selectedProject.description}
                </p>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <a
                    href={`/portofolio/${selectedProject.id}`}
                    className="inline-flex items-center justify-center rounded-full border border-hairline px-4.5 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink"
                  >
                    Galeri proyek →
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Halo CV RIM PROJECTS, saya tertarik berkonsultasi mengenai referensi proyek "${selectedProject.title}" (${selectedProject.location}, ${selectedProject.area}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-[13px] font-medium text-white transition-colors hover:bg-teal-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Tanya proyek serupa</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
