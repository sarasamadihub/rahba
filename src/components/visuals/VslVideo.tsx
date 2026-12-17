"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Play } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

/**
 * Hero video (VSL). Shows a real workshop photo as poster; the video loads only on click
 * (YouTube via youtube-nocookie, or a local MP4). Source is set in `site.vsl` (src/lib/site.ts).
 */
export function VslVideo({ lang, className }: { lang: Locale; className?: string }) {
  const { youtubeId, mp4, vertical, autoplay } = site.vsl;
  const hasVideo = Boolean(youtubeId || mp4);
  // The poster always paints first. With autoplay, the (heavy) player is only mounted once the page has finished
  // loading and the browser is idle, so it never slows down the first view; on slow or data-saver connections it
  // waits for a click instead. A click always starts the video with sound.
  const [playing, setPlaying] = useState(false);
  const [auto, setAuto] = useState(false);
  const muted = auto;

  useEffect(() => {
    if (!autoplay || !hasVideo) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$|^3g$/.test(conn?.effectiveType ?? "")) return;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      const go = () => {
        setAuto(true);
        setPlaying(true);
      };
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(go, { timeout: 3000 });
      else timer = setTimeout(go, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, [autoplay, hasVideo]);
  const poster = photos.cuttingTable;
  const t =
    lang === "ar"
      ? { title: "تعرّفي على مركز رحبة", play: "تشغيل الفيديو", soon: "الفيديو قريباً" }
      : { title: "Discover Rahba Center", play: "Play video", soon: "Video coming soon" };

  return (
    <div
      className={clsx(
        "relative rounded-[1.6rem] border border-white/80 bg-white/70 p-1.5 shadow-[0_30px_70px_-30px_rgb(60_40_25/0.45)] backdrop-blur",
        className,
      )}
    >
      <div className={clsx("relative overflow-hidden rounded-[1.25rem] bg-ink", vertical ? "aspect-[9/16]" : "aspect-video")}>
        {playing && youtubeId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1${
              auto ? `&mute=1&loop=1&playlist=${youtubeId}` : ""
            }`}
            title={t.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : playing && mp4 ? (
          <video className="absolute inset-0 h-full w-full bg-black object-contain" src={mp4} poster={poster.src} controls autoPlay muted={muted} loop={auto} playsInline />
        ) : (
          <button
            type="button"
            onClick={() => hasVideo && setPlaying(true)}
            disabled={!hasVideo}
            aria-label={hasVideo ? `${t.play}: ${t.title}` : t.soon}
            className="group absolute inset-0 block h-full w-full text-start disabled:cursor-default"
          >
            <Image
              src={poster.src}
              alt={poster.alt[lang]}
              fill
              priority
              sizes={vertical ? "(min-width: 1024px) 250px, 60vw" : "(min-width: 768px) 680px, 92vw"}
              className="object-cover object-[50%_30%] transition duration-700 group-enabled:group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10" aria-hidden />

            {/* play button */}
            <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
              {hasVideo && <span className="absolute h-24 w-24 animate-ping rounded-full bg-white/25 [animation-duration:2.4s]" aria-hidden />}
              <span className="relative grid h-[72px] w-[72px] place-items-center rounded-full bg-white/95 text-brand shadow-[0_12px_30px_-8px_rgb(0_0_0/0.45)] ring-8 ring-white/25 transition duration-300 group-enabled:group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="h-7 w-7 translate-x-0.5 fill-current sm:h-8 sm:w-8" />
              </span>
            </span>

            {/* caption */}
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 sm:p-5">
              <span className="text-[14px] font-semibold text-white sm:text-base">{t.title}</span>
              {!hasVideo && (
                <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">{t.soon}</span>
              )}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
