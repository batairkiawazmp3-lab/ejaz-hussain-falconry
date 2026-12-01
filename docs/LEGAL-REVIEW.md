# Legal and policy pages — drafts for owner review

The following pages are **drafts** written to match how the website actually works. Please review
them before publishing, and consider asking a qualified lawyer to check them for the jurisdictions
you operate in (e.g. Pakistan, the UAE, Saudi Arabia).

| Page | Source file (EN / AR) |
|---|---|
| Privacy Policy | `content/legal.en.ts` → `privacy` / `content/legal.ar.ts` → `privacy` |
| Terms of Use | `… → terms` |
| Advertising Disclosure | `… → advertisingDisclosure` |
| Responsible Falconry Policy | `… → responsibleFalconry` |

The "Last updated" date for all four is `legalLastUpdated` in `content/legal.en.ts`.

## What the drafts assume (true for this build)

- No cookies, analytics, tracking pixels or third-party scripts.
- No server-side forms; the inquiry builder only prepares an email draft in the visitor's browser.
- Email is received through Gmail (Google).
- Hosting provider (e.g. Vercel) keeps standard server logs.
- Facebook's player loads only when a visitor clicks "Load Facebook preview".

**If any of these change** (for example adding analytics or a form service), update the Privacy Policy
first, in both languages.

## Things the drafts deliberately do not claim

- No legal compliance certifications, advertising licences or wildlife permits.
- No guaranteed views, reach, sales or conversions.
- The Responsible Falconry Policy is a statement of principles, not a certification.

## Points worth a lawyer's attention

- Governing law and jurisdiction clause (not included — depends on where the business is registered).
- Any country-specific influencer-advertising rules that apply to campaigns (for example, licensing
  requirements for paid social media advertising in some Gulf countries). The site only says activities
  are "subject to applicable local advertising, wildlife, trade and payment regulations".
- Data-protection wording if the business starts targeting EU/UK advertisers (GDPR).
