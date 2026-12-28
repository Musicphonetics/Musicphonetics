import Image from "next/image";
import Link from "next/link";
import { REVIEWS, BRAND } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

const GALLERY = [
  { src: "/images/moments/03-stage-guitar.webp", alt: "Student performing guitar on stage" },
  { src: "/images/moments/02-openmic.webp", alt: "Student at an open mic" },
  { src: "/images/moments/08-stage.webp", alt: "Students performing on stage" },
  { src: "/images/moments/01-celeb.webp", alt: "Students celebrating a milestone" },
  { src: "/images/moments/04-award.webp", alt: "Student receiving an award" },
  { src: "/images/moments/openmic-audience.webp", alt: "Audience at a Musicphonetics open mic" },
];

const STATS = [
  { v: BRAND.yearsExperience, l: "Years teaching" },
  { v: BRAND.studentsTaught, l: "Students taught" },
  { v: "1:1", l: "Every lesson" },
];

export function Experiences() {
  const testimonials = REVIEWS.filter((r) => r.role === "Parent").slice(0, 2);
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#7A5E0F]">On the stage</p>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
            Confidence you can watch grow
          </h2>
          <p className="mt-3 max-w-xl text-ink/60">
            Every term, students prepare and perform - the moment practice becomes real musicianship.
          </p>
        </div>

        {/* uniform photo gallery */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} as="div" delay={i * 60} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-mist">
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" />
            </Reveal>
          ))}
        </div>

        {/* stats */}
        <div className="mt-10 grid grid-cols-3 overflow-hidden rounded-2xl border border-hairline bg-white shadow-card">
          {STATS.map((s, i) => (
            <div key={s.l} className={`px-4 py-6 text-center ${i < 2 ? "border-r border-hairline" : ""}`}>
              <p className="font-display text-[1.9rem] font-semibold tabular-nums text-ink">{s.v}</p>
              <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wide text-ink/50">{s.l}</p>
            </div>
          ))}
        </div>

        {/* testimonials */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-hairline bg-white p-6 shadow-card">
              <span className="text-gold" aria-hidden="true">
                {"★★★★★".slice(0, t.rating)}
              </span>
              <blockquote className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-ink/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-ink">{t.name}</span>
                <span className="text-ink/50"> · {t.role}{t.area ? `, ${t.area}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* founder */}
        <div className="mt-6 flex flex-col items-center gap-5 rounded-2xl border border-hairline bg-white p-6 shadow-card sm:flex-row sm:gap-7 sm:p-7">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-hairline sm:h-28 sm:w-28">
            <Image src="/founder.webp" alt={`${BRAND.founder}, founder of Musicphonetics`} fill sizes="112px" className="object-cover" />
          </div>
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#7A5E0F]">The founder</p>
            <p className="mt-2 font-display text-lg leading-snug text-ink">
              &ldquo;Music education should be structured, measurable and deeply personal - that is the whole point of Musicphonetics.&rdquo;
            </p>
            <p className="mt-3 text-sm text-ink/60">
              <span className="font-semibold text-ink">{BRAND.founder}</span> · Founder ·{" "}
              <Link href="/founder" className="font-semibold text-deep-gold hover:underline">Read his story →</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
