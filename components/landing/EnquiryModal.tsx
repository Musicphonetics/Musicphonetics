"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { EnquiryForm, programmeFrom } from "./EnquiryForm";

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
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-full bg-paper p-0 backdrop:bg-ink/70 sm:m-auto sm:max-w-lg"
    >
      {open && (
        <div className="p-5 sm:p-7">
          <div className="mb-4 flex items-start justify-between gap-4">
            <p className="font-display text-2xl font-semibold leading-tight text-ink">Tell us about the student</p>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 -mt-1 h-11 w-11 shrink-0 text-2xl text-ink">×</button>
          </div>
          <EnquiryForm key={open.key} programme={open.programme} />
        </div>
      )}
    </dialog>
  );
}
