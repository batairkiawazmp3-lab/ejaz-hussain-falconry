import Link from "next/link";
import { site, type Locale } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { getDictionary } from "@/locales";
import { t } from "@/lib/format";
import { buildMailto } from "@/lib/mailto";
import { href, type RouteKey } from "@/lib/routes";

export function SiteFooter({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const cols: { title: string; keys: RouteKey[] }[] = [
    { title: d.footer.explore, keys: ["home", "about", "audience", "portfolio", "caseStudies"] },
    { title: d.footer.partner, keys: ["mediaKit", "sponsorships", "packages", "howWeWork", "faq", "contact"] },
    { title: d.footer.policies, keys: ["privacy", "terms", "advertisingDisclosure", "responsibleFalconry"] },
  ];
  const general = d.contact.types.general;
  return (
    <footer data-site-footer className="border-t border-line bg-obsidian">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo locale={locale} />
          <p className="mt-5 text-sm text-sand-soft/80">{d.footer.tagline}</p>
          <p className="mt-8 text-sm font-semibold text-ivory">{d.footer.contactTitle}</p>
          <a
            href={buildMailto(general.subject, general.body)}
            className="ltr-value mt-1 inline-block break-all text-sm text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
          >
            {site.contactEmail}
            <span className="sr-only"> {d.a11y.opensEmail}</span>
          </a>
          <p className="mt-3">
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sand-soft underline decoration-sand/30 underline-offset-4 hover:text-ivory"
            >
              {d.common.visitFacebook}
              <span className="sr-only"> {d.a11y.newTab}</span>
            </a>
          </p>
        </div>
        <nav aria-label={d.a11y.footerNav} className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-sm font-semibold text-gold">{col.title}</p>
              <ul className="space-y-2.5">
                {col.keys.map((k) => (
                  <li key={k}>
                    <Link href={href(locale, k)} className="text-sm text-sand-soft/85 hover:text-ivory">
                      {d.nav[k]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-stone md:flex-row md:justify-between md:gap-8">
          <p>{t(d.footer.rights, { year: new Date().getFullYear() })}</p>
          <p className="max-w-2xl md:text-end">
            {d.footer.statsNote} {d.footer.artNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
