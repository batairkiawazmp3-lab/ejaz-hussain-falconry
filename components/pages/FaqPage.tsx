import { ChevronDown } from "lucide-react";
import type { Locale } from "@/config/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { getContext } from "@/lib/i18n";

export function FaqPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const f = d.faq;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: f.items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
  return (
    <>
      <PageHero eyebrow={f.hero.eyebrow} title={f.hero.title} intro={f.hero.intro} />
      <Section tone="ivory">
        <div className="mx-auto max-w-3xl divide-y divide-line-ink border-y border-line-ink">
          {f.items.map((it, i) => (
            <details key={it.q} className="group" open={i === 0}>
              <summary className="flex min-h-14 items-center justify-between gap-6 py-5 text-start font-display text-lg text-ink md:text-xl">
                {it.q}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-gold-deep transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-6 text-ink-soft">{it.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <JsonLd data={jsonLd} />
      <FinalCta locale={locale} />
    </>
  );
}
