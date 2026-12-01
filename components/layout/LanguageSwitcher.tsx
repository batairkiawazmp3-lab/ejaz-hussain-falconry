"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/config/site";
import { switchLocalePath } from "@/lib/routes";

/** Links to the same page in the other language (full navigation: separate root layouts). */
export function LanguageSwitcher({
  locale,
  label,
  otherName,
  fallbackHref,
  className = "",
}: {
  locale: Locale;
  label: string;
  otherName: string;
  fallbackHref: string;
  className?: string;
}) {
  const pathname = usePathname();
  const target: Locale = locale === "en" ? "ar" : "en";
  const hrefValue = pathname ? switchLocalePath(pathname, target) : fallbackHref;
  return (
    <a
      href={hrefValue}
      hrefLang={target}
      lang={target}
      className={`inline-flex min-h-11 items-center gap-2 rounded-[3px] px-2 text-sm font-semibold text-sand hover:text-gold ${className}`}
    >
      <Languages aria-hidden="true" className="size-4" />
      <span>{otherName}</span>
      <span className="sr-only">({label})</span>
    </a>
  );
}
