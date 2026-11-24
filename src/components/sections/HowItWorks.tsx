import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { CourseSelectionPreview, RegistrationConfirmPreview, WorkshopPreview } from "@/components/visuals/RegistrationPreview";

export function HowItWorks({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const visuals = [
    <CourseSelectionPreview key="1" lang={lang} dict={dict} />,
    <RegistrationConfirmPreview key="2" dict={dict} />,
    <WorkshopPreview key="3" lang={lang} dict={dict} />,
  ];
  return (
    <section id="how" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader badge={dict.how.eyebrow} title={dict.how.title} />
        </Reveal>

        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* connecting process line */}
          <svg className="pointer-events-none absolute inset-x-[16%] top-[30px] hidden h-2 w-[68%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden>
            <line x1="0" y1="1" x2="100" y2="1" stroke="var(--color-brand)" strokeOpacity=".35" strokeWidth="1" strokeDasharray="1.5 1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {dict.how.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="relative flex min-w-0 flex-col">
              <span className="relative z-10 mx-auto grid h-[60px] w-[60px] place-items-center rounded-2xl border border-line bg-white text-lg font-semibold text-brand shadow-[var(--shadow-card)]" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-5 flex flex-1 flex-col rounded-[var(--radius-card)] bg-surface p-6 sm:p-7">
                <h3 className="text-center text-lg font-semibold text-ink sm:text-xl">{s.title}</h3>
                <p className="mt-2 text-center text-[15px] leading-relaxed text-muted">{s.text}</p>
                <div className="mt-7 flex-1 pb-5">{visuals[i]}</div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
