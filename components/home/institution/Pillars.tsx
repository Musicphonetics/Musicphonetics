import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Pillar = { no: string; title: string; body: string; href: string; icon: ReactNode };

const I = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">{d}</svg>
);

const PILLARS: Pillar[] = [
  { no: "01", title: "Portal", href: "/parent/login", body: "Parents see every lesson, note and milestone in a live portal.", icon: I(<><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M3 9h18M8 21h8" /></>) },
  { no: "02", title: "Trust", href: "/reviews", body: "10+ years, 1,100+ students taught one-to-one, and an experienced faculty.", icon: I(<><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" /><path d="M9.5 12l2 2 3.5-4" /></>) },
  { no: "03", title: "Progress", href: "/method", body: "Structured pathways, lesson records and measurable musical development.", icon: I(<><path d="M4 19V5M4 19h16M7 16l4-5 3 3 5-7" /></>) },
  { no: "04", title: "Stage", href: "/open-mic", body: "Regular performance opportunities, stage preparation and real confidence.", icon: I(<><path d="M4 6h16M6 6v4a6 6 0 0 0 12 0V6M12 16v4M8 20h8" /></>) },
  { no: "05", title: "Expansion", href: "/centre", body: "In-person in Delhi NCR and online across India, with a growing faculty.", icon: I(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.3 2.5 14.7 0 17M12 3.5c-2.5 2.3-2.5 14.7 0 17" /></>) },
];

export function Pillars() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#7A5E0F]">Why Musicphonetics</p>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
            A structured institution, not a tutor
          </h2>
        </div>
        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((p, i) => (
            <Reveal key={p.no} as="div" delay={i * 60} className="h-full">
            <Link
              href={p.href}
              className="group flex h-full flex-col rounded-2xl border border-hairline bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <span className="flex items-center justify-between">
                <span className="text-gold">{p.icon}</span>
                <span className="font-display text-sm text-ink/30">{p.no}</span>
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink/60">{p.body}</p>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
