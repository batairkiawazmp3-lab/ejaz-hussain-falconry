import {
  CalendarDays,
  ClipboardCheck,
  Clapperboard,
  GraduationCap,
  Handshake,
  Megaphone,
  ScanSearch,
  SlidersHorizontal,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/config/site";
import { getContext } from "@/lib/i18n";

export const serviceKeys = [
  "sponsoredReels",
  "productDemos",
  "equipmentReviews",
  "sponsoredStories",
  "educational",
  "ambassador",
  "partnershipAds",
  "events",
  "custom",
] as const;

export type ServiceKey = (typeof serviceKeys)[number];

export const serviceIcons: Record<ServiceKey, LucideIcon> = {
  sponsoredReels: Clapperboard,
  productDemos: ScanSearch,
  equipmentReviews: ClipboardCheck,
  sponsoredStories: Smartphone,
  educational: GraduationCap,
  ambassador: Handshake,
  partnershipAds: Megaphone,
  events: CalendarDays,
  custom: SlidersHorizontal,
};

/** Service list: hairline grid rather than identical cards. */
export function ServiceGrid({ locale, light = false, compact = false }: { locale: Locale; light?: boolean; compact?: boolean }) {
  const { d } = getContext(locale);
  const border = light ? "border-line-ink" : "border-line";
  return (
    <ul className={`grid border-t sm:grid-cols-2 lg:grid-cols-3 ${border}`}>
      {serviceKeys.map((key) => {
        const Icon = serviceIcons[key];
        const s = d.services[key];
        return (
          <li key={key} className={`border-b py-6 sm:pe-8 ${border} print-avoid-break`}>
            <Icon aria-hidden="true" className={`mb-4 size-6 print-accent ${light ? "text-gold-deep" : "text-gold"}`} strokeWidth={1.4} />
            <h3 className={`text-lg ${light ? "text-ink" : "text-ivory"}`}>{s.title}</h3>
            {compact ? null : <p className={`mt-2 text-sm ${light ? "text-ink-soft" : "text-sand-soft/80"}`}>{s.body}</p>}
          </li>
        );
      })}
    </ul>
  );
}
