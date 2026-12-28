import Image from "next/image";
import Link from "next/link";

const POINTS = [
  { t: "Every lesson, recorded", d: "See exactly what was taught, with notes from the teacher after each class." },
  { t: "Progress you can measure", d: "Structured pathways, attendance and clear development over time." },
  { t: "Practice between classes", d: "What to practise and how, so the week between lessons counts." },
];

export function PortalProof() {
  return (
    <section id="portal" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">The parent portal</p>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold leading-tight">
            You see everything,<br className="hidden sm:block" /> not just the fees
          </h2>
          <p className="mt-4 max-w-md text-paper/65">
            Most tutors leave you guessing. Musicphonetics gives every parent a live
            portal into their child&apos;s learning.
          </p>
          <ul className="mt-8 space-y-5">
            {POINTS.map((p) => (
              <li key={p.t} className="flex gap-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M5 12.5l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span>
                  <span className="block font-display text-[1.05rem] font-semibold">{p.t}</span>
                  <span className="block text-[0.88rem] leading-relaxed text-paper/55">{p.d}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/parent/login" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft hover:underline">
            See the parent portal →
          </Link>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 shadow-card-hover">
            <Image
              src="/images/portal-preview.webp"
              alt="The Musicphonetics parent portal, showing a child's lessons and progress"
              width={1100}
              height={820}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -right-3 -top-5 hidden w-40 rotate-2 overflow-hidden rounded-xl border border-white/10 shadow-card-hover sm:block">
            <Image
              src="/images/teach/parent.png"
              alt="Parent portal lesson detail"
              width={320}
              height={420}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
