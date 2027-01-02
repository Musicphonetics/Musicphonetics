// Remembers how a visitor arrived (?ref=newspaper, utm_*, promo code) for this
// visit only, so it can be sent with their enquiry. No third-party tracking.

const KEY = "mp-ref";
const FIELDS = ["ref", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "code"] as const;
export type Referral = Partial<Record<(typeof FIELDS)[number], string>>;

const clean = (v: string) => v.trim().replace(/[^A-Za-z0-9_\-.]/g, "").slice(0, 60);

export function captureReferral(): Referral {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const found: Referral = {};
  for (const f of FIELDS) {
    const v = clean(q.get(f) || "");
    if (v) found[f] = v;
  }
  let stored: Referral = {};
  try { stored = JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { /* ignore */ }
  const merged = { ...stored, ...found };
  try { sessionStorage.setItem(KEY, JSON.stringify(merged)); } catch { /* ignore */ }
  return merged;
}
