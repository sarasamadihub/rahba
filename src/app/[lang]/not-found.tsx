import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-6xl font-extrabold text-clay">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found · الصفحة غير موجودة</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-clay px-6 py-3 font-semibold text-white">
        Rahba Center
      </Link>
    </Container>
  );
}
