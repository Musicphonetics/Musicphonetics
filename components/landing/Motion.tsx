"use client";

import { useEffect, useRef } from "react";

// Reading progress line, and a gentle reveal for [data-reveal] elements that
// start below the screen. Nothing is hidden if the visitor prefers no motion.
export function Motion() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("scroll", onScroll, { passive: true });
    paint();

    let io: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io?.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -6% 0px" });
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("will-reveal"); io?.observe(el); }
      });
    }
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); io?.disconnect(); };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-16 z-40 h-[2px]">
      <div ref={bar} className="h-full origin-left bg-champagne" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
