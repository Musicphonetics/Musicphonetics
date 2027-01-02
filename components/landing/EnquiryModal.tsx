"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { EnquiryForm, presetFrom, programmeFrom } from "./EnquiryForm";

// Every link to /enquire opens this one form over the current page.
// Without JavaScript the link still works and opens the /enquire page.
export function EnquiryModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [open, setOpen] = useState<{ programme: string; key: number } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href]");
      if (!a || window.location.pathname === "/enquire") return;
      const url = new URL(a.getAttribute("href") as string, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== "/enquire") return;
      e.preventDefault();
      presetFrom(url.searchParams);
      setOpen({ programme: programmeFrom(url.searchParams.get("programme") || url.searchParams.get("package")), key: Date.now() });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => { ref.current?.close(); }, [path]);

  return (
    <dialog
      ref={ref}
      aria-label="Enquiry form"
      onClose={() => setOpen(null)}
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
      className="mp-sheet m-0 mt-auto max-h-[92dvh] w-full max-w-full rounded-t-[22px] bg-warm p-0 backdrop:bg-navy/75 sm:m-auto sm:max-w-lg sm:rounded-mp"
    >
      {open && (
        <div className="px-5 pb-6 sm:px-7">
          <div className="sticky top-0 z-10 -mx-5 mb-3 bg-warm px-5 pb-2 pt-2 sm:-mx-7 sm:px-7 sm:pt-5">
            <span aria-hidden="true" className="mx-auto mb-2 block h-1 w-10 rounded-full bg-navy/20 sm:hidden" />
            <div className="flex items-center justify-between gap-4">
              <p className="mp-sheet-title font-display text-[1.4rem] font-semibold leading-tight text-navy">Tell us about the student</p>
              <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 h-11 w-11 shrink-0 text-2xl text-navy">×</button>
            </div>
          </div>
          <EnquiryForm key={open.key} programme={open.programme} />
        </div>
      )}
    </dialog>
  );
}
