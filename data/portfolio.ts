/**
 * PORTFOLIO — public Facebook Reels
 * ---------------------------------------------------------------------------
 * To add a Reel, copy one entry and change the fields.
 *
 *  url            Public Facebook Reel URL (must start with https://www.facebook.com/)
 *  displayedViews Rounded view count as displayed publicly on Facebook
 *  recordedFor    Date the view count was recorded (YYYY-MM-DD)
 *  category       Leave null until the content category has been confirmed
 *  titleEn/titleAr Optional — only add once the video has been reviewed.
 *                 Do not describe videos that have not been inspected.
 *  thumbnail      Optional path in /public (e.g. "/images/portfolio/reel-01.jpg"),
 *                 only for images Ejaz Hussain has authorised for use.
 *  featured       true = also shown on the homepage and media kit
 */

export type PortfolioCategory =
  | "falconCare"
  | "training"
  | "equipment"
  | "technology"
  | "heritage"
  | "outdoor";

export type PortfolioItem = {
  id: string;
  url: string;
  displayedViews: number;
  recordedFor: string;
  category: PortfolioCategory | null;
  titleEn?: string;
  titleAr?: string;
  thumbnail?: string;
  featured: boolean;
};

export const portfolio: PortfolioItem[] = [
  {
    id: "reel-1635564878118230",
    url: "https://www.facebook.com/reel/1635564878118230/",
    displayedViews: 3_500_000,
    recordedFor: "2026-12-01",
    category: null,
    featured: true,
  },
  {
    id: "reel-2347077355696268",
    url: "https://www.facebook.com/reel/2347077355696268/",
    displayedViews: 2_000_000,
    recordedFor: "2026-12-01",
    category: null,
    featured: true,
  },
  {
    id: "reel-1118704467185107",
    url: "https://www.facebook.com/reel/1118704467185107/",
    displayedViews: 1_000_000,
    recordedFor: "2026-12-01",
    category: null,
    featured: true,
  },
];

/** Builds Facebook's official video player URL for an opt-in preview. */
export function facebookEmbedUrl(reelUrl: string): string {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(reelUrl)}&show_text=false&width=320`;
}
