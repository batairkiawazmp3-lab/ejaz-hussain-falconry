import Image from "next/image";
import type { Locale } from "@/config/site";
import { photos, type PhotoKey } from "@/data/photos";
import { getDictionary } from "@/locales";

/**
 * Authorised photograph with localised alt text. Fills its parent, which must
 * be positioned and sized (e.g. "relative aspect-[4/5]").
 */
export function Photo({
  k,
  locale,
  sizes,
  priority = false,
  className = "",
  position = "50% 50%",
}: {
  k: PhotoKey;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  const d = getDictionary(locale);
  return (
    <Image
      src={photos[k]}
      alt={d.photos[k]?.alt ?? ""}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}

/** Photo with a visible caption underneath. */
export function PhotoFigure({
  k,
  locale,
  sizes,
  aspect = "aspect-[4/5]",
  light = false,
  position,
  className = "",
}: {
  k: PhotoKey;
  locale: Locale;
  sizes: string;
  aspect?: string;
  light?: boolean;
  position?: string;
  className?: string;
}) {
  const d = getDictionary(locale);
  return (
    <figure className={`print-avoid-break ${className}`}>
      <div className={`relative overflow-hidden rounded-[3px] ${aspect} ${light ? "bg-ink/5" : "bg-olive-deep"}`}>
        <Photo k={k} locale={locale} sizes={sizes} position={position} />
      </div>
      <figcaption className={`mt-3 text-sm ${light ? "text-ink-soft" : "text-stone"}`}>{d.photos[k]?.caption}</figcaption>
    </figure>
  );
}
