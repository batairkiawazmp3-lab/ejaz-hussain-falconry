import type { Locale } from "@/config/site";

/** Every public page. Arabic routes mirror English ones under /ar. */
export const routes = {
  home: "/",
  about: "/about",
  audience: "/audience",
  mediaKit: "/media-kit",
  sponsorships: "/sponsorships",
  packages: "/packages",
  portfolio: "/portfolio",
  caseStudies: "/case-studies",
  howWeWork: "/how-we-work",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  advertisingDisclosure: "/advertising-disclosure",
  responsibleFalconry: "/responsible-falconry",
} as const;

export type RouteKey = keyof typeof routes;

export const routeKeys = Object.keys(routes) as RouteKey[];

export function localePath(locale: Locale, path: string): string {
  if (locale === "ar") return path === "/" ? "/ar" : `/ar${path}`;
  return path;
}

export function href(locale: Locale, key: RouteKey, hash?: string): string {
  return localePath(locale, routes[key]) + (hash ? `#${hash}` : "");
}

/** Maps a pathname to the equivalent page in the other language. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const isAr = clean === "/ar" || clean.startsWith("/ar/");
  const base = isAr ? clean.slice(3) || "/" : clean;
  return localePath(target, base);
}
