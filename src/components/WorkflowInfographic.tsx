import { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { WORKFLOW_STEPS, buildWhatsAppUrl } from "../data/homeData";
import { DESIGN_PROCESS_STEPS } from "../data/servicesData";

type TabId = "desain" | "bangun";

interface InspectorStepItem {
  key: string;
  label: string;
  badgeText: string;
}

interface StageInspectorProps {
  stepCounter: string;
  focusTag: string;
  title: string;
  description: string;
  steps: InspectorStepItem[];
  activeIdx: number;
  onSelect: (idx: number) => void;
  finalCtaLabel: string;
  finalCtaHref: string;
  groupAriaLabel: string;
}

const BUILD_FOCUS_NOTES = [
  {
    focusTag: "Gratis Konsultasi & Survei",
    deliverableNote:
      "Diskusikan rencana ruang, gaya arsitektur, serta kondisi eksisting lahan agar tim dapat menyusun arahan awal yang realistis.",
  },
  {
    focusTag: "Visualisasi 3D & DED + RAB",
    deliverableNote:
      "Dokumen teknis lengkap disertai rincian anggaran terbuka per item, sekaligus memperoleh potongan biaya desain 50% bila lanjut bangun bersama kami.",
  },
  {
    focusTag: "Kontrol Mutu & Progres",
    deliverableNote:
      "Eksekusi konstruksi diawasi langsung tim internal dengan laporan foto dan progres berkala yang transparan di grup proyek.",
  },
  {
    focusTag: "Garansi Pemeliharaan 90 Hari",
    deliverableNote:
      "Serah terima kunci dilakukan setelah pemeriksaan kualitas struktur, utilitas, dan detail finishing — lengkap dengan masa garansi 90 hari.",
  },
];

function HorizontalArrow({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 -right-8 hidden w-8 -translate-y-1/2 items-center justify-center transition-colors duration-300 lg:flex ${
        active ? "text-teal" : "text-[#8E989A]"
      }`}
    >
      <svg viewBox="0 0 32 14" className="h-3.5 w-8" fill="none">
        <line
          x1="3"
          y1="7"
          x2="23.5"
          y2="7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M21 2.75L27.5 7L21 11.25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function VerticalMobileArrow({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex justify-center py-1.5 transition-colors duration-300 sm:hidden ${
        active ? "text-teal" : "text-[#8E989A]"
      }`}
    >
      <svg viewBox="0 0 16 24" className="h-6 w-4" fill="none">
        <line
          x1="8"
          y1="2"
          x2="8"
          y2="18.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M3.5 15.5L8 21.5L12.5 15.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function StageInspectorBar({
  stepCounter,
  focusTag,
  title,
  description,
  steps,
  activeIdx,
  onSelect,
  finalCtaLabel,
  finalCtaHref,
  groupAriaLabel,
}: StageInspectorProps) {
  const isFirst = activeIdx === 0;
  const isLast = activeIdx === steps.length - 1;

  return (
    <div className="mt-6 rounded-[20px] bg-surface p-6 shadow-[0_14px_38px_rgba(28,30,29,0.05)] ring-1 ring-hairline sm:p-7">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-[700px]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#E7F0F0] px-3 py-1 text-[11.5px] font-medium text-teal tabular-nums">
              {stepCounter}
            </span>
            <span className="rounded-full bg-chip px-3 py-1 text-[11.5px] font-medium text-ink-muted">
              {focusTag}
            </span>
          </div>

          <h3 className="mt-3 text-[20px] font-normal tracking-[-0.015em] text-ink">
            {title}
          </h3>
          <p className="mt-1.5 text-[14px] leading-[22px] text-ink-muted">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label={groupAriaLabel}>
            {steps.map((s, idx) => (
              <button
                key={s.key}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={s.label}
                aria-current={idx === activeIdx ? "step" : undefined}
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[11.5px] font-medium tabular-nums transition-colors ${
                  idx === activeIdx
                    ? "bg-ink text-white"
                    : idx < activeIdx
                      ? "bg-[#E7F0F0] text-teal hover:bg-teal hover:text-white"
                      : "bg-chip text-ink-muted hover:bg-hairline"
                }`}
              >
                {s.badgeText}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-disabled={isFirst}
              onClick={() => {
                if (!isFirst) onSelect(activeIdx - 1);
              }}
              aria-label="Tahap sebelumnya"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 transition-colors ${
                isFirst
                  ? "cursor-not-allowed text-ink-subtle/45 ring-hairline"
                  : "cursor-pointer text-ink ring-rule hover:bg-chip hover:ring-ink"
              }`}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>

            {!isLast ? (
              <button
                type="button"
                onClick={() => onSelect(activeIdx + 1)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-teal"
              >
                <span>Tahap berikutnya</span>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : (
              <a
                href={finalCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-teal px-4 text-[13px] font-medium text-white transition-colors hover:bg-teal-dark"
              >
                <span>{finalCtaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkflowInfographic() {
  const [activeTab, setActiveTab] = useState<TabId>("desain");
  const [activeDesignIdx, setActiveDesignIdx] = useState(0);
  const [activeBuildIdx, setActiveBuildIdx] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const tabDesainRef = useRef<HTMLButtonElement>(null);
  const tabBangunRef = useRef<HTMLButtonElement>(null);

  const startConsultWaHref = buildWhatsAppUrl(
    "Halo CV RIM PROJECTS, saya ingin menjadwalkan Initial Consultation gratis untuk rencana proyek saya."
  );

  // Sync hidden="until-found" find-in-page matches back to active React tab
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const handleBeforeMatch = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const panel = target?.closest<HTMLElement>('[role="tabpanel"]');
      if (!panel) return;
      if (panel.id === "panel-proses-desain") {
        setActiveTab("desain");
      } else if (panel.id === "panel-proses-bangun") {
        setActiveTab("bangun");
      }
    };

    root.addEventListener("beforematch", handleBeforeMatch);
    return () => root.removeEventListener("beforematch", handleBeforeMatch);
  }, []);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    current: TabId
  ) => {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      const next: TabId =
        event.key === "Home"
          ? "desain"
          : event.key === "End"
            ? "bangun"
            : current === "desain"
              ? "bangun"
              : "desain";
      setActiveTab(next);
      const nextEl = next === "desain" ? tabDesainRef.current : tabBangunRef.current;
      nextEl?.focus();
      nextEl?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const designRow1 = DESIGN_PROCESS_STEPS.slice(0, 4);
  const designRow2 = DESIGN_PROCESS_STEPS.slice(4, 7);
  const currentDesignStep = DESIGN_PROCESS_STEPS[activeDesignIdx];

  const currentBuildStep = WORKFLOW_STEPS[activeBuildIdx];
  const currentBuildNote = BUILD_FOCUS_NOTES[activeBuildIdx];

  const renderDesignNode = (
    item: (typeof DESIGN_PROCESS_STEPS)[number],
    idx: number,
    arrowLit: boolean
  ) => {
    const isActive = idx === activeDesignIdx;
    const isPassed = idx < activeDesignIdx;

    return (
      <div key={item.step} className="relative flex flex-col">
        <button
          type="button"
          onClick={() => setActiveDesignIdx(idx)}
          aria-current={isActive ? "step" : undefined}
          className={`group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-[20px] p-6 text-left transition-colors duration-300 ${
            isActive
              ? "bg-ink text-white shadow-[0_20px_44px_rgba(28,30,29,0.16)] ring-2 ring-ink"
              : isPassed
                ? "bg-surface text-ink ring-1 ring-teal/45 hover:ring-teal"
                : "bg-surface text-ink ring-1 ring-hairline hover:ring-teal/45 hover:shadow-[0_14px_32px_rgba(28,30,29,0.06)]"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium tabular-nums transition-colors ${
                  isActive
                    ? "bg-[#9AD0D4]/20 text-[#9AD0D4] ring-1 ring-[#9AD0D4]/45"
                    : isPassed
                      ? "bg-[#E7F0F0] text-teal"
                      : "bg-chip text-teal group-hover:bg-[#E7F0F0]"
                }`}
              >
                {isPassed ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  item.step
                )}
              </span>

              <span
                className={`text-[11px] font-medium tracking-[0.06em] uppercase ${
                  isActive ? "text-[#9AD0D4]" : isPassed ? "text-teal" : "text-ink-subtle"
                }`}
              >
                {item.subtitle}
              </span>
            </div>

            <h3
              className={`mt-5 text-[18px] leading-snug font-normal tracking-[-0.015em] ${
                isActive ? "text-white" : "text-ink"
              }`}
            >
              {item.title}
            </h3>

            <p
              className={`mt-2 text-[13.5px] leading-[21px] ${
                isActive ? "text-white/80" : "text-ink-muted"
              }`}
            >
              {item.description}
            </p>
          </div>

          <div
            className={`mt-4 flex items-center justify-between border-t pt-3 text-[11.5px] ${
              isActive
                ? "border-white/15 text-[#9AD0D4]"
                : isPassed
                  ? "border-hairline text-teal"
                  : "border-hairline text-ink-subtle"
            }`}
          >
            <span className="font-medium">{item.focusTag}</span>
            {idx < DESIGN_PROCESS_STEPS.length - 1 && (
              <span aria-hidden="true" className="text-[11px] font-medium lg:hidden">
                Tahap {item.step} → {DESIGN_PROCESS_STEPS[idx + 1].step}
              </span>
            )}
          </div>
        </button>

        {idx !== 3 && <HorizontalArrow active={arrowLit} />}
        {idx < DESIGN_PROCESS_STEPS.length - 1 && (
          <VerticalMobileArrow active={activeDesignIdx >= idx + 1} />
        )}
      </div>
    );
  };

  return (
    <div ref={containerRef} className="mx-auto max-w-[1280px]">
      {/* Header + Accessible Tablist */}
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[580px]">
          <p className="text-[13px] font-medium text-teal">Alur kerja sama</p>
          <h2 className="mt-2.5 text-3xl leading-[1.15] font-light tracking-[-0.034em] text-ink sm:text-[44px] lg:text-[50px] lg:leading-[56px]">
            Proses jelas dari diskusi
            <br />
            hingga serah dokumen.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Pilihan alur tahapan kerja"
          className="flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-rule"
        >
          <button
            ref={tabDesainRef}
            type="button"
            role="tab"
            id="tab-proses-desain"
            aria-selected={activeTab === "desain"}
            tabIndex={activeTab === "desain" ? 0 : -1}
            onClick={() => setActiveTab("desain")}
            onKeyDown={(e) => handleTabKeyDown(e, "desain")}
            className="workflow-tab relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center pb-3 text-[14px] font-medium whitespace-nowrap text-ink-muted transition-colors hover:text-ink aria-selected:text-teal after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-transparent aria-selected:after:border-teal"
          >
            Proses Jasa Desain (7 Tahap)
          </button>

          <button
            ref={tabBangunRef}
            type="button"
            role="tab"
            id="tab-proses-bangun"
            aria-selected={activeTab === "bangun"}
            tabIndex={activeTab === "bangun" ? 0 : -1}
            onClick={() => setActiveTab("bangun")}
            onKeyDown={(e) => handleTabKeyDown(e, "bangun")}
            className="workflow-tab relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center pb-3 text-[14px] font-medium whitespace-nowrap text-ink-muted transition-colors hover:text-ink aria-selected:text-teal after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-transparent aria-selected:after:border-teal"
          >
            Desain &amp; Bangun (4 Tahap)
          </button>
        </div>
      </div>

      {/* Panel 1 — 7-Step Connected Serpentine Infographic */}
      <div
        role="tabpanel"
        id="panel-proses-desain"
        aria-labelledby="tab-proses-desain"
        tabIndex={activeTab === "desain" ? 0 : undefined}
        {...(activeTab !== "desain" ? ({ hidden: "until-found" } as object) : {})}
      >
        <div className="mt-10">
          {/* Row 1: Steps 01 -> 02 -> 03 -> 04 */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-x-8">
            {designRow1.map((item, idx) =>
              renderDesignNode(item, idx, activeDesignIdx >= idx + 1)
            )}
          </div>

          {/* Desktop Serpentine Row-Turn Connector Arrow (Step 04 -> Step 05) */}
          <div className="relative hidden h-12 lg:block" aria-hidden="true">
            <div
              className={`absolute inset-y-0 transition-colors duration-300 ${
                activeDesignIdx >= 4 ? "text-teal" : "text-[#8E989A]"
              }`}
              style={{
                left: "calc(12.5% - 12px)",
                right: "calc(12.5% - 12px)",
              }}
            >
              <span className="absolute top-[3px] right-0 h-[21px] w-[2px] translate-x-1/2 bg-current" />
              <span className="absolute inset-x-0 top-6 h-[2px] -translate-y-1/2 bg-current" />
              <span className="absolute top-6 left-1/2 inline-flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas ring-1 ring-current/45">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                  <path
                    d="M10.5 3.5L5.5 8L10.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="absolute bottom-[5px] left-0 h-[19px] w-[2px] -translate-x-1/2 bg-current" />
              <svg
                viewBox="0 0 14 10"
                className="absolute bottom-[3px] left-0 h-2.5 w-3.5 -translate-x-1/2"
                fill="currentColor"
              >
                <path d="M7 10L0.5 0.5H13.5L7 10Z" />
              </svg>
            </div>
          </div>

          {/* Row 2: Steps 05 -> 06 -> 07 -> Start Consultation */}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:mt-0 lg:grid-cols-4 lg:gap-x-8">
            {designRow2.map((item, localIdx) => {
              const realIdx = localIdx + 4;
              const arrowLit =
                realIdx === DESIGN_PROCESS_STEPS.length - 1
                  ? activeDesignIdx === realIdx
                  : activeDesignIdx >= realIdx + 1;
              return renderDesignNode(item, realIdx, arrowLit);
            })}

            <div className="relative flex flex-col">
              <a
                href={startConsultWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-[20px] border border-dashed border-teal/45 bg-chip/65 p-6 transition-colors hover:border-teal hover:bg-surface"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-[0.1em] text-teal uppercase">
                    Mulai sekarang
                  </p>
                  <h3 className="mt-5 text-[18px] leading-snug font-normal text-ink">
                    Jadwalkan Initial Consultation Gratis
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[21px] text-ink-muted">
                    Siap mulai dari Tahap 01? Diskusikan rencana lahan, fungsi
                    ruang, dan jadwal proyek Anda bersama kami.
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal">
                  <span>Tanya langsung via WA</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>

          <StageInspectorBar
            stepCounter={`Tahap ${currentDesignStep.step} dari 07`}
            focusTag={currentDesignStep.focusTag}
            title={`${currentDesignStep.title} — ${currentDesignStep.subtitle}`}
            description={currentDesignStep.deliverableNote}
            steps={DESIGN_PROCESS_STEPS.map((s) => ({
              key: s.step,
              label: `Lihat Tahap ${s.step}: ${s.title}`,
              badgeText: s.step,
            }))}
            activeIdx={activeDesignIdx}
            onSelect={setActiveDesignIdx}
            finalCtaLabel="Mulai proyek"
            finalCtaHref={startConsultWaHref}
            groupAriaLabel="Pilih nomor tahap desain"
          />
        </div>
      </div>

      {/* Panel 2 — 4-Step Connected Horizontal Infographic */}
      <div
        role="tabpanel"
        id="panel-proses-bangun"
        aria-labelledby="tab-proses-bangun"
        tabIndex={activeTab === "bangun" ? 0 : undefined}
        {...(activeTab !== "bangun" ? ({ hidden: "until-found" } as object) : {})}
      >
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-x-8">
            {WORKFLOW_STEPS.map((item, idx) => {
              const isActive = idx === activeBuildIdx;
              const isPassed = idx < activeBuildIdx;
              const arrowLit = activeBuildIdx >= idx + 1;

              return (
                <div key={item.step} className="relative flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveBuildIdx(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-[20px] p-6 text-left transition-colors duration-300 sm:p-7 ${
                      isActive
                        ? "bg-ink text-white shadow-[0_20px_44px_rgba(28,30,29,0.16)] ring-2 ring-ink"
                        : isPassed
                          ? "bg-surface text-ink ring-1 ring-teal/45 hover:ring-teal"
                          : "bg-surface text-ink ring-1 ring-hairline hover:ring-teal/45 hover:shadow-[0_14px_32px_rgba(28,30,29,0.06)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium tabular-nums transition-colors ${
                            isActive
                              ? "bg-[#9AD0D4]/20 text-[#9AD0D4] ring-1 ring-[#9AD0D4]/45"
                              : isPassed
                                ? "bg-[#E7F0F0] text-teal"
                                : "bg-chip text-teal group-hover:bg-[#E7F0F0]"
                          }`}
                        >
                          {isPassed ? (
                            <Check aria-hidden="true" className="h-4 w-4" />
                          ) : (
                            String(idx + 1).padStart(2, "0")
                          )}
                        </span>

                        <span
                          className={`text-[11px] font-medium tracking-[0.12em] uppercase ${
                            isActive
                              ? "text-[#9AD0D4]"
                              : isPassed
                                ? "text-teal"
                                : "text-ink-subtle"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      <h3
                        className={`mt-7 text-[20px] leading-snug font-normal tracking-[-0.015em] ${
                          isActive ? "text-white" : "text-ink"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-[14px] leading-[22px] ${
                          isActive ? "text-white/80" : "text-ink-muted"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div
                      className={`mt-5 flex items-center justify-between border-t pt-3 text-[11.5px] ${
                        isActive
                          ? "border-white/15 text-[#9AD0D4]"
                          : isPassed
                            ? "border-hairline text-teal"
                            : "border-hairline text-ink-subtle"
                      }`}
                    >
                      <span className="font-medium">
                        {BUILD_FOCUS_NOTES[idx].focusTag}
                      </span>
                      {idx < WORKFLOW_STEPS.length - 1 && (
                        <span aria-hidden="true" className="font-medium lg:hidden">
                          0{idx + 1} → 0{idx + 2}
                        </span>
                      )}
                    </div>
                  </button>

                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <>
                      <HorizontalArrow active={arrowLit} />
                      <VerticalMobileArrow active={arrowLit} />
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <StageInspectorBar
            stepCounter={`Tahap 0${activeBuildIdx + 1} dari 04`}
            focusTag={currentBuildNote.focusTag}
            title={currentBuildStep.title}
            description={currentBuildNote.deliverableNote}
            steps={WORKFLOW_STEPS.map((s, idx) => ({
              key: s.step,
              label: `Lihat ${s.step}: ${s.title}`,
              badgeText: `0${idx + 1}`,
            }))}
            activeIdx={activeBuildIdx}
            onSelect={setActiveBuildIdx}
            finalCtaLabel="Jadwalkan survei"
            finalCtaHref={startConsultWaHref}
            groupAriaLabel="Pilih nomor tahap bangun"
          />
        </div>
      </div>
    </div>
  );
}
