import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import { Button, Container, InstagramIcon, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { WorkshopGallery } from "@/components/visuals/WorkshopGallery";

export function Gallery({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  // Order matters: the grid repeats a 6-photo pattern (large, 2 tall, 1 wide, 2 small); landscape photos sit in the
  // large/wide slots and portrait photos in the tall/small ones. Similar shots of the same session are kept apart.
  const order = [
    photos.drawingClass, // large
    photos.fabricMeasuring,
    photos.sessionTrainer,
    photos.sessionTable, // wide
    photos.sessionPresentation,
    photos.sessionTrainees,
    photos.cuttingTable, // large
    photos.workshopTalk,
    photos.fashionStudio,
    photos.sessionGroup, // wide
    photos.teamMeeting, // wide
  ];
  const list = order.map((p) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt[lang] }));
  const labels =
    lang === "ar"
      ? { open: "تكبير الصورة", close: "إغلاق", prev: "الصورة السابقة", next: "الصورة التالية" }
      : { open: "Open photo", close: "Close", prev: "Previous photo", next: "Next photo" };

  return (
    <section className="bg-canvas py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader align="start" badge={dict.gallery.eyebrow} title={dict.gallery.title} sub={dict.gallery.sub} />
          <Button href={site.instagram} variant="secondary" external className="shrink-0">
            <InstagramIcon className="h-[18px] w-[18px] text-brand" />
            <span dir="ltr">{site.instagramHandle}</span>
          </Button>
        </Reveal>
        <div className="mt-12">
          <WorkshopGallery photos={list} labels={labels} />
        </div>
      </Container>
    </section>
  );
}
