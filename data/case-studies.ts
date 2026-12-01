/**
 * CASE STUDIES
 * ---------------------------------------------------------------------------
 * Only publish case studies backed by verified analytics. Never publish
 * fictional clients, logos, results or testimonials.
 *
 * The first entry is the organic November 6, 2026 Reel. Its numbers are read
 * from data/stats.ts (featuredReel), so they stay consistent site-wide.
 *
 * ADDING A FUTURE SPONSORED CAMPAIGN
 *  1. Get the client's written permission to publish the campaign and its name.
 *  2. Copy the template in docs/CASE-STUDY-TEMPLATE.md.
 *  3. Add an entry with kind: "sponsored" and the verified metrics.
 *  4. Add translated text in locales/en.ts and locales/ar.ts under
 *     caseStudies.items.<id>, mirroring the "organic-reel-2026-11" entry.
 */

import { featuredReel } from "./stats";

export type CaseStudyMetric = {
  /** key used for the translated label in locales: caseStudies.metricLabels.<key> */
  key: string;
  value: number;
  format: "number" | "compact" | "percent" | "seconds";
  approx?: boolean;
};

export type CaseStudy = {
  id: string;
  kind: "organic" | "sponsored";
  publishedOn: string;
  recordedFor: string;
  /** Client name — only with written permission. null for organic content. */
  client: string | null;
  metrics: CaseStudyMetric[];
  countries: { code: string; pct: number }[];
  otherPct: number;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "organic-reel-2026-11",
    kind: "organic",
    publishedOn: featuredReel.publishedOn,
    recordedFor: featuredReel.recordedFor,
    client: null,
    metrics: [
      { key: "views", value: featuredReel.viewsApprox, format: "compact", approx: true },
      { key: "viewers", value: featuredReel.viewers, format: "number" },
      { key: "engagement", value: featuredReel.engagement, format: "number" },
      { key: "qualifiedViews", value: featuredReel.qualifiedViews, format: "number" },
      { key: "avgWatchTime", value: featuredReel.avgWatchTimeSec, format: "seconds" },
      { key: "avgPctWatched", value: featuredReel.avgPctWatched, format: "percent" },
      { key: "nonFollowerViewers", value: featuredReel.nonFollowerViewersPct, format: "percent" },
      { key: "comments", value: featuredReel.comments, format: "number" },
      { key: "shares", value: featuredReel.shares, format: "number" },
    ],
    countries: featuredReel.countries,
    otherPct: featuredReel.otherPct,
  },
];
