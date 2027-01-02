import Link from "next/link";
import { Logo } from "./Logo";
import {
  BRAND,
  FOOTER_NAV,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/data";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-warm">
      <div className="container-mp py-10 lg:py-14">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          {/* Brand */}
          <div>
            <Logo invert />
            <p className="mt-4 max-w-xs font-display text-lg text-warm/90">
              {BRAND.tagline}
            </p>
            <p className="mt-2 text-sm text-warm/60">Founded in India.</p>
            {/* Follow along */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                Follow along
              </h3>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-sm text-warm/85 transition-colors hover:border-champagne/60 hover:text-warm"
              >
                <InstagramIcon className="text-champagne" />
                @{INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              Explore
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-warm/75 transition-colors hover:text-warm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-warm/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {BRAND.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/standards" className="hover:text-warm">Standards</Link>
            <Link href="/centre" className="hover:text-warm">Centre</Link>
            <Link href="/standards/privacy-policy" className="hover:text-warm">Privacy</Link>
            <Link href="/standards/terms-conditions" className="hover:text-warm">Terms</Link>
            <span className="text-warm/25">·</span>
            <Link href="/parent/login" className="hover:text-warm">Parent login</Link>
            <Link href="/teacher/login" className="hover:text-warm">Teacher login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
