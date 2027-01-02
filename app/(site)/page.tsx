import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteImage, siteImageSrc } from "@/components/landing/SiteImage";
import { Hero } from "@/components/landing/Hero";
import { Icon, type IconName } from "@/components/landing/Icons";
import { WhyGrid } from "@/components/landing/WhyGrid";
import { PortalShowcase } from "@/components/landing/PortalShowcase";
import { Programmes } from "@/components/landing/Programmes";
import { Locations } from "@/components/landing/Locations";
import { Faq } from "@/components/landing/Faq";
import { Motion } from "@/components/landing/Motion";
import { ReviewGallery } from "@/components/landing/ReviewGallery";
import { StickyCTA } from "@/components/landing/StickyCTA";
import { CAMPAIGN, CAMPAIGN_END_MS, CONSULTATION, offerIsLive } from "@/lib/campaign";
import { CLASS_MINUTES } from "@/lib/packages";
import { SITE_IMAGES } from "@/lib/site-images";
import { PHONE_DISPLAY, whatsappLink } from "@/lib/data";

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

const TRUST: [IconName, string][] = [
  ["teacher", "10+ years teaching"],
  ["one", "One-to-one lessons"],
  ["phone", "Parent Portal"],
  ["performance", "Stage opportunities"],
];

const REVIEW_SHOTS = [
  { n: "01", by: "Suruchi Jain" }, { n: "02", by: "dipanshu yadav" }, { n: "04", by: "Nikhil Kapoor" },
  { n: "05", by: "Ritu Sharma" }, { n: "03", by: "Manoj Kumar" }, { n: "06", by: "Magy Kapoor" },
  { n: "07", by: "Priya Katoch" }, { n: "08", by: "Elma tamanna Khatri" }, { n: "09", by: "Kahkasha Siddiqui" },
  { n: "13", by: "Ishnita Nayantara Keskar" },
  { n: "12", by: "Kashish Aggarwal, Alexandra Braganza and Rajeev Kapoor" },
  { n: "10", by: "Arwind kumar, Archi Gupta, Aarushi Rastogi and Aarushi Sahni" },
];

const h2 = "font-display text-[1.9rem] font-semibold leading-[1.14] sm:text-[2.6rem]";
const kicker = "text-[0.72rem] font-bold uppercase tracking-[0.2em]";
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const pad = "py-12 lg:py-20";
const button = "flex min-h-[54px] items-center justify-center rounded-mp px-7 text-center font-bold";

export default function HomePage() {
  const live = offerIsLive();

  return (
    <>
      <JsonLd data={org} />
      {/* Runs before first paint, so an expired offer never flashes. */}
      <script dangerouslySetInnerHTML={{ __html: `if(${!live}||Date.now()>${CAMPAIGN_END_MS})document.documentElement.classList.add('offer-ended')` }} />
      <Motion />

      <section className="no-cv bg-navy text-warm">
        <p className="offer-only border-b border-champagne/25 px-4 py-2 text-center text-[0.72rem] font-bold uppercase tracking-[0.18em] text-champagne">{CAMPAIGN.banner}</p>
        <Hero photo={siteImageSrc("hero")} photoAlt={SITE_IMAGES.hero.alt} />
        <ul className={`${wrap} grid grid-cols-4 border-t border-white/10 py-4`}>
          {TRUST.map(([icon, t]) => (
            <li key={t} className="flex flex-col items-center gap-2 px-1 text-center text-[0.72rem] font-semibold leading-tight text-warm/85 sm:flex-row sm:justify-center sm:text-sm">
              <Icon name={icon} className="h-6 w-6 shrink-0 text-champagne" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section id="offer" aria-labelledby="offer-title" className="offer-only no-cv bg-warm">
        <div className="mx-auto max-w-3xl px-4 py-10 lg:py-16">
          <div data-reveal="" className="rounded-[12px] bg-navy p-2 text-warm">
            <div className="rounded-[8px] border border-champagne/45 px-5 py-7 sm:px-10 sm:py-10">
              <p className={`${kicker} text-center text-champagne`}>The January 2027 offer</p>
              <h2 id="offer-title" className="mt-2 text-center font-display text-[1.6rem] font-semibold leading-tight sm:text-[2.2rem]">New Year. New Skill. New Possibilities.</h2>
              <p className="mt-5 text-center font-display text-[1.9rem] font-semibold uppercase leading-tight tracking-wide sm:text-[2.3rem]">Free trial lesson</p>
              <p className="mt-3 flex flex-wrap items-baseline justify-center gap-x-3">
                <span className="font-display text-[3.6rem] font-semibold leading-none text-champagne">{inr(CONSULTATION.fee)}</span>
                <span className="text-[0.95rem] font-semibold text-warm/85">one-time consultation fee</span>
              </p>
              <ul className="mx-auto mt-6 max-w-md space-y-2.5 text-[0.95rem]">
                {CONSULTATION.includes.map((x) => (
                  <li key={x} className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />{x}</li>
                ))}
              </ul>
              <p className="mt-6 rounded-mp bg-champagne/10 px-4 py-3 text-center text-[0.92rem] font-semibold text-champagne">{CONSULTATION.included}</p>
              <Link href="/enquire?programme=intro" className={`${button} mt-4 bg-champagne text-navy`}>{CONSULTATION.cta}</Link>
              <p className="mt-3 text-center text-[0.76rem] leading-relaxed text-warm/65">Valid until {CAMPAIGN.endsLabel}. {CAMPAIGN.eligibility} {CAMPAIGN.stacking} Nothing is charged on this website.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="no-cv bg-white">
        <div className={`${wrap} ${pad}`}>
          <h2 data-reveal="" className={`${h2} mb-6 text-navy`}>Trusted by students and families.</h2>
          <ReviewGallery shots={REVIEW_SHOTS} />
        </div>
      </section>

      <section id="why" className="no-cv bg-warm">
        <div className={`${wrap} ${pad}`}>
          <p className={`${kicker} text-champagne-ink`}>Why Musicphonetics</p>
          <h2 data-reveal="" className="mb-7 mt-3 max-w-3xl font-display text-[1.6rem] font-semibold leading-snug text-navy sm:text-[2.2rem]">
            The attention of a private teacher. The structure of a music school. The transparency of technology.
          </h2>
          <WhyGrid />
        </div>
      </section>

      <section id="portal" className="no-cv bg-navy text-warm">
        <div className={`${wrap} ${pad}`}>
          <PortalShowcase />
        </div>
      </section>

      <section id="programmes" className="no-cv bg-warm">
        <div className={`${wrap} ${pad}`}>
          <h2 data-reveal="" className={`${h2} text-navy`}>Choose your programme.</h2>
          <p className="mb-6 mt-2 text-coal/80">One-to-one classes, {CLASS_MINUTES} minutes each.</p>
          <div id="fees"><Programmes /></div>
        </div>
      </section>

      <section id="stage" className="no-cv bg-navy text-warm">
        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-20">
          <div data-reveal="" className="relative">
            <SiteImage slot="performance" className="aspect-[4/5] w-full lg:rounded-mp" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/75 to-transparent px-5 pb-1 pt-24 lg:hidden">
              <p aria-hidden="true" className={h2}>One day, you&apos;ll be sitting in the audience.</p>
            </div>
          </div>
          <div className="px-5 pb-12 pt-5 sm:px-8 lg:p-0">
            <h2 className={`${h2} sr-only lg:not-sr-only`}>One day, you&apos;ll be sitting in the audience.</h2>
            <p className="font-display text-xl italic text-champagne lg:mt-5">Imagine your child performing on stage.</p>
            <p className="mt-3 max-w-md leading-relaxed text-warm/80">We work towards that moment step by step: songs learned properly, rehearsal, then open mic and showcase opportunities as they are scheduled. Every child moves at their own pace.</p>
            <ol className="mt-6 grid max-w-md grid-cols-4 text-center text-[0.8rem] font-semibold">
              {["Learn", "Practise", "Rehearse", "Perform"].map((x, i) => (
                <li key={x} className={`border-t-2 pt-3 ${i === 3 ? "border-champagne text-champagne" : "border-white/20"}`}>{x}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="founder" className="no-cv bg-white">
        <div className="mx-auto max-w-3xl px-5 py-12 lg:py-20">
          <div className="grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[14rem_1fr] sm:gap-10">
            <div data-reveal=""><SiteImage slot="founder" position="object-top" className="aspect-[4/5] w-full rounded-mp" /></div>
            <div>
              <p className={`${kicker} text-champagne-ink`}>Our founder</p>
              <h2 className="mt-2 font-display text-[1.6rem] font-semibold leading-tight text-navy sm:text-[2.2rem]">Abhishek Kumar</h2>
              <p className="mt-1 text-[0.85rem] text-coal/75">10+ years of music education</p>
            </div>
          </div>
          <blockquote className="mt-6 border-l-2 border-champagne pl-4 font-display text-[1.15rem] leading-relaxed text-navy sm:text-[1.35rem]">
            After more than a decade of teaching, I wanted every family to see how their child is learning, and every student to know where they are headed. That is why I started Musicphonetics.
          </blockquote>
        </div>
      </section>

      <section id="locations" className="no-cv bg-warm">
        <div className="mx-auto max-w-3xl px-5 py-12 lg:py-20">
          <h2 data-reveal="" className={`${h2} mb-5 text-navy`}>Where we teach.</h2>
          <Locations />
        </div>
      </section>

      <section id="faq" className="no-cv bg-white">
        <div className="mx-auto max-w-3xl px-5 py-12 lg:py-20">
          <h2 data-reveal="" className={`${h2} mb-3 text-navy`}>Questions parents ask.</h2>
          <Faq />
        </div>
      </section>

      <section id="contact" className="no-cv border-b border-white/10 bg-navy text-warm">
        <div className="mx-auto max-w-2xl px-5 py-14 text-center lg:py-20">
          <h2 data-reveal="" className={h2}>Imagine where you could be musically by December 2027.</h2>
          <p className="mt-3 text-warm/75">Every musician starts with a first lesson.</p>
          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link href="/enquire?programme=intro" className={`${button} bg-champagne text-navy`}>
              <span className="offer-only">{CONSULTATION.cta}</span>
              <span className="offer-after">Book Your Consultation</span>
            </Link>
            <a href={whatsappLink("Hi Musicphonetics, I would like to speak to your team.")} target="_blank" rel="noopener noreferrer" className={`${button} border border-white/30`}>Speak to Our Team</a>
          </div>
          <p className="offer-only mt-3 text-sm font-semibold text-champagne">{CONSULTATION.included}</p>
          <p className="mt-5 text-sm text-warm/70">WhatsApp {PHONE_DISPLAY} · musicphonetics.com</p>
        </div>
      </section>

      <StickyCTA />
    </>
  );
}
