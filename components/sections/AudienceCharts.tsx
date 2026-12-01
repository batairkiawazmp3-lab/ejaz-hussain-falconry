import type { Locale } from "@/config/site";
import { lifetimeAges, lifetimeCountries } from "@/data/stats";
import { BarList } from "@/components/charts/BarList";
import { SourceNote } from "@/components/ui/Section";
import { formatPercent } from "@/lib/format";
import { getContext } from "@/lib/i18n";

export function CountryChart({ locale, light = false, title }: { locale: Locale; light?: boolean; title?: string }) {
  const { d, source } = getContext(locale);
  const items = [
    ...lifetimeCountries.items.map((c) => ({
      label: d.common.countries[c.code] ?? c.code,
      value: c.pct,
      display: formatPercent(c.pct, locale),
    })),
    { label: d.common.other, value: lifetimeCountries.otherPct, display: formatPercent(lifetimeCountries.otherPct, locale), muted: true },
  ];
  return (
    <BarList
      items={items}
      title={title}
      ariaLabel={d.a11y.chartCountries}
      light={light}
      max={35}
      tableLabels={{ summary: d.a11y.viewDataTable, label: d.common.tableCountry, value: d.common.tableShare }}
      caption={
        <SourceNote light={light}>
          {source(lifetimeCountries.source, { recordedFor: lifetimeCountries.recordedFor })} {d.common.roundingNote}
        </SourceNote>
      }
    />
  );
}

export function AgeChart({ locale, light = false, title }: { locale: Locale; light?: boolean; title?: string }) {
  const { d, source, fill } = getContext(locale);
  const items = lifetimeAges.items.map((a) => ({
    label: a.band,
    value: a.pct,
    display: formatPercent(a.pct, locale),
  }));
  return (
    <BarList
      items={items}
      title={title}
      ariaLabel={d.a11y.chartAges}
      light={light}
      max={40}
      tableLabels={{ summary: d.a11y.viewDataTable, label: d.common.tableAge, value: d.common.tableShare }}
      caption={
        <>
          <p className={`mt-5 text-sm ${light ? "text-ink" : "text-ivory"}`}>{fill(d.audience.agesInsight)}</p>
          <SourceNote light={light}>{source(lifetimeAges.source, { recordedFor: lifetimeAges.recordedFor })}</SourceNote>
        </>
      }
    />
  );
}
