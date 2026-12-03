# Quality Assurance Report

**Date:** December 1, 2026
**Build tested:** production build (`next build` + `next start`), Next.js 16.4.6, Node.js 22
**Environment:** Linux build machine, headless Google Chrome (Playwright), axe-core 4, Lighthouse 12

All results below were measured, not estimated. The tests that could not be run here are listed at
the end.

## 1. Build and code checks

| Check | Result |
|---|---|
| `next build` | ✅ Passed — 30 pages + sitemap + robots statically generated |
| TypeScript (`tsc --noEmit`, strict mode) | ✅ No errors |
| Unresolved imports | ✅ None (build would fail otherwise) |
| `npm audit --omit=dev` | ✅ 0 vulnerabilities |
| `npm run check:content` (32 HTML files) | ✅ No unofficial emails, phone/WhatsApp/Messenger links, unlisted Facebook links or unreplaced placeholders |

## 2. Automated page checks — all 30 pages (EN + AR)

| Check | Result |
|---|---|
| Every page returns HTTP 200 | ✅ 30/30 |
| `lang` / `dir` attributes (`en`/`ltr`, `ar`/`rtl`) | ✅ 30/30 |
| Exactly one `<h1>`, no skipped heading levels | ✅ 30/30 |
| Unique `<title>` and meta description | ✅ 30 unique titles, 30 unique descriptions |
| Canonical URL + hreflang (en, ar, x-default) | ✅ 30/30 |
| Open Graph image | ✅ |
| JSON-LD valid; no ratings/reviews/awards/addresses | ✅ |
| All internal links resolve (crawl of every `href`) | ✅ 0 broken |
| All `mailto:` links go only to ejazhussainfalconry@gmail.com | ✅ |
| No `tel:`, WhatsApp or Messenger links | ✅ |
| Facebook links limited to the official profile and the 3 portfolio Reels | ✅ |
| External links use `target="_blank" rel="noopener noreferrer"` | ✅ |
| No unreplaced `{placeholders}`, "lorem", "TODO", "NaN", "undefined" | ✅ |
| Statistic pages show source dates | ✅ |
| Horizontal overflow at 360 px width | ✅ 0 px on all 30 pages |
| Browser console errors | ✅ None |
| axe-core WCAG 2.0/2.1/2.2 A & AA rules | ✅ 0 violations on all 30 pages |
| Unknown URL returns 404 (bilingual page) | ✅ |
| `/en/...` redirects to canonical English URL | ✅ 308 |
| Assets: robots, sitemap, OG image, icons, logo, both PDFs | ✅ 200 |

## 3. Interaction tests — 33 passed, 0 failed

Inquiry builder (tested in English and Arabic):
- Invalid email blocks the draft, shows an error, and moves focus to the field ✅
- "Open Email Draft" opens a `mailto:` draft addressed **only** to the official email ✅
- Subject includes the company name; body survives special characters (`& ? = # %`) and line breaks ✅
- No cc/bcc; attempted header injection via line breaks is neutralised ✅
- Status message says the email has **not** been sent yet ✅
- "Copy Inquiry" copies the full draft to the clipboard ✅

Navigation and other features:
- Mobile menu opens, closes with Escape, closes after navigation ✅
- Mobile menu and FAQ accordion work **with JavaScript disabled** ✅
- Page content renders with JavaScript disabled ✅
- First Tab press focuses "Skip to main content" ✅
- Language switcher keeps the same page (EN ↔ AR) ✅
- Desktop "More" menu opens and closes on outside click ✅
- Facebook player is **not** loaded until the visitor clicks "Load Facebook preview" ✅
- "Print / Save as PDF" triggers the browser print dialog ✅

## 4. Print / PDF

- PDFs generated from the live Media Kit pages with the print stylesheet: English 5 pages, Arabic 5
  pages (A4), white background, site navigation hidden, link URLs printed. ✅
- PDF text checked: no payout, revenue, phone or WhatsApp information. ✅

## 5. Lighthouse (measured on the local production server)

Mobile (Lighthouse default: simulated slow 4G + 4× CPU throttling):

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 89–94* | 100 | 100 | 100 | 2.9–3.0 s | 0 | 100–270 ms |
| `/media-kit` | 93 | 100 | 100 | 100 | 3.0 s | 0 | 160 ms |
| `/ar` | 89 | 100 | 100 | 100 | 3.0 s | 0 | 260 ms |
| `/ar/media-kit` | 93 | 100 | 100 | 100 | 2.9 s | 0 | 150 ms |
| `/audience` | 95 | 100 | 100 | 100 | 2.8 s | 0 | 140 ms |
| `/contact` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 100 ms |
| `/ar/contact` | 95 | 100 | 100 | 100 | 2.9 s | 0 | 100 ms |

\* Home was measured four times: 89, 94, 94 and one run with a Lighthouse trace error. The spread
comes from CPU timing (TBT) on the shared test machine.

Desktop preset: `/` and `/ar/media-kit` → **100 / 100 / 100 / 100** (LCP 0.6–0.7 s, CLS 0, TBT 0 ms).

Scores on Vercel's CDN will differ (usually faster TTFB) and should be re-measured after deployment
with PageSpeed Insights: https://pagespeed.web.dev

## 6. Visual review

Screenshots were reviewed for English desktop (1440 px / 1280 px) and Arabic mobile (390 px) on Home,
Media Kit, Audience, Contact, Packages and Sponsorships. Fixes made during review: Arabic compact
numbers ("12.76 مليون", "380 ألف+") were overflowing the stat grid — now fluid-sized per language;
print margins were dark — print now forces a light colour scheme; a stat could split across PDF pages
— now kept together.

## 7. Tests that could not be performed here

| Test | Why | What to do |
|---|---|---|
| Facebook in-app browser on a real phone | No physical device / Facebook app in this environment | After deploying, open the Media Kit link from the Facebook app on Android and iPhone |
| Facebook Reel embed playback | The build machine has no internet access to facebook.com; only verified that the correct player URL is created on click | Click "Load Facebook preview" on the live site; some Reels may not allow embedding — the card then still links to Facebook |
| Opening a real email app from "Open Email Draft" | Headless browser has no mail client; the generated `mailto:` URL was captured and verified instead | Test once on a phone and a desktop with a configured mail app |
| Live Vercel deployment and the URL `ejaz-hussain-falconry.vercel.app` | Deployment was not authorised in this session; name availability unknown | Deploy (README §4) and confirm the final address |
| Safari / Firefox rendering | Only Chromium available | Quick check on iPhone Safari recommended |
| Screen-reader testing with NVDA / VoiceOver | Not available; automated axe checks and semantic structure were verified | Optional manual check |
| Native-speaker proofreading of Arabic | Arabic was written professionally but not reviewed by a second person | Have a Gulf-region Arabic speaker read the Arabic pages before launch |

---

## Update — December 3, 2026: authorised photographs added

Re-run after adding six supplied photographs (hero, About, Sponsorships, Media Kit, field gallery,
share image):

- `next build`, TypeScript, `npm run check:content`: ✅ pass
- All 30 pages: 0 axe WCAG violations, 0 broken links, 0 console errors, no overflow at 360 px,
  unique titles/descriptions — ✅ 0 failures
- Interaction tests: ✅ 33 passed, 0 failed
- All photos have English and Arabic alt text; location (EXIF) metadata removed; served as
  responsive AVIF/WebP via Next.js with blur placeholders (CLS remains 0)
- Lighthouse mobile: `/` 91, `/ar` 89, `/about` 91, `/media-kit` 92 (Accessibility, Best Practices,
  SEO 100 each; LCP 3.0–3.2 s, CLS 0). Desktop `/`: 100 / 100 / 100 / 100.
- PDF media kits regenerated (5 pages each) with the cover portrait.
