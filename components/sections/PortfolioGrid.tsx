import { ExternalLink as ExternalIcon } from "lucide-react";
import { site, type Locale } from "@/config/site";
import { facebookEmbedUrl, portfolio, type PortfolioItem } from "@/data/portfolio";
import { FalconMark } from "@/components/ui/FalconMark";
import { formatCompact, formatDate } from "@/lib/format";
import { getContext } from "@/lib/i18n";
import { FacebookPreview } from "./FacebookPreview";

function ReelCard({
  item,
  index,
  locale,
  withPreview,
  level,
}: {
  item: PortfolioItem;
  index: number;
  locale: Locale;
  withPreview: boolean;
  level: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const { d, fill } = getContext(locale);
  const title = (locale === "ar" ? item.titleAr : item.titleEn) ?? fill(d.portfolio.cardTitle, { n: index + 1 });
  const views = formatCompact(item.displayedViews, locale, 2);
  return (
    <article className="group flex flex-col border border-line bg-olive-deep/60 print-avoid-break print-light">
      {/* Thumbnail: authorised image if provided, otherwise an original artwork placeholder */}
      <div className="relative aspect-[4/5] overflow-hidden border-b border-line bg-[radial-gradient(120%_80%_at_70%_10%,#31433a_0%,#1a241f_55%,#101310_100%)] no-print">
        {item.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.thumbnail} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
              <path d="M0 400 C 120 360 220 380 400 340 V500 H0Z" fill="#25332c" />
              <path d="M0 440 C 140 410 260 430 400 400 V500 H0Z" fill="#101310" opacity="0.7" />
              <circle cx="290" cy="130" r="70" fill="none" stroke="#c6a46a" strokeOpacity="0.25" />
              <circle cx="290" cy="130" r="110" fill="none" stroke="#c6a46a" strokeOpacity="0.12" />
            </svg>
            <FalconMark className="absolute start-[22%] top-[22%] w-1/2 text-sand/80" />
            <span className="absolute bottom-3 start-3 text-[0.7rem] text-stone">{d.portfolio.thumbnailNote}</span>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-lg text-ivory">{title}</Heading>
        {item.category ? <p className="mt-1 text-xs text-gold">{d.portfolio.categories[item.category]}</p> : null}
        <p className="mt-4">
          <span className="block font-display text-3xl text-gold tabular-nums print-accent">{fill(d.portfolio.viewsValue, { value: views })}</span>
          <span className="text-sm text-sand-soft/85">{d.portfolio.displayedViews}</span>
        </p>
        <p className="mt-1 text-xs text-stone">
          {d.common.source}: {d.common.sources.publicReel}. {fill(d.common.recordedFor, { date: formatDate(item.recordedFor, locale) })}.
        </p>
        <div className="mt-auto space-y-4 pt-5">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-print-url={item.url}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
          >
            {d.common.watchOnFacebook}
            <ExternalIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            <span className="sr-only">
              {title} {d.a11y.newTab}
            </span>
          </a>
          {withPreview && site.allowFacebookEmbeds ? (
            <FacebookPreview
              embedUrl={facebookEmbedUrl(item.url)}
              label={d.portfolio.loadPreview}
              notice={d.portfolio.previewNotice}
              fallback={d.portfolio.previewFallback}
              title={`${d.portfolio.previewTitle}: ${title}`}
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function PortfolioGrid({
  locale,
  featuredOnly = false,
  withPreview = false,
  headingLevel = 3,
}: {
  locale: Locale;
  featuredOnly?: boolean;
  withPreview?: boolean;
  headingLevel?: 2 | 3;
}) {
  const items = featuredOnly ? portfolio.filter((p) => p.featured) : portfolio;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <ReelCard key={item.id} item={item} index={i} locale={locale} withPreview={withPreview} level={headingLevel} />
      ))}
    </div>
  );
}
