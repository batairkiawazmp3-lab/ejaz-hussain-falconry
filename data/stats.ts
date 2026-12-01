/**
 * VERIFIED AUDIENCE STATISTICS — single source of truth
 * ---------------------------------------------------------------------------
 * Every statistic shown anywhere on the website and in the media kit is read
 * from this file. Update the numbers AND the dates together.
 *
 * Rules (do not break these when editing):
 *  - These are HISTORICAL figures for the stated dates/periods, not live data.
 *  - Cumulative Reel views are views, not unique viewers.
 *  - Do not add country shares that the dashboard does not report individually.
 *  - Keep revenue, payout and monetisation figures OUT of this file.
 *
 * Dates use ISO format (YYYY-MM-DD).
 */

export type SourceKey = "publicProfile" | "creatorDashboard" | "reelInsights" | "publicReel";

/** Public profile figures, as displayed on the Facebook profile. */
export const profileSnapshot = {
  checkedOn: "2026-12-01",
  source: "publicProfile" as SourceKey,
  /** Displayed follower count (Facebook shows "742K"). Shown as 742K+. */
  followers: 742_000,
  /** Profile-displayed cumulative Reel views. NOT unique viewers. */
  cumulativeReelViews: 711_000_000,
};

/** Facebook Creator Dashboard — 28-day reporting period. */
export const period28 = {
  start: "2026-10-28",
  end: "2026-11-24",
  source: "creatorDashboard" as SourceKey,
  totalViews: 12_755_145,
  threeSecondViews: 6_334_794,
  oneMinuteViews: 53_258,
  watchTime: { days: 1241, hours: 7 },
  engagement: 380_417,
  reactions: 197_604,
  comments: 1_398,
  shares: 1_485,
  newFollowers: 24_767,
  netNewFollowers: 22_671,
  profileVisits: 52_796,
  nonFollowerViewsPct: 97.1,
  followerViewsPct: 2.9,
  reelsViewsPct: 99.3,
  reelsEngagementPct: 99.6,
};

/**
 * Calculated ratio: engagement ÷ total views for the 28-day period.
 * This is NOT an official unique-reach engagement rate.
 */
export const engagementToViewsRatio = Math.round((period28.engagement / period28.totalViews) * 10000) / 100;

/**
 * Lifetime audience distribution from the Creator Dashboard.
 * `recordedFor` = the media-kit data review in which the figures were captured.
 * Shares are rounded as displayed; totals may not equal exactly 100%.
 */
export const lifetimeCountries = {
  recordedFor: "2026-12-01",
  source: "creatorDashboard" as SourceKey,
  items: [
    { code: "PK", pct: 30.3 },
    { code: "IN", pct: 18.2 },
    { code: "IQ", pct: 10.2 },
    { code: "EG", pct: 8.8 },
    { code: "SY", pct: 8.0 },
  ],
  /** All remaining countries combined. Individual shares are not reported. */
  otherPct: 24.6,
};

export const lifetimeAges = {
  recordedFor: "2026-12-01",
  source: "creatorDashboard" as SourceKey,
  items: [
    { band: "18–24", pct: 12.9 },
    { band: "25–34", pct: 36.0 },
    { band: "35–44", pct: 25.1 },
    { band: "45–54", pct: 12.5 },
    { band: "55–64", pct: 7.3 },
    { band: "65+", pct: 6.2 },
  ],
};

/** Combined 25–44 share, calculated from lifetimeAges (61.1%). */
export const ages25to44Pct =
  Math.round(
    lifetimeAges.items.filter((a) => a.band === "25–34" || a.band === "35–44").reduce((s, a) => s + a.pct, 0) * 10,
  ) / 10;

/** Featured organic Reel — used by the case study. */
export const featuredReel = {
  publishedOn: "2026-11-06",
  recordedFor: "2026-12-01",
  source: "reelInsights" as SourceKey,
  organic: true,
  viewsApprox: 1_460_000,
  viewers: 1_033_110,
  engagement: 68_025,
  avgWatchTimeSec: 15,
  avgPctWatched: 46,
  qualifiedViews: 665_170,
  nonFollowerViewersPct: 97.5,
  comments: 150,
  shares: 170,
  countries: [
    { code: "IN", pct: 17.2 },
    { code: "LY", pct: 14.7 },
    { code: "SY", pct: 11.9 },
    { code: "EG", pct: 11.4 },
    { code: "PK", pct: 8.9 },
  ],
  otherPct: 35.9,
};

/** Combined Libya + Syria + Egypt share for the featured Reel (38%). */
export const featuredReelNorthAfricaLevantPct =
  Math.round(featuredReel.countries.filter((c) => ["LY", "SY", "EG"].includes(c.code)).reduce((s, c) => s + c.pct, 0) * 10) / 10;

/**
 * Typical-performance context from a preliminary ten-Reel sample.
 * Shown for transparency so advertisers see that results vary.
 */
export const typicalReelRange = {
  sampleSize: 10,
  lowViews: 6_000,
  highViews: 24_000,
  viralExampleViews: 1_460_000,
};
