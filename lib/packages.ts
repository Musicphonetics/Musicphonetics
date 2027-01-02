// The three programmes. One place to edit public prices and wording
// (homepage, enquiry form, area pages). Payment amounts live in the payment code.

export const CLASS_MINUTES = 45;

export interface LearningPackage {
  id: "foundation" | "main" | "directors";
  name: string;
  who: string;
  price: string;
  per: string;
  points: string[];
  notice?: string;
  cta: string;
  featured?: boolean;
}

export const LEARNING_PACKAGES: LearningPackage[] = [
  {
    id: "foundation",
    name: "Foundation",
    who: "For complete beginners",
    price: "₹8,000",
    per: "per month, first 3 months",
    points: [
      "8 one-to-one classes a month",
      "Two classes a week",
      `${CLASS_MINUTES} minutes per class`,
      "Musical fundamentals",
      "Instrument introduction",
      "Rhythm and technique",
      "Guided practice",
      "Parent Portal access",
      "Progress tracking",
    ],
    notice: "This price is for the first three months only. After that you move to the Main Pathway at ₹12,000 per month.",
    cta: "Start Foundation",
  },
  {
    id: "main",
    name: "Main Pathway",
    who: "For steady, structured progress",
    price: "₹12,000",
    per: "per month",
    points: [
      "8 one-to-one classes a month",
      "Two classes a week",
      `${CLASS_MINUTES} minutes per class`,
      "Structured musical development",
      "Technique and musicianship",
      "Songs and repertoire",
      "Music theory",
      "Performance preparation",
      "Parent Portal access",
      "Progress tracking with AI-assisted reports",
      "Open mic opportunities",
    ],
    cta: "Join Main Pathway",
    featured: true,
  },
  {
    id: "directors",
    name: "Directors Programme",
    who: "Learn directly with the Directors of Musicphonetics",
    price: "₹2,000",
    per: "per class onwards",
    points: [
      "Personalised mentorship",
      "Advanced musical guidance",
      "Individual learning strategy",
      "Examination preparation",
      "Performance coaching",
      "Flexible scheduling, subject to availability",
    ],
    cta: "Learn with the Directors",
  },
];
