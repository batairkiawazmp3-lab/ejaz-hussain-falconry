import { site, type Locale } from "@/config/site";

function numberLocale(locale: Locale): string {
  return locale === "ar" ? `ar-u-nu-${site.arabicDigits}` : "en-US";
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale(locale)).format(value);
}

/** 12,755,145 → "12.76M" / "12.76 مليون" */
export function formatCompact(value: number, locale: Locale, maxFractionDigits = 2): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    notation: "compact",
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

/** 30.3 → "30.3%" */
export function formatPercent(value: number, locale: Locale, fractionDigits = 1): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    style: "percent",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value / 100);
}

/** "2026-12-01" → "December 1, 2026" / "1 ديسمبر 2026" (always UTC, Gregorian) */
export function formatDate(iso: string, locale: Locale): string {
  const loc = locale === "ar" ? `ar-u-ca-gregory-nu-${site.arabicDigits}` : "en-US";
  return new Intl.DateTimeFormat(loc, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

export function formatDateRange(start: string, end: string, locale: Locale): string {
  return `${formatDate(start, locale)} – ${formatDate(end, locale)}`;
}

/** Replaces {placeholders} in a translated string. */
export function t(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}
