import Link from "next/link";
import { BENEFITS_NOTE, LEARNING_BENEFITS, LEARNING_PACKAGES } from "@/lib/packages";

export function Packages() {
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        {LEARNING_PACKAGES.map((p) => (
          <article key={p.id} className={`flex flex-col rounded-2xl bg-white p-5 ${p.featured ? "border-2 border-gold" : "border border-hairline"}`}>
            <h3 className="font-display text-xl font-semibold leading-snug text-ink lg:min-h-[3.5rem]">{p.name}</h3>
            <p className="mt-1 text-sm text-ink/60 lg:min-h-[2.5rem]">{p.who}</p>
            <p className="mt-4 font-display text-[2rem] font-semibold leading-tight text-ink">{p.price}</p>
            <p className="text-sm font-semibold text-ink/75">{p.per}</p>
            <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-[0.92rem] leading-relaxed text-ink/75">
              {p.points.map((x) => (
                <li key={x} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-deep-gold">✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            {p.notice && (
              <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 p-3 text-[0.85rem] leading-relaxed text-ink/80">
                <strong className="text-ink">Before you enrol:</strong> {p.notice}
              </p>
            )}
            <div className="mt-auto pt-5">
              <Link
                href={`/enquire?package=${p.id}`}
                className={`block rounded-full px-5 py-3.5 text-center text-[0.95rem] font-semibold ${p.featured ? "bg-gold text-ink" : "bg-ink text-paper"}`}
              >
                {p.cta}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-10 font-display text-xl font-semibold text-ink">The Musicphonetics learning experience</h3>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {LEARNING_BENEFITS.map((b) => (
          <div key={b.title} className="rounded-2xl border border-hairline bg-white p-4">
            <dt className="font-semibold text-ink">{b.title}</dt>
            <dd className="mt-1 text-[0.92rem] leading-relaxed text-ink/70">{b.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-ink/60">{BENEFITS_NOTE}</p>
    </>
  );
}
