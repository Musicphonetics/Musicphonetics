"use client";

import { useState } from "react";
import { Icon, type IconName } from "./Icons";

const ITEMS: { icon: IconName; title: string; line: string; more: string }[] = [
  { icon: "continuity", title: "Continuity", line: "Learning carries on, lesson to lesson.", more: "Each class is written down: what was taught and what to practise. If a teacher changes, the next one can see where your child has reached." },
  { icon: "transparency", title: "Transparency", line: "Classes and fees, clearly shown.", more: "See classes completed and remaining, your package, payment history and receipts. Fees are paid only to Musicphonetics, never to a teacher." },
  { icon: "progress", title: "Progress", line: "Know what is improving.", more: "Your teacher records what is going well, what needs work and the goal for the month. Teachers can use AI to help draft reports, and they review every one." },
  { icon: "performance", title: "Performance", line: "Something to work towards.", more: "Songs, rehearsal, and open mic or showcase opportunities as they are scheduled. Every student moves at their own pace." },
];

export function WhyGrid() {
  const [open, setOpen] = useState(0);
  const item = ITEMS[open];
  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {ITEMS.map((x, i) => (
          <button key={x.title} type="button" aria-pressed={open === i} aria-controls="why-detail" onClick={() => setOpen(i)} className={`rounded-mp border p-4 text-left transition-colors ${open === i ? "border-champagne-ink bg-white" : "border-navy/10 bg-white/50"}`}>
            <span className="flex items-center justify-between text-champagne-ink">
              <Icon name={x.icon} className="h-7 w-7" />
              <span className="font-display text-sm">0{i + 1}</span>
            </span>
            <span className="mt-4 block font-display text-[1.15rem] font-semibold text-navy">{x.title}</span>
            <span className="mt-1 block text-[0.85rem] leading-snug text-coal/80">{x.line}</span>
          </button>
        ))}
      </div>
      <div id="why-detail" aria-live="polite" className="mt-2.5 min-h-[7.5rem] rounded-mp bg-navy p-5 text-warm sm:min-h-0">
        <p key={open} className="mp-fade max-w-3xl text-[0.95rem] leading-relaxed">
          <strong className="text-champagne">{item.title}. </strong>{item.more}
        </p>
      </div>
    </div>
  );
}
