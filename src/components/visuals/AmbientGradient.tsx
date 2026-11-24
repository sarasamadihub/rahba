import clsx from "clsx";

/**
 * Warm luminous glows in the top corners (the reference's light leaks),
 * tinted with Rahba bronze. Purely decorative.
 */
export function AmbientGradient({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden", className)}>
      <div
        className="absolute -start-[12%] -top-[30%] h-[640px] w-[620px] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(closest-side, rgb(233 185 139 / 0.75), rgb(233 185 139 / 0))", opacity: intensity }}
      />
      <div
        className="absolute -end-[12%] -top-[30%] h-[640px] w-[620px] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(closest-side, rgb(214 160 112 / 0.7), rgb(214 160 112 / 0))", opacity: intensity }}
      />
      {/* light rays */}
      <div
        className="absolute -start-10 -top-24 h-[420px] w-[360px] -rotate-[24deg] opacity-60 blur-2xl"
        style={{ background: "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.0) 0 18px, rgb(255 255 255 / 0.55) 18px 30px)", opacity: 0.45 * intensity }}
      />
      <div
        className="absolute -end-10 -top-24 h-[420px] w-[360px] rotate-[24deg] blur-2xl"
        style={{ background: "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.0) 0 18px, rgb(255 255 255 / 0.55) 18px 30px)", opacity: 0.45 * intensity }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
