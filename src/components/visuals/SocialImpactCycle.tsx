"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, HandCoins, HeartHandshake, Shirt, ShoppingBag, UsersRound } from "lucide-react";

const icons = [GraduationCap, UsersRound, Shirt, ShoppingBag, HandCoins, HeartHandshake];

const R = 200; // ring radius in the 520×520 viewBox
const C = 260;
const point = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const arc = (from: number, to: number) => {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

/** Circular six-stage impact cycle with the Rahba mark at its centre; a vertical list on small screens. */
export function SocialImpactCycle({ steps, title }: { steps: string[]; title: string }) {
  const reduce = useReducedMotion();
  const angles = steps.map((_, i) => -90 + i * (360 / steps.length));

  return (
    <figure aria-label={title}>
      {/* ---------- circular (≥ md) ---------- */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[520px] md:block">
        <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <marker id="impact-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1 1l6 4-6 4" fill="none" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" />
            </marker>
            <radialGradient id="impact-glow">
              <stop offset="0" stopColor="#e9b98b" stopOpacity=".45" />
              <stop offset="1" stopColor="#e9b98b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={C} cy={C} r="150" fill="url(#impact-glow)" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-line)" strokeDasharray="2 6" />
          <circle cx={C} cy={C} r="118" fill="none" stroke="var(--color-line)" />
          {angles.map((a, i) => (
            <motion.path
              key={a}
              d={arc(a + 13, angles[(i + 1) % angles.length] + (i === angles.length - 1 ? 360 : 0) - 13)}
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth="1.5"
              strokeLinecap="round"
              markerEnd="url(#impact-arrow)"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.22, ease: "easeInOut" }}
            />
          ))}
        </svg>

        {/* centre */}
        <div className="absolute left-1/2 top-1/2 grid h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[var(--shadow-float)] ring-1 ring-line">
          <div className="text-center">
            <Image src="/brand/rahba-mark.png" alt="" width={264} height={316} className="mx-auto h-12 w-auto" />
            <p className="mt-2 px-4 text-[11px] font-medium leading-snug text-muted">{title}</p>
          </div>
        </div>

        {/* nodes */}
        {steps.map((s, i) => {
          const Icon = icons[i];
          const [x, y] = point(angles[i]);
          return (
            <motion.div
              key={s}
              className="absolute flex w-[132px] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
              style={{ left: `${(x / 520) * 100}%`, top: `${(y / 520) * 100}%` }}
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.22 }}
            >
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl ring-[6px] ring-white ${
                  i === steps.length - 1 ? "bg-brand text-white shadow-[var(--shadow-brand)]" : "bg-white text-brand shadow-[var(--shadow-card)]"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <span className="mt-2 rounded-full bg-white/90 px-2 text-[13px] font-semibold leading-snug text-ink">{s}</span>
            </motion.div>
          );
        })}
      </div>

      {/* ---------- vertical (< md) ---------- */}
      <ol className="relative space-y-3 md:hidden">
        {steps.map((s, i) => {
          const Icon = icons[i];
          return (
            <li key={s} className="relative flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-line">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${i === steps.length - 1 ? "bg-brand text-white" : "bg-brand-soft text-brand"}`}>
                <Icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <span className="text-[15px] font-semibold text-ink">{s}</span>
              <span className="ms-auto text-[12px] font-medium text-muted" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          );
        })}
        <li className="flex items-center justify-center gap-2 pt-1 text-[13px] text-brand">
          <HandCoins className="h-4 w-4" /> ↺ {steps[0]}
        </li>
      </ol>
    </figure>
  );
}
