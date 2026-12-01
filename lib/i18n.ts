import type { Locale } from "@/config/site";
import { getDictionary } from "@/locales";
import type { SourceKey } from "@/data/stats";
import { formatDate, formatDateRange, t } from "./format";
import { statVars } from "./vars";

/** Everything a page needs: dictionary, stat placeholders and a fill helper. */
export function getContext(locale: Locale) {
  const d = getDictionary(locale);
  const vars = statVars(locale);
  const fill = (s: string, extra: Record<string, string | number> = {}) => t(s, { ...vars, ...extra });

  /** "Source: Facebook Creator Dashboard. Reporting period: Oct 28 – Nov 24, 2026." */
  const source = (key: SourceKey, opts: { checkedOn?: string; start?: string; end?: string; recordedFor?: string }) => {
    const parts = [`${d.common.source}: ${d.common.sources[key]}.`];
    if (opts.checkedOn) parts.push(`${t(d.common.checkedOn, { date: formatDate(opts.checkedOn, locale) })}.`);
    if (opts.start && opts.end) parts.push(`${t(d.common.period, { range: formatDateRange(opts.start, opts.end, locale) })}.`);
    if (opts.recordedFor) parts.push(`${t(d.common.recordedFor, { date: formatDate(opts.recordedFor, locale) })}.`);
    return parts.join(" ");
  };

  return { d, vars, fill, source, locale };
}

export type PageContext = ReturnType<typeof getContext>;
