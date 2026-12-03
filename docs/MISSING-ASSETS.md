# Missing authorised assets and facts to confirm

The website is complete and publishable without these items. Where an asset is missing, the site
uses original illustrations (a falcon silhouette, telemetry rings and dune shapes) that are clearly
not photographs of Ejaz Hussain. The footer states this.

## Photographs

**Added (December 3, 2026)** — supplied by Ejaz Hussain Falconry and now used on the site
(files in `assets/photos/`, cropped and resized, location metadata removed):

| File | Used on |
|---|---|
| `ejaz-white-falcon.jpg` | Home hero (arched portrait), Media Kit cover, social-share image |
| `ejaz-falcon-event.jpg` | Home, "About the creator" |
| `ejaz-falcon-embrace.jpg` | About page; Home "From the field" |
| `falcon-tracking-transmitter.jpg` | Home "From the field" |
| `falcon-transmitter-profile.jpg` | Sponsorships page (tracking equipment in use) |
| `falcon-desert-sky.jpg` | Home "From the field" — cropped so the prey is not shown |
| `falcon-bathing.jpg` (added later on December 3) | About page (responsible falconry) and the Responsible Falconry Policy page — cropped to remove the insect lamp |

Supplied but **not used**, with reasons:
- Falcon on a block perch eating — raw meat in the beak is not ideal for a premium advertiser page.
- "Golden Falconry Heritage" banner — text and a different logo are baked into the image, and its
  city-skyline background is composited; the same portrait is used on its own instead.
- A third near-identical transmitter photo.
- A small (206 px) bathing-falcon image — too low resolution; the full-size version is used instead.

## Still optional

| Asset | Where it would be used | How to add it |
|---|---|---|
| Authorised thumbnails for the 3 portfolio Reels (portrait 4:5 or 9:16, ≥ 800 px wide) | Portfolio cards — photos above were **not** used as thumbnails because they are not frames from those Reels | Save in `public/images/portfolio/`, set `thumbnail` in `data/portfolio.ts` |
| Official logo (if one exists) | Header, footer, media kit, `public/logo.png`, `public/icon.svg` | Currently a typography-based identity with an original falcon mark |
| Confirmed categories and reviewed titles for each portfolio Reel | Portfolio cards | Set `category`, `titleEn`, `titleAr` in `data/portfolio.ts` |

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
