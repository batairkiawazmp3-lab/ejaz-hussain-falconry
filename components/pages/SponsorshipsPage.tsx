import type { Locale } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoFigure } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { serviceIcons, serviceKeys } from "@/components/sections/ServiceGrid";
import { getContext } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function SponsorshipsPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const sp = d.sponsorships;
  return (
    <>
      <PageHero eyebrow={sp.hero.eyebrow} title={sp.hero.title} intro={sp.hero.intro}>
        <ButtonLink href={href(locale, "packages")}>{d.nav.packages}</ButtonLink>
        <ButtonLink href={href(locale, "contact")} variant="secondary">
          {d.common.requestQuote}
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="divide-y divide-line border-y border-line">
          {serviceKeys.map((key) => {
            const Icon = serviceIcons[key];
            const s = d.services[key];
            return (
              <article key={key} id={key} className="grid gap-4 py-8 md:grid-cols-[3rem_5fr_6fr] md:gap-8 md:py-10">
                <Icon aria-hidden="true" className="size-7 text-gold" strokeWidth={1.4} />
                <div>
                  <h2 className="text-xl text-ivory md:text-2xl">{s.title}</h2>
                  <p className="mt-2 text-sand-soft/85">{s.body}</p>
                </div>
                <ul className="space-y-2 self-center">
                  {sp.details[key].map((p) => (
                    <li key={p} className="grid grid-cols-[auto_1fr] gap-x-3 text-sm text-sand-soft/90">
                      <span aria-hidden="true" className="mt-2 size-1.5 rotate-45 bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="olive" labelledBy="rights">
        <div className="grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <PhotoFigure k="falconTransmitterProfile" locale={locale} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 55vw, 92vw" />
          <div className="border-s-2 border-gold/60 ps-6">
            <h2 id="rights" className="text-2xl text-ivory md:text-3xl">
              {sp.rightsTitle}
            </h2>
            <p className="mt-4 text-lg text-sand-soft/90">{sp.rightsBody}</p>
          </div>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="categories">
        <SectionHeading id="categories" title={sp.categoriesTitle} intro={sp.categoriesIntro} light />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {sp.categories.map((c) => (
            <div key={c.title} className="reading">
              <h3 className="text-lg text-ink">{c.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl text-ink">{sp.notAcceptedTitle}</h3>
            <ul className="mt-4 space-y-2 text-ink-soft">
              {sp.notAccepted.map((n) => (
                <li key={n} className="grid grid-cols-[auto_1fr] gap-x-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 bg-gold-deep" />
                  {n}
                </li>
              ))}
            </ul>
            <ButtonLink href={href(locale, "responsibleFalconry")} variant="quiet" className="mt-4 text-gold-deep! decoration-gold-deep/40!">
              {d.nav.responsibleFalconry}
            </ButtonLink>
          </div>
          <div>
            <h3 className="text-xl text-ink">{sp.marketsTitle}</h3>
            <p className="mt-4 text-ink-soft">{sp.marketsBody}</p>
          </div>
        </div>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
