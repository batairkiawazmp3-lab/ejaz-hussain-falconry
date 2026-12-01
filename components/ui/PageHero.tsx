import type { ReactNode } from "react";
import { HorizonLines } from "./HorizonLines";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-obsidian print-light" aria-labelledby="page-title">
      <HorizonLines className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-olive no-print" />
      <div className="container-x relative pb-16 pt-14 md:pb-24 md:pt-20">
        <p className="mb-4 text-sm font-semibold text-gold print-accent">{eyebrow}</p>
        <h1 id="page-title" className="max-w-4xl text-3xl text-ivory md:text-4xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-sand-soft/90">{intro}</p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
