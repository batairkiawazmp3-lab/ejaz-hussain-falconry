import Link from "next/link";
import type { Locale } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { getDictionary } from "@/locales";
import { href, type RouteKey } from "@/lib/routes";
import { HeaderNav } from "./HeaderNav";
import { LanguageSwitcher } from "./LanguageSwitcher";

const primaryKeys: RouteKey[] = ["about", "audience", "sponsorships", "packages", "portfolio", "mediaKit"];
const moreKeys: RouteKey[] = ["caseStudies", "howWeWork", "faq", "contact"];

export function SiteHeader({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const item = (k: RouteKey) => ({ href: href(locale, k), label: d.nav[k] });
  return (
    <header data-site-header className="sticky top-0 z-40 border-b border-line bg-obsidian/92 backdrop-blur-md">
      <div className="container-x relative flex h-[4.5rem] items-center justify-between gap-4">
        <Link href={href(locale, "home")} className="shrink-0 rounded-[3px]">
          <Logo locale={locale} />
        </Link>
        <HeaderNav
          primary={primaryKeys.map(item)}
          more={moreKeys.map(item)}
          moreLabel={d.nav.more}
          menuLabel={d.a11y.openMenu}
          closeLabel={d.a11y.closeMenu}
          navLabel={d.a11y.mainNav}
          cta={{ href: href(locale, "contact"), label: d.nav.cta }}
          languageSwitcher={
            <LanguageSwitcher
              locale={locale}
              label={d.meta.switchLabel}
              otherName={d.meta.otherLanguageName}
              fallbackHref={href(locale === "en" ? "ar" : "en", "home")}
            />
          }
        />
      </div>
    </header>
  );
}
