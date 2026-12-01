import type { ReactNode } from "react";

type Tone = "dark" | "olive" | "ivory" | "paper";

const tones: Record<Tone, string> = {
  dark: "bg-obsidian text-sand-soft",
  olive: "bg-olive-deep text-sand-soft",
  ivory: "on-light bg-ivory text-ink",
  paper: "on-light bg-paper text-ink",
};

export function Section({
  children,
  tone = "dark",
  id,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 md:py-24 print-light ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  light = false,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-10 max-w-2xl md:mb-14 ${className}`}>
      {eyebrow ? (
        <p className={`mb-3 text-sm font-semibold print-accent ${light ? "text-gold-deep" : "text-gold"}`}>{eyebrow}</p>
      ) : null}
      <h2 id={id} className={`text-2xl md:text-3xl ${light ? "text-ink" : "text-ivory"}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-4 text-lg ${light ? "text-ink-soft" : "text-sand-soft/85"}`}>{intro}</p> : null}
    </div>
  );
}

/** Small source/date caption shown under every statistic or chart. */
export function SourceNote({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mt-3 text-xs ${light ? "text-ink-soft" : "text-stone"}`}>{children}</p>;
}
