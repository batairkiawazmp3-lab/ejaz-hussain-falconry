/** Numbered sequence — numbering is used only because the content is ordered. */
export function ProcessSteps({
  steps,
  light = false,
  columns = 5,
  locale,
}: {
  steps: { title: string; body: string }[];
  light?: boolean;
  columns?: 5 | 2;
  locale: "en" | "ar";
}) {
  const num = new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", { minimumIntegerDigits: 2 });
  const grid = columns === 5 ? "md:grid-cols-5" : "md:grid-cols-2";
  return (
    <ol className={`grid gap-x-8 gap-y-10 ${grid}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`relative border-t pt-5 print-avoid-break ${light ? "border-gold-deep/40" : "border-gold/40"}`}>
          <span aria-hidden="true" className={`font-display text-2xl tabular-nums print-accent ${light ? "text-gold-deep" : "text-gold"}`}>
            {num.format(i + 1)}
          </span>
          <h3 className={`mt-3 text-lg ${light ? "text-ink" : "text-ivory"}`}>{s.title}</h3>
          <p className={`mt-2 text-sm ${light ? "text-ink-soft" : "text-sand-soft/80"}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
