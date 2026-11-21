import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)} {...props} />;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={clsx(
        "mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-clay [html[lang=ar]_&]:text-sm [html[lang=ar]_&]:tracking-normal",
        className,
      )}
    >
      <span className="h-px w-6 bg-current" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={clsx("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[2.1rem] leading-[1.1] text-ink sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export function ButtonLink({ href, variant = "primary", children, className, external }: ButtonProps) {
  const styles = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition duration-200 active:scale-[0.98]",
    variant === "primary" && "bg-clay text-white shadow-[0_8px_20px_-8px_rgb(152_105_74/0.6)] hover:bg-clay-dark",
    variant === "secondary" && "border border-line bg-paper text-ink hover:border-ink/30",
    variant === "ghost" && "text-ink hover:text-clay",
    variant === "whatsapp" && "bg-whatsapp text-white hover:brightness-95",
    className,
  );
  if (external) {
    return (
      <a href={href} className={styles} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.3 11.3 0 0 0 5.43 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** The real Rahba "RB" mark, extracted from the brand posters (public/brand/rahba-mark.png). */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Image
      src="/brand/rahba-mark.png"
      alt=""
      width={258}
      height={270}
      priority
      className={clsx("object-contain", className)}
    />
  );
}

/** Olive-branch line art, echoing the botanical sprigs on the Rahba posters. */
export function Sprig({ className, flip }: { className?: string; flip?: boolean }) {
  const leaves = [
    // [x, y, angle]: right-hand leaves point up-right (-35°), left-hand ones up-left (-145°)
    [61, 170, -32], [61, 150, -148], [61, 128, -36], [60, 106, -144], [59, 84, -40], [58, 62, -140], [57, 40, -50], [57, 28, -130],
  ] as const;
  return (
    <svg
      viewBox="0 0 120 200"
      className={clsx("pointer-events-none", flip && "-scale-x-100", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M62 198C58 160 63 110 60 60 58 40 56 26 57 14" />
      {leaves.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 0C9-8 26-9 38-2 26 6 10 7 0 0Z" />
          <path d="M3 0C14-2 24-2 34-2" opacity=".6" />
        </g>
      ))}
      <path d="M57 14C51 6 52 0 56-4 61 1 61 8 57 14Z" />
    </svg>
  );
}
