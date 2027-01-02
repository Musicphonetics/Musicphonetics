"use client";

import { useState } from "react";

// A demonstration only: every name, date and amount below is made up.
const TABS = {
  Classes: [
    ["Thu 14 Jan", "Chord changes: G to D", "Homework: 10 minutes a day, slowly"],
    ["Mon 11 Jan", "Strumming: down, down-up", "Teacher: timing is getting steadier"],
    ["Thu 7 Jan", "First open chords: Em and A", "Homework: clean notes on each string"],
  ],
  Attendance: [
    ["This month", "5 of 8 classes completed", "3 classes remaining"],
    ["Last class", "Present", "45 minutes, one-to-one"],
  ],
  Progress: [
    ["This month's goal", "Play one full song from start to end", "Set by the teacher"],
    ["Going well", "Rhythm and posture", ""],
    ["Work on", "Changing chords without stopping", ""],
  ],
  Fees: [
    ["Programme", "Foundation", "8 classes a month"],
    ["January", "₹8,000 · Paid", "Receipt available"],
  ],
} as const;

export function PortalDemo() {
  const [tab, setTab] = useState<keyof typeof TABS>("Classes");
  return (
    <div className="flex h-full flex-col bg-paper text-ink">
      <div className="border-b border-hairline bg-white px-4 pb-2 pt-7">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#7A5E0F]">Demonstration · sample data</p>
        <p className="font-display text-lg font-semibold">Anika&apos;s lessons</p>
      </div>
      <div role="tablist" aria-label="Portal demonstration" className="grid grid-cols-4 border-b border-hairline bg-white">
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`border-b-2 py-2.5 text-[0.68rem] font-bold ${tab === t ? "border-gold text-ink" : "border-transparent text-ink/75"}`}>{t}</button>
        ))}
      </div>
      <div role="tabpanel" tabIndex={0} className="flex-1 overflow-y-auto px-4">
      <ul className="divide-y divide-hairline">
        {TABS[tab].map(([a, b, c]) => (
          <li key={a + b} className="py-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-ink/75">{a}</p>
            <p className="mt-0.5 text-[0.9rem] font-semibold leading-snug">{b}</p>
            {c && <p className="mt-0.5 text-[0.76rem] text-ink/70">{c}</p>}
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
