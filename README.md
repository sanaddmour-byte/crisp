# Crisp Yield Partners website

Bilingual (English and Arabic) site for Crisp Yield Partners, an independent construction capital advisory.
Built with Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS. No other dependencies.

This branch (`claude/rebuild-editorial-site`) is a full rebuild following the spec
"Crisp Yield Partners: site critique and rebuild spec". It has not been deployed.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. It redirects to `/en`; Arabic is at `/ar`.

## Structure

```
app/[locale]/            One route tree for both languages (en, ar), rendered on the server
  page.tsx               Home
  expertise/             Expertise overview and one page per service
  red-flag-audit/        The fixed-fee diagnostic
  track-record/          Stories from the founder's career
  insights/              Articles
  about/  contact/  legal/[privacy|terms]
app/api/contact/         Contact form endpoint (Resend email, with a spam honeypot)
app/sitemap.ts, robots.ts
components/              Header (with mega menu), Footer, form, shared blocks
content/                 All copy, English and Arabic side by side
lib/                     Language helpers and site-wide settings (contacts, nav)
public/images/           Photos (see the README in that folder)
```

Every page has its own title, description and English/Arabic alternate links.
Language is in the URL, so search engines index both versions.

## Before launch

Search the code for `[` to find every placeholder. The main ones:

- **Contacts and legal entity:** `lib/site.ts` (email, phone, legal name, registration, address, LinkedIn)
- **Prices and audit details:** `content/expertise.ts` (Red Flag Audit days, fee, report length)
- **Track record figures:** `content/trackRecord.ts`. These are the founder's own career, labelled as such. Confirm every number.
- **Founder:** `content/about.ts` (bio, credentials, independence wording) and the Arabic spelling of the name in `lib/site.ts`
- **Images:** `public/images/` (download the Canva images; add a real founder photo)
- **Legal pages:** `content/legal.ts`. Have a Jordanian lawyer review them.
- **Arabic copy:** a first draft throughout `content/`. Needs a native speaker's review.

## Deploy (Vercel)

The contact form needs a server, so this site no longer uses a GitHub Pages static export.

1. Import the repo in Vercel and pick this branch (or merge it first).
2. Add the environment variables from `.env.example`.
3. In Resend, verify the sending domain, then set `CONTACT_FROM_EMAIL` to an address on it.
4. Point the domain at Vercel.
