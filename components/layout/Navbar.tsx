"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

const ENQUIRE = "/enquire";

// Solid navy nav on every page. Right cluster is a quiet "Parent login" link + the action.
export function Navbar() {
  const [open, setOpen] = useState(false);
  // On the homepage use a plain in-page link, so ?ref=... campaign addresses
  // still jump to the section.
  const onHome = usePathname() === "/";
  const to = (href: string) => (onHome ? href.replace(/^\//, "") : href);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header
      className="site-nav fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy"
    >
      <nav className="container-mp flex h-16 items-center justify-between gap-4">
        <Logo invert />

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={to(link.href)} className="text-sm text-warm/75 transition-colors hover:text-champagne">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <Link href="/parent/login" className="text-sm text-warm/75 transition-colors hover:text-champagne">Login</Link>
          <Link href={ENQUIRE}
            className="rounded-mp bg-champagne px-5 py-2.5 text-sm font-bold text-navy transition hover:brightness-105">
            Enquire
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-warm transition-colors lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          )}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div className={cn(
        "overflow-hidden border-t border-white/10 bg-navy transition-[max-height] duration-300 lg:hidden",
        open ? "max-h-[85vh]" : "max-h-0 border-t-transparent"
      )}>
        <div className="container-mp flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={to(link.href)} onClick={() => setOpen(false)}
              className="rounded-mp px-3 py-3 text-base text-warm/85 hover:bg-white/5 hover:text-champagne">
              {link.label}
            </a>
          ))}
          <Link href="/parent/login" onClick={() => setOpen(false)}
            className="rounded-mp px-3 py-3 text-base text-warm/85 hover:bg-white/5 hover:text-champagne">
            Parent login
          </Link>
          <div className="mt-3 px-1">
            <Link href={ENQUIRE}
              className="flex w-full items-center justify-center rounded-mp bg-champagne px-4 py-3.5 text-base font-bold text-navy">
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
