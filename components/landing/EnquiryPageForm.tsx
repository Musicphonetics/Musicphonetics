"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, presetFrom, programmeFrom } from "./EnquiryForm";

export function EnquiryPageForm() {
  const q = useSearchParams();
  presetFrom(new URLSearchParams(q.toString()));
  return <EnquiryForm programme={programmeFrom(q.get("programme") || q.get("package"))} />;
}
