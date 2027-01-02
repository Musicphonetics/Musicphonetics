# January 2027 landing page

Status: IN PROGRESS. On branch `claude/marketing-redesign-2027` (preview only), awaiting owner review.

## Where to change things
- Offer price, dates, terms, on/off: `lib/campaign.ts`
- Programmes and public fees: `lib/packages.ts`
- Page: `app/(site)/page.tsx`; enquiry form: `components/landing/EnquiryForm.tsx`

## Photographs
Upload to `public/images/site/` (.webp, .jpg, .jpeg or .png, lower-case names), then redeploy.

| File name | Use | Size |
|---|---|---|
| 01-hero | Hero: teacher with a child | 1600×2000 (4:5) |
| 01-hero-mobile (optional) | Hero on phones | 1600×1200 (4:3) |
| 02-practice | Child practising at home | 1600×2000 (4:5) |
| 03-portal-screen | Screenshot inside the large phone frame | 1170×2532 |
| 04a-portal-attendance | Portal screenshot | 1170×2532 |
| 04b-portal-history | Portal screenshot | 1170×2532 |
| 04c-portal-progress | Portal screenshot | 1170×2532 |
| 04d-portal-fees | Portal screenshot | 1170×2532 |
| 05-performance | Stage performance | 2400×1350 (16:9) |
| 05-performance-mobile (optional) | Stage, phones | 1600×2000 (4:5) |
| 06-community | Students, teachers, audience | 2400×1200 (2:1) |
| 07-founder | Founder portrait (current photo used until then) | 1200×1500 (4:5) |

Portal screenshots must use a demo student or have every real name, number and amount hidden.

## Before going live
- Approve the offer and its terms.
- Confirm existing families are happy with "45 minutes" in portal and enrolment wording.
- Test one real enquiry on the preview or live site and see it arrive in Owner → Leads.
- Older pages still advertise a free trial and `/delhi-cantt` has its own offer.
