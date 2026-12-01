import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet" | "dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-gold text-obsidian hover:bg-sand border border-gold hover:border-sand",
  secondary:
    "border border-sand/45 text-ivory hover:border-gold hover:text-gold",
  quiet: "text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold px-0!",
  dark: "bg-obsidian text-ivory border border-obsidian hover:bg-olive",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold transition-colors duration-200 print:hidden";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Screen-reader-only suffix, e.g. "(opens in a new tab)" */
  srHint?: string;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className = "", srHint, external }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`;
  const isMail = href.startsWith("mailto:");
  if (external || isMail || href.startsWith("http") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external || href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {srHint ? <span className="sr-only"> {srHint}</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {srHint ? <span className="sr-only"> {srHint}</span> : null}
    </Link>
  );
}

/** Plain external link with security attributes and a screen-reader hint. */
export function ExternalLink({
  href,
  children,
  className = "",
  srHint,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  srHint: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {srHint}</span>
    </a>
  );
}
