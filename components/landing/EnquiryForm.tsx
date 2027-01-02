"use client";

import { useEffect, useRef, useState } from "react";
import { LEARNING_PACKAGES } from "@/lib/packages";
import { CAMPAIGN, offerIsLive } from "@/lib/campaign";
import { captureReferral } from "@/lib/referral";
import { PHONE_DISPLAY, phoneLink, whatsappLink } from "@/lib/data";

const field = "mt-1 w-full border border-ink/20 bg-white px-3.5 py-3 text-base text-ink focus:border-deep-gold focus:outline-2 focus:outline-gold";
const label = "block text-[0.82rem] font-semibold text-ink";
const INTRO = "Introductory session";
const AREAS = ["Delhi Cantt", "Vasant Kunj", "South Delhi", "Gurugram", "Elsewhere in Delhi NCR", "Elsewhere in India"];

/** Turns ?programme= / ?package= values into the option shown in the form. */
export function programmeFrom(value: string | null): string {
  if (!value) return "";
  if (value === "intro") return INTRO;
  return LEARNING_PACKAGES.find((p) => p.id === value)?.name ?? "";
}

export function EnquiryForm({ programme = "" }: { programme?: string }) {
  const [form, setForm] = useState({ name: "", phone: "", age: "", instrument: "", area: "", mode: "", programme, code: "", botcheck: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [live, setLive] = useState(true);
  const lock = useRef(false);

  useEffect(() => {
    setLive(offerIsLive());
    const ref = captureReferral();
    setForm((f) => ({ ...f, code: f.code || ref.code || "" }));
  }, []);
  useEffect(() => { setForm((f) => ({ ...f, programme })); }, [programme]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: "" }));
  };

  function validate() {
    const x: Record<string, string> = {};
    const digits = form.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const age = Number(form.age);
    if (form.name.trim().length < 2) x.name = "Please enter a name.";
    if (!/^[6-9]\d{9}$/.test(digits)) x.phone = "Enter a 10-digit WhatsApp number.";
    if (!Number.isInteger(age) || age < 3 || age > 99) x.age = "Enter the student's age.";
    if (!form.area) x.area = "Please choose a location.";
    setErrors(x);
    return { ok: Object.keys(x).length === 0, digits };
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    const { ok, digits } = validate();
    if (!ok) return;
    lock.current = true;
    setState("sending");
    const ref = captureReferral();
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          parent_name: form.name.trim(),
          phone: digits,
          student_age: form.age,
          instrument_interest: form.instrument || undefined,
          preferred_area: form.area,
          preferred_mode: form.mode || undefined,
          preferred_program: form.programme || undefined,
          coupon_code: form.code.trim().toUpperCase() || undefined,
          message: [
            form.programme ? `Interested in: ${form.programme}.` : "",
            offerIsLive() && form.programme === INTRO ? `January offer ₹${CAMPAIGN.introPrice}.` : "",
            ref.ref ? `Came from: ${ref.ref}.` : "",
          ].filter(Boolean).join(" ") || undefined,
          source: ref.ref || "website",
          campaign: ref.utm_campaign || (offerIsLive() ? CAMPAIGN.id : undefined),
          utm_source: ref.utm_source,
          utm_medium: ref.utm_medium,
          utm_campaign: ref.utm_campaign,
          utm_content: ref.utm_content,
          utm_term: ref.utm_term,
          landing_page: window.location.pathname + (ref.ref ? `?ref=${ref.ref}` : ""),
          botcheck: form.botcheck,
        }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("not saved");
      setState("sent");
    } catch {
      setState("failed");
      lock.current = false;
    }
  }

  const wa = whatsappLink(`Hi Musicphonetics, I am ${form.name || "a parent"}. I would like to enquire${form.programme ? ` about the ${form.programme}` : ""}.`);

  if (state === "sent") {
    return (
      <div role="status" className="py-6 text-center">
        <p className="font-display text-2xl font-semibold text-ink">Thank you, we have your enquiry.</p>
        <p className="mt-3 text-ink/70">Our team will contact you on WhatsApp to arrange the next step. Nothing has been charged.</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block border border-ink px-6 py-3 font-semibold text-ink">Message us now</a>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <span id={`err-${k}`} className="mt-1 block text-[0.8rem] font-semibold text-red-700">{errors[k]}</span> : null);
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });

  return (
    <form noValidate onSubmit={send} className="grid grid-cols-2 gap-x-3 gap-y-3.5">
      <label className={`${label} col-span-2`}>Parent or student name
        <input className={field} autoComplete="name" value={form.name} onChange={set("name")} {...aria("name")} />{err("name")}
      </label>
      <label className={label}>WhatsApp number
        <input className={field} type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} {...aria("phone")} />{err("phone")}
      </label>
      <label className={label}>Student age
        <input className={field} inputMode="numeric" value={form.age} onChange={set("age")} {...aria("age")} />{err("age")}
      </label>
      <label className={label}>Instrument
        <select className={field} value={form.instrument} onChange={set("instrument")}>
          <option value="">Not sure yet</option>
          {["Guitar", "Piano", "Keyboard", "Vocals"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className={label}>Location
        <select className={field} value={form.area} onChange={set("area")} {...aria("area")}>
          <option value="">Choose</option>
          {AREAS.map((x) => <option key={x}>{x}</option>)}
        </select>{err("area")}
      </label>
      <label className={label}>Lessons
        <select className={field} value={form.mode} onChange={set("mode")}>
          <option value="">Not sure yet</option>
          {["Home", "Online", "Centre"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label className={label}>Programme
        <select className={field} value={form.programme} onChange={set("programme")}>
          <option value="">Not sure yet</option>
          <option value={INTRO}>{live ? `₹${CAMPAIGN.introPrice} introductory session` : INTRO}</option>
          {LEARNING_PACKAGES.map((p) => <option key={p.id}>{p.name}</option>)}
        </select>
      </label>
      <details className="col-span-2" open={!!form.code}>
        <summary className="cursor-pointer text-[0.85rem] font-semibold text-deep-gold">Have a promo or referral code?</summary>
        <label className={`${label} mt-2`}>Code<input className={field} autoCapitalize="characters" value={form.code} onChange={set("code")} /></label>
        <p className="mt-1 text-[0.78rem] text-ink/60">Codes are not added to the introductory offer.</p>
      </details>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.botcheck} onChange={set("botcheck")} />
      {state === "failed" && (
        <p role="alert" className="col-span-2 text-sm text-red-700">
          We could not save your enquiry. <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Send it on WhatsApp</a> or call <a href={phoneLink} className="font-semibold underline">{PHONE_DISPLAY}</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="col-span-2 bg-gold px-6 py-4 text-base font-bold text-ink disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="col-span-2 text-center text-[0.8rem] text-ink/60">No account or payment needed. We use your details only to reply.</p>
    </form>
  );
}
