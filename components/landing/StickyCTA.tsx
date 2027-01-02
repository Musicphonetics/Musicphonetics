"use client";

import Link from "next/link";
import { whatsappLink } from "@/lib/data";
import { CAMPAIGN } from "@/lib/campaign";

// Phone-only action bar. The page reserves space for it (see globals.css).
export function StickyCTA() {
  return (
    <div data-stickycta="" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.7fr] gap-2 border-t border-white/10 bg-ink px-3 pt-2.5 lg:hidden" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.625rem)" }}>
      <a href={whatsappLink("Hi Musicphonetics, I would like to know about music classes.")} target="_blank" rel="noopener noreferrer" className="border border-white/30 py-3 text-center text-[0.95rem] font-semibold text-paper">WhatsApp</a>
      <Link href="/enquire?programme=intro" className="bg-gold py-3 text-center text-[0.95rem] font-bold text-ink">
        <span className="offer-only">Book ₹{CAMPAIGN.introPrice} Session</span>
        <span className="offer-after">Book a Session</span>
      </Link>
    </div>
  );
}
