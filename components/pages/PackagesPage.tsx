import { Check } from "lucide-react";
import { site, type Locale } from "@/config/site";
import { packages, type PackagePrice } from "@/data/packages";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { getContext } from "@/lib/i18n";
import { buildMailto } from "@/lib/mailto";

function priceLabel(p: PackagePrice, locale: Locale, fromTpl: string) {
  const amount = new Intl.NumberFormat(locale === "ar" ? `ar-u-nu-${site.arabicDigits}` : "en-US", {
    style: "currency",
    currency: p.currency,
    maximumFractionDigits: 0,
  }).format(p.amount);
  return p.prefix === "from" ? fromTpl.replace("{price}", amount) : amount;
}

export function PackagesPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const pk = d.packages;
  return (
    <>
      <PageHero eyebrow={pk.hero.eyebrow} title={pk.hero.title} intro={pk.hero.intro} />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((p) => {
            const item = pk.items[p.id];
            const subject = `${d.common.requestQuote}: ${item.name} — ${d.meta.siteName}`;
            const body = `${d.contact.types.general.body.split("\n\n")[0]}\n\n${item.name}\n\n${d.contact.builder.fields.company}:\n${d.contact.builder.fields.website}:\n${d.contact.builder.fields.country}:\n${d.contact.builder.fields.timeline}:\n\n${d.contact.builder.emailOutro}`;
            const showPrice = site.showPublicPricing && p.price;
            return (
              <article
                key={p.id}
                className={`relative flex flex-col p-7 md:p-8 ${
                  p.highlighted ? "border border-gold bg-olive" : "border border-line bg-olive-deep/60"
                } ${p.id === "custom" ? "md:col-span-2" : ""}`}
              >
                {p.highlighted ? (
                  <p className="absolute -top-3 start-7 bg-gold px-2.5 py-0.5 text-xs font-semibold text-obsidian">{pk.popular}</p>
                ) : null}
                <h2 className="text-2xl text-ivory">{item.name}</h2>
                <p className="mt-2 text-sand-soft/80">{item.tagline}</p>
                <p className="mt-6 font-display text-xl text-gold">
                  {showPrice && p.price ? priceLabel(p.price, locale, pk.from) : pk.quoteNote}
                </p>
                <p className="mt-6 text-sm font-semibold text-sand">{pk.includes}</p>
                <ul className={`mt-3 gap-x-8 space-y-2.5 ${p.id === "custom" ? "sm:grid sm:grid-cols-2 sm:space-y-0 sm:gap-y-2.5" : ""}`}>
                  {item.deliverables.map((x) => (
                    <li key={x} className="grid grid-cols-[auto_1fr] gap-x-3 text-sm text-sand-soft/90">
                      <Check aria-hidden="true" className="mt-0.5 size-4 text-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <ButtonLink
                    href={buildMailto(subject, body)}
                    variant={p.highlighted ? "primary" : "secondary"}
                    className="w-full"
                    srHint={`${item.name} ${d.a11y.opensEmail}`}
                  >
                    {d.common.requestQuote}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="ivory" labelledBy="terms">
        <h2 id="terms" className="text-2xl text-ink md:text-3xl">
          {pk.termsTitle}
        </h2>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {pk.terms.map((x) => (
            <li key={x} className="border-t border-line-ink py-4 text-ink-soft">
              {x}
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
