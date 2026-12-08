import { useEffect, useRef, useState } from "react";
import { STUDIO_STATS } from "../data/homeData";

export default function StatsBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const [counts, setCounts] = useState<number[]>(() =>
    STUDIO_STATS.map((s) => s.target)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const startCountUp = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const duration = 1400;
      const start = performance.now();
      setCounts(STUDIO_STATS.map(() => 0));

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(STUDIO_STATS.map((s) => Math.round(s.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCounts(STUDIO_STATS.map((s) => s.target));
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    const isAlreadyInView =
      rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (isAlreadyInView) {
      startCountUp();
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    setCounts(STUDIO_STATS.map(() => 0));

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          startCountUp();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Rekam jejak studio"
      className="px-5 py-4 sm:px-8 lg:px-10"
    >
      <div
        data-reveal
        className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[22px] bg-[#1C2A2E] text-white shadow-[0_20px_50px_rgba(28,30,29,0.10)]"
      >
        {/* Subtle Monochrome DED Blueprint Texture (Option 3) */}
        <img
          src="/services/ded-texture-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(28,42,46,0.88) 0%, rgba(28,42,46,0.68) 54%, rgba(40,82,97,0.78) 100%)",
          }}
        />

        <div className="relative z-10 px-7 py-10 sm:px-12 sm:py-12 lg:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-7 lg:flex-row lg:items-end">
            <h2 className="max-w-[420px] text-3xl leading-[1.16] font-light tracking-[-0.03em] sm:text-[36px] lg:text-[40px] lg:leading-[46px]">
              Angka yang tumbuh bersama klien kami.
            </h2>
            <p className="max-w-[340px] text-[13.5px] leading-[21px] text-white/68">
              Rekam jejak pengerjaan hunian, kafe, hingga ruang usaha sejak 2019.
            </p>
          </div>

          {/* 4-Column Architectural Metric Grid with Swiss Hairlines */}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-0">
            {STUDIO_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`${
                  idx > 0 ? "lg:border-l lg:border-white/12 lg:pl-8" : ""
                } ${idx < 3 ? "lg:pr-8" : ""}`}
              >
                <dd className="text-4xl font-light tracking-[-0.03em] text-white tabular-nums sm:text-5xl lg:text-[54px] lg:leading-none">
                  {counts[idx]}
                  {stat.suffix}
                </dd>
                <dt className="mt-3 text-[13.5px] font-normal text-white/80">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
