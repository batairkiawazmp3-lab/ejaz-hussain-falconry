# Missing authorised assets and facts to confirm

The website is complete and publishable without these items. Where an asset is missing, the site
uses original illustrations (a falcon silhouette, telemetry rings and dune shapes) that are clearly
not photographs of Ejaz Hussain. The footer states this.

## Media assets (optional but recommended)

| Asset | Where it would be used | How to add it |
|---|---|---|
| Authorised portfolio thumbnails (3 images, portrait 4:5 or 9:16, ≥ 800 px wide, JPG/WebP) | Portfolio cards on Home and Portfolio pages | Save in `public/images/portfolio/`, set `thumbnail` in `data/portfolio.ts` |
| Authorised photograph(s) of Ejaz Hussain with a falcon | Could replace the hero illustration or appear on the About page | Supply the file; a developer can add it to `components/pages/HomePage.tsx` / `AboutPage.tsx` |
| Official logo (if one exists) | Header, footer, media kit, `public/logo.png`, `public/icon.svg` | Currently a typography-based identity with an original falcon mark |
| Confirmed categories for each portfolio Reel | Category label on portfolio cards | Set `category` in `data/portfolio.ts` (e.g. `"equipment"`) |
| Short reviewed titles for each portfolio Reel (EN + AR) | Card titles (currently "Portfolio Reel 1/2/3") | Set `titleEn` / `titleAr` only after the video has been reviewed |

## Facts to confirm with the owner

| Item | Current handling |
|---|---|
| Exact capture date of the **lifetime** country and age distributions | Labelled "Recorded for the December 1, 2026 media-kit review" (`recordedFor` in `data/stats.ts`) |
| Capture date of the featured Reel's metrics and the portfolio view counts | Same label as above |
| Whether the lifetime distribution describes followers or viewers | Labelled "Lifetime audience" exactly as the dashboard calls it |
| Final public URL after deployment | Suggested `https://ejaz-hussain-falconry.vercel.app` — not verified (see README §4) |
| Which languages sponsored content itself will use | The site says Arabic and English **proposals** are welcome and the language approach is agreed per campaign — it does not promise Arabic-language videos |

## Not included on purpose

Testimonials, previous sponsor logos, awards, certifications, years of experience, phone numbers,
WhatsApp, addresses, rates and any monetisation figures — none were supplied as verified facts, so
none are shown.
