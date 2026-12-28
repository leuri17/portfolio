---
version: 1
slug: 'src-app-page-tsx'
primary_target: 'src/app/page.tsx'
related_targets: []
---

## Scope and visitor mode

Home page of leurialonso.dev, the real one (Steps 4 to 6 build it). Mode: Experience. The work leads from the first viewport.

## Audience, job, action, proof

Recruiters and hiring managers checking whether the engineering is real, often on a phone from LinkedIn. Freelance clients checking reliability and how a project starts. Action: book the 20-minute intro call, write, or open a case study. Proof: three projects (JobHunter, inCV, this site), four services with durations, a three-step process. Constraints: the only mention of the CaixaBank work is the approved line in the experience entry, with no project entry, cover, logo, colours or screens; no invented facts or numbers; content lives in `src/data/`; dark theme only; readable without JavaScript.

## Chosen direction and memorable moment

Contact sheet, chosen by Leuri on 22 Dec 2026 from three built mocks (PR #75, never merged). The memorable moment: the cobalt rule that lights the top of the featured project's frame, and the ruled edges with a regular tick down both sides of the page.

## Unresolved decisions

None. The band hierarchy and the icon review (#89) are Step 12 items.

## Direction contract

THESIS: The home page is a contact sheet: every fact sits in a ruled frame, and the only colour marks the frame that is active. It refuses the developer-portfolio default of a glowing hero over a row of equal cards.

OWN-WORLD: Near-black neutral ground (#0E0F11), warm off-white ink, hairline rules at one weight and one colour, square corners, a ruled edge with a regular tick down both sides. Instrument Serif for names, Geist for sentences, Geist Mono for data. One cobalt (#3A81F6) for the active frame's top rule, links, the status dot and the primary button's fill, with dark ink on that fill. No shadows, no fills as separators, no radius.

STORY: The visitor reads the name, the role and one sentence of what he builds, then the work in frames: JobHunter active, two more beside it. Services with their durations follow, then how a project runs in three steps, then the portrait with three paragraphs, the timeline with the CV, and the stack in three rows, then the questions clients ask before booking. They believe the work is real and the process is plain, and they book a call or write.

FIRST VIEWPORT: Desktop 1440 × 900: a full-width status strip in mono; a header with the LA tile, the wordmark, three links and "Start a project" at the right; a hero frame split 7/5 by a vertical rule, the name in two lines at 96 px serif on the left with the role and location under it, and on the right the tagline, "See my work" (cobalt, dark ink) and "Start a project"; below, the "Selected work" band and the top of the active frame with JobHunter's 16:10 cover. Phone 390 × 844: the same order; the mark alone in the header; the two small projects show the cover beside label and title.

FORM: film-strip contact sheet (dealt challenger 5, catalog cinema-cinematography-editing-hand-processed-film-bloom); seed: bf4fe0810f4486f5.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
