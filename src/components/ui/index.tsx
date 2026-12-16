import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)} {...props} />;
}

/** Arrow that points "forward" in both reading directions. */
export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return <ArrowUpRight className={clsx(className, "rtl:-scale-x-100")} strokeWidth={2} aria-hidden />;
}

/** Small pill label above headlines (the "New · Smart features" chip of the reference). */
export function Badge({ children, className, dot = true }: { children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink-soft shadow-[0_1px_2px_rgb(20_20_20/0.04)] backdrop-blur",
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />}
      {children}
    </span>
  );
}

export function SectionHeader({
  badge,
  title,
  sub,
  align = "center",
  className,
  as: Tag = "h2",
}: {
  badge?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "center" | "start";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {badge && <Badge className="mb-5">{badge}</Badge>}
      <Tag className="text-[2rem] font-semibold leading-[1.15] text-ink sm:text-[2.6rem] lg:text-5xl">{title}</Tag>
      {sub && <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">{sub}</p>}
    </div>
  );
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "brand" | "secondary" | "whatsapp" | "ghost";
  size?: "md" | "lg";
  children: ReactNode;
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function Button({ href, variant = "primary", size = "md", children, className, external, arrow }: ButtonProps) {
  const styles = clsx(
    "group/btn inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-btn)] font-medium transition duration-200 active:scale-[0.98]",
    size === "lg" ? "h-12 px-5 text-[15px]" : "h-11 px-4 text-sm",
    variant === "primary" && "bg-ink text-white shadow-[0_8px_20px_-8px_rgb(20_20_20/0.5)] hover:bg-black",
    variant === "brand" && "bg-brand text-white shadow-[var(--shadow-brand)] hover:bg-brand-deep",
    variant === "secondary" && "border border-line bg-white text-ink shadow-[0_1px_2px_rgb(20_20_20/0.04)] hover:border-ink/20",
    variant === "whatsapp" && "bg-whatsapp text-white hover:brightness-95",
    variant === "ghost" && "px-0 text-ink hover:text-brand",
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <span
          className={clsx(
            "grid h-6 w-6 place-items-center rounded-md transition group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5",
            variant === "primary" || variant === "brand" ? "bg-white/15" : "bg-surface",
          )}
        >
          <Arrow className="h-3.5 w-3.5" />
        </span>
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={styles} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={styles}>
      {content}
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

/** The real Rahba "RB" mark (public/brand/rahba-mark.png). */
export function LogoMark({ className = "h-9 w-9", priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/rahba-mark.png"
      alt=""
      width={264}
      height={316}
      priority={priority}
      className={clsx("object-contain", className)}
    />
  );
}

/** Icon inside a soft rounded tile (the small corner icons of the reference cards). */
export function IconTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-[0_1px_2px_rgb(20_20_20/0.05),0_4px_12px_-4px_rgb(152_105_74/0.25)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
