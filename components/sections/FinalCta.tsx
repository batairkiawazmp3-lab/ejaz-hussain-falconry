import { Mail } from "lucide-react";
import { site, type Locale } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { FalconMark } from "@/components/ui/FalconMark";
import { getContext } from "@/lib/i18n";
import { buildMailto } from "@/lib/mailto";
import { href } from "@/lib/routes";

export function FinalCta({ locale }: { locale: Locale }) {
  const { d } = getContext(locale);
  const general = d.contact.types.general;
  return (
    <section className="relative overflow-hidden bg-olive py-20 md:py-28 print-light" aria-labelledby="final-cta">
      <FalconMark className="pointer-events-none absolute -end-16 top-6 w-[28rem] max-w-[70vw] text-obsidian/25 rtl:-scale-x-100 no-print" />
      <div className="container-x relative">
        <h2 id="final-cta" className="max-w-3xl text-3xl text-ivory md:text-4xl">
          {d.home.final.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-sand-soft/90">{d.home.final.body}</p>
        <p className="mt-8 text-sm text-sand">{d.common.officialContact}</p>
        <a
          href={buildMailto(general.subject, general.body)}
          className="ltr-value mt-1 inline-block break-all font-display text-xl text-gold underline decoration-gold/40 underline-offset-[6px] hover:decoration-gold md:text-2xl print-accent"
        >
          {site.contactEmail}
          <span className="sr-only"> {d.a11y.opensEmail}</span>
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={buildMailto(general.subject, general.body)} srHint={d.a11y.opensEmail}>
            <Mail aria-hidden="true" className="size-4" />
            {d.common.sendInquiry}
          </ButtonLink>
          <ButtonLink href={href(locale, "mediaKit")} variant="secondary">
            {d.common.viewMediaKit}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
