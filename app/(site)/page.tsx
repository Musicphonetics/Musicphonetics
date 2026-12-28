import type { Metadata } from "next";
import { Hero } from "@/components/home/institution/Hero";
import { Pillars } from "@/components/home/institution/Pillars";
import { Programmes } from "@/components/home/institution/Programmes";
import { PortalProof } from "@/components/home/institution/PortalProof";
import { Experiences } from "@/components/home/institution/Experiences";
import { AdmissionCTA } from "@/components/home/institution/AdmissionCTA";
import { JsonLd } from "@/components/seo/JsonLd";

const SITE = "https://musicphonetics.com";

export const metadata: Metadata = {
  title: "Musicphonetics — a structured music school in Delhi NCR & online",
  description:
    "A premium one-to-one music school: structured Guitar, Keyboard and Music Foundations programmes, Trinity-recognised pathways, a live parent portal, and regular stage performances. 10+ years, 1,100+ students. Book a complimentary assessment.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Musicphonetics — where children become real musicians",
    description:
      "Structured one-to-one music education in Delhi NCR and online, with a live parent portal, measurable progress and regular performances. Book a complimentary assessment.",
    type: "website",
    siteName: "Musicphonetics",
    locale: "en_IN",
  },
};

const org = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "Musicphonetics",
  description:
    "A structured one-to-one music school in Delhi NCR and online: Guitar, Keyboard and Music Foundations programmes, Trinity-recognised exam pathways, a live parent portal, measurable progress and regular student performances.",
  url: SITE,
  areaServed: "Delhi NCR",
  knowsAbout: ["Guitar classes", "Piano classes", "Keyboard classes", "Music theory", "Trinity music exam preparation", "Music performance"],
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
  makesOffer: [
    { "@type": "Offer", name: "Foundation" },
    { "@type": "Offer", name: "The Main Pathway" },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={org} />
      <Hero />
      <Pillars />
      <Programmes />
      <PortalProof />
      <Experiences />
      <AdmissionCTA />
    </>
  );
}
