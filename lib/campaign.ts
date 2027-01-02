// January 2027 admissions campaign. Edit prices, dates and terms here only.
// PENDING BUSINESS APPROVAL. Nothing here collects a payment.

export const CAMPAIGN = {
  enabled: true,
  id: "january-2027",
  banner: "January 2027 admissions open",
  bannerNote: "Special introductory offer available",
  introPrice: 499,
  regularPrice: 1000,
  /** Last moment of the offer, Indian Standard Time. */
  endsAt: "2027-01-31T23:59:59+05:30",
  endsLabel: "31 January 2027",
  eligibility: "For new students.",
  adjustment: "The ₹499 is adjusted against your first enrolment fee.",
  stacking: "Not combined with promo or referral discounts.",
} as const;

export const CAMPAIGN_END_MS = Date.parse(CAMPAIGN.endsAt);

export function offerIsLive(now: number = Date.now()): boolean {
  return CAMPAIGN.enabled && now <= CAMPAIGN_END_MS;
}
