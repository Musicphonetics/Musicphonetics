// The three programmes. One place to edit public prices and wording
// (homepage, enquiry form, area pages). Payment amounts live in the payment code.

export const CLASS_MINUTES = 45;

export interface LearningPackage {
  id: "foundation" | "main" | "directors";
  name: string;
  short: string;
  who: string;
  price: string;
  per: string;
  /** The four things shown on the card. */
  points: string[];
  /** Shown when "Everything included" is opened. */
  more: string[];
  notice?: string;
  cta: string;
  featured?: boolean;
}

export const LEARNING_PACKAGES: LearningPackage[] = [
  {
    id: "foundation",
    name: "Foundation",
    short: "Foundation",
    who: "For complete beginners",
    price: "₹8,000",
    per: "per month, first 3 months",
    points: [
      "8 one-to-one classes a month",
      `Twice a week, ${CLASS_MINUTES} minutes each`,
      "Fundamentals, rhythm and technique",
      "Parent Portal and progress tracking",
    ],
    more: ["Instrument introduction", "Guided practice"],
    notice: "This price is for the first three months only. After that you move to the Main Pathway at ₹12,000 per month.",
    cta: "Start Foundation",
  },
  {
    id: "main",
    name: "Main Pathway",
    short: "Main",
    who: "For steady, structured progress",
    price: "₹12,000",
    per: "per month",
    points: [
      "8 one-to-one classes a month",
      `Twice a week, ${CLASS_MINUTES} minutes each`,
      "Technique, theory, songs and repertoire",
      "Performance preparation and open mics",
    ],
    more: [
      "Structured musical development",
      "Musicianship",
      "Parent Portal access",
      "Progress reports, drafted with AI help and reviewed by your teacher",
    ],
    cta: "Join Main Pathway",
    featured: true,
  },
  {
    id: "directors",
    name: "Directors Programme",
    short: "Directors",
    who: "Learn directly with the Directors",
    price: "₹2,000",
    per: "per class onwards",
    points: [
      "Personalised mentorship",
      "Individual learning strategy",
      "Examination preparation",
      "Performance coaching",
    ],
    more: ["Advanced musical guidance", "Flexible scheduling, subject to availability"],
    cta: "Learn with the Directors",
  },
];
