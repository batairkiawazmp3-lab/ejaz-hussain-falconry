import { site, type Locale } from "@/config/site";
import { legalEn, legalLastUpdated, type LegalKey } from "@/content/legal.en";
import { legalAr } from "@/content/legal.ar";
import { Section } from "@/components/ui/Section";
import { PhotoFigure } from "@/components/ui/Photo";
import { formatDate } from "@/lib/format";
import { getContext } from "@/lib/i18n";

export function LegalPage({ locale, doc }: { locale: Locale; doc: LegalKey }) {
  const { d } = getContext(locale);
  const content = (locale === "ar" ? legalAr : legalEn)[doc];
  const withEmail = (s: string) => s.split("{email}");
  const renderText = (s: string) =>
    withEmail(s).flatMap((part, i, arr) =>
      i < arr.length - 1
        ? [
            part,
            <a key={i} href={`mailto:${site.contactEmail}`} className="ltr-value text-gold-deep underline underline-offset-2">
              {site.contactEmail}
            </a>,
          ]
        : [part],
    );
  return (
    <>
      <section className="border-b border-line bg-obsidian print-light" aria-labelledby="page-title">
        <div className="container-x pb-14 pt-14 md:pt-20">
          <p className="mb-4 text-sm font-semibold text-gold">{d.footer.policies}</p>
          <h1 id="page-title" className="text-3xl text-ivory md:text-4xl">
            {content.title}
          </h1>
          <p className="mt-4 text-sm text-stone">
            {d.common.lastUpdated}: {formatDate(legalLastUpdated, locale)}
          </p>
        </div>
      </section>
      <Section tone="paper">
        {doc === "responsibleFalconry" ? (
          <PhotoFigure k="falconBathing" locale={locale} light aspect="aspect-[4/3]" position="50% 25%" sizes="(min-width: 768px) 672px, 92vw" className="mx-auto mb-12 max-w-[42rem]" />
        ) : null}
        <article className="prose-legal mx-auto max-w-[42rem] text-ink-soft">
          {content.intro.map((p) => (
            <p key={p} className="text-lg text-ink">
              {renderText(p)}
            </p>
          ))}
          {content.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{renderText(p)}</p>)}
              {s.list ? (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{renderText(li)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </Section>
    </>
  );
}
