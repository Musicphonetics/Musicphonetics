import fs from "node:fs";
import path from "node:path";
import { SITE_IMAGES, type ImageSlot } from "@/lib/site-images";

// Build time only: the uploaded photograph if there is one, else the existing one.
export function siteImageSrc(slot: ImageSlot): string {
  const img = SITE_IMAGES[slot];
  for (const ext of [".webp", ".jpg", ".jpeg", ".png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "images", "site", img.file + ext))) {
      return `/images/site/${img.file}${ext}`;
    }
  }
  return img.fallback;
}

/** Cropped to fit its frame, never stretched. */
export function SiteImage({ slot, className = "", position = "object-center" }: { slot: ImageSlot; className?: string; position?: string }) {
  return (
    <div className={`relative overflow-hidden bg-coal ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={siteImageSrc(slot)} alt={SITE_IMAGES[slot].alt} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${position}`} />
    </div>
  );
}
