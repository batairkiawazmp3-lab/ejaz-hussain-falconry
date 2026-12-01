import { Mail } from "lucide-react";
import { site, type Locale } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { InquiryBuilder } from "@/components/sections/InquiryBuilder";
import { getContext } from "@/lib/i18n";
import { buildMailto } from "@/lib/mailto";

const quickOrder = ["general", "demo", "review", "ambassador", "agency", "mediaKit"] as const;

export function ContactPage({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const c = d.contact;
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} intro={c.hero.intro}>
        <div>
          <p className="text-sm text-sand">{d.common.officialContact}</p>
          <a
            href={buildMailto(c.types.general.subject, c.types.general.body)}
            className="ltr-value inline-block break-all font-display text-2xl text-gold underline decoration-gold/40 underline-offset-[6px] hover:decoration-gold md:text-3xl"
          >
            {site.contactEmail}
            <span className="sr-only"> {d.a11y.opensEmail}</span>
          </a>
          <p className="mt-2 text-sm text-stone">{d.common.onlyContactNote}</p>
        </div>
      </PageHero>

      <Section tone="olive" labelledBy="quick">
        <div className="grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 id="quick" className="text-2xl text-ivory md:text-3xl">
              {c.quickTitle}
            </h2>
            <p className="mt-3 text-sand-soft/85">{c.quickIntro}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {quickOrder.map((k) => {
              const tpl = c.types[k];
              return (
                <li key={k}>
                  <a
                    href={buildMailto(tpl.subject, tpl.body)}
                    className="flex min-h-14 items-center gap-3 border border-line bg-obsidian/40 px-4 py-3 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <Mail aria-hidden="true" className="size-4 shrink-0 text-gold" />
                    <span>{tpl.label}</span>
                    <span className="sr-only"> {d.a11y.opensEmail}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="builder">
        <div className="grid gap-12 lg:grid-cols-[8fr_4fr] lg:gap-16">
          <div>
            <h2 id="builder" className="text-2xl text-ink md:text-3xl">
              {c.builder.title}
            </h2>
            <p className="mb-8 mt-3 max-w-2xl text-ink-soft">{c.builder.intro}</p>
            <InquiryBuilder labels={c.builder} />
          </div>
          <aside className="lg:pt-16">
            <h2 className="text-xl text-ink">{c.sidebarTitle}</h2>
            <ul className="mt-4 space-y-3">
              {c.sidebar.map((s) => (
                <li key={s} className="border-t border-line-ink pt-3 text-sm text-ink-soft">
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
