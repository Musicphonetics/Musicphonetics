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
    who: "Only for beginners and fresh learners",
    price: "₹8,000",
    per: "8 classes · valid for 3 months from enrolment",
    points: [
      "8 music classes, to be taken within 3 months",
      "Build your fundamentals",
      "Develop a consistent learning routine",
      "For little or no prior experience",
    ],
    notice:
      "Introductory price, not a recurring discount. After the 3-month foundation period, the next package is the Main Package: ₹12,000 for 8 classes. It begins only when you confirm. Nothing renews or is charged automatically.",
    cta: "Enquire about Foundation",
  },
  {
    id: "main",
    name: "Main Package",
    who: "The standard Musicphonetics learning package",
    price: "₹12,000",
    per: "8 classes",
    points: [
      "8 music classes",
      "Structured skill development",
      "Practical application and consistency",
      "Continued musical growth",
      "For Foundation graduates, or direct entry after an assessment",
    ],
    cta: "Enquire about Main",
    featured: true,
  },
  {
    id: "directors",
    name: "Learn with the Directors of Musicphonetics",
    who: "Direct access to the leadership of the institution",
    price: "₹2,000 onwards",
    per: "per class",
    points: [
      "Personal sessions directly with the Directors",
      "Direct guidance and mentorship",
      "Specialised musical development",
      "Priced by the class, not as an 8-class package",
    ],
    cta: "Enquire with the Directors",
  },
];

export const LEARNING_BENEFITS: { title: string; text: string }[] = [
  { title: "Recorded classes", text: "Eight class recordings for revision and practice." },
  { title: "Student portal", text: "Access to the Musicphonetics student portal." },
  { title: "Attendance records", text: "A structured attendance sheet to track your classes." },
  { title: "AI-assisted progress tracking", text: "Technology-assisted tracking of progress and of areas to improve." },
  { title: "Progress reviews", text: "Structured reviews of your development and next learning goals." },
  { title: "Open mics and performances", text: "Chances to perform and gain real musical experience, subject to scheduling and availability." },
];

export const BENEFITS_NOTE =
  "Benefits depend on the actual service arrangements. We confirm what applies to your package before you enrol.";
