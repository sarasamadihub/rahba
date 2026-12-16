import type { Metadata } from "next";
import { Alexandria, Urbanist } from "next/font/google";
import "../globals.css";

const latin = Urbanist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-latin", display: "swap" });
const arabic = Alexandria({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-arabic", display: "swap" });

export const metadata: Metadata = {
  title: "Rahba admin · Registrations",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/rahba-mark.png" },
};

/** Separate root layout: the admin has no public header/footer and is never indexed. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${latin.variable} ${arabic.variable}`}>
      <body className="min-h-dvh bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
