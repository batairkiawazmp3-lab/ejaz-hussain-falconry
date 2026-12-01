import type { MetadataRoute } from "next";
import { profileSnapshot } from "@/data/stats";
import { absoluteUrl } from "@/lib/seo";
import { localePath, routeKeys, routes } from "@/lib/routes";

/** XML sitemap with English/Arabic alternates for every page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${profileSnapshot.checkedOn}T00:00:00Z`);
  const priority: Partial<Record<(typeof routeKeys)[number], number>> = { home: 1, mediaKit: 0.95, contact: 0.9, audience: 0.85 };
  return routeKeys.flatMap((key) =>
    (["en", "ar"] as const).map((locale) => ({
      url: absoluteUrl(localePath(locale, routes[key])),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: Math.max(0.3, (priority[key] ?? 0.6) - (locale === "ar" ? 0.05 : 0)),
      alternates: {
        languages: {
          en: absoluteUrl(localePath("en", routes[key])),
          ar: absoluteUrl(localePath("ar", routes[key])),
        },
      },
    })),
  );
}
