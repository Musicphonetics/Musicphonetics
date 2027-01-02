// January 2027 admissions campaign. Edit prices, dates and terms here only.
// PENDING BUSINESS APPROVAL. Nothing here collects a payment.

/** The trial lesson is free. The consultation fee is paid once. */
export const CONSULTATION = {
  fee: 499,
  feeLine: "₹499 one-time consultation fee",
  cta: "Book Your Consultation — ₹499",
  included: "Trial lesson included at no additional cost.",
  includes: [
    "Complimentary trial lesson",
    "Musical ability assessment",
    "Instrument selection guidance",
    "Personalised learning recommendations",
    "Parent consultation",
  ],
} as const;

export const CAMPAIGN = {
  enabled: true,
  id: "january-2027",
  banner: "January 2027 admissions open",
  /** Last moment of the offer, Indian Standard Time. */
  endsAt: "2027-01-31T23:59:59+05:30",
  endsLabel: "31 January 2027",
  eligibility: "For new students.",
  stacking: "Not combined with promo or referral discounts.",
} as const;

export const CAMPAIGN_END_MS = Date.parse(CAMPAIGN.endsAt);

export function offerIsLive(now: number = Date.now()): boolean {
  return CAMPAIGN.enabled && now <= CAMPAIGN_END_MS;
}
