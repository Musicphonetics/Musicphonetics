"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "./Icons";

// A demonstration only: the student, dates, notes and amounts are all made up.
const TABS = [
  { id: "Classes", icon: "classes", note: "What was taught, and what to practise." },
  { id: "Attendance", icon: "calendar", note: "Classes completed and remaining." },
  { id: "Progress", icon: "progress", note: "The month's goal and teacher feedback." },
  { id: "Fees", icon: "fees", note: "Your package, payments and receipts." },
] as const satisfies readonly { id: string; icon: IconName; note: string }[];

const card = "rounded-[12px] border border-navy/10 bg-white p-3";
const tag = "text-[0.66rem] font-bold uppercase tracking-[0.08em] text-champagne-ink";

function Screen({ id }: { id: string }) {
  if (id === "Classes") {
    return (
      <div className="space-y-2">
        {[
          ["Thu 17 Dec · 45 min", "Chord changes: G to D", "Practise 10 minutes a day, slowly."],
          ["Mon 14 Dec · 45 min", "Strumming: down, down-up", "Count aloud while playing."],
          ["Thu 10 Dec · 45 min", "First chords: Em and A", "Clean notes on each string."],
        ].map(([d, t, h]) => (
          <div key={d} className={card}>
            <p className={tag}>{d}</p>
            <p className="mt-1 text-[0.86rem] font-semibold leading-snug">{t}</p>
            <p className="mt-0.5 text-[0.74rem] text-coal/75">Homework: {h}</p>
          </div>
        ))}
      </div>
    );
  }
  if (id === "Attendance") {
    return (
      <div className="space-y-2">
        <div className={card}>
          <p className={tag}>December</p>
          <p className="mt-1 font-display text-[1.6rem] font-semibold leading-none">5 of 8</p>
          <p className="text-[0.74rem] text-coal/75">classes completed · 3 remaining</p>
          <div className="mt-3 grid grid-cols-8 gap-1" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => <span key={i} className={`h-1.5 rounded-full ${i < 5 ? "bg-champagne" : "bg-navy/10"}`} />)}
          </div>
        </div>
        {["Thu 17 Dec", "Mon 14 Dec", "Thu 10 Dec", "Mon 7 Dec"].map((d) => (
          <div key={d} className={`${card} flex items-center justify-between py-2.5`}>
            <span className="text-[0.82rem] font-semibold">{d}</span>
            <span className="flex items-center gap-1 text-[0.74rem] text-[#2F6B45]"><Icon name="check" className="h-3.5 w-3.5" />Present</span>
          </div>
        ))}
      </div>
    );
  }
  if (id === "Progress") {
    return (
      <div className="space-y-2">
        <div className={card}>
          <p className={tag}>This month&apos;s goal</p>
          <p className="mt-1 text-[0.86rem] font-semibold leading-snug">Play one full song from start to end.</p>
        </div>
        {([["Rhythm", 3, "Going well"], ["Posture", 3, "Going well"], ["Chord changes", 2, "Practising"]] as const).map(([k, n, w]) => (
          <div key={k} className={card}>
            <div className="flex justify-between text-[0.8rem]"><span className="font-semibold">{k}</span><span className="text-coal/75">{w}</span></div>
            <div className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 rounded-full ${i < n ? "bg-champagne" : "bg-navy/10"}`} />)}</div>
          </div>
        ))}
        <div className={card}>
          <p className={tag}>Teacher&apos;s note</p>
          <p className="mt-1 text-[0.76rem] leading-snug text-coal/85">Anika is keeping time more steadily this month.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <div className={card}>
        <p className={tag}>Your programme</p>
        <p className="mt-1 text-[0.95rem] font-semibold">Foundation</p>
        <p className="text-[0.74rem] text-coal/75">8 classes a month · ₹8,000</p>
      </div>
      {[["December", "Paid 1 Dec"], ["November", "Paid 2 Nov"]].map(([m, p]) => (
        <div key={m} className={`${card} flex items-center justify-between`}>
          <span><span className="block text-[0.82rem] font-semibold">{m} · ₹8,000</span><span className="text-[0.72rem] text-[#2F6B45]">{p}</span></span>
          <span className="text-[0.72rem] font-semibold text-champagne-ink">Receipt</span>
        </div>
      ))}
    </div>
  );
}

export function PortalShowcase() {
  const [tab, setTab] = useState(0);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-champagne">For parents</p>
        <h2 className="mt-2 font-display text-[2.1rem] font-semibold leading-tight sm:text-[3rem]">Meet your Parent Portal.</h2>
        <p className="mt-2 max-w-md text-warm/75">Your child&apos;s musical journey, right in your pocket.</p>
        <div className="mt-8 hidden space-y-2 lg:block">
          {TABS.map((t, i) => (
            <button key={t.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} className={`flex w-full items-center gap-4 rounded-mp border p-4 text-left transition-colors ${tab === i ? "border-champagne bg-white/5" : "border-white/10"}`}>
              <Icon name={t.icon} className="h-6 w-6 text-champagne" />
              <span><span className="block font-semibold">{t.id}</span><span className="text-sm text-warm/70">{t.note}</span></span>
            </button>
          ))}
        </div>
        <Link href="/parent/login" className="mt-6 hidden text-sm font-semibold text-champagne underline underline-offset-4 lg:inline-block">Already a parent? Log in</Link>
      </div>

      <div className="mx-auto w-[288px]">
        <div className="relative rounded-[46px] border border-white/15 bg-[#05080F] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
          <div className="relative flex h-[566px] flex-col overflow-hidden rounded-[38px] bg-warm text-coal">
            <div aria-hidden="true" className="flex items-center justify-between px-6 pt-3 text-[0.68rem] font-bold">
              <span>9:41</span>
              <span className="absolute left-1/2 top-2.5 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#05080F]" />
              <span className="flex h-2.5 w-5 items-center rounded-[3px] border border-coal/60 p-px"><span className="h-full w-3/4 rounded-[1px] bg-coal" /></span>
            </div>
            <div className="px-4 pb-2.5 pt-5">
              <p className={tag}>Demonstration · sample data</p>
              <p className="font-display text-[1.15rem] font-semibold text-navy">Anika · Guitar</p>
            </div>
            <div className="relative flex-1 overflow-hidden">
              {TABS.map((t, i) => (
                <div key={t.id} id={`portal-${t.id}`} role="tabpanel" aria-label={t.id} className={`absolute inset-0 px-3 transition-all duration-300 motion-reduce:transition-none ${tab === i ? "visible translate-x-0 opacity-100" : "invisible opacity-0 " + (i < tab ? "-translate-x-5" : "translate-x-5")}`}>
                  <Screen id={t.id} />
                </div>
              ))}
            </div>
            <div role="tablist" aria-label="Parent Portal demonstration" className="grid grid-cols-4 border-t border-navy/10 bg-white pb-2">
              {TABS.map((t, i) => (
                <button key={t.id} type="button" role="tab" aria-selected={tab === i} aria-controls={`portal-${t.id}`} onClick={() => setTab(i)} className={`flex min-h-[56px] flex-col items-center justify-center gap-1 text-[0.62rem] font-bold ${tab === i ? "text-champagne-ink" : "text-coal/70"}`}>
                  <Icon name={t.icon} className="h-5 w-5" />
                  {t.id}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-[0.8rem] text-warm/70 lg:hidden">Tap Classes, Attendance, Progress or Fees.</p>
      </div>
    </div>
  );
}
