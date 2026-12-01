/**
 * CENTRAL BRAND CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit this file to change brand-wide settings: contact email, Facebook link,
 * public URL, language settings, pricing visibility and SEO defaults.
 *
 * Statistics live in  data/stats.ts
 * Portfolio links in  data/portfolio.ts
 * Packages/prices in  data/packages.ts
 * Case studies in     data/case-studies.ts
 * Page copy in        locales/en.ts and locales/ar.ts
 * Legal text in       content/legal.en.ts and content/legal.ar.ts
 */

export const site = {
  brand: {
    name: "Ejaz Hussain Falconry",
    nameAr: "إعجاز حسين للصقارة",
    creator: "Ejaz Hussain",
    creatorAr: "إعجاز حسين",
    category: "Digital Creator",
    categoryAr: "صانع محتوى رقمي",
  },

  /**
   * The ONLY advertised business contact. Every email button, the inquiry
   * builder and structured data read from this value.
   */
  contactEmail: "ejazhussainfalconry@gmail.com",

  /** Official, verified social profile. Do not add unverified profiles. */
  facebookUrl: "https://www.facebook.com/profile.php?id=100004309667964",

  /**
   * Public base URL. NEXT_PUBLIC_SITE_URL (set in Vercel) takes priority.
   * The fallback is a SUGGESTED address only — confirm it after deployment.
   */
  siteUrlFallback: "https://ejaz-hussain-falconry.vercel.app",

  /** Language settings */
  locales: ["en", "ar"] as const,
  defaultLocale: "en" as const,
  /**
   * Digits used on the Arabic site. "latn" = 0123456789 (common in Gulf
   * business material), "arab" = ٠١٢٣٤٥٦٧٨٩.
   */
  arabicDigits: "latn" as "latn" | "arab",

  /**
   * PRICING VISIBILITY
   * false = packages show "Request a Quote" only (launch setting).
   * true  = packages that have a price in data/packages.ts show it publicly.
   */
  showPublicPricing: false,

  /**
   * Optional Facebook preview players on portfolio cards. When true, visitors
   * can choose to load Facebook's player (it is never loaded automatically).
   * When false, cards link to Facebook only.
   */
  allowFacebookEmbeds: true,

  seo: {
    titleTemplateEn: "%s | Ejaz Hussain Falconry",
    titleTemplateAr: "%s | إعجاز حسين للصقارة",
    ogImage: "/og-image.png",
    themeColor: "#101310",
  },

  /** Downloadable PDF media kits (regenerate with scripts/generate-media-kit-pdf.mjs) */
  mediaKitPdf: {
    en: "/media-kit/ejaz-hussain-falconry-media-kit-en.pdf",
    ar: "/media-kit/ejaz-hussain-falconry-media-kit-ar.pdf",
  },
} as const;

export type Locale = (typeof site.locales)[number];

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  const url = fromEnv && /^https?:\/\//.test(fromEnv) ? fromEnv : site.siteUrlFallback;
  return url.replace(/\/+$/, "");
}
