import type { Locale } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoFigure } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { getContext } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function AboutPage({ locale }: { locale: Locale }) {
  const { d, fill } = getContext(locale);
  const a = d.about;
  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} intro={a.hero.intro} />

      <Section tone="dark">
        <div className="grid gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
          <PhotoFigure k="ejazFalconEmbrace" locale={locale} sizes="(min-width: 768px) 38vw, 90vw" position="50% 40%" className="mx-auto w-full max-w-sm md:max-w-none" />
          <div className="space-y-14">
            <div>
              <h2 className="text-2xl text-ivory md:text-3xl">{a.who.title}</h2>
              <div className="measure mt-6 space-y-4 text-sand-soft/90">
                {a.who.body.map((p) => (
                  <p key={p}>{fill(p)}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl text-ivory md:text-3xl">{a.represents.title}</h2>
              <div className="measure mt-6 space-y-4 text-sand-soft/90">
                {a.represents.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & vision as a quiet two-part statement */}
      <Section tone="olive">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {[a.mission, a.vision].map((m) => (
            <div key={m.title} className="border-s-2 border-gold/60 ps-6">
              <h2 className="text-lg font-semibold text-gold [font-family:var(--font-sans)] rtl:[font-family:var(--font-arabic)]">{m.title}</h2>
              <p className="mt-3 font-display text-xl leading-snug text-ivory md:text-2xl">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <h2 className="text-2xl text-ink md:text-3xl">{a.philosophy.title}</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-2 md:grid-cols-2">
          {a.philosophy.items.map((it) => (
            <div key={it.title} className="border-t border-line-ink py-6">
              <dt className="font-display text-xl text-ink">{it.title}</dt>
              <dd className="mt-1.5 text-ink-soft">{it.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="text-2xl text-ivory md:text-3xl">{a.audienceFocus.title}</h2>
            <div className="measure mt-6 space-y-4 text-sand-soft/90">
              {a.audienceFocus.body.map((p) => (
                <p key={p}>{fill(p)}</p>
              ))}
            </div>
            <ButtonLink href={href(locale, "audience")} variant="quiet" className="mt-6">
              {d.common.seeAllAnalytics}
            </ButtonLink>
          </div>
          <div className="space-y-10">
            {[a.authenticity, a.honesty].map((b) => (
              <div key={b.title} className="reading">
                <h2 className="text-xl text-ivory">{b.title}</h2>
                <p className="mt-2 text-sand-soft/85">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="olive">
        <div className="grid gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
          <PhotoFigure k="falconBathing" locale={locale} sizes="(min-width: 768px) 38vw, 90vw" className="mx-auto w-full max-w-sm md:max-w-none" />
          <div className="space-y-14">
            <div>
              <h2 className="text-2xl text-ivory md:text-3xl">{a.responsible.title}</h2>
              <p className="measure mt-5 text-sand-soft/90">{a.responsible.body}</p>
              <ButtonLink href={href(locale, "responsibleFalconry")} variant="quiet" className="mt-6">
                {a.responsible.cta}
              </ButtonLink>
            </div>
            <div>
              <h2 className="text-2xl text-ivory md:text-3xl">{a.objectives.title}</h2>
              <ul className="mt-6 space-y-3">
                {a.objectives.items.map((o) => (
                  <li key={o} className="grid grid-cols-[auto_1fr] gap-x-4 text-sand-soft/90">
                    <span aria-hidden="true" className="mt-2.5 size-2 rotate-45 bg-gold" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <FinalCta locale={locale} />
    </>
  );
}
