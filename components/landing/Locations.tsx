"use client";

import Link from "next/link";
import { useState } from "react";
import { ONLINE_AREA, setSelection } from "@/lib/selection";
import { Icon } from "./Icons";

const PLACES = [
  { label: "Delhi Cantt", area: "Delhi Cantt", text: "One-to-one lessons at home or online. Home lessons depend on a teacher being free at your time." },
  { label: "Vasant Kunj", area: "Vasant Kunj", text: "One-to-one lessons at home or online, subject to teacher availability." },
  { label: "South Delhi", area: "South Delhi", text: "At home or online, and at our South Delhi centre where available." },
  { label: "Gurugram", area: "Gurugram", text: "Home lessons where a teacher is available, and online." },
  { label: "Delhi NCR", area: "Elsewhere in Delhi NCR", text: "Home lessons where a teacher is available, and online." },
  { label: "Online across India", area: ONLINE_AREA, text: "Live one-to-one lessons from anywhere in India." },
];

export function Locations() {
  const [active, setActive] = useState(0);
  const place = PLACES[active];

  function choose(i: number) {
    setActive(i);
    setSelection({ area: PLACES[i].area, mode: PLACES[i].area === ONLINE_AREA ? "Online" : "" });
  }

  return (
    <div>
      <div role="group" aria-label="Choose your location" className="flex flex-wrap gap-2">
        {PLACES.map((p, i) => (
          <button key={p.label} type="button" aria-pressed={active === i} onClick={() => choose(i)} className={`flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[0.9rem] font-semibold transition-colors ${active === i ? "border-navy bg-navy text-warm" : i === 0 ? "border-champagne-ink bg-white text-navy" : "border-navy/20 bg-white text-coal"}`}>
            {i === 0 && <Icon name="pin" className="h-4 w-4 text-champagne" />}
            {p.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3 rounded-mp border border-navy/10 bg-white p-5">
        <p className="font-display text-xl font-semibold text-navy">{place.label}</p>
        <p className="mt-1 text-[0.92rem] leading-relaxed text-coal/80">{place.text}</p>
        <Link href={`/enquire?area=${encodeURIComponent(place.area)}`} className="mt-3 inline-flex min-h-[46px] items-center rounded-mp border border-navy px-5 text-[0.92rem] font-bold text-navy">
          Enquire for {place.label === "Online across India" ? "online lessons" : place.label}
        </Link>
      </div>
    </div>
  );
}
