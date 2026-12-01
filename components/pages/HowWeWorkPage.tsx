import type { Locale } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { getContext } from "@/lib/i18n";

export function HowWeWorkPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const h = d.howWeWork;
  const num = new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", { minimumIntegerDigits: 2 });
  return (
    <>
      <PageHero eyebrow={h.hero.eyebrow} title={h.hero.title} intro={h.hero.intro} />
      <Section>
        <ol className="relative max-w-3xl">
          <span aria-hidden="true" className="absolute bottom-4 start-[1.4rem] top-4 w-px bg-gold/30" />
          {h.stages.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-x-6 pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="relative z-10 grid size-11 place-items-center rounded-full border border-gold/60 bg-obsidian font-display text-base text-gold tabular-nums"
              >
                {num.format(i + 1)}
              </span>
              <div className="pt-1.5">
                <h2 className="text-xl text-ivory">{s.title}</h2>
                <p className="mt-1.5 text-sand-soft/85">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="ivory">
        <div className="max-w-3xl">
          <h2 className="text-2xl text-ink md:text-3xl">{h.legalTitle}</h2>
          <p className="mt-4 text-lg text-ink-soft">{h.legalBody}</p>
        </div>
      </Section>
      <FinalCta locale={locale} />
    </>
  );
}
