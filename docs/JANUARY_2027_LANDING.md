# January 2027 landing page

Status: PUBLISHED 2 January 2027 on the owner's instruction (production branch `claude/musicphonetics-platform-tsjtk7`, Cloudflare deploy succeeded at c1ef464). NEEDS VERIFICATION: visual check of the live site and one real enquiry.

## Where to change things
- Consultation fee and what it includes (the trial lesson is free), campaign dates, on/off: `lib/campaign.ts`. The fee is also written out on older pages (centre, curriculum, music-classes, start, studio, pay) and in the assistant knowledge.
- The homepage offer wording hides after 31 January 2027; the older pages do not.
- Programmes and public fees: `lib/packages.ts`
- Page: `app/(site)/page.tsx`; enquiry form: `components/landing/EnquiryForm.tsx`

## Photographs
The page uses existing photographs now. To replace one, upload to `public/images/site/` (.webp, .jpg, .jpeg or .png, lower-case names) and redeploy.

| File name | Use | Size | Shown until then |
|---|---|---|---|
| 01-hero | Opening photograph | 1600×2000 (4:5) | images/classes/ukulele.webp (01-hero is now uploaded) |
| 05-performance | "Sitting in the audience" | 1600×2000 (4:5) | images/moments/openmic-audience.webp |
| 07-founder | Founder portrait | 1200×1500 (4:5) | founder.webp |

Instrument photos in the hero selector come from `images/home/` and `images/classes/keys-duet.webp` (see `components/landing/Hero.tsx`).
The Parent Portal is a built-in demonstration with sample data (`components/landing/PortalShowcase.tsx`).

## Still to confirm (now live)
- Send one real enquiry on the live site and see it arrive in Owner → Leads and by email.
- Parental consent for the photographs that show children (safeguarding policy requires it).
- Existing families are happy with "45 minutes" in portal and enrolment wording.
- Whether the ₹499 / free trial wording on the homepage should continue after 31 January 2027.
- `/delhi-cantt` has its own first-month offer.

## Go-live checks (2 January 2027)
Local production build against a stand-in database, 134 pages at 320, 375 and 1366 px: no broken internal links or missing files; no sideways scrolling or script errors, with empty and with sample records. Not covered: real accounts, real data, writes, payments.
