import { useState } from "react";
import { SERVICES_LIST, buildWhatsAppUrl } from "../data/homeData";

export default function ServicesMatrix() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES_LIST[activeIdx];

  const compareHref = buildWhatsAppUrl(
    "Halo CV RIM PROJECTS, saya ingin membandingkan rincian paket layanan (Desain Perencanaan, Interior, Pengawasan, atau Desain & Bangun)."
  );

  return (
    <section
      id="layanan"
      className="scroll-mt-20 px-5 pt-16 pb-24 sm:px-8 lg:px-10 lg:pt-20 lg:pb-28"
    >
      <div data-reveal className="mx-auto max-w-[1280px]">
        {/* Editorial Left-Right Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <p className="text-[13px] font-medium text-teal">Layanan kami</p>
            <h2 className="mt-2.5 text-3xl leading-[1.15] font-light tracking-[-0.033em] text-ink sm:text-[42px] lg:text-[48px] lg:leading-[54px]">
              Empat lingkup layanan,
              <br />
              satu standar presisi.
            </h2>
          </div>

          <div className="max-w-[410px]">
            <p className="text-[15px] leading-[24px] text-ink-muted">
              Pilih tahap perencanaan saja, pendampingan pengawasan berkala,
              atau serahkan keseluruhan proses hingga bangunan siap dihuni.
            </p>
            <div className="mt-4">
              <a
                href={compareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-ink pb-1.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
              >
                <span>Bandingkan rincian layanan</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Asymmetric 2-Column Split Matrix */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Live Crossfading Architectural Preview */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[468/476] w-full overflow-hidden rounded-[10px] bg-rule/50">
              {SERVICES_LIST.map((service, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <img
                    key={service.id}
                    src={service.previewImage}
                    alt={service.previewAlt}
                    loading="lazy"
                    decoding="async"
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                      isCurrent
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.04] opacity-0"
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <span className="font-medium text-ink">
                {activeService.index} / {activeService.title}
              </span>
              <span className="text-ink-subtle">
                {activeService.previewMetaRight}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive 4-Row Architectural Index */}
          <div className="flex flex-col gap-1 lg:col-span-7">
            {SERVICES_LIST.map((service, idx) => {
              const isOpen = idx === activeIdx;
              const detailWaHref = buildWhatsAppUrl(
                `Halo CV RIM PROJECTS, saya tertarik berkonsultasi mengenai layanan ${service.title}.`
              );

              if (isOpen) {
                return (
                  <article
                    key={service.id}
                    className="rounded-[12px] bg-surface px-6 py-6 shadow-[0_10px_28px_rgba(28,30,29,0.05)] transition-all duration-300 sm:px-7 sm:py-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-4.5">
                        <span className="text-[13px] font-medium text-teal">
                          {service.index}
                        </span>
                        <h3 className="text-[22px] font-normal tracking-[-0.017em] text-ink sm:text-[24px]">
                          {service.title}
                        </h3>
                      </div>

                      <a
                        href={detailWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-medium text-ink transition-colors hover:text-teal"
                      >
                        Detail layanan ↗
                      </a>
                    </div>

                    <p className="mt-4 max-w-[660px] text-[14.5px] leading-[23px] text-ink-muted">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-[6px] bg-chip px-3 py-1.5 text-[12px] text-ink"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              }

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-expanded={false}
                  className="group flex w-full cursor-pointer flex-col items-start justify-between gap-2 border-b border-rule px-5 py-6 text-left transition-colors hover:bg-white/45 sm:flex-row sm:items-center"
                >
                  <div className="flex items-baseline gap-4.5">
                    <span className="text-[13px] font-medium text-ink-subtle transition-colors group-hover:text-teal">
                      {service.index}
                    </span>
                    <span className="text-[20px] font-normal tracking-[-0.014em] text-ink sm:text-[22px]">
                      {service.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-5 pl-8 sm:pl-0">
                    <span className="text-[13.5px] text-ink-muted">
                      {service.shortScope}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-base text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
                    >
                      ↗
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
