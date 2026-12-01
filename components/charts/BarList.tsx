import type { ReactNode } from "react";

export type BarItem = { label: string; value: number; display: string; muted?: boolean };

/**
 * Accessible horizontal bar chart. The list itself carries the labels and
 * values as text, so it reads correctly without the visual bars.
 */
export function BarList({
  items,
  title,
  caption,
  ariaLabel,
  light = false,
  max = 40,
  tableLabels,
}: {
  items: BarItem[];
  title?: string;
  caption?: ReactNode;
  ariaLabel: string;
  light?: boolean;
  /** Value that fills the full bar width (keeps different charts comparable). */
  max?: number;
  tableLabels: { summary: string; label: string; value: string };
}) {
  const labelCls = light ? "text-ink" : "text-ivory";
  const valueCls = light ? "text-gold-deep" : "text-gold";
  const track = light ? "bg-ink/8" : "bg-sand/10";
  return (
    <figure className="print-avoid-break">
      {title ? <figcaption className={`mb-5 font-display text-xl ${labelCls}`}>{title}</figcaption> : null}
      <ul aria-label={ariaLabel} className="space-y-3.5">
        {items.map((it) => (
          <li key={it.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
              <span className={it.muted ? (light ? "text-ink-soft" : "text-stone") : labelCls}>{it.label}</span>
              <span className={`font-semibold tabular-nums print-accent ${valueCls}`}>{it.display}</span>
            </div>
            <div className={`h-2 overflow-hidden rounded-full print-track ${track}`} aria-hidden="true">
              <div
                className={`h-full rounded-full print-bar ${it.muted ? (light ? "bg-ink/25" : "bg-sand/30") : "bg-gold"}`}
                style={{ width: `${Math.min(100, (it.value / max) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      {caption}
      <details className="mt-3 no-print">
        <summary className={`text-xs underline underline-offset-4 ${light ? "text-ink-soft" : "text-stone"}`}>
          {tableLabels.summary}
        </summary>
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className={light ? "text-ink-soft" : "text-stone"}>
              <th scope="col" className="py-1 text-start font-medium">{tableLabels.label}</th>
              <th scope="col" className="py-1 text-end font-medium">{tableLabels.value}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.label} className={`border-t ${light ? "border-line-ink" : "border-line"}`}>
                <th scope="row" className="py-1.5 text-start font-normal">{it.label}</th>
                <td className="py-1.5 text-end tabular-nums">{it.display}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
