import type { Locale } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { HorizonLines } from "@/components/ui/HorizonLines";
import { Photo, PhotoFigure } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AgeChart, CountryChart } from "@/components/sections/AudienceCharts";
import { FinalCta } from "@/components/sections/FinalCta";
import { HeroReadings } from "@/components/sections/HeroReadings";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { TelemetryArt } from "@/components/sections/TelemetryArt";
import { getContext } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function HomePage({ locale }: { locale: Locale }) {
  const { d, fill } = getContext(locale);
  const h = d.home;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-obsidian" aria-labelledby="hero-title">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_78%_30%,rgba(49,67,58,0.55)_0%,rgba(16,19,16,0)_70%)]"
        />
        <HorizonLines className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full text-olive" />
        <div className="container-x relative pb-16 pt-12 md:pb-20 md:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-6">
            <div>
              <p className="text-sm font-semibold text-gold">{h.hero.eyebrow}</p>
              <h1 id="hero-title" className="mt-5 max-w-[14ch] text-[2.75rem] leading-[1.02] text-ivory sm:text-6xl lg:text-[4.75rem]">
                {h.hero.headline}
              </h1>
              <p className="mt-6 font-display text-xl text-sand md:text-2xl">{h.hero.subheadline}</p>
              <p className="mt-5 max-w-xl text-lg text-sand-soft/90">{h.hero.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={href(locale, "contact")}>{d.common.becomePartner}</ButtonLink>
                <ButtonLink href={href(locale, "mediaKit")} variant="secondary">
                  {d.common.viewMediaKit}
                </ButtonLink>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[24rem] lg:max-w-[30rem]">
              <TelemetryArt locale={locale} />
            </div>
          </div>
          <div className="mt-14 md:mt-16">
            <HeroReadings locale={locale} />
          </div>
        </div>
      </section>

      {/* About preview */}
      <Section tone="olive" labelledBy="about-preview">
        <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[3px] md:max-w-none">
            <Photo k="ejazFalconEvent" locale={locale} sizes="(min-width: 768px) 38vw, 90vw" position="50% 30%" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-gold">{h.about.eyebrow}</p>
            <h2 id="about-preview" className="text-2xl text-ivory md:text-3xl">
              {h.about.title}
            </h2>
            <div className="measure mt-6 space-y-4 text-lg text-sand-soft/90">
              {h.about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ButtonLink href={href(locale, "about")} variant="quiet" className="mt-4">
              {h.about.cta}
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Why partner */}
      <Section labelledBy="why-title">
        <SectionHeading id="why-title" eyebrow={h.why.eyebrow} title={h.why.title} intro={h.why.intro} />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {h.why.items.map((it) => (
            <li key={it.title} className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-line py-6">
              <span aria-hidden="true" className="mt-2.5 size-2 rotate-45 bg-gold" />
              <div>
                <h3 className="text-xl text-ivory">{it.title}</h3>
                <p className="mt-1.5 text-sand-soft/85">{fill(it.body)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* From the field */}
      <Section tone="dark" labelledBy="field-title" className="pt-0! md:pt-0!">
        <div className="border-t border-line pt-16 md:pt-20">
          <SectionHeading id="field-title" title={d.field.title} intro={d.field.intro} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <PhotoFigure k="falconTrackingTransmitter" locale={locale} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" />
            <PhotoFigure k="falconDesertSky" locale={locale} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" position="35% 50%" />
            <PhotoFigure
              k="ejazFalconEmbrace"
              locale={locale}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              position="50% 40%"
              className="sm:col-span-2 lg:col-span-1"
            />
          </div>
        </div>
      </Section>

      {/* Featured portfolio */}
      <Section tone="olive" labelledBy="portfolio-title">
        <SectionHeading id="portfolio-title" eyebrow={h.portfolio.eyebrow} title={h.portfolio.title} intro={h.portfolio.intro} />
        <PortfolioGrid locale={locale} featuredOnly />
        <div className="mt-10">
          <ButtonLink href={href(locale, "portfolio")} variant="secondary">
            {d.common.seePortfolio}
          </ButtonLink>
        </div>
      </Section>

      {/* Audience overview */}
      <Section tone="ivory" labelledBy="audience-title">
        <SectionHeading id="audience-title" eyebrow={h.audience.eyebrow} title={h.audience.title} intro={h.audience.intro} light />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <CountryChart locale={locale} light title={d.audience.geographyTitle} />
          <AgeChart locale={locale} light title={d.audience.agesTitle} />
        </div>
        <div className="mt-12">
          <ButtonLink href={href(locale, "audience")} variant="dark">
            {d.common.seeAllAnalytics}
          </ButtonLink>
        </div>
      </Section>

      {/* Services */}
      <Section labelledBy="services-title">
        <SectionHeading id="services-title" eyebrow={h.services.eyebrow} title={h.services.title} intro={h.services.intro} />
        <ServiceGrid locale={locale} />
        <div className="mt-10">
          <ButtonLink href={href(locale, "sponsorships")} variant="secondary">
            {d.common.seeServices}
          </ButtonLink>
        </div>
      </Section>

      {/* Process */}
      <Section tone="olive" labelledBy="process-title">
        <SectionHeading id="process-title" eyebrow={h.process.eyebrow} title={h.process.title} />
        <ProcessSteps steps={h.process.steps} locale={locale} />
        <div className="mt-12">
          <ButtonLink href={href(locale, "howWeWork")} variant="quiet">
            {d.common.seeProcess}
          </ButtonLink>
        </div>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
