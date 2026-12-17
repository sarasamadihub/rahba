"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export type GalleryPhoto = { src: string; width: number; height: number; alt: string };

const LARGE = "col-span-2 row-span-2";
const TALL = "row-span-2";
const WIDE = "col-span-2";

/**
 * Grid spans for any number of photos. Photos go in blocks of 6 (large, tall, tall, wide, small, small = 4 columns × 3 rows);
 * a shorter last block gets a pattern that still fills its rows, on desktop (4 columns) and phones (2 columns).
 */
const spansFor = (count: number) => {
  const tail: Record<number, string[]> = {
    0: [],
    1: ["col-span-2 md:col-span-4"],
    2: [WIDE, WIDE],
    3: [LARGE, TALL, TALL],
    4: [LARGE, TALL, TALL, "col-span-2 md:col-span-4"],
    5: [LARGE, TALL, TALL, WIDE, WIDE],
  };
  const full = Math.floor(count / 6);
  return [...Array.from({ length: full }, () => [LARGE, TALL, TALL, WIDE, "", ""]).flat(), ...tail[count % 6]];
};

/** Editorial asymmetric photo grid + accessible lightbox (Embla carousel inside a dialog). */
export function WorkshopGallery({
  photos,
  labels,
  square,
}: {
  photos: GalleryPhoto[];
  labels: { open: string; close: string; prev: string; next: string };
  /** Simple row of equal square photos instead of the asymmetric grid. */
  square?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const spans = square ? photos.map(() => "aspect-square") : spansFor(photos.length);

  return (
    <>
      <div
        className={
          square
            ? "grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4"
            : "grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]"
        }
      >
        {photos.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${labels.open}: ${p.alt}`}
            className={clsx("group relative overflow-hidden rounded-[1.4rem] bg-surface text-start", spans[i] ?? "")}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 0.7, 0.2, 1] }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={
                square
                  ? "(min-width: 640px) 420px, 100vw"
                  : (spans[i] ?? "").includes("col-span-2")
                    ? "(min-width: 768px) 620px, 100vw"
                    : "(min-width: 768px) 310px, 50vw"
              }
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12 text-[13px] font-medium text-white opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="line-clamp-2">{p.alt}</span>
              <Expand className="h-4 w-4 shrink-0" />
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && <Lightbox photos={photos} start={index} labels={labels} onClose={() => setIndex(null)} />}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  photos,
  start,
  labels,
  onClose,
}: {
  photos: GalleryPhoto[];
  start: number;
  labels: { close: string; prev: string; next: string };
  onClose: () => void;
}) {
  const rtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  const [emblaRef, embla] = useEmblaCarousel({ startIndex: start, loop: true, direction: rtl ? "rtl" : "ltr" });
  const [current, setCurrent] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setCurrent(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") (rtl ? next : prev)();
      if (e.key === "ArrowRight") (rtl ? prev : next)();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next, rtl]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={photos[current]?.alt}
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between p-4 text-white/80 sm:p-6">
        <span className="text-sm" dir="ltr">
          {current + 1} / {photos.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {photos.map((p) => (
              <div key={p.src} className="relative h-full min-w-0 flex-[0_0_100%] px-4 sm:px-20">
                <div className="relative h-full">
                  <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={prev}
          aria-label={labels.prev}
          className="absolute start-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 sm:grid"
        >
          <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label={labels.next}
          className="absolute end-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 sm:grid"
        >
          <ChevronRight className="h-6 w-6 rtl:-scale-x-100" />
        </button>
      </div>

      <p className="p-5 text-center text-sm text-white/80 sm:p-6">{photos[current]?.alt}</p>
    </motion.div>
  );
}
