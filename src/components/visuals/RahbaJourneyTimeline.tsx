"use client";

import { useRef } from "react";
import clsx from "clsx";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { BriefcaseBusiness, GraduationCap, HeartHandshake, Scissors, Sun, TrendingUp } from "lucide-react";

const icons = [GraduationCap, HeartHandshake, Scissors, BriefcaseBusiness, TrendingUp, Sun];

/** Six-stage Rahba path: horizontal journey on desktop, vertical timeline on mobile. The line draws as you scroll. */
export function RahbaJourneyTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const fill = useTransform(progress, [0, 1], [0, 1]);
  const scale = reduce ? 1 : fill;

  return (
    <div ref={ref} className="relative">
      {/* ---------- desktop: horizontal ---------- */}
      <ol className="relative hidden grid-cols-6 gap-4 lg:grid">
        <span className="absolute inset-x-[8.33%] top-7 h-px bg-line" aria-hidden />
        <motion.span
          className="absolute inset-x-[8.33%] top-7 h-[2px] -translate-y-[0.5px] origin-left bg-gradient-to-r from-brand-glow via-brand to-brand-deep rtl:origin-right rtl:bg-gradient-to-l"
          style={{ scaleX: scale }}
          aria-hidden
        />
        {steps.map((s, i) => {
          const Icon = icons[i];
          const last = i === steps.length - 1;
          return (
            <motion.li
              key={s.title}
              className="relative flex flex-col items-center text-center"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 0.7, 0.2, 1] }}
            >
              <span
                className={clsx(
                  "relative grid h-14 w-14 place-items-center rounded-2xl ring-8 ring-white",
                  last ? "bg-brand text-white shadow-[var(--shadow-brand)]" : "bg-white text-brand shadow-[var(--shadow-card)] ring-offset-0",
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={1.6} />
                <span
                  className="absolute -end-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full border border-line bg-white px-1 text-[10px] font-semibold text-ink"
                  dir="ltr"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
            </motion.li>
          );
        })}
      </ol>

      {/* ---------- mobile / tablet: vertical ---------- */}
      <ol className="relative space-y-8 lg:hidden">
        <span className="absolute bottom-7 start-7 top-7 w-px bg-line" aria-hidden />
        <motion.span
          className="absolute bottom-7 start-7 top-7 w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-brand-glow via-brand to-brand-deep rtl:translate-x-[0.5px]"
          style={{ scaleY: scale }}
          aria-hidden
        />
        {steps.map((s, i) => {
          const Icon = icons[i];
          const last = i === steps.length - 1;
          return (
            <li key={s.title} className="relative flex gap-5">
              <span
                className={clsx(
                  "relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl ring-4 ring-white",
                  last ? "bg-brand text-white" : "bg-white text-brand shadow-[var(--shadow-card)]",
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div className="pt-1.5">
                <p className="text-[11px] font-semibold text-muted" dir="ltr">
                  {String(i + 1).padStart(2, "0")} / 06
                </p>
                <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
