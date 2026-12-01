import type { Locale } from "@/config/site";
import type { CaseStudy, CaseStudyMetric } from "@/data/case-studies";
import { BarList } from "@/components/charts/BarList";
import { SourceNote } from "@/components/ui/Section";
import { formatCompact, formatNumber, formatPercent } from "@/lib/format";
import { getContext } from "@/lib/i18n";

function formatMetric(m: CaseStudyMetric, locale: Locale, secondsLabel: string) {
  let v: string;
  switch (m.format) {
    case "compact":
      v = formatCompact(m.value, locale, 2);
      break;
    case "percent":
      v = formatPercent(m.value, locale, Number.isInteger(m.value) ? 0 : 1);
      break;
    case "seconds":
      v = `${formatNumber(m.value, locale)} ${secondsLabel}`;
      break;
    default:
      v = formatNumber(m.value, locale);
  }
  return m.approx ? `≈ ${v}` : v;
}

/** Metrics + countries for a case study. Used on /case-studies and the media kit. */
export function CaseStudyMetrics({ study, locale, light = false }: { study: CaseStudy; locale: Locale; light?: boolean }) {
  const { d, source } = getContext(locale);
  return (
    <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
      <div>
        <h3 className={`mb-6 text-xl ${light ? "text-ink" : "text-ivory"}`}>{d.caseStudies.metricsTitle}</h3>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
          {study.metrics.map((m) => (
            <div key={m.key} className="reading flex flex-col">
              <dt className={`text-sm ${light ? "text-ink-soft" : "text-sand-soft/85"}`}>{d.caseStudies.metricLabels[m.key] ?? m.key}</dt>
              <dd className={`order-first mb-1 font-display text-2xl tabular-nums print-accent ${light ? "text-gold-deep" : "text-gold"}`}>
                {formatMetric(m, locale, d.common.seconds)}
              </dd>
            </div>
          ))}
        </dl>
        <SourceNote light={light}>
          {source("reelInsights", { recordedFor: study.recordedFor })}
        </SourceNote>
      </div>
      <BarList
        title={d.caseStudies.countriesTitle}
        light={light}
        ariaLabel={d.a11y.chartFeaturedCountries}
        max={40}
        items={[
          ...study.countries.map((c) => ({ label: d.common.countries[c.code] ?? c.code, value: c.pct, display: formatPercent(c.pct, locale) })),
          { label: d.common.other, value: study.otherPct, display: formatPercent(study.otherPct, locale), muted: true },
        ]}
        tableLabels={{ summary: d.a11y.viewDataTable, label: d.common.tableCountry, value: d.common.tableShare }}
        caption={<SourceNote light={light}>{d.common.roundingNote}</SourceNote>}
      />
    </div>
  );
}
