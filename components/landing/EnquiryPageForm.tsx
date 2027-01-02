"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, programmeFrom } from "./EnquiryForm";

export function EnquiryPageForm() {
  const q = useSearchParams();
  return <EnquiryForm programme={programmeFrom(q.get("programme") || q.get("package"))} />;
}
