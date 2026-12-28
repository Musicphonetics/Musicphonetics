import { Button } from "@/components/ui/Button";
import { whatsappTrialLink, PHONE_DISPLAY } from "@/lib/data";

export function AdmissionCTA() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6 lg:py-28">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">Admissions open</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.08]">
          Begin with a{" "}
          <span className="italic text-gold-soft">complimentary assessment</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[1.05rem] leading-relaxed text-paper/65">
          A relaxed first session to understand your child, map a pathway and answer
          every question - with no obligation.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/studio" variant="light" size="lg">
            Book a complimentary assessment
          </Button>
          <a
            href={whatsappTrialLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-6 py-3.5 text-base font-semibold text-paper transition-colors hover:border-white/50"
          >
            Message us on WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm text-paper/45">
          Or call <span className="font-medium text-paper/70">{PHONE_DISPLAY}</span> · Delhi NCR &amp; Online
        </p>
      </div>
    </section>
  );
}
