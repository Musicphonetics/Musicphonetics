"use client";

import Link from "next/link";
import { useState } from "react";
import { CAMPAIGN } from "@/lib/campaign";
import { INSTRUMENTS, setSelection } from "@/lib/selection";

const PHOTOS: Record<string, { src: string; alt: string; pos: string }> = {
  Guitar: { src: "/images/home/guitar.webp", alt: "Hands playing an acoustic guitar", pos: "object-center" },
  Piano: { src: "/images/home/piano.webp", alt: "A student playing a grand piano", pos: "object-center" },
  Keyboard: { src: "/images/home/keyboard.webp", alt: "A child's hands on a keyboard", pos: "object-center" },
  Vocals: { src: "/images/classes/keys-duet.webp", alt: "A child singing during a lesson", pos: "object-[70%_30%]" },
};

export function Hero({ photo, photoAlt }: { photo: string; photoAlt: string }) {
  const [pick, setPick] = useState("");
  const [seen, setSeen] = useState<string[]>([]);

  function choose(name: string) {
    const next = pick === name ? "" : name;
    setPick(next);
    if (next && !seen.includes(next)) setSeen([...seen, next]);
    setSelection({ instrument: next });
  }

  const layer = "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none";

  return (
    <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:px-8 lg:py-14">
      <div className="relative h-[40svh] max-h-[420px] min-h-[230px] overflow-hidden lg:order-2 lg:h-[600px] lg:max-h-none lg:rounded-mp">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={photoAlt} fetchPriority="high" aria-hidden={!!pick} className={`${layer} object-[50%_20%] ${pick ? "opacity-0" : "opacity-100"}`} />
        {seen.map((n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={PHOTOS[n].src} alt={PHOTOS[n].alt} aria-hidden={pick !== n} className={`${layer} ${PHOTOS[n].pos} ${pick === n ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy to-transparent lg:hidden" />
      </div>

      <div className="relative -mt-12 px-5 pb-7 sm:px-8 lg:mt-0 lg:p-0">
        <h1 className="font-display text-[2.15rem] font-semibold leading-[1.08] min-[400px]:text-[2.35rem] sm:text-[3.4rem]">
          This year, hear your child play their <em className="text-champagne">first song</em>.
        </h1>
        <p className="mt-3 max-w-md text-[1rem] leading-relaxed text-warm/80 sm:text-lg">Personalised music lessons. Dedicated teachers. Progress you can follow.</p>

        <div role="group" aria-label="Choose an instrument" className="mt-4 grid max-w-md grid-cols-4 gap-1.5">
          {INSTRUMENTS.map((n) => (
            <button key={n} type="button" aria-pressed={pick === n} onClick={() => choose(n)} className={`min-h-[44px] rounded-mp border text-[0.85rem] font-semibold transition-colors ${pick === n ? "border-champagne bg-champagne text-navy" : "border-white/20 text-warm"}`}>
              {n}
            </button>
          ))}
        </div>

        <Link id="hero-cta" href="/enquire?programme=intro" className="mt-3 flex min-h-[54px] max-w-md items-center justify-center rounded-mp bg-champagne px-5 text-center font-bold text-navy">
          <span className="offer-only">Book Your First Lesson — ₹{CAMPAIGN.introPrice}</span>
          <span className="offer-after">Book Your First Lesson</span>
        </Link>
        <p className="offer-only mt-2 max-w-md text-center text-[0.82rem] text-warm/70">Fully adjustable against your first enrolment.</p>

        <p className="mt-4 text-[0.82rem] leading-relaxed text-warm/75">
          <strong className="mr-1 inline-block rounded-mp border border-champagne/60 px-2 py-0.5 font-semibold text-champagne">Delhi Cantt</strong> South Delhi · Delhi NCR · Online
        </p>
      </div>
    </div>
  );
}
