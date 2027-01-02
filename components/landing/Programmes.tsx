"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LEARNING_PACKAGES } from "@/lib/packages";
import { Collapse } from "./Collapse";
import { Icon } from "./Icons";

// Phones: swipe, or tap a name above. Computers: three side by side.
export function Programmes() {
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(1);

  function show(i: number, smooth = true) {
    const r = rail.current;
    const el = r?.children[i] as HTMLElement | undefined;
    if (!r || !el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.clientWidth) / 2, behavior: smooth && !calm ? "smooth" : "instant" });
    setActive(i);
  }
  useEffect(() => { show(1, false); }, []);

  function onScroll() {
    const r = rail.current;
    if (!r) return;
    const mid = r.scrollLeft + r.clientWidth / 2;
    const gaps = Array.from(r.children, (c) => Math.abs((c as HTMLElement).offsetLeft + c.clientWidth / 2 - mid));
    setActive(gaps.indexOf(Math.min(...gaps)));
  }

  return (
    <div>
      <div role="group" aria-label="Choose a programme to view" className="grid grid-cols-3 gap-1 rounded-mp bg-navy/5 p-1 lg:hidden">
        {LEARNING_PACKAGES.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={active === i} onClick={() => show(i)} className={`min-h-[52px] rounded-[8px] text-[0.82rem] font-semibold transition-colors ${active === i ? "bg-navy text-warm" : "text-coal"}`}>
            {p.short}
            <span className={`block text-[0.74rem] font-normal ${active === i ? "text-champagne" : "text-coal/80"}`}>{p.price}{p.id === "directors" ? "+" : ""}</span>
          </button>
        ))}
      </div>

      <ul ref={rail} onScroll={onScroll} className="mp-scroll-x relative -mx-5 mt-3 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-[7%] lg:mx-0 lg:mt-0 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-4 lg:overflow-visible lg:px-0">
        {LEARNING_PACKAGES.map((p) => (
          <li key={p.id} className={`flex w-[86%] shrink-0 snap-center flex-col rounded-mp border p-5 sm:w-[60%] lg:w-auto lg:p-6 ${p.featured ? "border-champagne bg-navy text-warm" : "border-navy/12 bg-white text-coal"}`}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[1.4rem] font-semibold leading-tight">{p.name}</h3>
              {p.featured && <span className="shrink-0 rounded-full bg-champagne px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-navy">Recommended</span>}
            </div>
            <p className={`text-[0.9rem] ${p.featured ? "text-warm/70" : "text-coal/75"}`}>{p.who}</p>
            <p className="mt-4 font-display text-[2.3rem] font-semibold leading-none">{p.price}</p>
            <p className="mt-1 text-[0.85rem] font-semibold">{p.per}</p>
            <ul className="mt-4 space-y-2 text-[0.92rem]">
              {p.points.map((x) => (
                <li key={x} className="flex gap-2.5"><Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-champagne" : "text-champagne-ink"}`} />{x}</li>
              ))}
            </ul>
            <div className={`mt-3 border-t lg:flex-1 ${p.featured ? "border-white/15" : "border-navy/10"}`}>
              <Collapse label="Everything included" buttonClass="text-[0.85rem] font-semibold">
                <ul className={`space-y-1.5 pb-3 text-[0.85rem] ${p.featured ? "text-warm/80" : "text-coal/80"}`}>
                  {p.more.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </Collapse>
            </div>
            {p.notice && <p className="mb-1 border-l-2 border-champagne pl-3 text-[0.8rem] font-semibold leading-snug">{p.notice}</p>}
            <Link href={`/enquire?programme=${p.id}`} className={`mt-3 flex min-h-[50px] items-center justify-center rounded-mp px-4 font-bold ${p.featured ? "bg-champagne text-navy" : "bg-navy text-warm"}`}>{p.cta}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
