import { Download } from "lucide-react";
import { getSiteUrl, site, type Locale } from "@/config/site";
import { caseStudies } from "@/data/case-studies";
import { engagementToViewsRatio, period28, profileSnapshot } from "@/data/stats";
import { portfolio } from "@/data/portfolio";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import { SourceNote } from "@/components/ui/Section";
import { AgeChart, CountryChart } from "@/components/sections/AudienceCharts";
import { CaseStudyMetrics } from "@/components/sections/CaseStudyBlock";
import { HeroReadings } from "@/components/sections/HeroReadings";
import { CopyLinkButton, PrintButton } from "@/components/sections/PrintActions";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { formatCompact, formatDate, formatNumber, formatPercent } from "@/lib/format";
import { getContext } from "@/lib/i18n";
import { buildMailto } from "@/lib/mailto";
import { href, localePath, routes } from "@/lib/routes";

function KitHeading({ children, id }: { children: string; id: string }) {
  return (
    <h2 id={id} className="mb-6 flex items-center gap-4 text-xl text-ink md:text-2xl">
      <span aria-hidden="true" className="h-px w-8 bg-gold-deep" />
      {children}
    </h2>
  );
}

export function MediaKitPage({ locale }: { locale: Locale }) {
  const { d, fill, source } = getContext(locale);
  const mk = d.mediaKit;
  const study = caseStudies[0];
  const cs = study ? d.caseStudies.items[study.id] : undefined;
  const pageUrl = `${getSiteUrl()}${localePath(locale, routes.mediaKit)}`;
  const n = (v: number) => formatNumber(v, locale);
  const periodSrc = source("creatorDashboard", { start: period28.start, end: period28.end });
  const brandName = locale === "ar" ? site.brand.nameAr : site.brand.name;

  return (
    <div className="bg-obsidian pb-20 print:pb-0">
      {/* Controls (screen only) */}
      <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between no-print">
        <div>
          <p className="text-sm font-semibold text-gold">{mk.hero.eyebrow}</p>
          <p className="mt-2 max-w-xl text-sand-soft/85">{mk.hero.intro}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrintButton label={mk.print} />
          <a
            href={site.mediaKitPdf[locale]}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-sand/45 px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <Download aria-hidden="true" className="size-4" />
            {mk.downloadPdf}
          </a>
          <CopyLinkButton label={mk.copyLink} copiedLabel={mk.linkCopied} />
        </div>
      </div>

      {/* The sheet */}
      <article
        aria-labelledby="page-title"
        className="on-light container-x max-w-[64rem]! bg-paper text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] print:max-w-none! print:px-0! print:shadow-none"
      >
        {/* Cover band */}
        <header className="-mx-5 bg-olive-deep px-5 py-10 text-sand-soft md:-mx-8 md:px-12 md:py-14 print-light print:mx-0 print:border-b print:border-[#d8cfbd] print:px-0 print:py-6">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <span className="print:hidden">
              <Logo locale={locale} />
            </span>
            <span className="hidden print:block">
              <Logo locale={locale} tone="light" />
            </span>
            <p className="text-sm text-stone">
              {fill(d.common.checkedOn, { date: formatDate(profileSnapshot.checkedOn, locale) })}
            </p>
          </div>
          <div className="mt-10 grid items-end gap-8 sm:grid-cols-[1fr_auto] print:mt-5">
            <h1 id="page-title" className="max-w-2xl text-3xl text-ivory md:text-4xl">
              {mk.hero.title}
            </h1>
            <div className="relative aspect-[4/5] w-36 overflow-hidden rounded-b-[3px] rounded-t-full border border-gold/45 md:w-44 print:w-32">
              <Photo k="ejazWhiteFalcon" locale={locale} sizes="180px" position="50% 20%" />
            </div>
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              [mk.creatorLabel, locale === "ar" ? site.brand.creatorAr : site.brand.creator],
              [mk.categoryLabel, locale === "ar" ? site.brand.categoryAr : site.brand.category],
              [mk.platformLabel, mk.platformValue],
              [mk.languagesLabel, mk.languagesValue],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-gold print-accent">{k}</dt>
                <dd className="mt-0.5 text-ivory">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="space-y-14 py-12 md:px-4 md:py-16 print:space-y-8 print:py-6">
          <section aria-labelledby="mk-intro">
            <KitHeading id="mk-intro">{mk.introTitle}</KitHeading>
            <p className="max-w-3xl text-lg text-ink-soft">{mk.introBody}</p>
          </section>

          <section aria-labelledby="mk-stats">
            <KitHeading id="mk-stats">{mk.statsTitle}</KitHeading>
            <HeroReadings locale={locale} light />
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
              {[
                [d.stats.watchTime, `${n(period28.watchTime.days)} ${d.common.days}`],
                [d.stats.netNewFollowers, n(period28.netNewFollowers)],
                [d.stats.nonFollowerViews, formatPercent(period28.nonFollowerViewsPct, locale)],
                [`${d.stats.ratio} (${d.stats.ratioBadge})`, formatPercent(engagementToViewsRatio, locale, 2)],
              ].map(([k, v]) => (
                <div key={k} className="reading flex flex-col">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="order-first mb-1 font-display text-2xl text-gold-deep tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <SourceNote light>
              {periodSrc} {d.stats.ratioNote}
            </SourceNote>
          </section>

          <section aria-labelledby="mk-demo">
            <KitHeading id="mk-demo">{mk.demographicsTitle}</KitHeading>
            <div className="grid gap-12 md:grid-cols-2">
              <CountryChart locale={locale} light title={d.audience.geographyTitle} />
              <AgeChart locale={locale} light title={d.audience.agesTitle} />
            </div>
          </section>

          <section aria-labelledby="mk-services">
            <KitHeading id="mk-services">{mk.servicesTitle}</KitHeading>
            <ServiceGrid locale={locale} light />
            <p className="mt-6 text-sm text-ink-soft">{mk.pricingNote}</p>
          </section>

          <section aria-labelledby="mk-portfolio">
            <KitHeading id="mk-portfolio">{mk.portfolioTitle}</KitHeading>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-ink-soft">
                  <th scope="col" className="pb-2 text-start font-medium">{d.nav.portfolio}</th>
                  <th scope="col" className="pb-2 text-end font-medium">{d.portfolio.displayedViews}</th>
                </tr>
              </thead>
              <tbody>
                {portfolio
                  .filter((p) => p.featured)
                  .map((p, i) => (
                    <tr key={p.id} className="border-t border-line-ink">
                      <td className="py-3">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-print-url={p.url}
                          className="text-ink underline decoration-gold-deep/40 underline-offset-4 hover:decoration-gold-deep"
                        >
                          {(locale === "ar" ? p.titleAr : p.titleEn) ?? fill(d.portfolio.cardTitle, { n: i + 1 })}
                          <span className="sr-only"> {d.a11y.newTab}</span>
                        </a>
                      </td>
                      <td className="py-3 text-end font-display text-lg text-gold-deep tabular-nums">
                        ≈ {formatCompact(p.displayedViews, locale)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <SourceNote light>
              {d.common.source}: {d.common.sources.publicReel}. {fill(d.common.recordedFor, { date: formatDate(portfolio[0]?.recordedFor ?? profileSnapshot.checkedOn, locale) })}.{" "}
              {d.home.portfolio.intro}
            </SourceNote>
          </section>

          {study && cs ? (
            <section aria-labelledby="mk-case">
              <KitHeading id="mk-case">{mk.caseTitle}</KitHeading>
              <h3 className="text-xl text-ink">{cs.title}</h3>
              <p className="mt-2 max-w-3xl text-ink-soft">{fill(cs.summary)}</p>
              <p className="mb-8 mt-3 max-w-3xl border-s-2 border-gold-deep/60 ps-4 text-sm text-ink">{cs.organicNotice}</p>
              <CaseStudyMetrics study={study} locale={locale} light />
            </section>
          ) : null}

          <section aria-labelledby="mk-process">
            <KitHeading id="mk-process">{mk.processTitle}</KitHeading>
            <ProcessSteps steps={d.home.process.steps} locale={locale} light />
          </section>

          <section aria-labelledby="mk-contact" className="grid gap-10 border-t border-line-ink pt-10 md:grid-cols-2 print-avoid-break">
            <div>
              <h2 id="mk-contact" className="text-xl text-ink md:text-2xl">
                {mk.contactTitle}
              </h2>
              <a
                href={buildMailto(d.contact.types.mediaKit.subject, d.contact.types.general.body)}
                className="ltr-value mt-3 inline-block break-all font-display text-xl text-gold-deep underline decoration-gold-deep/40 underline-offset-[6px]"
              >
                {site.contactEmail}
                <span className="sr-only"> {d.a11y.opensEmail}</span>
              </a>
              <p className="mt-2 text-sm text-ink-soft">{d.common.onlyContactNote}</p>
              <p className="mt-4 text-sm">
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-print-url={site.facebookUrl}
                  className="text-ink underline decoration-gold-deep/40 underline-offset-4"
                >
                  {d.common.visitFacebook}
                  <span className="sr-only"> {d.a11y.newTab}</span>
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-xl text-ink md:text-2xl">{mk.disclosureTitle}</h2>
              <p className="mt-3 text-sm text-ink-soft">{mk.disclosureBody}</p>
              <a href={href(locale, "advertisingDisclosure")} className="mt-3 inline-block text-sm text-gold-deep underline underline-offset-4 no-print">
                {d.nav.advertisingDisclosure}
              </a>
            </div>
          </section>

          <footer className="border-t border-line-ink pt-6 text-xs text-ink-soft">
            <p>
              {brandName}. {mk.printFooter}
            </p>
            <p className="ltr-value mt-1 text-start rtl:text-end">{pageUrl}</p>
          </footer>
        </div>
      </article>
    </div>
  );
}
