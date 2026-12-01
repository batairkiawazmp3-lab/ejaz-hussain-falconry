/** Two-part donut chart with a visible text legend. */
export function Donut({
  primary,
  secondary,
  ariaLabel,
  light = false,
}: {
  primary: { label: string; value: number; display: string };
  secondary: { label: string; value: number; display: string };
  ariaLabel: string;
  light?: boolean;
}) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const total = primary.value + secondary.value;
  const p = (primary.value / total) * c;
  return (
    <figure className="flex flex-col items-start gap-6 sm:flex-row sm:items-center print-avoid-break">
      <svg viewBox="0 0 140 140" className="size-40 shrink-0 -rotate-90" role="img" aria-label={ariaLabel}>
        <circle cx="70" cy="70" r={r} fill="none" strokeWidth="16" className={light ? "stroke-ink/12" : "stroke-sand/15"} />
        <circle
          cx="70"
          cy="70"
          r={r}
          fill="none"
          strokeWidth="16"
          stroke="#c6a46a"
          strokeDasharray={`${p} ${c - p}`}
        />
      </svg>
      <figcaption className="space-y-3">
        <p>
          <span className={`block font-display text-3xl print-accent ${light ? "text-gold-deep" : "text-gold"}`}>{primary.display}</span>
          <span className={light ? "text-ink" : "text-ivory"}>{primary.label}</span>
        </p>
        <p>
          <span className={`block font-display text-xl ${light ? "text-ink-soft" : "text-sand"}`}>{secondary.display}</span>
          <span className={light ? "text-ink-soft" : "text-stone"}>{secondary.label}</span>
        </p>
      </figcaption>
    </figure>
  );
}
