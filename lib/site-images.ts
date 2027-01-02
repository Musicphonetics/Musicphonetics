// Photograph slots. Put a file with the matching name in public/images/site/
// (.webp, .jpg, .jpeg or .png) and rebuild: it replaces the placeholder.
// A second file ending in "-mobile" is used on phones, if present.

export const SITE_IMAGES = {
  hero: { file: "01-hero", size: "1600 × 2000 (4:5); phone crop 1600 × 1200", alt: "A teacher giving a child a one-to-one music lesson" },
  practice: { file: "02-practice", size: "1600 × 2000 (4:5)", alt: "A child practising an instrument at home" },
  portalScreen: { file: "03-portal-screen", size: "1170 × 2532 (phone screenshot)", alt: "The Musicphonetics Parent Portal on a phone" },
  portalAttendance: { file: "04a-portal-attendance", size: "1170 × 2532", alt: "Parent Portal attendance" },
  portalHistory: { file: "04b-portal-history", size: "1170 × 2532", alt: "Parent Portal lesson history" },
  portalProgress: { file: "04c-portal-progress", size: "1170 × 2532", alt: "Parent Portal progress" },
  portalFees: { file: "04d-portal-fees", size: "1170 × 2532", alt: "Parent Portal fees" },
  performance: { file: "05-performance", size: "2400 × 1350 (16:9); phone file 1600 × 2000", alt: "A Musicphonetics student performing on stage" },
  community: { file: "06-community", size: "2400 × 1200 (2:1)", alt: "Students, teachers and families together at a performance" },
  founder: { file: "07-founder", size: "1200 × 1500 (4:5)", alt: "Abhishek Kumar, Founder of Musicphonetics" },
} as const;

export type ImageSlot = keyof typeof SITE_IMAGES;
