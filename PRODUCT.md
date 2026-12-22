# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, both confirmed by Leuri:

- Recruiters and hiring managers, in a hurry, checking whether the engineering is real. Many arrive from LinkedIn on a phone.
- Freelance clients: small businesses in and around Rotterdam, founders and teams anywhere in the EU, and agencies that need an extra pair of hands. They check reliability and how a project starts.

## Product Purpose

The portfolio of Leuri Alonso at leurialonso.dev. It exists to position him as a full-stack engineer who can be hired or contracted, to make his own work the centrepiece, and to give search engines and AI assistants a clean, structured picture of who he is. Success is a contact: an email, a booked intro call or a role conversation.

## Positioning

One sentence a visitor can repeat: Leuri Alonso is a full-stack engineer in Rotterdam who builds React/Next.js products and Java/Spring backends, available for hire and for freelance projects, plus own products built end to end.

## Operating Context

- The site is the hub that the LinkedIn profile, the GitHub profile and the CV link to. Most visitors arrive from those and from direct links.
- Contact runs by email (`mailto:` with a copy button), the Cal.com intro call (`https://cal.com/leurialonso/intro`) and a contact form (Formspree, Phase 3 Step 9).
- A freelance project starts with a free 20-minute intro call, then a written proposal with a fixed price, then build and handover.
- The CV is downloadable from the site (`public/cv.pdf`).

## Capabilities and Constraints

- One page plus `/work/[slug]` case-study pages (Phase 3 Step 7). Pages are statically prerendered on Vercel; server features are allowed but none is in use yet.
- Content lives in typed files in `src/data/`; components only render it.
- English only. A Spanish version under `/es` is planned for later.
- No prices on the site. Pricing is shared in the proposal after the intro call.
- The only wording about the work done for CaixaBank is the approved line inside the Sopra Steria experience entry: "Participated in ICT projects for CaixaBank (as a service provider)." Nothing else about those projects: no project entry, cover or link, no product, app, team or system names, no features or integrations, no metrics or results, no security findings, no architecture, tech stack, team size or client countries, and no logo, screenshot or brand colour (issue #61, Phase 3 Step 3.5).
- No dependency, environment variable or third-party origin without Leuri's approval.

Explicitly undecided:

- Vercel Hobby vs Pro (Phase 4). Services ship on Hobby meanwhile.
- Whether the Sopra Steria contract allows freelance side work.
- The outcome numbers of the case studies.

## Brand Commitments

- Name "Leuri Alonso" (full name Leuri Alonso Saturria) with an "LA" monogram: monogram plus wordmark in the header, the mark alone as favicon, Apple touch icon and OG image.
- "Full-Stack Engineer" is the only job title, everywhere.
- Copy is first person, plain and specific. Site copy is in English.
- Cobalt blue accent, `oklch(0.62 0.19 260)` for fills and `oklch(0.72 0.15 255)` for text on dark, the exact values of the GitHub and LinkedIn banners.
- Instrument Serif for display, Geist for body, Geist Mono for technical text only (stack chips, the status line).
- One dark theme. Headings are sentence case. No tracked or all-caps labels.

## Evidence on Hand

- `src/data/site.ts`: identity, job title, bio, positioning, tagline, availability, KvK, socials.
- `src/data/projects.ts`: three projects. JobHunter (own product, featured, in progress, no release yet), inCV (client work, live on the App Store and Google Play, screenshot `public/projects/incv.png`), this site (open source).
- `src/data/services.ts`: four services (Starter website, Business website, Small automation, Custom web application), a Maintenance and support block, a three-step process, audience, working languages and the booking link.
- `src/data/experience.ts`, `src/data/faq.ts`, `src/data/about.ts`, `src/data/techStack.ts`.
- `public/cv.pdf`.
- Portrait `public/portrait.png` (ships with Phase 3 Step 10) and the banner sources in `~/Projects/dev/profile-banners`.

Absences that future work must not fabricate: a JobHunter screenshot, release or user numbers for any project, Lighthouse scores, testimonials, client logos, prices.

## Product Principles

1. The work leads. Own products first, client work clearly labelled.
2. Every claim is checkable. Missing facts stay as marked `TODO(leuri)` placeholders until Leuri supplies them.
3. One source of truth. Page, metadata, structured data and `llms.txt` all read from `src/data/`, so they cannot disagree.
4. One page serves both audiences: every section supports the positioning sentence.
5. Readable by everyone and everything: phone first, keyboard, reduced motion, no JavaScript, and machine-readable structured data.

## Accessibility & Inclusion

- Body text contrast of at least 4.5:1 in the single dark theme.
- The whole page works by keyboard, with visible focus.
- Motion respects `prefers-reduced-motion`, and the content stays readable without JavaScript.
- 390 px is the first width to check: recruiters often open LinkedIn links on a phone.
