import type { ReactNode } from "react";
import type { Locale } from "@/config/site";
import { cairo, fraunces, manrope } from "@/lib/fonts";
import { getDictionary } from "@/locales";
import { siteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Shared <html> shell for the English and Arabic root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const d = getDictionary(locale);
  const fonts = locale === "ar" ? `${cairo.variable} ${manrope.variable}` : `${manrope.variable} ${fraunces.variable}`;
  return (
    <html lang={d.meta.htmlLang} dir={d.meta.dir} className={fonts}>
      <body>
        <a
          href="#main"
          data-skip-link
          className="sr-only z-[60] rounded-[3px] bg-gold px-4 py-3 font-semibold text-obsidian focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {d.a11y.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <JsonLd data={siteJsonLd(locale)} />
      </body>
    </html>
  );
}
