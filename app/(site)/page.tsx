import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/landing/SiteImage";
import { PortalDemo } from "@/components/landing/PortalDemo";
import { ReviewGallery } from "@/components/landing/ReviewGallery";
import { StickyCTA } from "@/components/landing/StickyCTA";
import { CAMPAIGN, CAMPAIGN_END_MS, offerIsLive } from "@/lib/campaign";
import { CLASS_MINUTES, LEARNING_PACKAGES } from "@/lib/packages";
import { SITE_IMAGES } from "@/lib/site-images";
import { PHONE_DISPLAY, whatsappLink } from "@/lib/data";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: { absolute: "Music Classes in Delhi Cantt & Delhi NCR | Musicphonetics" },
  description: "Personalised guitar, piano, keyboard and vocal classes in Delhi Cantt, South Delhi and online. Structured learning, parent portal and performance opportunities.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Music Classes in Delhi Cantt & Delhi NCR | Musicphonetics",
    description: "One-to-one music lessons with structured learning, a parent portal and performance opportunities.",
    type: "website",
    siteName: "Musicphonetics",
    locale: "en_IN",
    url: "/",
    images: ["https://musicphonetics.com/og.png?v=2"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Music Classes in Delhi Cantt & Delhi NCR | Musicphonetics",
    description: "One-to-one music lessons with structured learning, a parent portal and performance opportunities.",
    images: ["https://musicphonetics.com/og.png?v=2"],
  },
};

const org = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "Musicphonetics",
  url: "https://musicphonetics.com",
  telephone: "+918796199188",
  areaServed: ["Delhi Cantt", "Vasant Kunj", "South Delhi", "Gurugram", "Delhi NCR", "India (online)"],
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const QUESTIONS = [
  "What exactly did my child learn last week?",
  "How many classes have we completed?",
  "Is my child actually improving?",
  "What happens when the teacher changes?",
  "Why are lesson fees sometimes inconsistent?",
  "What should my child practise at home?",
  "When will my child be ready to perform?",
];

const COMPARE: [string, string][] = [
  ["Unclear class history", "Digital attendance and lesson history"],
  ["Inconsistent teaching", "Structured learning pathways"],
  ["Unclear progress", "Tracked progress, with AI-assisted reports"],
  ["Changing teachers", "Documented learning continuity"],
  ["Confusing fee arrangements", "Standardised fee packages"],
  ["Limited parent visibility", "A dedicated Parent Portal"],
  ["Unstructured practice", "Assigned homework"],
  ["Limited stage exposure", "Open mics and performance opportunities"],
];

const FEATURES: [string, string][] = [
  ["Class history", "Past class dates and what was taught in each."],
  ["Attendance", "Completed and remaining sessions."],
  ["Homework", "What to practise before the next lesson."],
  ["Progress", "Where your child is doing well and what needs work, as recorded by the teacher. Teachers can draft progress reports with AI help, and review them before sharing."],
  ["Teacher feedback", "Observations and personal guidance."],
  ["Fee transparency", "Payment history, package details and receipts."],
  ["Learning goals", "Milestones and what comes next."],
];

const REVIEW_SHOTS = [
  { n: "01", by: "Suruchi Jain", w: 1000, h: 770 }, { n: "02", by: "dipanshu yadav", w: 1000, h: 510 },
  { n: "04", by: "Nikhil Kapoor", w: 1000, h: 747 }, { n: "05", by: "Ritu Sharma", w: 1000, h: 749 },
  { n: "03", by: "Manoj Kumar", w: 1000, h: 492 }, { n: "06", by: "Magy Kapoor", w: 1000, h: 465 },
  { n: "07", by: "Priya Katoch", w: 1000, h: 398 }, { n: "08", by: "Elma tamanna Khatri", w: 1000, h: 404 },
  { n: "09", by: "Kahkasha Siddiqui", w: 1000, h: 400 }, { n: "13", by: "Ishnita Nayantara Keskar", w: 1000, h: 581 },
  { n: "12", by: "Kashish Aggarwal, Alexandra Braganza and Rajeev Kapoor", w: 995, h: 1000 },
  { n: "10", by: "Arwind kumar, Archi Gupta, Aarushi Rastogi and Aarushi Sahni", w: 744, h: 1000 },
];

const FAQS: { q: string; a: ReactNode }[] = [
  { q: "Can a complete beginner join?", a: "Yes. The Foundation programme is made for complete beginners." },
  { q: "What age groups do you teach?", a: "Children from around 6 years, and adults of any age." },
  { q: "Do you provide home classes in Delhi Cantt?", a: "Yes, home classes are available in Delhi Cantt, subject to a teacher being available at your preferred time." },
  { q: "How does the introductory session work?", a: <>A one-to-one lesson with a musical ability assessment, help choosing an instrument, a suggested learning pathway and a talk with parents. Send an enquiry and we will arrange a time.<span className="offer-only"> Until {CAMPAIGN.endsLabel} it is {inr(CAMPAIGN.introPrice)} instead of {inr(CAMPAIGN.regularPrice)}. {CAMPAIGN.adjustment}</span></> },
  { q: "What instruments can I learn?", a: "Guitar, piano, keyboard and vocals." },
  { q: "What happens after the first three months?", a: "Foundation students move to the Main Pathway at ₹12,000 per month." },
  { q: "How can parents monitor classes?", a: "Through the Parent Portal: class history, attendance, homework, teacher notes, goals and fees." },
  { q: "What happens if a teacher changes?", a: "The class history, homework and teacher notes stay on record in the portal, so learning can continue from where it was." },
  { q: "Can adults enrol?", a: "Yes, adults of any age are welcome." },
  { q: "Are performance opportunities available?", a: "Yes. Students have open mic and showcase opportunities, subject to scheduling and availability." },
  { q: "How does the fee structure work?", a: "A monthly package is 8 classes, paid in advance only through the official Musicphonetics payment channel, never to a teacher directly. If you join mid-month, the first payment is pro-rated. The Directors Programme is priced per class." },
  { q: "What happens if I miss a class?", a: "Tell us in advance and we will try to reschedule, subject to teacher availability. Each set of 8 classes is to be completed within 35 days; unused classes may lapse after that." },
];

const h2 = "font-display text-[2rem] font-semibold leading-[1.12] sm:text-[2.75rem]";
const kicker = "text-[0.72rem] font-bold uppercase tracking-[0.2em]";
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const gold = "inline-block bg-gold px-7 py-4 text-center font-bold text-ink";

export default function HomePage() {
  const live = offerIsLive();
  const hasShot = (f: string) => [".webp", ".jpg", ".jpeg", ".png"].some((e) => fs.existsSync(path.join(process.cwd(), "public/images/site", f + e)));
  const portalShots = ([["portalAttendance", "Attendance"], ["portalHistory", "Lesson history"], ["portalProgress", "Progress"], ["portalFees", "Fees"]] as const);

  return (
    <>
      <JsonLd data={org} />
      {/* Runs before first paint, so an expired offer never flashes. */}
      <script dangerouslySetInnerHTML={{ __html: `if(${!live}||Date.now()>${CAMPAIGN_END_MS})document.documentElement.classList.add('offer-ended')` }} />

      {/* 1. Hero and January offer */}
      <div className="offer-only bg-gold px-4 py-2 text-center text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink sm:text-[0.8rem]">
        {CAMPAIGN.banner}<span className="mx-2" aria-hidden="true">·</span><span className="normal-case tracking-normal">{CAMPAIGN.bannerNote}</span>
      </div>

      <section className="no-cv bg-ink text-paper">
        <div className={`${wrap} grid gap-8 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-16`}>
          <div>
            <h1 className="font-display text-[2.3rem] font-semibold leading-[1.08] sm:text-[3.6rem]">
              This year, hear your child play their <em className="text-gold-soft">first song</em>.
            </h1>
            <p className="mt-4 text-[1rem] leading-relaxed text-paper/80 sm:text-lg">
              Guitar · Piano · Keyboard · Vocals<br />
              <span className="text-paper/70">One-to-one music lessons</span>
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/enquire?programme=intro" className={gold}>
                <span className="offer-only">Book Your {inr(CAMPAIGN.introPrice)} Introductory Session</span>
                <span className="offer-after">Book Your Introductory Session</span>
              </Link>
              <a href="#programmes" className="inline-block border border-white/30 px-7 py-4 text-center font-semibold text-paper">Explore Our Programmes</a>
            </div>
            <p className="mt-5 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-gold-soft">Delhi Cantt · South Delhi · Delhi NCR · Online</p>
            <p className="mt-5 max-w-lg leading-relaxed text-paper/75">
              Imagine your child walking onto a stage, confidently performing something they once thought was impossible. Let&apos;s start working towards that together.
            </p>
          </div>
          <SiteImage slot="hero" tone="dark" priority className="aspect-[4/3] w-full lg:aspect-[4/5]" />
        </div>
        <ul className={`${wrap} grid grid-cols-2 border-t border-white/10 text-[0.82rem] font-semibold text-paper/85 lg:grid-cols-4`}>
          {["10+ Years of Teaching Experience", "Personalised One-to-One Classes", "Dedicated Parent Portal", "Performance Opportunities"].map((t) => (
            <li key={t} className="py-4 pr-3">{t}</li>
          ))}
        </ul>
      </section>

      <section id="offer" className="offer-only no-cv border-b border-hairline bg-cream">
        <div className={`${wrap} grid gap-8 py-14 lg:grid-cols-2 lg:py-20`}>
          <Reveal>
            <p className={`${kicker} text-[#7A5E0F]`}>The January 2027 offer</p>
            <h2 className={`${h2} mt-3 text-ink`}>New Year. New Skill. New Possibilities.</h2>
            <p className="mt-6 text-ink/70">Regular introductory session <s>{inr(CAMPAIGN.regularPrice)}</s></p>
            <p className="font-display text-[4rem] font-semibold leading-none text-ink">{inr(CAMPAIGN.introPrice)}</p>
            <p className="mt-1 text-sm font-semibold text-ink">Special introductory session</p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="divide-y divide-ink/15 border-y border-ink/15 text-ink">
              {["Personalised one-to-one introductory lesson", "Musical ability assessment", "Instrument selection guidance", "Recommended learning pathway", "Parent consultation", `${inr(CAMPAIGN.introPrice)} adjusted against the first enrolment fee`].map((x) => (
                <li key={x} className="py-3">{x}</li>
              ))}
            </ul>
            <Link href="/enquire?programme=intro" className={`${gold} mt-6 w-full`}>Claim January Offer</Link>
            <p className="mt-3 text-[0.82rem] text-ink/70">Valid until {CAMPAIGN.endsLabel}. {CAMPAIGN.eligibility} {CAMPAIGN.stacking} Nothing is charged on this website.</p>
          </Reveal>
        </div>
      </section>

      {/* 2. The problem, and our answer */}
      <section className="no-cv bg-paper">
        <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24`}>
          <div>
            <h2 className={`${h2} text-ink`}>You know your child attends music classes. <span className="text-ink/70">But do you know what they&apos;re learning?</span></h2>
            <div className="mt-8 space-y-4 border-l border-gold pl-5">
              {QUESTIONS.map((q, i) => (
                <Reveal key={q} delay={i * 30}><p className={`font-display italic leading-snug text-ink ${i % 2 ? "text-[1.1rem] sm:pl-10" : "text-[1.35rem]"}`}>{q}</p></Reveal>
              ))}
            </div>
            <p className="mt-9 font-display text-2xl font-semibold text-ink">We built Musicphonetics to answer these questions.</p>
          </div>
          <SiteImage slot="practice" className="aspect-[4/5] w-full self-start" />
        </div>

        <div className={`${wrap} pb-16 lg:pb-24`}>
          <h2 className={`${h2} text-ink`}>More than a weekly music class.</h2>
          <p className="mt-4 max-w-xl text-ink/70">A structured learning experience where students, teachers and parents stay connected throughout the musical journey.</p>
          <div className="mt-8 hidden grid-cols-2 gap-x-8 border-b border-ink pb-3 sm:grid">
            <p className={`${kicker} text-ink/75`}>Common challenges</p>
            <p className={`${kicker} text-[#7A5E0F]`}>Musicphonetics</p>
          </div>
          <dl className="mt-6 sm:mt-0">
            {COMPARE.map(([a, b]) => (
              <div key={a} className="grid gap-1 border-b border-hairline py-3.5 sm:grid-cols-2 sm:gap-x-8">
                <dt className="text-[0.85rem] text-ink/75 sm:text-base">{a}</dt>
                <dd className="border-l-2 border-gold pl-3 font-semibold text-ink">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Parent Portal */}
      <section id="portal" className="no-cv bg-ink text-paper">
        <div className={`${wrap} py-16 lg:py-24`}>
          <p className={`${kicker} text-gold`}>Introducing the Musicphonetics Parent Portal</p>
          <h2 className={`${h2} mt-3`}>Every class. Every milestone.<br />In your hands.</h2>
          <p className="mt-4 max-w-md text-paper/75">Stay connected with your child&apos;s musical education, wherever you are.</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
            <ol className="order-2 divide-y divide-white/10 border-y border-white/10 lg:order-1">
              {FEATURES.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] py-4">
                  <span className="font-display text-lg text-gold">0{i + 1}</span>
                  <span>
                    <span className="block text-[0.82rem] font-bold uppercase tracking-[0.12em]">{t}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-paper/70">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div id="portal-demo" className="order-1 mx-auto w-[272px] lg:order-2 lg:w-[300px]">
              <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.4rem] border-[9px] border-[#05070b] bg-paper shadow-card-hover">
                {hasShot(SITE_IMAGES.portalScreen.file) ? <SiteImage slot="portalScreen" className="h-full w-full" position="object-top" /> : <PortalDemo />}
              </div>
            </div>
          </div>
          <ul className="mp-scroll-x -mx-5 mt-12 flex snap-x gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0" tabIndex={0} aria-label="Portal screens">
            {portalShots.map(([slot, name]) => (
              <li key={slot} className="w-[42%] shrink-0 snap-start sm:w-auto">
                <SiteImage slot={slot} tone="dark" className="aspect-[9/16] w-full" position="object-top" />
                <p className="mt-2 text-[0.82rem] font-semibold text-paper/80">{name}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#portal-demo" className={gold}>Explore the Parent Portal</a>
            <Link href="/parent/login" className="inline-block border border-white/30 px-7 py-4 text-center font-semibold text-paper">Parent login</Link>
          </div>
        </div>
      </section>

      {/* 4. Stage and the 2027 vision */}
      <section className="no-cv bg-ink text-paper">
        <div className="relative">
          <SiteImage slot="performance" tone="dark" className="aspect-[4/5] w-full sm:aspect-[16/9] lg:max-h-[80vh]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent pb-8 pt-24">
            <div className={wrap}>
              <h2 className={h2}>From the living room to the stage.</h2>
              <p className="mt-3 max-w-xl text-paper/85">Whether you&apos;re picking up an instrument for the first time or preparing for your next performance, there&apos;s a place for you at Musicphonetics.</p>
            </div>
          </div>
        </div>
        <div className={`${wrap} py-12`}>
          <p className="max-w-xl text-paper/75">Develop your skills, build confidence and experience the joy of performing in front of an audience.</p>
          <ol className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2 font-display text-2xl sm:text-3xl">
            {["Learn", "Practise", "Rehearse", "Perform", "Grow"].map((s, i) => (
              <li key={s} className="flex items-baseline gap-3">{i > 0 && <span aria-hidden="true" className="text-gold">→</span>}{s}</li>
            ))}
          </ol>
          <ul className="mt-8 grid gap-x-8 border-t border-white/10 pt-5 text-paper/80 sm:grid-cols-2">
            {["Open mic opportunities", "Student showcases", "Stage confidence", "Performance preparation", "For beginners and experienced musicians"].map((x) => <li key={x} className="py-1.5">{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="no-cv bg-cream">
        <div className={`${wrap} py-16 text-center lg:py-24`}>
          <p className={`${kicker} text-[#7A5E0F]`}>Our 2027 vision</p>
          <h2 className={`${h2} mt-3 text-ink`}>Be part of something bigger in 2027.</h2>
          <div className="mt-10 grid grid-cols-3 divide-x divide-ink/15 border-y border-ink/15 py-8">
            {[["200", "Students"], ["20", "Music Educators"], ["1", "Shared Stage"]].map(([n, l]) => (
              <Reveal key={l}>
                <p className="font-display text-[3.2rem] font-semibold leading-none text-ink sm:text-[5.5rem]">{n}</p>
                <p className="mt-2 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-ink/70">{l}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-[0.82rem] font-semibold text-ink/70">These are our targets for 2027, not current numbers.</p>
          <p className="mx-auto mt-6 max-w-xl text-ink/75">We&apos;re building a growing community of students, educators and families who believe in the power of music. Beginner or experienced, grow with us this year.</p>
          <Link href="/enquire" className={`${gold} mt-7`}>Join Musicphonetics</Link>
          <SiteImage slot="community" className="mt-12 aspect-[4/3] w-full sm:aspect-[2/1]" />
        </div>
      </section>

      {/* 5. Programmes and founder */}
      <section id="programmes" className="no-cv bg-white">
        <div className={`${wrap} py-16 lg:py-24`}>
          <h2 className={`${h2} text-ink`}>Programmes and fees</h2>
          <p className="mt-3 max-w-xl text-ink/70">One-to-one classes of {CLASS_MINUTES} minutes in guitar, piano, keyboard and vocals.</p>
          <div id="fees" className="mt-10 grid items-start gap-4 lg:grid-cols-3">
            {LEARNING_PACKAGES.map((p) => (
              <article key={p.id} className={`flex h-full flex-col p-6 ${p.featured ? "order-first border-t-4 border-gold bg-ink text-paper lg:order-none" : "border border-ink/15 bg-paper text-ink"}`}>
                {p.featured && <p className={`${kicker} text-gold`}>Recommended</p>}
                <h3 className="mt-1 font-display text-2xl font-semibold">{p.name}</h3>
                <p className={`text-sm ${p.featured ? "text-paper/70" : "text-ink/70"}`}>{p.who}</p>
                <p className="mt-5 font-display text-[2.6rem] font-semibold leading-none">{p.price}</p>
                <p className="mt-1 text-sm font-semibold">{p.per}</p>
                <ul className={`mt-5 flex-1 divide-y border-t text-[0.93rem] ${p.featured ? "divide-white/10 border-white/15" : "divide-ink/10 border-ink/15"}`}>
                  {p.points.map((x) => <li key={x} className="py-2">{x}</li>)}
                </ul>
                {p.notice && <p className="mt-4 border-l-2 border-gold pl-3 text-[0.85rem] font-semibold">{p.notice}</p>}
                <Link href={`/enquire?programme=${p.id}`} className={`mt-6 block px-5 py-4 text-center font-bold ${p.featured ? "bg-gold text-ink" : "bg-ink text-paper"}`}>{p.cta}</Link>
              </article>
            ))}
          </div>
        </div>

        <div className={`${wrap} grid gap-8 border-t border-hairline py-16 sm:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
          <SiteImage slot="founder" fallback="/founder.webp" position="object-top" className="aspect-[4/5] w-full max-w-sm" />
          <div className="self-center">
            <p className={`${kicker} text-[#7A5E0F]`}>Meet the founder</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">Abhishek Kumar</h2>
            <p className="text-sm font-semibold text-ink/70">Founder, Musicphonetics · 10+ years of music education</p>
            <blockquote className="mt-5 space-y-3 font-display text-lg leading-relaxed text-ink">
              <p>After more than a decade of teaching music, I realised that families needed a better way to stay connected with their child&apos;s learning.</p>
              <p>I started Musicphonetics to bring together personalised teaching, technology, accountability and real performance opportunities, creating a learning environment where every student has a clear direction.</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 6. Reviews, locations, questions, enquiry */}
      <section id="reviews" className="no-cv bg-paper">
        <div className={`${wrap} py-16`}>
          <h2 className={`${h2} mb-8 text-ink`}>Trusted by students and families.</h2>
          <ReviewGallery shots={REVIEW_SHOTS} />
        </div>
      </section>

      <section id="locations" className="no-cv bg-cream">
        <div className={`${wrap} py-16`}>
          <p className={`${kicker} text-[#7A5E0F]`}>Where we teach</p>
          <h2 className="mt-3 font-display text-[3rem] font-semibold uppercase leading-none text-ink sm:text-[5rem]">Delhi Cantt</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-ink/15 py-4 font-display text-xl text-ink">
            {["Vasant Kunj", "South Delhi", "Gurugram", "Delhi NCR", "Online across India"].map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="mt-5 max-w-2xl text-ink/75">Personalised home lessons, online one-to-one classes, and centre-based lessons where available (our centre is in South Delhi). Home lessons depend on teacher availability in your area.</p>
        </div>
      </section>

      <section id="faq" className="no-cv bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className={`${h2} mb-6 text-ink`}>Questions parents ask</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-ink">
                {f.q}<span aria-hidden="true" className="text-deep-gold group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="no-cv bg-ink text-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className={h2}>Imagine where you could be musically by December 2027.</h2>
          <p className="mx-auto mt-4 max-w-md text-paper/75">Every musician starts with a first lesson. Let&apos;s make this year yours.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/enquire?programme=intro" className={gold}>Book Your Introductory Session</Link>
            <a href={whatsappLink("Hi Musicphonetics, I would like to speak to your team.")} target="_blank" rel="noopener noreferrer" className="inline-block border border-white/30 px-7 py-4 font-semibold text-paper">Speak to Our Team</a>
          </div>
          <p className="mt-7 text-sm text-paper/70">WhatsApp {PHONE_DISPLAY} · musicphonetics.com</p>
        </div>
      </section>

      <StickyCTA />
    </>
  );
}
