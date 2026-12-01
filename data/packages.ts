/**
 * PARTNERSHIP PACKAGES
 * ---------------------------------------------------------------------------
 * Package names, descriptions and deliverables are translated in
 * locales/en.ts and locales/ar.ts under `packages.items.<id>`.
 *
 * PUBLISHING A RATE CARD LATER
 *  1. Add a price below, e.g.  price: { amount: 1500, currency: "USD", prefix: "from" }
 *  2. Set showPublicPricing: true in config/site.ts
 * Packages without a price keep showing "Request a Quote".
 * Never publish internal Meta payout or monetisation figures here.
 */

export type PackageId = "starter" | "showcase" | "growth" | "ambassador" | "custom";

export type PackagePrice = {
  amount: number;
  currency: "USD" | "AED" | "SAR" | "PKR" | "EUR" | "GBP";
  /** "from" shows "From $1,500"; "fixed" shows "$1,500" */
  prefix: "from" | "fixed";
};

export type PartnershipPackage = {
  id: PackageId;
  /** Visually highlighted card */
  highlighted: boolean;
  price: PackagePrice | null;
};

export const packages: PartnershipPackage[] = [
  { id: "starter", highlighted: false, price: null },
  { id: "showcase", highlighted: false, price: null },
  { id: "growth", highlighted: true, price: null },
  { id: "ambassador", highlighted: false, price: null },
  { id: "custom", highlighted: false, price: null },
];
