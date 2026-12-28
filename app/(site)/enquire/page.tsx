import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { EnquiryForm } from "@/components/packages/EnquiryForm";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Enquire about the Foundation Package, the Main Package or learning with the Directors of Musicphonetics.",
  alternates: { canonical: "/enquire" },
};

export default function EnquirePage() {
  return (
    <section className="no-cv bg-paper">
      <div className="mx-auto max-w-xl px-5 py-12">
        <h1 className="font-display text-[2rem] font-semibold text-ink">Send an enquiry</h1>
        <p className="mb-6 mt-2 text-ink/70">
          Tell us about the learner and we will reply. <Link href="/#packages" className="font-semibold text-deep-gold underline">Compare the packages</Link>
        </p>
        <Suspense fallback={<p className="text-ink/60">Loading the form...</p>}>
          <EnquiryForm />
        </Suspense>
      </div>
    </section>
  );
}
