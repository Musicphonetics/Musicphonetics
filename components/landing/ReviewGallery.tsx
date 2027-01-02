"use client";

import { useRef, useState } from "react";

type Shot = { n: string; by: string };

// Swipe on a phone, arrows on a computer, tap a screenshot to read it large.
export function ReviewGallery({ shots }: { shots: Shot[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<Shot | null>(null);
  const move = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div>
      <ul ref={rail} className="mp-scroll-x -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2.5 overflow-x-auto px-5" tabIndex={0} aria-label="Google reviews, scroll sideways">
        {shots.map((s) => (
          <li key={s.n} className="w-[76%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
            <button type="button" onClick={() => { setZoom(s); dialog.current?.showModal(); }} aria-label={`Enlarge Google review by ${s.by}`} className="block h-52 w-full overflow-hidden rounded-mp bg-[#141414] sm:h-64">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/reviews/review-${s.n}.webp`} alt={`Google review by ${s.by}`} loading="lazy" className="h-full w-full object-contain" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[0.82rem] text-coal/75">Real Google reviews. Tap to enlarge.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous reviews" className="h-11 w-11 rounded-full border border-navy/20 text-navy">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Next reviews" className="h-11 w-11 rounded-full border border-navy/20 text-navy">→</button>
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setZoom(null)} onClick={() => dialog.current?.close()} aria-label="Review" className="max-h-[90dvh] w-[94vw] max-w-2xl bg-transparent p-0 backdrop:bg-navy/90">
        {zoom && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/reviews/review-${zoom.n}.webp`} alt={`Google review by ${zoom.by}`} className="h-auto w-full rounded-mp" />
            <p className="mt-3 text-center text-sm font-semibold text-warm">Tap anywhere to close</p>
          </>
        )}
      </dialog>
    </div>
  );
}
