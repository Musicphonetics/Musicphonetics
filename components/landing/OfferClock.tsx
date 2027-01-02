"use client";

import { useEffect } from "react";
import { CAMPAIGN, CAMPAIGN_END_MS } from "@/lib/campaign";
import { captureReferral } from "@/lib/referral";

// Hides offer wording once the campaign ends (IST), and notes the referral.
export function OfferClock() {
  useEffect(() => {
    captureReferral();
    const check = () => document.documentElement.classList.toggle("offer-ended", !CAMPAIGN.enabled || Date.now() > CAMPAIGN_END_MS);
    check();
    const t = window.setInterval(check, 60000);
    return () => window.clearInterval(t);
  }, []);
  return null;
}
