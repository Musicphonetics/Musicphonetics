import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AREAS_SERVED,
  BRAND,
  FAQS,
  METHOD_PRINCIPLES,
  METHOD_STAGES_FULL,
  PHONE_DISPLAY,
  REVIEWS,
  WHY_CARDS,
  phoneLink,
  whatsappTrialLink,
} from "@/lib/data";
import { FOUNDER, FOUNDER_HIGHLIGHTS } from "@/lib/founder";
import { TIERS } from "@/lib/programTiers";
import { PROGRAMMES } from "@/lib/programmes";
import { FOUNDATION_ROADMAP } from "@/lib/home-config";

// One plain, static, scrollable page. No animation, no client-side scripts.
// All copy comes from the content files so it only needs editing in one place.

export const metadata: Metadata = {
  title: "Musicphonetics - music classes in Delhi NCR and online",
  description:
    "One-to-one guitar, keyboard, piano and vocal classes. Programmes, fees, teaching method, teachers, parent portal, reviews and FAQs. 10+ years, 1,100+ students taught.",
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

const CONTENTS = [
  ["why", "Why us"],
  ["learn", "What you learn"],
  ["method", "Method"],
  ["fees", "Programmes & fees"],
  ["join", "How to join"],
  ["portal", "Parent portal"],
  ["teachers", "Teachers"],
  ["stage", "Performances"],
  ["reviews", "Reviews"],
  ["faq", "FAQ"],
  ["contact", "Contact"],
];

const PHOTOS = [
  ["/images/moments/03-stage-guitar.webp", "Guitar performance on an outdoor stage"],
  ["/images/moments/02-openmic.webp", "Singing with a guitar at Open Mic and Chai"],
  ["/images/moments/openmic-audience.webp", "Audience at a Musicphonetics open mic"],
  ["/images/moments/04-award.webp", "A certificate presentation"],
  ["/images/classes/duet.webp", "A one-to-one lesson"],
  ["/images/classes/trio.webp", "Students playing together"],
];

const PORTAL_POINTS = [
  "What was taught in each class, with the teacher's notes",
  "Attendance and the classes used in the current cycle",
  "Homework and what to practise before the next class",
  "Progress along the learning pathway",
  "Monthly progress reports",
  "Fees and payment records",
];

function Section({ id, title, intro, tinted, children }: { id: string; title: string; intro?: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`no-cv border-b border-hairline ${tinted ? "bg-mist" : "bg-paper"}`}>
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:py-16">
        <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-ink sm:text-[2.1rem]">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{intro}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-[0.95rem] leading-relaxed text-ink/75">
      {items.map((x) => (
        <li key={x} className="flex gap-2.5">
          <span aria-hidden="true" className="text-deep-gold">✓</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

const card = "rounded-2xl border border-hairline bg-white p-5";
const goldBtn = "rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-ink";
const lineBtn = "rounded-full border border-white/25 px-6 py-3.5 text-base font-semibold text-paper";

export default function HomePage() {
  const main = PROGRAMMES.find((p) => p.slug === "main")!;
  const foundation = PROGRAMMES.find((p) => p.slug === "foundation")!;
  const tiers = [TIERS.foundation, TIERS.main, TIERS.signature, TIERS.abhishek];

  return (
    <>
      <JsonLd data={org} />

      {/* Intro */}
      <section className="no-cv bg-ink text-paper">
        <div className="mx-auto grid max-w-4xl items-center gap-8 px-5 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:py-16">
          <div>
            <h1 className="font-display text-[2.1rem] font-semibold leading-[1.1] sm:text-[2.7rem]">
              One-to-one music classes in Delhi NCR and online
            </h1>
            <p className="mt-4 leading-relaxed text-paper/75">
              Musicphonetics teaches guitar, keyboard, piano and vocals to children and adults, with a set method,
              matched teachers and a portal where parents follow every class.
            </p>
            <ul className="mt-5 space-y-1 text-sm text-paper/70">
              <li>{BRAND.yearsExperience} years of teaching</li>
              <li>{BRAND.studentsTaught} students taught one-to-one</li>
              <li>At home, online, or at our South Delhi centre</li>
              <li>Preparation for Trinity and other graded exams</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/studio" className={goldBtn}>Book an assessment</Link>
              <a href={whatsappTrialLink()} target="_blank" rel="noopener noreferrer" className={lineBtn}>WhatsApp us</a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src="/images/hero/slide-3.webp" alt="Guitar performance on stage" fill priority sizes="(max-width: 768px) 100vw, 380px" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Contents */}
      <nav aria-label="On this page" className="border-b border-hairline bg-white">
        <ul className="mx-auto flex max-w-4xl flex-wrap gap-x-5 gap-y-2 px-5 py-4 text-sm font-medium text-ink/75 sm:px-6">
          {CONTENTS.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="underline decoration-gold/60 underline-offset-4">{label}</a></li>
          ))}
        </ul>
      </nav>

      <Section id="why" title="Why Musicphonetics" intro="A music school with a set way of teaching, so a child's progress does not depend on luck with a tutor.">
        <div className="grid gap-4 sm:grid-cols-2">
          {WHY_CARDS.map((c) => (
            <div key={c.title} className={card}>
              <h3 className="font-semibold text-ink">{c.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/70">{c.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.95rem] leading-relaxed text-ink/70">
          <strong className="text-ink">We hold to:</strong> {METHOD_PRINCIPLES.join(" · ")}.
        </p>
      </Section>

      <Section id="learn" title="What you learn" tinted intro="Guitar, keyboard and piano, and vocals. Complete beginners start with the Foundation; everyone else follows the Main Pathway.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="mb-3 font-display text-lg font-semibold text-ink">Beginners (Foundation)</h3>
            <Ticks items={foundation.whatLearn} />
          </div>
          <div className={card}>
            <h3 className="mb-3 font-display text-lg font-semibold text-ink">Main Pathway</h3>
            <Ticks items={main.whatLearn} />
          </div>
        </div>
      </Section>

      <Section id="method" title="How a student progresses" intro="Learning moves through four stages.">
        <ol className="space-y-3">
          {METHOD_STAGES_FULL.map((s, i) => (
            <li key={s.name} className={card}>
              <p className="font-semibold text-ink">{i + 1}. {s.name}</p>
              <p className="mt-1 text-[0.95rem] text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-9 font-display text-xl font-semibold text-ink">The beginner roadmap, chapter by chapter</h3>
        <dl className="mt-3 space-y-3">
          {FOUNDATION_ROADMAP.map((r) => (
            <div key={r.n}>
              <dt className="font-semibold text-ink">Chapter {r.n}: {r.name}</dt>
              <dd className="text-[0.95rem] leading-relaxed text-ink/70">{r.learn}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="fees" title="Programmes and fees" tinted intro="Every class is one hour. A monthly plan is 8 classes.">
        <div className="space-y-4">
          {tiers.map((t) => (
            <div key={t.key} className={card}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-ink">{t.name}</h3>
                <p className="font-semibold text-ink">
                  {t.strike && <span className="mr-2 font-normal text-ink/45 line-through">{t.strike}</span>}
                  {t.price}{t.unit ?? ""}
                </p>
              </div>
              {t.badge && <p className="mt-1 text-sm font-medium text-deep-gold">{t.badge}</p>}
              <p className="mt-2 text-sm text-ink/60">For: {t.forWhom}</p>
              <p className="mb-3 mt-2 text-[0.95rem] leading-relaxed text-ink/70">{t.note}</p>
              <Ticks items={t.points} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="join" title="How to join">
        <ol className="space-y-3">
          {main.howItWorks.map((s, i) => (
            <li key={s.t} className={card}>
              <p className="font-semibold text-ink">{i + 1}. {s.t}</p>
              <p className="mt-1 text-[0.95rem] text-ink/70">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.95rem] leading-relaxed text-ink/70">
          <strong className="text-ink">Where we teach:</strong> {AREAS_SERVED.join(", ")}. Our centre is in South Delhi.
        </p>
      </Section>

      <Section id="portal" title="Parent portal" tinted intro="Parents get their own login and can see:">
        <Ticks items={PORTAL_POINTS} />
        <figure className="mx-auto mt-7 max-w-md">
          <Image src="/images/portal-preview.webp" alt="Illustration of the parent portal screen" width={1100} height={820} className="h-auto w-full rounded-2xl border border-hairline" />
          <figcaption className="mt-2 text-center text-sm text-ink/55">Illustrative preview with sample data.</figcaption>
        </figure>
        <p className="mt-5 text-center"><Link href="/parent/login" className="font-semibold text-deep-gold underline">Parent login</Link></p>
      </Section>

      <Section id="teachers" title="Our teachers" intro="Every teacher passes seven steps before teaching a class: application, interview, skill assessment, teaching evaluation, background verification and founder approval among them.">
        <div className={`${card} flex flex-col gap-5 sm:flex-row`}>
          <Image src={FOUNDER.photo} alt={FOUNDER.photoAlt} width={140} height={180} className="h-44 w-36 shrink-0 rounded-xl object-cover" />
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">{FOUNDER.name}, Founder</h3>
            <blockquote className="my-3 text-ink/80">
              &ldquo;I started with one guitar and one student. Today it&apos;s a proper school, but every family still gets my personal sign-off.&rdquo;
            </blockquote>
            <Ticks items={FOUNDER_HIGHLIGHTS.slice(1)} />
            <p className="mt-3"><Link href="/founder" className="font-semibold text-deep-gold underline">Read the founder&apos;s story</Link></p>
          </div>
        </div>
        <p className="mt-5"><Link href="/teachers" className="font-semibold text-deep-gold underline">Meet the teachers</Link></p>
      </Section>

      <Section id="stage" title="Performances" tinted intro="Students on the Main Pathway get stage preparation and quarterly performance opportunities.">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {PHOTOS.map(([src, alt]) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={src} alt={alt} fill sizes="(max-width: 768px) 50vw, 290px" className="object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-5"><Link href="/open-mic" className="font-semibold text-deep-gold underline">About Open Mic</Link></p>
      </Section>

      <Section id="reviews" title="What families say">
        <div className="grid gap-4 md:grid-cols-2">
          {REVIEWS.slice(0, 6).map((r) => (
            <figure key={r.name} className={card}>
              <blockquote className="text-[0.95rem] leading-relaxed text-ink/80">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-ink/55">
                <strong className="text-ink">{r.name}</strong> · {r.role}{r.area ? `, ${r.area}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5"><Link href="/reviews" className="font-semibold text-deep-gold underline">All reviews</Link></p>
      </Section>

      <Section id="faq" title="Common questions" tinted>
        <dl className="space-y-6">
          {FAQS.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1.5 leading-relaxed text-ink/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section id="contact" className="no-cv bg-ink text-paper">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-6">
          <h2 className="font-display text-[1.9rem] font-semibold">Book a complimentary assessment</h2>
          <p className="mx-auto mt-3 max-w-lg text-paper/70">Tell us who the classes are for, the instrument and the goal. We will suggest a teacher and a plan.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/studio" className={goldBtn}>Book an assessment</Link>
            <a href={whatsappTrialLink()} target="_blank" rel="noopener noreferrer" className={lineBtn}>WhatsApp us</a>
          </div>
          <p className="mt-5 text-sm text-paper/60">Call <a href={phoneLink} className="font-semibold text-paper underline">{PHONE_DISPLAY}</a></p>
        </div>
      </section>
    </>
  );
}
