import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryPageForm } from "@/components/landing/EnquiryPageForm";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Enquire about one-to-one music classes with Musicphonetics.",
  alternates: { canonical: "/enquire" },
};

export default function EnquirePage() {
  return (
    <section className="no-cv bg-paper">
      <div className="mx-auto max-w-lg px-5 py-12">
        <h1 className="mb-6 font-display text-[2rem] font-semibold text-ink">Tell us about the student</h1>
        <Suspense fallback={<p className="text-ink/70">Loading the form...</p>}>
          <EnquiryPageForm />
        </Suspense>
      </div>
    </section>
  );
}
