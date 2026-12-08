import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { ProjectGalleryPhoto } from "../data/portfolioData";

interface ProjectPhotoGridProps {
  photos: ProjectGalleryPhoto[];
  projectTitle: string;
}

export default function ProjectPhotoGrid({
  photos,
  projectTitle,
}: ProjectPhotoGridProps) {
  const [zoomIdx, setZoomIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activePhoto = zoomIdx !== null ? photos[zoomIdx] : null;
  const isSinglePhoto = photos.length === 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activePhoto]);

  // Safari fallback for declarative closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) setZoomIdx(null);
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleStep = (delta: -1 | 1) => {
    if (photos.length <= 1) return;
    setZoomIdx((prev) =>
      prev === null ? 0 : (prev + delta + photos.length) % photos.length
    );
  };

  const indexedPhotos = photos.map((photo, idx) => ({ photo, idx }));
  const hasOddLeadBanner =
    indexedPhotos.length > 1 && indexedPhotos.length % 2 === 1;
  const leadPhoto = hasOddLeadBanner ? indexedPhotos[0] : null;
  const gridEntries = hasOddLeadBanner ? indexedPhotos.slice(1) : indexedPhotos;
  const leftColumnPhotos = gridEntries.filter((_, pos) => pos % 2 === 0);
  const rightColumnPhotos = gridEntries.filter((_, pos) => pos % 2 === 1);

  const renderPhotoCard = (
    {
      photo,
      idx,
    }: {
      photo: ProjectGalleryPhoto;
      idx: number;
    },
    isHeroBanner = false
  ) => (
    <figure key={`${photo.src}-${idx}`} className="group">
      <button
        type="button"
        onClick={() => setZoomIdx(idx)}
        aria-label={`Perbesar gambar ${idx + 1}: ${photo.alt}`}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] bg-chip text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          loading={idx < 2 ? "eager" : "lazy"}
          decoding="async"
          className={`protected-media block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.018] ${
            isSinglePhoto || isHeroBanner ? "h-auto max-h-[720px]" : "h-auto"
          }`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/75 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" />
        </span>
      </button>

      {photo.caption && (
        <figcaption className="mt-2.5 text-[12.5px] leading-[18px] text-ink-muted">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );

  return (
    <div>
      {/* 2-Column Staggered Masonry Preserving Native Portrait & Landscape Ratios */}
      {isSinglePhoto ? (
        <div>{renderPhotoCard(indexedPhotos[0])}</div>
      ) : (
        <div className="space-y-6">
          {leadPhoto && <div>{renderPhotoCard(leadPhoto, true)}</div>}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
            <div className="flex flex-col gap-6">
              {leftColumnPhotos.map((entry) => renderPhotoCard(entry))}
            </div>
            <div className="flex flex-col gap-6">
              {rightColumnPhotos.map((entry) => renderPhotoCard(entry))}
            </div>
          </div>
        </div>
      )}

      <p className="mt-8 border-t border-hairline pt-4 text-[12px] text-ink-subtle">
        © Hak Cipta Desain &amp; Visualisasi CV RIM PROJECTS — Seluruh materi
        gambar dilindungi hak cipta dan tidak diperkenankan digunakan ulang
        tanpa izin tertulis.
      </p>

      {/* Native Fullscreen Photo Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as object)}
        onClose={() => setZoomIdx(null)}
        onCancel={() => setZoomIdx(null)}
        aria-labelledby="photo-lightbox-title"
        className="m-auto max-h-[94dvh] w-[min(95vw,1180px)] overflow-y-auto rounded-[20px] bg-[#161918] p-0 text-white shadow-2xl backdrop:bg-ink/85 backdrop:backdrop-blur-xs"
      >
        {activePhoto && (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3.5">
              <div className="min-w-0">
                <h1
                  id="photo-lightbox-title"
                  className="truncate text-[14px] font-medium text-white"
                >
                  {projectTitle}
                  {activePhoto.caption ? ` — ${activePhoto.caption}` : ""}
                </h1>
                <p className="text-[11.5px] text-white/60 tabular-nums">
                  Foto {String((zoomIdx ?? 0) + 1).padStart(2, "0")} dari{" "}
                  {String(photos.length).padStart(2, "0")}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Foto sebelumnya"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
                    >
                      <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Foto berikutnya"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
                    >
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setZoomIdx(null)}
                  aria-label="Tutup tampilan foto"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex max-h-[82dvh] items-center justify-center bg-[#0F1211] p-3 sm:p-5">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="protected-media max-h-[76dvh] w-auto max-w-full rounded-[10px] object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
