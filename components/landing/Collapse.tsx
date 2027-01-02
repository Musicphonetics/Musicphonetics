"use client";

import { useId, useState, type ReactNode } from "react";

// A button that smoothly opens the content beneath it.
export function Collapse({ label, children, buttonClass = "", iconClass = "" }: { label: ReactNode; children: ReactNode; buttonClass?: string; iconClass?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className={`flex min-h-[48px] w-full items-center justify-between gap-4 text-left ${buttonClass}`}>
        <span>{label}</span>
        <span aria-hidden="true" className={`text-xl leading-none transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-45" : ""} ${iconClass}`}>+</span>
      </button>
      <div id={id} className="mp-collapse" data-open={open}>
        <div>{children}</div>
      </div>
    </>
  );
}
