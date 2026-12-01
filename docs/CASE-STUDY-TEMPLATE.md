# Case study template — verified sponsored campaigns

Use this only for real, completed campaigns, with the brand's **written permission** to publish its
name and results. Never estimate or round up numbers; copy them from platform analytics.

## 1. Collect

- Brand name (with permission) and campaign name
- Objective and target markets
- Deliverables (e.g. 2 Reels + 2 Stories) and publication dates
- Disclosure used (e.g. Meta "Paid partnership" label)
- From Facebook insights, for each piece and in total: views, individual viewers, engagement,
  average watch time, average % watched, comments, shares, audience countries
- Link clicks / offer-code uses — only if the platform or the brand provides them
- Date the analytics were recorded

## 2. Add the data — `data/case-studies.ts`

```ts
{
  id: "brandname-2027-03",
  kind: "sponsored",
  publishedOn: "2027-03-10",
  recordedFor: "2027-04-10",
  client: "Brand Name",            // only with written permission
  metrics: [
    { key: "views", value: 250000, format: "compact" },
    { key: "viewers", value: 180000, format: "number" },
    { key: "engagement", value: 9000, format: "number" },
    { key: "avgWatchTime", value: 12, format: "seconds" },
  ],
  countries: [{ code: "SA", pct: 22.1 }, { code: "AE", pct: 14.0 }],
  otherPct: 63.9,
},
```

Country codes need a translated name in `common.countries` in both `locales/en.ts` and
`locales/ar.ts` (SA, AE, QA, KW, BH, OM, PK, IN, IQ, EG, SY, LY already exist).

## 3. Add the text — `locales/en.ts` and `locales/ar.ts`

Under `caseStudies.items`, add an entry with the same `id`, copying the structure of
`"organic-reel-2026-11"`: `title`, `summary`, `organicNotice` (use it for a short disclosure note,
e.g. "This was a paid partnership with Brand Name, disclosed with Meta's paid partnership label."),
`overviewTitle`, `overview`, `audienceTitle`, `audienceBody`, `insightsTitle`, `insights`.

## 4. Check

```bash
npm run build && npm run check:content
```
