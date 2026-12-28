import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

type P = { name: string; tag: string; body: string; img: string; alt: string };

const PROGRAMMES: P[] = [
  { name: "Guitar", tag: "Foundation → Trinity", img: "/images/classes/jam.webp", alt: "Guitar lesson at Musicphonetics", body: "Technique, theory and repertoire, from first chords to exam grades." },
  { name: "Keyboard & Piano", tag: "Foundation → Trinity", img: "/images/classes/keys-duet.webp", alt: "Keyboard lesson at Musicphonetics", body: "Hands, reading and musicianship built on a structured pathway." },
  { name: "Music Foundations", tag: "For complete beginners", img: "/images/classes/ukulele.webp", alt: "Beginner music foundations class", body: "A gentle, confident start for children and adults beginning from zero." },
];

export function Programmes() {
  return (
    <section id="programmes" className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#7A5E0F]">Programmes</p>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] font-semibold leading-tight text-ink">
              What your child will learn
            </h2>
          </div>
          <Link href="/programs" className="text-sm font-semibold text-deep-gold hover:underline">
            All programmes &amp; plans →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROGRAMMES.map((p, i) => (
            <Reveal key={p.name} as="div" delay={i * 80} className="h-full">
            <Link
              href="/programs"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink/60">{p.body}</p>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
