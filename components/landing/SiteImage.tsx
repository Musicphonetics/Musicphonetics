import fs from "node:fs";
import path from "node:path";
import { SITE_IMAGES, type ImageSlot } from "@/lib/site-images";

// Server component: at build time it uses the photograph if the file exists,
// otherwise a quiet neutral panel. Photos are cropped to fit, never stretched.

const EXT = [".webp", ".jpg", ".jpeg", ".png"];

function find(name: string): string | null {
  for (const e of EXT) {
    if (fs.existsSync(path.join(process.cwd(), "public", "images", "site", name + e))) return `/images/site/${name}${e}`;
  }
  return null;
}

export function SiteImage({ slot, className = "", tone = "light", priority, fallback, position = "object-center" }: {
  slot: ImageSlot; className?: string; tone?: "light" | "dark"; priority?: boolean; fallback?: string; position?: string;
}) {
  const img = SITE_IMAGES[slot];
  const src = find(img.file) ?? fallback ?? null;
  const mobile = find(`${img.file}-mobile`);
  return (
    <div className={`relative overflow-hidden ${tone === "dark" ? "bg-[#232a3a]" : "bg-[#E9E2D3]"} ${className}`}>
      {src ? (
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={img.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className={`absolute inset-0 h-full w-full object-cover ${position}`} />
        </picture>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <span className={`absolute inset-3 border ${tone === "dark" ? "border-white/10" : "border-ink/10"}`} />
          <svg width="44" height="50" viewBox="0 0 30 34" fill="none" className="opacity-40">
            <path d="M15 1.5C22 1.5 28.5 6 28.5 14.5c0 9-7 14-13.5 18C8.5 28.5 1.5 23.5 1.5 14.5 1.5 6 8 1.5 15 1.5Z" stroke="#A8851B" strokeWidth="1.2" />
            <path d="M13 11.5h5.5M18.5 11.5v9.2M18.5 20.7a2.6 2.6 0 1 1-2.6-2.6" stroke="#A8851B" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}
