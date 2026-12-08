import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioFilter,
} from "../data/portfolioData";

type ViewMode = "galeri" | "indeks";

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("semua");
  const [viewMode, setViewMode] = useState<ViewMode>("galeri");

  const filteredItems =
    activeFilter === "semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.disciplineFilter === activeFilter);

  const getEditorialColSpan = (idx: number, total: number): string => {
    if (total !== 6) return "lg:col-span-6";
    // Asymmetric Swiss Lookbook rhythm: 7+5, 5+7, 6+6
    if (idx === 0 || idx === 3) return "lg:col-span-7";
    if (idx === 1 || idx === 2) return "lg:col-span-5";
    return "lg:col-span-6";
  };

  const getMediaAspectClass = (idx: number, total: number): string => {
    if (total === 6 && (idx === 0 || idx === 3)) {
      return "aspect-[4/3] lg:aspect-[16/10]";
    }
    if (total === 6 && (idx === 1 || idx === 2)) {
      return "aspect-[4/3] lg:aspect-[11/10]";
    }
    return "aspect-[4/3]";
  };

  return (
    <section
      id="katalog-proyek"
      className="scroll-mt-24 px-5 pt-12 pb-16 sm:px-8 lg:px-10 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Interactive Filter & View Toolbar */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 border-b border-rule/80 pb-6 lg:flex-row lg:items-center"
        >
          {/* Discipline Filter Pills */}
          <div
            role="group"
            aria-label="Filter kategori portofolio"
            className="flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-ink text-white shadow-[0_8px_20px_rgba(28,30,29,0.14)]"
                      : "bg-surface text-ink-muted ring-1 ring-hairline hover:bg-chip hover:text-ink"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      active
                        ? "bg-white/16 text-[#9AD0D4]"
                        : "bg-chip text-ink-subtle"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Editorial View Mode Switcher */}
          <div
            role="group"
            aria-label="Mode tampilan portofolio"
            className="inline-flex self-start rounded-full bg-surface p-1 ring-1 ring-hairline lg:self-auto"
          >
            <button
              type="button"
              aria-pressed={viewMode === "galeri"}
              onClick={() => setViewMode("galeri")}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                viewMode === "galeri"
                  ? "bg-ink text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Galeri Editorial</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "indeks"}
              onClick={() => setViewMode("indeks")}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                viewMode === "indeks"
                  ? "bg-ink text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <List aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Indeks Karya</span>
            </button>
          </div>
        </div>

        {/* Mode 1: Asymmetric Editorial Lookbook Grid */}
        {viewMode === "galeri" ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {filteredItems.map((project, idx) => {
              const isBuilt = project.category === "pembangunan";
              const colSpanClass = getEditorialColSpan(
                idx,
                filteredItems.length
              );
              const aspectClass = getMediaAspectClass(
                idx,
                filteredItems.length
              );

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-[22px] bg-surface p-4 shadow-[0_18px_46px_rgba(28,30,29,0.05)] ring-1 ring-hairline transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(28,30,29,0.10)] sm:p-5 ${colSpanClass}`}
                >
                  <a
                    href={`/portofolio/${project.id}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-[16px] bg-chip ${aspectClass}`}
                    >
                      <img
                        src={`${project.image}?wm=3`}
                        alt={project.alt}
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        loading="lazy"
                        decoding="async"
                        className="protected-media h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-black/15 opacity-60 transition-opacity duration-300 group-hover:opacity-85"
                      />

                      {/* Stage Distinction Badge */}
                      <span
                        className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                          isBuilt
                            ? "bg-ink/85 text-[#9AD0D4] ring-1 ring-white/15"
                            : "bg-white/92 text-ink shadow-xs"
                        }`}
                      >
                        {project.stageLabel}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-ink opacity-90 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-teal group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                          <span className="font-medium text-teal">
                            {project.scope}
                          </span>
                          <span className="text-ink-subtle tabular-nums">
                            {project.area} · {project.year}
                          </span>
                        </div>

                        <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-ink transition-colors group-hover:text-teal sm:text-[24px]">
                          {project.title}
                        </h2>

                        <p className="mt-0.5 text-[13px] font-medium text-ink-muted">
                          {project.location}
                        </p>

                        <p className="mt-2.5 text-[13.5px] leading-[21px] text-ink-muted">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[6px] bg-chip px-2.5 py-1 text-[11.5px] text-ink"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="text-[12px] font-medium text-teal">
                          Buka galeri →
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          /* Mode 2: Swiss Architectural Ledger Index */
          <div className="mt-10 overflow-hidden rounded-[22px] bg-surface shadow-[0_18px_48px_rgba(28,30,29,0.05)] ring-1 ring-hairline">
            <ul role="list" className="divide-y divide-hairline">
              {filteredItems.map((project, idx) => {
                const isBuilt = project.category === "pembangunan";
                return (
                  <li key={project.id}>
                    <a
                      href={`/portofolio/${project.id}`}
                      className="group grid w-full grid-cols-1 items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-chip/65 sm:px-7 md:grid-cols-12"
                    >
                      <div className="flex items-center gap-4 md:col-span-5">
                        <span className="w-6 shrink-0 text-[12px] font-medium text-teal tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-[8px] bg-chip">
                          <img
                            src={`${project.image}?wm=3`}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                            loading="lazy"
                            decoding="async"
                            className="protected-media h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[17px] font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-teal">
                            {project.title}
                          </p>
                          <p className="truncate text-[12.5px] text-ink-muted">
                            {project.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 md:col-span-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isBuilt
                              ? "bg-ink text-[#9AD0D4]"
                              : "bg-[#E7F2F2] text-teal"
                          }`}
                        >
                          {project.stageLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-6 text-[13px] text-ink-muted tabular-nums md:col-span-2">
                        <span>{project.area}</span>
                        <span>{project.year}</span>
                      </div>

                      <div className="flex items-center justify-end md:col-span-2">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors group-hover:text-teal">
                          <span>Buka galeri</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
