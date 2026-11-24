import Link from "next/link";
import { Container } from "@/components/ui";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <AmbientGradient intensity={0.6} className="h-[480px]" />
      <Container className="py-40 text-center">
        <p className="text-7xl font-semibold tracking-tight text-brand">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-ink">الصفحة غير موجودة · Page not found</h1>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-ink px-6 font-medium text-white">
          مركز رحبة · Rahba Center
        </Link>
      </Container>
    </section>
  );
}
