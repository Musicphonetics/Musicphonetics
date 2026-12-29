// The three public learning packages. This is the one place to edit their
// public prices and wording (homepage, enquiry form, area pages).
// Payment amounts are set separately in the payment code.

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
    name: "Foundation Package",
    who: "For beginners only",
    price: "₹8,000",
    per: "a month, for the first 3 months",
    points: [
      "8 classes a month, twice a week",
      "1 hour each class",
      "Start from zero: holding the instrument, first notes, chords and rhythm",
      "Get into the habit of practising regularly",
    ],
    notice: "₹8,000 is the price for your first 3 months. After that you move to the Main Package at ₹12,000 a month.",
    cta: "Enquire about Foundation",
  },
  {
    id: "main",
    name: "Main Package",
    who: "For students who know the basics",
    price: "₹12,000",
    per: "a month",
    points: [
      "8 classes a month, twice a week",
      "1 hour each class",
      "Skills in the right order: technique, chords, scales, rhythm and reading music",
      "Use what you learn: play full songs and practise every week",
      "Keep getting better: harder pieces, playing by ear, music theory and confidence on stage",
      "Join after Foundation, or directly after an assessment",
    ],
    cta: "Enquire about Main",
    featured: true,
  },
  {
    id: "directors",
    name: "Learn with the Directors of Musicphonetics",
    who: "Learn from the people who run Musicphonetics",
    price: "₹2,000 onwards",
    per: "per class",
    points: [
      "One-to-one classes with the Directors",
      "Personal advice on what to work on next",
      "Help with a particular goal, such as an exam or a performance",
      "You pay for each class. Days and timings are arranged with you",
    ],
    cta: "Enquire with the Directors",
  },
];

export const LEARNING_BENEFITS: { title: string; text: string }[] = [
  { title: "Recorded classes", text: "Eight class recordings to revise and practise with." },
  { title: "Student portal", text: "Your own login for the Musicphonetics student portal." },
  { title: "Attendance records", text: "A sheet that shows the classes you have taken." },
  { title: "AI-assisted progress tracking", text: "Technology helps track your progress and shows what needs more work." },
  { title: "Progress reviews", text: "We check how you are doing and decide what to learn next." },
  { title: "Open mics and performances", text: "Chances to perform, depending on dates and available places." },
];

export const BENEFITS_NOTE = "We will tell you exactly what is included before you join.";
