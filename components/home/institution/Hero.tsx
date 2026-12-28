import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BRAND } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-7 bg-gold/60" />
            Delhi NCR &amp; Online
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.01em]">
            Where children become <span className="italic text-gold-soft">real musicians</span>.
          </h1>
          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-paper/70">
            A structured one-to-one music school, with a parent portal that shows every lesson and every step of progress.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/studio" variant="light" size="lg">Book a complimentary assessment</Button>
            <Link href="/programs" className="rounded-full border border-white/20 px-6 py-3.5 text-base font-semibold text-paper transition-colors hover:border-white/50">Explore programmes</Link>
          </div>
          <p className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-paper/55">
            <span><b className="font-semibold text-paper">{BRAND.yearsExperience}</b> years teaching</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span><b className="font-semibold text-paper">{BRAND.studentsTaught}</b> students taught one-to-one</span>
          </p>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/10 shadow-card-hover">
            <Image src="/images/hero/slide-3.webp" alt="A Musicphonetics student performing on stage" fill priority sizes="(max-width: 1024px) 100vw, 460px" className="object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/10 bg-onyx-1/90 px-5 py-3.5 backdrop-blur sm:block">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">Trinity-recognised</p>
            <p className="text-sm font-medium text-paper/80">exam pathways</p>
          </div>
        </div>
      </div>
    </section>
  );
}
