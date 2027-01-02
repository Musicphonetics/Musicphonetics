// Photograph slots. Put a file with the matching name in public/images/site/
// (.webp, .jpg, .jpeg or .png) and rebuild: it replaces the current photograph.

export const SITE_IMAGES = {
  hero: { file: "01-hero", size: "1600 × 2000 (4:5)", fallback: "/images/classes/ukulele.webp", alt: "A teacher and a young student smiling over a keyboard lesson at home" },
  performance: { file: "05-performance", size: "1600 × 2000 (4:5)", fallback: "/images/moments/openmic-audience.webp", alt: "An audience watching a Musicphonetics open mic" },
  founder: { file: "07-founder", size: "1200 × 1500 (4:5)", fallback: "/founder.webp", alt: "Abhishek Kumar, Founder of Musicphonetics" },
} as const;

export type ImageSlot = keyof typeof SITE_IMAGES;
