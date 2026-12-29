import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Packages } from "@/components/packages/Packages";
import { PHONE_DISPLAY, phoneLink, whatsappTrialLink } from "@/lib/data";

// Deliberately short: classes, fees, portal, next steps.

export const metadata: Metadata = {
  title: "Musicphonetics - music classes, fees and student portal",
  description: "One-to-one guitar, keyboard, piano and vocal classes in Delhi NCR and online. See the fees, the student portal and how to start.",
  alternates: { canonical: "/" },
};

const org = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "Musicphonetics",
  url: "https://musicphonetics.com",
  areaServed: "Delhi NCR",
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
};

const CLASSES = [
  { name: "Guitar", text: "Chords, technique and songs, one-to-one.", img: "/images/classes/jam.webp" },
  { name: "Keyboard and Piano", text: "Hands, reading and musicianship, one-to-one.", img: "/images/classes/keys-duet.webp" },
  { name: "Vocals", text: "Voice, pitch and performing, one-to-one.", img: "/images/classes/duet.webp" },
];

const PORTAL = [
  "What was taught in each class",
  "Attendance and classes used",
  "Homework and practice notes",
  "Progress and fee records",
];

const NEXT = [
  { t: "Send an enquiry", d: "Pick a package and leave your number." },
  { t: "Assessment and teacher", d: "We check the level and match a teacher." },
  { t: "Confirm and start", d: "You confirm the package and timings, then classes begin." },
];

function Section({ id, title, tinted, children }: { id: string; title: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`no-cv ${tinted ? "bg-mist" : "bg-paper"}`}>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16">
        <h2 className="mb-7 font-display text-[1.7rem] font-semibold leading-tight text-ink sm:text-[2.1rem]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={org} />

      <section className="no-cv bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          <div>
            <h1 className="font-display text-[2.2rem] font-semibold leading-[1.1] sm:text-[3rem]">Learn music, one-to-one.</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/75">
              Guitar, keyboard, piano and vocals in Delhi NCR and online. 8 classes from ₹8,000 for beginners.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/enquire" className="rounded-full bg-gold px-6 py-3.5 font-semibold text-ink">Enquire now</Link>
              <a href="#packages" className="rounded-full border border-white/25 px-6 py-3.5 font-semibold text-paper">See fees</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/hero/slide-3.webp" alt="Guitar performance on stage" fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover object-center" />
          </div>
        </div>
      </section>

      <Section id="classes" title="Classes">
        <div className="grid gap-4 md:grid-cols-3">
          {CLASSES.map((c) => (
            <article key={c.name} className="overflow-hidden rounded-2xl border border-hairline bg-white">
              <div className="relative aspect-[16/10]">
                <Image src={c.img} alt={`${c.name} lesson`} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-ink">{c.name}</h3>
                <p className="mt-1 text-[0.95rem] text-ink/70">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-ink/70">Classes are at home, online, or at our South Delhi centre.</p>
      </Section>

      <Section id="packages" title="Fees" tinted>
        <Packages />
      </Section>

      <Section id="portal" title="Student and parent portal">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <ul className="space-y-3 text-lg text-ink/80">
              {PORTAL.map((x) => (
                <li key={x} className="flex gap-3"><span aria-hidden="true" className="text-deep-gold">✓</span><span>{x}</span></li>
              ))}
            </ul>
            <Link href="/parent/login" className="mt-6 inline-block rounded-full bg-ink px-6 py-3.5 font-semibold text-paper">Parent login</Link>
          </div>
          <figure className="mx-auto w-full max-w-sm">
            <Image src="/images/portal-preview.webp" alt="Illustration of the portal" width={1100} height={820} className="h-auto w-full rounded-2xl border border-hairline" />
            <figcaption className="mt-2 text-center text-sm text-ink/55">Illustrative preview with sample data.</figcaption>
          </figure>
        </div>
      </Section>

      <Section id="next" title="What happens next" tinted>
        <ol className="grid gap-4 md:grid-cols-3">
          {NEXT.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-hairline bg-white p-5">
              <p className="font-display text-lg font-semibold text-ink">{i + 1}. {s.t}</p>
              <p className="mt-1 text-ink/70">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/enquire" className="rounded-full bg-gold px-6 py-3.5 font-semibold text-ink">Enquire now</Link>
          <a href={whatsappTrialLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-hairline bg-white px-6 py-3.5 font-semibold text-ink">WhatsApp us</a>
          <a href={phoneLink} className="px-2 font-semibold text-ink underline">{PHONE_DISPLAY}</a>
        </div>
      </Section>
    </>
  );
}
