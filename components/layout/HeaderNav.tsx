"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

type Item = { href: string; label: string };

function isActive(pathname: string | null, hrefValue: string) {
  if (!pathname) return false;
  const p = pathname.replace(/\/+$/, "") || "/";
  return p === hrefValue;
}

/**
 * Desktop navigation + "More" menu + mobile menu.
 * Built on <details>, so menus still open and work without JavaScript;
 * with JavaScript they close on navigation, outside click and Escape.
 */
export function HeaderNav({
  primary,
  more,
  moreLabel,
  menuLabel,
  closeLabel,
  navLabel,
  cta,
  languageSwitcher,
}: {
  primary: Item[];
  more: Item[];
  moreLabel: string;
  menuLabel: string;
  closeLabel: string;
  navLabel: string;
  cta: Item;
  languageSwitcher: React.ReactNode;
}) {
  const pathname = usePathname();
  const moreRef = useRef<HTMLDetailsElement>(null);
  const mobileRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    moreRef.current?.removeAttribute("open");
    mobileRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      for (const ref of [moreRef, mobileRef]) {
        if (ref.current?.open) {
          ref.current.removeAttribute("open");
          ref.current.querySelector("summary")?.focus();
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      const el = moreRef.current;
      if (el?.open && !el.contains(e.target as Node)) el.removeAttribute("open");
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const linkCls = (active: boolean) =>
    `relative inline-flex min-h-11 items-center px-2.5 text-sm transition-colors ${
      active ? "text-gold" : "text-sand-soft hover:text-ivory"
    }`;

  return (
    <>
      <nav aria-label={navLabel} className="hidden items-center gap-1 xl:flex">
        <ul className="flex items-center">
          {primary.map((it) => {
            const active = isActive(pathname, it.href);
            return (
              <li key={it.href}>
                <Link href={it.href} className={linkCls(active)} aria-current={active ? "page" : undefined}>
                  {it.label}
                </Link>
              </li>
            );
          })}
          <li>
            <details ref={moreRef} className="group relative">
              <summary className={`${linkCls(more.some((m) => isActive(pathname, m.href)))} gap-1`}>
                {moreLabel}
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="absolute end-0 top-full z-50 mt-2 min-w-52 border border-line bg-olive-deep py-2 shadow-2xl shadow-black/40">
                {more.map((it) => {
                  const active = isActive(pathname, it.href);
                  return (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        aria-current={active ? "page" : undefined}
                        className={`block px-4 py-2.5 text-sm ${active ? "text-gold" : "text-sand-soft hover:bg-olive hover:text-ivory"}`}
                      >
                        {it.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        </ul>
        <span className="mx-2 h-5 w-px bg-line" aria-hidden="true" />
        {languageSwitcher}
        <Link
          href={cta.href}
          className="ms-2 inline-flex min-h-11 items-center rounded-[3px] bg-gold px-4 text-sm font-semibold text-obsidian transition-colors hover:bg-sand"
        >
          {cta.label}
        </Link>
      </nav>

      {/* Mobile */}
      <div className="flex items-center gap-1 xl:hidden">
        {languageSwitcher}
        <details ref={mobileRef} className="group">
          <summary
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[3px] border border-line text-ivory"
          >
            <Menu aria-hidden="true" className="size-5 group-open:hidden" />
            <X aria-hidden="true" className="hidden size-5 group-open:block" />
            <span className="sr-only group-open:hidden">{menuLabel}</span>
            <span className="sr-only hidden group-open:inline">{closeLabel}</span>
          </summary>
          <nav
            aria-label={navLabel}
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-obsidian shadow-2xl shadow-black/50"
          >
            <ul className="container-x grid gap-px py-4">
              {[...primary, ...more].map((it) => {
                const active = isActive(pathname, it.href);
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center border-b border-line text-base ${active ? "text-gold" : "text-sand-soft"}`}
                    >
                      {it.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-5">
                <Link
                  href={cta.href}
                  className="flex min-h-12 items-center justify-center rounded-[3px] bg-gold font-semibold text-obsidian"
                >
                  {cta.label}
                </Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </>
  );
}
