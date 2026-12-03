# Ejaz Hussain Falconry — Sponsorship Website & Media Kit

The official bilingual (English / Arabic) sponsorship website and public media kit for
**Ejaz Hussain Falconry / إعجاز حسين للصقارة**.

- **Built with:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Lucide icons
- **Rendering:** all 30 pages (15 English + 15 Arabic) are statically generated
- **Backend:** none — no database, no API keys, no server-side forms, no tracking
- **Hosting:** Vercel-ready (free Hobby plan is sufficient)

---

## 1. Run it on your computer

Requirements: **Node.js 20.9 or newer** (https://nodejs.org).

```bash
npm install        # install dependencies (first time only)
npm run dev        # development server → http://localhost:3000
```

Production check:

```bash
npm run build          # builds every page; fails on TypeScript errors
npm start              # serves the production build → http://localhost:3000
npm run check:content  # scans built pages for unofficial contacts, links or placeholders
npm run typecheck      # TypeScript only
```

---

## 2. Pages and routes

| Page | English | Arabic |
|---|---|---|
| Home | `/` | `/ar` |
| About | `/about` | `/ar/about` |
| Audience & Analytics | `/audience` | `/ar/audience` |
| **Media Kit** | `/media-kit` | `/ar/media-kit` |
| Sponsorship Opportunities | `/sponsorships` | `/ar/sponsorships` |
| Partnership Packages | `/packages` | `/ar/packages` |
| Portfolio | `/portfolio` | `/ar/portfolio` |
| Case Studies | `/case-studies` | `/ar/case-studies` |
| Brand Collaboration Process | `/how-we-work` | `/ar/how-we-work` |
| FAQ | `/faq` | `/ar/faq` |
| Contact | `/contact` | `/ar/contact` |
| Privacy Policy | `/privacy` | `/ar/privacy` |
| Terms of Use | `/terms` | `/ar/terms` |
| Advertising Disclosure | `/advertising-disclosure` | `/ar/advertising-disclosure` |
| Responsible Falconry Policy | `/responsible-falconry` | `/ar/responsible-falconry` |

Also generated: `/sitemap.xml`, `/robots.txt`, a bilingual 404 page, and the PDF media kits in
`/media-kit/…pdf`.

---

## 3. How to update the website (which file to edit)

All frequently changed information lives in a few files. You never need to edit the same
number in more than one place.

| What you want to change | File |
|---|---|
| Business email, Facebook link, public URL, Arabic digit style, **show/hide prices**, Facebook previews on/off | `config/site.ts` |
| **Followers, views, engagement, dates, countries, age groups, featured Reel numbers** | `data/stats.ts` |
| Portfolio Reels (add/remove links, view counts, authorised thumbnails, categories) | `data/portfolio.ts` |
| Package prices (for a future public rate card) and the highlighted package | `data/packages.ts` |
| Case studies (add verified sponsored campaigns later) | `data/case-studies.ts` + `docs/CASE-STUDY-TEMPLATE.md` |
| Any English text on the site (headings, buttons, FAQ, email templates, SEO titles) | `locales/en.ts` |
| Any Arabic text on the site | `locales/ar.ts` |
| Privacy Policy, Terms, Advertising Disclosure, Responsible Falconry (EN / AR) | `content/legal.en.ts`, `content/legal.ar.ts` |
| Photos and their captions | `assets/photos/`, `data/photos.ts`, `locales/*.ts` → `photos` |
| Colours, fonts, spacing | `app/globals.css` (design tokens at the top) |
| Print / PDF layout | `styles/print.css` |

### Updating statistics (typical monthly update)

1. Open `data/stats.ts`.
2. Change the numbers **and** their dates (`checkedOn`, `start`, `end`, `recordedFor`).
3. Run `npm run build` to check, then redeploy (pushing to GitHub redeploys automatically on Vercel).
4. Regenerate the PDF media kits (section 6).

Text such as "742K+ Facebook followers" or "97.1% of views came from non-followers" is filled in
automatically from `data/stats.ts` through `{placeholders}` in the translation files — keep the
placeholders when editing copy.

### Translations

`locales/ar.ts` must contain exactly the same keys as `locales/en.ts`. If you add a key in English
and forget the Arabic, `npm run build` will stop with a TypeScript error that names the missing key.

### Publishing a rate card later

1. Add prices in `data/packages.ts`, e.g. `price: { amount: 1500, currency: "USD", prefix: "from" }`.
2. Set `showPublicPricing: true` in `config/site.ts`.

Packages without a price continue to show "Request a Quote". Never publish Meta payout or
monetisation figures.

### Photos

Site photographs live in `assets/photos/` and are registered in `data/photos.ts`; their alt text and
captions (English and Arabic) are in `locales/*.ts` under `photos`. To swap a photo, replace the file
with one of a similar shape and the same name. Next.js serves them automatically as responsive
AVIF/WebP. Remove location (EXIF) data from new photos before adding them.

For a portfolio thumbnail put the image in `public/images/portfolio/` and set
`thumbnail: "/images/portfolio/your-file.jpg"` on that Reel in `data/portfolio.ts`. Only use images
that Ejaz Hussain has authorised, and only real frames from that Reel.

### Adding a new page

1. Create the page component in `components/pages/`.
2. Add the route to `lib/routes.ts` and to the list in `scripts/generate-routes.mjs`.
3. Add its texts (including `seo.<key>`) to `locales/en.ts` and `locales/ar.ts`.
4. Run `npm run generate:routes`, then `npm run build`.

---

## 4. Deploy to Vercel (free)

No environment variables are required. Optional: `NEXT_PUBLIC_SITE_URL` (see `.env.example`).

**Option A — through GitHub (recommended, auto-redeploys on every change)**

1. Create a free GitHub repository (e.g. `ejaz-hussain-falconry`) and upload this folder
   (everything except `node_modules` and `.next`).
2. Sign in at https://vercel.com with GitHub → **Add New… → Project** → import the repository.
3. Framework preset: **Next.js** (detected automatically). Leave build settings as default.
4. Project name: `ejaz-hussain-falconry` → **Deploy**.
5. Vercel shows the live address, normally `https://ejaz-hussain-falconry.vercel.app`
   (if that name is taken, Vercel assigns a different one).

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel            # first deploy (preview) — answer the prompts
vercel --prod     # production deploy
```

**After the first deploy**

- If your address is **not** exactly `https://ejaz-hussain-falconry.vercel.app`, go to
  Vercel → Project → Settings → Environment Variables, add
  `NEXT_PUBLIC_SITE_URL = https://<your-address>` and redeploy. This fixes canonical links,
  hreflang, the sitemap and social previews.
- Open `https://<your-address>/media-kit` and `/ar/media-kit` to confirm they load without login.
- Optional: submit `https://<your-address>/sitemap.xml` in Google Search Console.

A custom domain can be added later in Vercel → Project → Settings → Domains (buying a domain is
a paid step and is not required).

---

## 5. Add the Media Kit link to Facebook

Facebook's Professional Mode profiles can show links on the profile. The exact menu names change
over time, so use whichever of these your profile shows:

1. On Facebook, go to the profile **https://www.facebook.com/profile.php?id=100004309667964**.
2. Tap **Edit profile** (or **Edit public details**).
3. Look for **Links / Websites → Add a link**, or, if your account has it, the
   **Media kit** field in the Professional Dashboard / creator tools.
4. Paste the deployed URL, for example: `https://ejaz-hussain-falconry.vercel.app/media-kit`
   (Arabic version: `…/ar/media-kit`).
5. Set visibility to **Public** and save.
6. Open the profile from a logged-out browser or another account and tap the link to check it opens
   the Media Kit in Facebook's in-app browser.

The Media Kit page was tested at mobile widths and has no login, pop-ups or cookie banners, so it
works inside Facebook's in-app browser.

---

## 6. Regenerating the PDF media kits

The PDFs in `public/media-kit/` were generated from the live Media Kit pages. After changing
statistics:

```bash
npm i -D playwright && npx playwright install chromium   # one-time setup
npm run build && npm start                                # terminal 1
npm run pdf                                               # terminal 2
```

Visitors can also always use **Print / Save as PDF** on the Media Kit page, which uses the current
data and a dedicated print stylesheet.

---

## 7. Privacy, security and policy decisions (built in)

- Only one advertised contact: **ejazhussainfalconry@gmail.com** (all buttons, templates, inquiry
  builder and structured data read it from `config/site.ts`).
- No phone, WhatsApp, Messenger, personal email, address, bank, tax or payout details anywhere.
- No cookies, analytics, Meta Pixel or third-party scripts. Facebook's player loads **only** when a
  visitor clicks "Load Facebook preview" (can be switched off with `allowFacebookEmbeds: false`).
- The inquiry builder runs in the browser and opens an email draft; nothing is sent or stored.
- Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, etc.) are set in
  `next.config.ts`. If you ever add a third-party service, update the CSP there **and** the Privacy
  Policy.
- Structured data contains only verifiable facts — no ratings, reviews, awards or addresses.

If analytics are wanted later, choose a privacy-friendly option, get the owner's approval, and update
`content/legal.*.ts` before enabling it.

---

## 8. Project structure

```
app/                 routes: (en)/… English, (ar)/ar/… Arabic, sitemap, robots, 404, fonts, globals.css
components/
  layout/            header, footer, navigation, language switcher, <html> shell
  pages/             one component per page (shared by both languages)
  sections/          reusable sections: charts, portfolio, inquiry builder, media-kit actions…
  charts/            accessible bar and donut charts (no chart library)
  ui/                buttons, section wrappers, logo, illustrations
config/site.ts       central brand configuration
data/                statistics, portfolio, packages, case studies
locales/             English and Arabic copy
content/             legal and policy drafts (EN / AR)
lib/                 formatting, routes, SEO, email-link builder
styles/print.css     print / PDF stylesheet
scripts/             route generator, content checker, PDF generator
docs/                QA report, missing assets, legal review notes, case-study template
public/              icons, Open Graph image, logo, PDFs, authorised images
```

See also: `docs/QA-REPORT.md`, `docs/MISSING-ASSETS.md`, `docs/LEGAL-REVIEW.md`,
`docs/CASE-STUDY-TEMPLATE.md`.

---

## 9. Troubleshooting

- **`Bus error` or a crash right after `▲ Next.js` when building** — an `npm install` was interrupted
  and left a damaged native file. Delete the `node_modules` folder and run `npm install` again.
- **Port 3000 already in use** — run `npm run dev -- -p 3001`.
- **Arabic text shows in a fallback font** — clear the browser cache; fonts are self-hosted in `app/fonts/`.
