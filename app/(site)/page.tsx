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
  { name: "Guitar", text: "Chords, technique and songs, one-to-one.", img: "/images/home/guitar.webp", alt: "Playing an acoustic guitar" },
  { name: "Keyboard and Piano", text: "Hands, reading and musicianship, one-to-one.", img: "/images/home/keyboard.webp", alt: "A young student's hands on a keyboard" },
  { name: "Vocals", text: "Voice, pitch and performing, one-to-one.", img: "/images/home/piano.webp", alt: "Playing a grand piano" },
];

const PORTAL = [
  "What was taught in each class",
  "Which classes you attended",
  "Homework and what to practise",
  "Your progress and fee receipts",
];

// Example screen only, with made-up details.
const PREVIEW = [
  ["Next class", "Thursday, 5:00 PM"],
  ["Last class", "Changing between G, C and D chords"],
  ["Homework", "Practise the chord changes for 10 minutes a day"],
  ["Attendance", "5 of 8 classes done this month"],
  ["Fees", "Paid for this month"],
];

const NEXT = [
  { t: "Send an enquiry", d: "Pick a package and leave your number." },
  { t: "Assessment and teacher", d: "We check the level and match a teacher." },
  { t: "Confirm and start", d: "You confirm the package and timings, then classes begin." },
];

const REVIEW_SHOTS = [
  { n: "01", by: "Suruchi Jain", w: 1000, h: 770 },
  { n: "02", by: "dipanshu yadav", w: 1000, h: 510 },
  { n: "04", by: "Nikhil Kapoor", w: 1000, h: 747 },
  { n: "05", by: "Ritu Sharma", w: 1000, h: 749 },
  { n: "03", by: "Manoj Kumar", w: 1000, h: 492 },
  { n: "06", by: "Magy Kapoor", w: 1000, h: 465 },
  { n: "07", by: "Priya Katoch", w: 1000, h: 398 },
  { n: "08", by: "Elma tamanna Khatri", w: 1000, h: 404 },
  { n: "09", by: "Kahkasha Siddiqui", w: 1000, h: 400 },
  { n: "13", by: "Ishnita Nayantara Keskar", w: 1000, h: 581 },
  { n: "12", by: "Kashish Aggarwal, Alexandra Braganza and Rajeev Kapoor", w: 995, h: 1000 },
  { n: "10", by: "Arwind kumar, Archi Gupta, Aarushi Rastogi and Aarushi Sahni", w: 744, h: 1000 },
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
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:py-16">
          <div>
            <h1 className="font-display text-[2.2rem] font-semibold leading-[1.1] sm:text-[3rem]">Learn music, one-to-one.</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/75">
              Guitar, keyboard, piano and vocals in Delhi NCR and online. Two classes a week. Beginners start at ₹8,000 a month for the first 3 months.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/enquire" className="rounded-full bg-gold px-6 py-3.5 font-semibold text-ink">Enquire now</Link>
              <a href="#packages" className="rounded-full border border-white/25 px-6 py-3.5 font-semibold text-paper">See fees</a>
            </div>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src="/images/home/cover.webp" alt="A keyboard set up in a living room for a home lesson" fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-cover object-center" />
          </div>
        </div>
      </section>

      <Section id="classes" title="Classes">
        <div className="grid gap-4 md:grid-cols-3">
          {CLASSES.map((c) => (
            <article key={c.name} className="overflow-hidden rounded-2xl border border-hairline bg-white">
              <div className="relative aspect-[4/3]">
                <Image src={c.img} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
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

      <section id="portal" className="no-cv bg-paper font-body">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <h2 className="!font-body text-[1.6rem] font-bold leading-tight text-ink sm:text-[2rem]">Student and parent portal</h2>
            <p className="mt-3 text-ink/70">Sign in to see how the classes are going.</p>
            <ul className="mt-5 space-y-3 text-lg text-ink/80">
              {PORTAL.map((x) => (
                <li key={x} className="flex gap-3"><span aria-hidden="true" className="text-deep-gold">✓</span><span>{x}</span></li>
              ))}
            </ul>
            <Link href="/parent/login" className="mt-6 inline-block rounded-full bg-gold px-6 py-3.5 font-semibold text-ink">Parent login</Link>
          </div>
          <figure className="w-full">
            <div className="rounded-2xl border border-hairline bg-white p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-deep-gold">Student portal</p>
              <dl className="mt-2 divide-y divide-hairline">
                {PREVIEW.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-3">
                    <dt className="text-sm font-semibold text-ink/55">{k}</dt>
                    <dd className="text-[0.95rem] font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figcaption className="mt-2 text-sm text-ink/55">Example screen with made-up details.</figcaption>
          </figure>
        </div>
      </section>

      <Section id="reviews" title="Google reviews from parents and students">
        <div className="gap-4 sm:columns-2 lg:columns-3">
          {REVIEW_SHOTS.map((r) => (
            <Image key={r.n} src={`/reviews/review-${r.n}.webp`} alt={`Google review by ${r.by}`} width={r.w} height={r.h} className="mb-4 h-auto w-full break-inside-avoid rounded-2xl" />
          ))}
        </div>
        <p className="mt-2 text-sm text-ink/55">Screenshots as shown on Google.</p>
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
