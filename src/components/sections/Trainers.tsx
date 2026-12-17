import { Fragment } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { trainers } from "@/lib/trainings";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

export function Trainers({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader badge={dict.trainers.eyebrow} title={dict.trainers.title} />
        </Reveal>
        <div className="swipe-row mt-14 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:[&>*]:min-w-0 sm:[&>*]:basis-[calc((100%-1.25rem)/2)] lg:[&>*]:basis-[calc((100%-2.5rem)/3)]">
          {/* Sara Samadi sits in the middle of the first row; Widad opens the second row. */}
          {(["marwa", "sara", "bouthaina", "kawtar", "widad"] as const).map((id) => trainers[id]).map((tr, i) => (
            <Reveal as="article" key={tr.initials} delay={i * 0.1} className="group rounded-[var(--radius-card)] bg-surface p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.15rem] bg-brand-soft">
                <Image
                  src={tr.photo}
                  alt={tr.name[lang]}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" aria-hidden />
                <span className="absolute bottom-3 start-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-ink backdrop-blur">
                  {tr.role[lang].split(" · ")[0]}
                </span>
              </div>
              <div className="px-3.5 pb-4 pt-5">
                <h3 className="text-lg font-semibold text-ink sm:text-xl">{tr.name[lang]}</h3>
                <p className="mt-1 text-[13px] font-medium text-brand">
                  {/* each role phrase stays on one line ("Socio-professional support" never breaks at its hyphen) */}
                  {tr.role[lang].split(" · ").map((part, j, all) => (
                    <Fragment key={part}>
                      <span className="whitespace-nowrap">
                        {part}
                        {j < all.length - 1 && " ·"}
                      </span>{" "}
                    </Fragment>
                  ))}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{tr.bio[lang]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
