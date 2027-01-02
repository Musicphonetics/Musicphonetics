# January 2027 landing page

Status: IN PROGRESS. On branch `claude/marketing-redesign-2027` (preview only), awaiting owner review.

## Where to change things
- Offer price, dates, terms, on/off: `lib/campaign.ts`
- Programmes and public fees: `lib/packages.ts`
- Page: `app/(site)/page.tsx`; enquiry form: `components/landing/EnquiryForm.tsx`

## Photographs
The page uses existing photographs now. To replace one, upload to `public/images/site/` (.webp, .jpg, .jpeg or .png, lower-case names) and redeploy.

| File name | Use | Size | Shown until then |
|---|---|---|---|
| 01-hero | Opening photograph | 1600×2000 (4:5) | images/classes/ukulele.webp |
| 05-performance | "Sitting in the audience" | 1600×2000 (4:5) | images/moments/openmic-audience.webp |
| 07-founder | Founder portrait | 1200×1500 (4:5) | founder.webp |

Instrument photos in the hero selector come from `images/home/` and `images/classes/keys-duet.webp` (see `components/landing/Hero.tsx`).
The Parent Portal is a built-in demonstration with sample data (`components/landing/PortalShowcase.tsx`).

## Before going live
- Confirm parental consent for the photographs that show children (safeguarding policy requires it).
- Approve the offer and its terms.
- Confirm existing families are happy with "45 minutes" in portal and enrolment wording.
- Test one real enquiry on the preview or live site and see it arrive in Owner → Leads.
- Older pages still advertise a free trial and `/delhi-cantt` has its own offer.
