import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CLIENT_TESTIMONIALS,
  GOOGLE_MAPS_REVIEWS_META,
  type ClientTestimonial,
} from "../data/homeData";

const ITEMS_PER_SLIDE = 3;

function chunkReviews(items: ClientTestimonial[], size: number) {
  const pages: ClientTestimonial[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

const SLIDE_GROUPS = chunkReviews(CLIENT_TESTIMONIALS, ITEMS_PER_SLIDE);

export default function TestimonialsCarousel() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const totalSlides = SLIDE_GROUPS.length;

  useEffect(() => {
    if (paused || totalSlides <= 1) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, totalSlides]);

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="testimoni"
      aria-roledescription="carousel"
      aria-label="Ulasan klien dari Google Maps"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="scroll-mt-20 px-5 pt-10 pb-12 sm:px-8 lg:px-10 lg:pt-12 lg:pb-16"
    >
      <div
        data-reveal
        className="mx-auto max-w-[1280px] rounded-[20px] bg-surface px-7 py-10 ring-1 ring-hairline sm:px-12 sm:py-12 lg:px-14"
      >
        {/* Minimal Editorial Header + Clickable Google Maps Badge */}
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-medium text-teal">Ulasan klien</p>
            <h2 className="mt-1.5 text-3xl leading-[1.16] font-light tracking-[-0.03em] text-ink sm:text-[36px]">
              Kata mereka tentang kami.
            </h2>
          </div>

          <a
            href={GOOGLE_MAPS_REVIEWS_META.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full bg-chip px-4 py-2 text-[12.5px] text-ink-muted transition-colors hover:bg-teal hover:text-white sm:self-end"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-teal transition-colors group-hover:bg-white"
            />
            <span className="font-medium text-ink transition-colors group-hover:text-white">
              {GOOGLE_MAPS_REVIEWS_META.rating}
            </span>
            <span>
              · {GOOGLE_MAPS_REVIEWS_META.totalCount} ulasan Google Maps
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </a>
        </div>

        {/* Auto-Sliding 3-Column Open Editorial Viewport */}
        <div className="mt-8 overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {SLIDE_GROUPS.map((group, groupIdx) => {
              const isCurrent = groupIdx === slideIdx;
              return (
                <div
                  key={groupIdx}
                  aria-hidden={!isCurrent}
                  className="grid w-full shrink-0 grid-cols-1 gap-8 md:grid-cols-3 md:gap-0"
                >
                  {group.map((item, colIdx) => (
                    <article
                      key={item.id}
                      className={`flex flex-col justify-between gap-6 ${
                        colIdx > 0
                          ? "md:border-l md:border-hairline md:pl-8 lg:pl-10"
                          : ""
                      } ${colIdx < group.length - 1 ? "md:pr-8 lg:pr-10" : ""}`}
                    >
                      <blockquote className="text-[14.5px] leading-[24px] font-light text-ink">
                        “{item.quote}”
                      </blockquote>

                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[13.5px] font-medium text-ink">
                            {item.name}
                          </p>
                          <p className="text-[12px] text-ink-subtle">
                            {item.timeAgo}
                          </p>
                        </div>
                        <span className="text-[11.5px] tracking-[0.06em] text-teal">
                          5.0 ★
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiet Slide Indicators & Prev/Next Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Pilih kelompok ulasan">
            {SLIDE_GROUPS.map((_, idx) => {
              const isActive = idx === slideIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Kelompok ulasan ${idx + 1} dari ${totalSlides}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-ink"
                      : "w-1.5 bg-rule hover:bg-ink-subtle"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ulasan sebelumnya"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Ulasan berikutnya"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
