import type { Locale } from "@/config/site";
import { caseStudies } from "@/data/case-studies";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CaseStudyMetrics } from "@/components/sections/CaseStudyBlock";
import { FinalCta } from "@/components/sections/FinalCta";
import { formatDate } from "@/lib/format";
import { getContext } from "@/lib/i18n";

export function CaseStudiesPage({ locale }: { locale: Locale }) {
  const { d, fill } = getContext(locale);
  const cs = d.caseStudies;
  return (
    <>
      <PageHero eyebrow={cs.hero.eyebrow} title={cs.hero.title} intro={cs.hero.intro} />

      {caseStudies.map((study) => {
        const c = cs.items[study.id];
        if (!c) return null;
        return (
          <article key={study.id} aria-labelledby={`cs-${study.id}`}>
            <Section>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-gold/50 px-3 py-1 text-xs font-semibold text-gold">
                  {study.kind === "organic" ? cs.organicBadge : cs.sponsoredBadge}
                </span>
                <span className="text-sm text-stone">{fill(d.common.publishedOn, { date: formatDate(study.publishedOn, locale) })}</span>
              </div>
              <h2 id={`cs-${study.id}`} className="mt-6 max-w-3xl text-3xl text-ivory md:text-4xl">
                {c.title}
              </h2>
              <p className="mt-5 max-w-3xl text-lg text-sand-soft/90">{fill(c.summary)}</p>
              <p className="mt-8 max-w-3xl border-s-2 border-gold/60 ps-5 text-sand">{c.organicNotice}</p>
            </Section>

            <Section tone="olive">
              <CaseStudyMetrics study={study} locale={locale} />
            </Section>

            <Section tone="ivory">
              <div className="grid gap-12 lg:grid-cols-3 lg:gap-14">
                <div>
                  <h3 className="text-xl text-ink">{c.overviewTitle}</h3>
                  <div className="mt-4 space-y-3 text-ink-soft">
                    {c.overview.map((p) => (
                      <p key={p}>{fill(p)}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl text-ink">{c.audienceTitle}</h3>
                  <p className="mt-4 text-ink-soft">{fill(c.audienceBody)}</p>
                </div>
                <div>
                  <h3 className="text-xl text-ink">{c.insightsTitle}</h3>
                  <ul className="mt-4 space-y-3 text-ink-soft">
                    {c.insights.map((p) => (
                      <li key={p} className="grid grid-cols-[auto_1fr] gap-x-3">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 rotate-45 bg-gold-deep" />
                        {fill(p)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          </article>
        );
      })}

      <Section tone="olive" labelledBy="template">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 id="template" className="text-2xl text-ivory md:text-3xl">
              {cs.templateTitle}
            </h2>
            <p className="mt-4 text-sand-soft/85">{cs.templateIntro}</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {cs.templateFields.map((f) => (
              <li key={f} className="border-t border-line py-4 text-sand-soft/90">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
