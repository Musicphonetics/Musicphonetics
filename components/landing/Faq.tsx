"use client";

import { useState } from "react";
import { CAMPAIGN, CONSULTATION } from "@/lib/campaign";
import { Collapse } from "./Collapse";

const FAQS: { q: string; a: string; offer?: string }[] = [
  { q: "Can a complete beginner join?", a: "Yes. The Foundation programme is made for complete beginners." },
  { q: "What age groups do you teach?", a: "Children from around 6 years, and adults of any age." },
  { q: "How do the free trial and consultation work?", a: "Send an enquiry and we will arrange a time. It includes a one-to-one trial lesson, a musical ability assessment, help choosing an instrument, personalised learning recommendations and a parent consultation.", offer: `The trial lesson is free. There is a ₹${CONSULTATION.fee} one-time consultation fee. Valid until ${CAMPAIGN.endsLabel}.` },
  { q: "Do you teach at home in Delhi Cantt?", a: "Yes, subject to a teacher being available at your preferred time." },
  { q: "How does the fee structure work?", a: "A monthly package is 8 classes, paid in advance only through the official Musicphonetics payment channel, never to a teacher. If you join mid-month, the first payment is pro-rated. The Directors Programme is priced per class.", offer: `The ₹${CONSULTATION.fee} consultation fee is paid once and is separate from programme fees.` },
  { q: "What if we miss a class?", a: "Tell us in advance and we will try to reschedule, subject to teacher availability. Each set of 8 classes is to be completed within 35 days; unused classes may lapse after that." },
  { q: "What instruments can I learn?", a: "Guitar, piano, keyboard and vocals." },
  { q: "What happens after the first three months?", a: "Foundation students move to the Main Pathway at ₹12,000 per month." },
  { q: "How can parents follow classes?", a: "Through the Parent Portal: class history, attendance, homework, teacher notes, goals and fees." },
  { q: "What if the teacher changes?", a: "The class history, homework and teacher notes stay on record in the portal, so learning can continue from where it was." },
  { q: "Can adults enrol?", a: "Yes, adults of any age are welcome." },
  { q: "Are there chances to perform?", a: "Yes. Open mic and showcase opportunities are offered, subject to scheduling and availability." },
];

const FIRST = 5;

export function Faq() {
  const [all, setAll] = useState(false);
  return (
    <div>
      {FAQS.map((f, i) => (
        <div key={f.q} className={`border-b border-navy/10 ${!all && i >= FIRST ? "hidden" : ""}`}>
          <Collapse label={f.q} buttonClass="py-2 font-display text-[1.05rem] font-semibold text-navy" iconClass="text-champagne-ink">
            <p className="pb-4 text-[0.95rem] leading-relaxed text-coal/80">{f.a}{f.offer && <span className="offer-only"> {f.offer}</span>}</p>
          </Collapse>
        </div>
      ))}
      <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="mt-3 min-h-[44px] text-[0.9rem] font-bold text-champagne-ink underline underline-offset-4">
        {all ? "Show fewer questions" : `Show ${FAQS.length - FIRST} more questions`}
      </button>
    </div>
  );
}
