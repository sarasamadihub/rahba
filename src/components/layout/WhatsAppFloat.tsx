import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";

/** Floating WhatsApp shortcut, kept small and in the bottom corner so it never covers content. */
export function WhatsAppFloat({ text, label }: { text: string; label: string }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-40 grid h-13 w-13 place-items-center rounded-2xl bg-whatsapp text-white shadow-[0_12px_30px_-10px_rgb(37_211_102/0.7)] ring-4 ring-white transition hover:-translate-y-0.5 sm:bottom-6 sm:end-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
