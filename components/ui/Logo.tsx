import type { Locale } from "@/config/site";
import { site } from "@/config/site";
import { FalconMark } from "./FalconMark";

/** Typography-based identity with a telemetry-ring falcon mark. */
export function Logo({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  const isAr = locale === "ar";
  const main = tone === "dark" ? "text-ivory" : "text-ink";
  const sub = tone === "dark" ? "text-gold" : "text-gold-deep";
  return (
    <span className="flex items-center gap-3">
      <span className={`relative grid size-10 shrink-0 place-items-center rounded-full border ${tone === "dark" ? "border-gold/50" : "border-gold-deep/50"}`}>
        <span className={`absolute inset-1 rounded-full border ${tone === "dark" ? "border-gold/20" : "border-gold-deep/25"}`} />
        <FalconMark className={`relative w-6 ${sub}`} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.15rem] ${main}`}>{isAr ? site.brand.creatorAr : site.brand.creator}</span>{" "}
        <span className={`mt-1 text-[0.72rem] font-semibold tracking-[0.08em] ${sub}`}>{isAr ? "للصقارة" : "Falconry"}</span>
      </span>
    </span>
  );
}
