// ============================================================================
// Canonical Musicphonetics PRICING TIERS. Edit fees/copy here once, the
// concierge intake, the /learn page and the trial portal read from this.
// (Distinct from lib/programs.ts, which lists instruments & brand divisions.)
// ============================================================================

export interface Tier {
  key: "foundation" | "main" | "signature" | "abhishek";
  name: string;
  tagline: string;
  price: string;
  strike?: string;
  unit?: string;
  badge?: string;
  premium?: boolean;
  forWhom: string;
  note: string;
  points: string[];
}

export const TIERS: Record<Tier["key"], Tier> = {
  foundation: {
    key: "foundation",
    name: "The Foundation Package",
    tagline: "For beginners and fresh learners",
    price: "₹8,000",
    unit: " a month",
    forWhom: "Beginners and fresh learners only",
    note: "For beginners. ₹8,000 a month for the first 3 months, then you move to the Main Package at ₹12,000 a month.",
    points: [
      "8 classes of 45 minutes a month, two a week",
      "Start from zero: first notes, chords and rhythm",
      "Get into the habit of practising",
    ],
  },
  main: {
    key: "main",
    name: "The Main Package",
    tagline: "The standard Musicphonetics learning package",
    price: "₹12,000",
    unit: " a month",
    forWhom: "Continuing students, or direct entry after an assessment",
    note: "Skills taught in the right order, full songs, regular practice, and harder music as you improve.",
    points: [
      "8 classes of 45 minutes a month, two a week",
      "Technique, chords, scales, rhythm and reading music",
      "Open mics and performance opportunities, subject to availability",
    ],
  },
  signature: {
    key: "signature",
    name: "The Director's Circle",
    tagline: "Priority. Concierge. Zero hassle.",
    price: "By consultation",
    premium: true,
    forWhom: "Families who want the very best service",
    note: "Everything in the Main Pathway, delivered as a white-glove service. Not because a different person teaches, but because the entire experience is built around you and your schedule.",
    points: [
      "A dedicated teacher, held only for you",
      "No class cancellations, ever",
      "Priority booking & flexible rescheduling",
      "Full weekly updates & invitations to exclusive events",
    ],
  },
  abhishek: {
    key: "abhishek",
    name: "Learn with the Directors",
    tagline: "Directly with the Directors of Musicphonetics",
    price: "₹2,000",
    unit: " onwards per class",
    premium: true,
    forWhom: "Learners seeking direct guidance and mentorship",
    note: "Personal learning sessions directly with the Directors of Musicphonetics, priced by the class.",
    points: [
      "Direct guidance and mentorship",
      "Specialised musical development",
    ],
  },
};

export const NON_BEGINNER_ROUTES: Tier["key"][] = ["main", "abhishek"];
