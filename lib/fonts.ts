import localFont from "next/font/local";

/** Self-hosted variable fonts (SIL Open Font License) — no external requests. */
export const manrope = localFont({
  src: "../app/fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const fraunces = localFont({
  src: "../app/fonts/fraunces-latin-wght-normal.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});

export const cairo = localFont({
  src: "../app/fonts/cairo-arabic-wght-normal.woff2",
  variable: "--font-cairo",
  weight: "200 1000",
  display: "swap",
});
