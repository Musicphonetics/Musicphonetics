"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/data";
import { CONSULTATION } from "@/lib/campaign";

// Phone-only bar. It appears once the first booking button has scrolled away.
export function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("hero-cta");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 80), { rootMargin: "-64px 0px 0px 0px" });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div data-stickycta="" data-show={show} className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.7fr] gap-2 border-t border-white/10 bg-navy px-3 pt-2.5 transition-all duration-300 motion-reduce:transition-none lg:hidden ${show ? "visible translate-y-0" : "invisible translate-y-full"}`} style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.625rem)" }}>
      <a href={whatsappLink("Hi Musicphonetics, I would like to know about music classes.")} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center justify-center rounded-mp border border-white/25 font-semibold text-warm">WhatsApp</a>
      <Link href="/enquire?programme=intro" className="flex min-h-[48px] items-center justify-center rounded-mp bg-champagne font-bold text-navy">
        <span className="offer-only">Consultation — ₹{CONSULTATION.fee}</span>
        <span className="offer-after">Book Consultation</span>
      </Link>
    </div>
  );
}
