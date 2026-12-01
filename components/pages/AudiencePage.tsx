import type { Locale } from "@/config/site";
import { engagementToViewsRatio, featuredReel, period28, profileSnapshot } from "@/data/stats";
import { Donut } from "@/components/charts/Donut";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, SourceNote } from "@/components/ui/Section";
import { AgeChart, CountryChart } from "@/components/sections/AudienceCharts";
import { FinalCta } from "@/components/sections/FinalCta";
import { HeroReadings } from "@/components/sections/HeroReadings";
import { formatCompact, formatNumber, formatPercent } from "@/lib/format";
import { getContext } from "@/lib/i18n";
import { href } from "@/lib/routes";

function Metric({ label, value, light = false, badge }: { label: string; value: string; light?: boolean; badge?: string }) {
  return (
    <div className="reading flex flex-col">
      <dt className={`text-sm ${light ? "text-ink-soft" : "text-sand-soft/85"}`}>
        {label}
        {badge ? (
          <span className={`ms-2 rounded-full border px-2 py-px text-[0.7rem] ${light ? "border-gold-deep/40 text-gold-deep" : "border-gold/40 text-gold"}`}>
            {badge}
          </span>
        ) : null}
      </dt>
      <dd className={`order-first mb-1 font-display text-2xl tabular-nums md:text-3xl print-accent ${light ? "text-gold-deep" : "text-gold"}`}>
        {value}
      </dd>
    </div>
  );
}

export function AudiencePage({ locale }: { locale: Locale }) {
  const { d, fill, source } = getContext(locale);
  const a = d.audience;
  const s = d.stats;
  const n = (v: number) => formatNumber(v, locale);
  const pct = (v: number) => formatPercent(v, locale);
  const periodSrc = source("creatorDashboard", { start: period28.start, end: period28.end });
  const watch = `${n(period28.watchTime.days)} ${d.common.days}, ${n(period28.watchTime.hours)} ${d.common.hours}`;

  const targets: { group: keyof typeof a.targetGroups; codes: string[] }[] = [
    { group: "gulf", codes: ["SA", "AE", "QA", "KW", "BH", "OM"] },
    { group: "mena", codes: ["IQ", "EG", "LY", "SY"] },
    { group: "southAsia", codes: ["PK", "IN"] },
  ];

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} intro={a.hero.intro} />

      <Section labelledBy="size">
        <SectionHeading id="size" title={a.sizeTitle} />
        <HeroReadings locale={locale} />
      </Section>

      <Section tone="olive" labelledBy="performance">
        <SectionHeading id="performance" title={a.performanceTitle} intro={a.performanceIntro} />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              <Metric label={s.totalViews} value={n(period28.totalViews)} />
              <Metric label={s.threeSecondViews} value={n(period28.threeSecondViews)} />
              <Metric label={s.oneMinuteViews} value={n(period28.oneMinuteViews)} />
              <Metric label={s.watchTime} value={watch} />
            </dl>
            <SourceNote>{periodSrc}</SourceNote>
          </div>
          <div>
            <h3 className="mb-6 text-xl text-ivory">{a.engagementTitle}</h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              <Metric label={s.engagement} value={n(period28.engagement)} />
              <Metric label={s.reactions} value={n(period28.reactions)} />
              <Metric label={s.comments} value={n(period28.comments)} />
              <Metric label={s.shares} value={n(period28.shares)} />
              <Metric label={s.ratio} value={formatPercent(engagementToViewsRatio, locale, 2)} badge={s.ratioBadge} />
            </dl>
            <SourceNote>
              {s.ratioNote} {periodSrc}
            </SourceNote>
          </div>
        </div>
      </Section>

      <Section labelledBy="growth">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="growth" title={a.growthTitle} className="mb-8! md:mb-8!" />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
              <Metric label={s.newFollowers} value={n(period28.newFollowers)} />
              <Metric label={s.netNewFollowers} value={n(period28.netNewFollowers)} />
              <Metric label={s.profileVisits} value={n(period28.profileVisits)} />
            </dl>
            <SourceNote>{periodSrc}</SourceNote>
          </div>
          <div>
            <h2 className="mb-4 text-2xl text-ivory md:text-3xl">{a.discoveryTitle}</h2>
            <p className="measure mb-8 text-sand-soft/85">{a.discoveryBody}</p>
            <Donut
              ariaLabel={`${a.discoveryTitle}: ${s.nonFollowerViews} ${pct(period28.nonFollowerViewsPct)}, ${s.followerViews} ${pct(period28.followerViewsPct)}`}
              primary={{ label: s.nonFollowerViews, value: period28.nonFollowerViewsPct, display: pct(period28.nonFollowerViewsPct) }}
              secondary={{ label: s.followerViews, value: period28.followerViewsPct, display: pct(period28.followerViewsPct) }}
            />
            <SourceNote>{periodSrc}</SourceNote>
          </div>
        </div>
      </Section>

      <Section tone="olive" labelledBy="format">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 id="format" className="text-2xl text-ivory md:text-3xl">
              {a.formatTitle}
            </h2>
            <p className="mt-4 text-sand-soft/85">{a.formatBody}</p>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              <Metric label={s.reelsViews} value={pct(period28.reelsViewsPct)} />
              <Metric label={s.reelsEngagement} value={pct(period28.reelsEngagementPct)} />
            </dl>
            <SourceNote>{periodSrc}</SourceNote>
          </div>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="geo">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="geo" className="mb-8 text-2xl text-ink md:text-3xl">
              {a.geographyTitle}
            </h2>
            <CountryChart locale={locale} light />
          </div>
          <div>
            <h2 className="mb-8 text-2xl text-ink md:text-3xl">{a.agesTitle}</h2>
            <AgeChart locale={locale} light />
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="markets">
        <SectionHeading id="markets" title={a.marketsTitle} intro={a.marketsBody} light />
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg text-ink">{a.verifiedLabel}</h3>
            <p className="text-ink-soft">
              {["PK", "IN", "IQ", "EG", "SY"].map((c) => d.common.countries[c]).join(locale === "ar" ? "، " : ", ")}
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-lg text-ink">{a.targetLabel}</h3>
            <dl className="space-y-3">
              {targets.map((tg) => (
                <div key={tg.group}>
                  <dt className="text-sm font-semibold text-gold-deep">{a.targetGroups[tg.group]}</dt>
                  <dd className="text-ink-soft">{tg.codes.map((c) => d.common.countries[c]).join(locale === "ar" ? "، " : ", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section labelledBy="featured">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 id="featured" className="text-2xl text-ivory md:text-3xl">
              {a.featuredTitle}
            </h2>
            <p className="mt-4 text-sand-soft/85">{fill(a.featuredBody)}</p>
            <ButtonLink href={href(locale, "caseStudies")} variant="quiet" className="mt-5">
              {d.common.readCaseStudy}
            </ButtonLink>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
              <Metric label={d.caseStudies.metricLabels.views} value={`≈ ${formatCompact(featuredReel.viewsApprox, locale)}`} />
              <Metric label={d.caseStudies.metricLabels.viewers} value={n(featuredReel.viewers)} />
              <Metric label={d.caseStudies.metricLabels.engagement} value={n(featuredReel.engagement)} />
            </dl>
            <SourceNote>{source("reelInsights", { recordedFor: featuredReel.recordedFor })}</SourceNote>
          </div>
        </div>
        <div className="mt-16 border border-gold/30 bg-olive-deep p-6 md:p-8">
          <h3 className="text-xl text-ivory">{a.variabilityTitle}</h3>
          <p className="mt-3 max-w-3xl text-sand-soft/90">{fill(a.variabilityBody)}</p>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="definitions">
        <SectionHeading id="definitions" title={a.definitionsTitle} light />
        <dl className="grid gap-x-12 md:grid-cols-2">
          {a.definitions.map((df) => (
            <div key={df.term} className="border-t border-line-ink py-5">
              <dt className="font-display text-xl text-ink">{df.term}</dt>
              <dd className="mt-1.5 text-ink-soft">{df.def}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-ink-soft">
          {d.common.historicalNote} {source("publicProfile", { checkedOn: profileSnapshot.checkedOn })}
        </p>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
