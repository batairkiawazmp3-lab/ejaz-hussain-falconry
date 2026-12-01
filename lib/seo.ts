import type { Metadata } from "next";
import { getSiteUrl, site, type Locale } from "@/config/site";
import { getDictionary } from "@/locales";
import { localePath, routes, type RouteKey } from "./routes";
import { t } from "./format";
import { statVars } from "./vars";

export function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path === "/" ? "" : path}`;
}

/** Root metadata shared by every page of a locale. */
export function rootMetadata(locale: Locale): Metadata {
  const d = getDictionary(locale);
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: d.meta.siteName,
      template: locale === "ar" ? site.seo.titleTemplateAr : site.seo.titleTemplateEn,
    },
    description: d.meta.defaultDescription,
    applicationName: d.meta.siteName,
    creator: locale === "ar" ? site.brand.creatorAr : site.brand.creator,
    keywords: d.meta.keywords,
    formatDetection: { telephone: false, address: false, email: false },
    robots: { index: true, follow: true },
    icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  };
}

/** Per-page metadata: unique title/description, canonical, hreflang, Open Graph. */
export function pageMetadata(locale: Locale, key: RouteKey): Metadata {
  const d = getDictionary(locale);
  const vars = statVars(locale);
  const title = t(d.seo[key].title, vars);
  const description = t(d.seo[key].description, vars);
  const path = routes[key];
  const url = absoluteUrl(localePath(locale, path));
  const enUrl = absoluteUrl(localePath("en", path));
  const arUrl = absoluteUrl(localePath("ar", path));
  const fullTitle = key === "home" ? `${d.meta.siteName} — ${title}` : title;

  return {
    title: key === "home" ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: url,
      languages: { en: enUrl, ar: arUrl, "x-default": enUrl },
    },
    openGraph: {
      type: "website",
      url,
      siteName: d.meta.siteName,
      title: fullTitle,
      description,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AR"],
      images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: d.meta.siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [site.seo.ogImage],
    },
  };
}

/**
 * Structured data: WebSite + Organization + Person.
 * Only verifiable facts — no ratings, reviews, awards or addresses.
 */
export function siteJsonLd(locale: Locale) {
  const base = getSiteUrl();
  const d = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: site.brand.name,
        alternateName: site.brand.nameAr,
        inLanguage: ["en", "ar"],
        publisher: { "@id": `${base}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: site.brand.name,
        alternateName: site.brand.nameAr,
        url: base,
        logo: `${base}/logo.png`,
        email: site.contactEmail,
        sameAs: [site.facebookUrl],
        founder: { "@id": `${base}/#person` },
        description: d.meta.defaultDescription,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.contactEmail,
          availableLanguage: ["English", "Arabic"],
        },
      },
      {
        "@type": "Person",
        "@id": `${base}/#person`,
        name: site.brand.creator,
        alternateName: site.brand.creatorAr,
        jobTitle: site.brand.category,
        url: `${base}/about`,
        sameAs: [site.facebookUrl],
        worksFor: { "@id": `${base}/#organization` },
      },
    ],
  };
}
