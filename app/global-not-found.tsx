import type { Metadata } from "next";
import "./globals.css";
import { manrope, fraunces, cairo } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 — Ejaz Hussain Falconry",
  robots: { index: false },
};

/** Bilingual 404 for any URL that matches no route. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable} ${cairo.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-obsidian px-6 text-center text-sand-soft">
        <main>
          <p className="font-display text-6xl text-gold">404</p>
          <h1 className="mt-4 text-3xl text-ivory">Page not found</h1>
          <p className="mt-3">The page you are looking for does not exist or has moved.</p>
          <p lang="ar" dir="rtl" className="mt-6 font-[family-name:var(--font-cairo)] text-lg">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/" className="inline-flex min-h-11 items-center rounded-[3px] bg-gold px-5 font-semibold text-obsidian">
              Back to home
            </a>
            <a
              href="/ar"
              lang="ar"
              className="inline-flex min-h-11 items-center rounded-[3px] border border-sand/45 px-5 font-[family-name:var(--font-cairo)] font-semibold text-ivory"
            >
              العودة إلى الرئيسية
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
