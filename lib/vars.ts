import type { Locale } from "@/config/site";
import {
  ages25to44Pct,
  featuredReel,
  featuredReelNorthAfricaLevantPct,
  period28,
  profileSnapshot,
  typicalReelRange,
} from "@/data/stats";
import { portfolio } from "@/data/portfolio";
import { formatCompact, formatDate, formatDateRange, formatNumber, formatPercent } from "./format";

/**
 * Formatted statistics available as {placeholders} in every translated string.
 * Because copy references these placeholders, numbers are never typed twice.
 */
export function statVars(locale: Locale): Record<string, string> {
  const topPortfolio = Math.max(...portfolio.map((p) => p.displayedViews));
  return {
    followers: `${formatCompact(profileSnapshot.followers, locale)}+`,
    followersFull: `${formatNumber(profileSnapshot.followers, locale)}+`,
    cumulativeViews: formatCompact(profileSnapshot.cumulativeReelViews, locale),
    profileDate: formatDate(profileSnapshot.checkedOn, locale),
    periodRange: formatDateRange(period28.start, period28.end, locale),
    periodViews: formatCompact(period28.totalViews, locale),
    nonFollower: formatPercent(period28.nonFollowerViewsPct, locale),
    reelsPct: formatPercent(period28.reelsViewsPct, locale),
    featuredDate: formatDate(featuredReel.publishedOn, locale),
    featuredViews: formatCompact(featuredReel.viewsApprox, locale),
    featuredViewers: formatNumber(featuredReel.viewers, locale),
    featuredNonFollower: formatPercent(featuredReel.nonFollowerViewersPct, locale),
    featuredSec: formatNumber(featuredReel.avgWatchTimeSec, locale),
    featuredPctWatched: formatPercent(featuredReel.avgPctWatched, locale, 0),
    featuredNAL: formatPercent(featuredReelNorthAfricaLevantPct, locale, 0),
    topPortfolioViews: formatCompact(topPortfolio, locale),
    ages25to44: formatPercent(ages25to44Pct, locale),
    n: formatNumber(typicalReelRange.sampleSize, locale),
    low: formatNumber(typicalReelRange.lowViews, locale),
    high: formatNumber(typicalReelRange.highViews, locale),
    viral: formatCompact(typicalReelRange.viralExampleViews, locale),
  };
}
