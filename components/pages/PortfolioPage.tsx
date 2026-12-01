import { site, type Locale } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { getContext } from "@/lib/i18n";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const p = d.portfolio;
  return (
    <>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} intro={p.hero.intro} />
      <Section tone="olive">
        <PortfolioGrid locale={locale} withPreview headingLevel={2} />
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl text-ivory">{p.moreTitle}</h2>
            <p className="mt-2 text-sand-soft/85">{p.moreBody}</p>
          </div>
          <ButtonLink href={site.facebookUrl} variant="secondary" srHint={d.a11y.newTab} external>
            {d.common.visitFacebook}
          </ButtonLink>
        </div>
      </Section>
      <FinalCta locale={locale} />
    </>
  );
}
