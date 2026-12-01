import type { Locale } from "@/config/site";
import { period28, profileSnapshot } from "@/data/stats";
import { formatCompact, formatDate, formatDateRange } from "@/lib/format";
import { getContext } from "@/lib/i18n";

/** The four headline statistics, each labelled with its date and source. */
export function HeroReadings({ locale, light = false }: { locale: Locale; light?: boolean }) {
  const { d, source } = getContext(locale);
  const profileDate = formatDate(profileSnapshot.checkedOn, locale);
  const range = formatDateRange(period28.start, period28.end, locale);
  const items = [
    { value: `${formatCompact(profileSnapshot.followers, locale)}+`, label: d.stats.followers, date: profileDate, note: null },
    {
      value: formatCompact(profileSnapshot.cumulativeReelViews, locale),
      label: d.stats.cumulativeReelViews,
      date: profileDate,
      note: d.stats.cumulativeNote,
    },
    { value: formatCompact(period28.totalViews, locale), label: d.stats.periodViews, date: range, note: null },
    { value: `${formatCompact(period28.engagement, locale, 0)}+`, label: d.stats.periodEngagement, date: range, note: null },
  ];
  const valueCls = light ? "text-gold-deep" : "text-gold";
  const labelCls = light ? "text-ink" : "text-ivory";
  const noteCls = light ? "text-ink-soft" : "text-stone";
  return (
    <div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="reading flex flex-col">
            <dt className={`text-sm leading-snug ${labelCls}`}>{it.label}</dt>
            <dd className={`order-first mb-2 reading-value font-display tabular-nums print-accent ${valueCls}`}>{it.value}</dd>
            <dd className={`mt-2 text-xs ${noteCls}`}>
              {it.date}
              {it.note ? <span className="block">{it.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      <div className={`mt-6 space-y-1 text-xs ${noteCls}`}>
        <p>{source("publicProfile", { checkedOn: profileSnapshot.checkedOn })}</p>
        <p>{source("creatorDashboard", { start: period28.start, end: period28.end })}</p>
        <p>{d.common.historicalNote}</p>
      </div>
    </div>
  );
}
