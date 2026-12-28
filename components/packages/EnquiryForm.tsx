"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LEARNING_PACKAGES } from "@/lib/packages";
import { PHONE_DISPLAY, phoneLink, whatsappLink } from "@/lib/data";

const field = "mt-1.5 w-full rounded-xl border border-hairline bg-white px-4 py-3 text-base text-ink";
const label = "block text-sm font-semibold text-ink";

export function EnquiryForm() {
  const wanted = useSearchParams().get("package");
  const [pkg, setPkg] = useState("");
  const [form, setForm] = useState({ name: "", student: "", phone: "", email: "", instrument: "", message: "", botcheck: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (LEARNING_PACKAGES.some((p) => p.id === wanted)) setPkg(wanted as string);
  }, [wanted]);

  const chosen = LEARNING_PACKAGES.find((p) => p.id === pkg);
  const summary = chosen ? `${chosen.name} (${chosen.price}, ${chosen.per})` : "Not sure yet";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.phone.replace(/\D/g, "").length < 8) {
      setError("Please enter a phone number we can reach you on.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          parent_name: form.name.trim(),
          student_name: form.student.trim() || undefined,
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          instrument_interest: form.instrument || undefined,
          preferred_program: chosen?.name,
          message: [`Package: ${summary}.`, form.message.trim()].filter(Boolean).join(" "),
          source: "website",
          landing_page: "/enquire",
          botcheck: form.botcheck,
        }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as { ok?: boolean };
      setState(res.ok && data.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  const wa = whatsappLink(`Hi Musicphonetics, I am ${form.name || "a parent"}. I would like to enquire about: ${summary}.`);

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-hairline bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-ink">Enquiry received</h2>
        <p className="mt-2 text-ink/70">Thank you. We will contact you about: {summary}. Nothing has been charged.</p>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="space-y-4 rounded-2xl border border-hairline bg-white p-5 sm:p-6">
      <label className={label}>
        Package
        <select className={field} value={pkg} onChange={(e) => setPkg(e.target.value)}>
          <option value="">Not sure yet</option>
          {LEARNING_PACKAGES.map((p) => (
            <option key={p.id} value={p.id}>{p.name} - {p.price}</option>
          ))}
        </select>
      </label>
      {chosen && (
        <p className="rounded-xl border border-gold/40 bg-gold/10 p-3 text-sm leading-relaxed text-ink/80">
          <strong className="text-ink">{chosen.price}</strong> · {chosen.per}
          {chosen.notice ? <><br />{chosen.notice}</> : null}
        </p>
      )}
      <label className={label}>Your name<input required autoComplete="name" className={field} value={form.name} onChange={set("name")} /></label>
      <label className={label}>Student&apos;s name (if different)<input className={field} value={form.student} onChange={set("student")} /></label>
      <label className={label}>Phone or WhatsApp number<input required type="tel" autoComplete="tel" className={field} value={form.phone} onChange={set("phone")} /></label>
      <label className={label}>Email (optional)<input type="email" autoComplete="email" className={field} value={form.email} onChange={set("email")} /></label>
      <label className={label}>
        Instrument
        <select className={field} value={form.instrument} onChange={set("instrument")}>
          <option value="">Not sure yet</option>
          {["Guitar", "Keyboard / Piano", "Vocals", "Other"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className={label}>Anything we should know? (optional)<textarea rows={3} className={field} value={form.message} onChange={set("message")} /></label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.botcheck} onChange={set("botcheck")} />
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      {state === "failed" && (
        <p role="alert" className="text-sm text-red-700">
          Your enquiry was not saved. <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Send it on WhatsApp</a> or call{" "}
          <a href={phoneLink} className="font-semibold underline">{PHONE_DISPLAY}</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="w-full rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-ink disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="text-center text-sm text-ink/55">No payment is taken here. We use your details only to reply to you.</p>
    </form>
  );
}
