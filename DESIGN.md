---
name: Leuri Alonso — Portfolio
description: A contact sheet on near-black: every fact sits in a ruled frame, and the only colour marks the frame that is active.
colors:
  brand: "oklch(0.62 0.19 260)"
  brand-text: "oklch(0.72 0.15 255)"
  brand-rule: "oklch(0.72 0.15 255 / 55%)"
  on-brand: "oklch(0.17 0.03 262)"
  ground: "oklch(0.17 0.004 260)"
  ink: "oklch(0.94 0.012 80)"
  plate: "oklch(0.215 0.005 260)"
  plate-ink: "oklch(0.86 0.012 80)"
  muted: "oklch(0.72 0.014 80)"
  rule: "oklch(0.94 0.012 80 / 13%)"
  rule-strong: "oklch(0.94 0.012 80 / 28%)"
  surface-tint: "oklch(0.94 0.012 80 / 8.4%)"
  destructive: "oklch(0.704 0.191 22.216)"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-40:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-48:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-64:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-80:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-96:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline-36:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline-40:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title-28:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
  full: "9999px"
spacing:
  edge: "1.375rem"
  edge-lg: "3rem"
  band: "0.875rem"
  cell: "1rem"
  cell-lg: "2rem"
  cell-gap: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.brand-text}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.75rem"
  button-outline:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.75rem"
  chip:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.125rem 0.5rem"
    height: "1.25rem"
  input:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 0.75rem"
    height: "2.75rem"
---

# Design System: Leuri Alonso — Portfolio

## Overview

**Creative North Star: "The Contact Sheet"**

The site reads like a photographer's contact sheet: a dark sheet with two ruled edges, a regular tick down both sides, and a frame around every fact. Nothing is a card inside a card. A frame is a hairline rule plus padding, and a section is a run of frames. The ground is a near-black neutral, the ink a warm off-white, and the type carries the page: Instrument Serif for names and titles, Geist for sentences, Geist Mono for data.

One accent, cobalt, marks information and nothing else: the rule on top of the active frame, links, the status dot, the primary action of a band. There are no shadows, no gradients and no rounded corners. Depth comes from rules and from the single plate tone behind covers and fields.

**Key Characteristics:**

- Hairline rules at one weight separate real groups; nothing is boxed.
- Square corners everywhere; the only circles are 8 px status dots.
- One accent, used sparingly, on well under a tenth of any view.
- Three faces with fixed jobs: display, body, data.
- Quiet motion: one entrance per band, a 300 ms cover morph, nothing over 600 ms, all of it off under `prefers-reduced-motion`.

## Colors

A single accent on a neutral ground: one blue hue for the brand, one warm neutral for everything else.

### Primary

- **Cobalt** (`colors.brand`): the fill of the primary button and the LA tile. Dark ink sits on it, never white.
- **Cobalt Text** (`colors.brand-text`): the lighter grade for links, the active nav bar, the status dot, focus outlines and the rule on the active frame.
- **Cobalt Rule** (`colors.brand-rule`): the decoration under a link.

### Tertiary

- **Destructive** (`colors.destructive`): the invalid border of a field and the error message under it. It never carries brand meaning.

### Neutral

- **Ground** (`colors.ground`): the page background, a near-black with a trace of blue.
- **Ink** (`colors.ink`): body and heading text, a warm off-white.
- **Plate** (`colors.plate`): the tone behind a project cover and inside a field.
- **Plate Ink** (`colors.plate-ink`): text on the plate.
- **Muted** (`colors.muted`): secondary text, meta lines and labels.
- **Rule** (`colors.rule`): the quiet hairline, used for the ticks on the sheet's edges.
- **Rule Strong** (`colors.rule-strong`): the structural hairline: frame rules, borders and cell dividers.
- **Surface Tint** (`colors.surface-tint`): the fill of an outline button, a chip and a field, which is the strong rule at 30 %.
- **On Brand** (`colors.on-brand`): the dark ink label on the cobalt fill.

### Named Rules

**The One Accent Rule.** Cobalt marks information, never decoration: the active frame's rule, a link, the status dot, the primary action of a band. Its rarity is the point.

**The No Fill Rule.** Nothing separates by fill. The plate appears only where something is an object, a cover or a field; every other division is a hairline.

## Typography

**Display Font:** Instrument Serif (fallback Georgia, serif)
**Body Font:** Geist (fallback system sans)
**Label/Mono Font:** Geist Mono (fallback ui-monospace)

**Character:** a high-contrast serif for names and titles against a plain grotesque for sentences, with a mono face kept for data. Headings are sentence case; nothing is tracked or set in capitals.

### Hierarchy

- **Display** (400, 40–96 px, line-height 0.95, -0.02em): the name in the hero and the title of a case study. The ceiling is 6rem. Every step the code uses is a token above: the display face has six, the headline three and the title two.
- **Headline** (400, 32–48 px): the sentence that opens a section and the title of the featured project.
- **Title** (400, 20–28 px): a service, a stack group, a role, the project name on a grid card.
- **Body** (400, 14–18 px, line-height 1.625): prose, 16 px by default. FAQ answers and case-study sections are capped at 70ch, and a case study's lede at 60ch.
- **Label** (400, 12–13 px, line-height 1.45): section labels, meta lines, stack chips and the status strip. Tabular numerals where a number updates in place.

### Named Rules

**The Data-Only Mono Rule.** Geist Mono carries data — chips, meta lines, the status strip — never prose.

**The Sentence Case Rule.** Headings and labels are sentence case. No capitals, no tracking, no numbering on section labels.

## Layout

A 1280 px sheet with two ruled edges and a regular tick, centred on the page. Content sits in a column inset by the edge, 22 px below 768 px and 48 px above, with 14 px of inline padding below 1024 px. A frame draws its top rule edge to edge and restores the column inside it. A cell adds 16 px of block padding, 32 px from 1024 px. Stacked cells share a horizontal rule; side by side, one rule sits in the middle of a 32 px gap.

Sections use a few fixed grids: 7/5 for the hero and the featured project, 4/8 for Services, About, Experience, Stack and Contact, 5/7 for the two description lists, three columns for the process, two for the grid cards, four for a case study's screenshots. The sticky header is 77 px tall and `scroll-padding-top` is 6rem, so anchors and keyboard focus land clear of it.

Breakpoints: 640, 768, 1024 and 1280 px.

## Elevation & Depth

Flat by default. The system has no shadow at all. Depth is conveyed by hairline rules, by the plate tone behind objects, and by the one blurred surface: the sticky header gains a blur and a hairline after 80 px of scroll.

### Named Rules

**The No Shadow Rule.** Nothing casts a shadow. If an element needs to read as lifted, it does not belong in this system.

## Shapes

Every corner is square, because the radius token is zero and the Tailwind radius scale inherits it. The only circles are the 8 px status dots in the strip and the hero. The only rounded shape on the page is the device frame inside the inCV cover, and that is a picture of a phone rather than a UI element. Icons are drawn with square caps and joins at stroke 2.

### Named Rules

**The Square Rule.** A rounded corner is a defect, except inside an image.

## Components

### Buttons

- **Shape:** square, 44 px tall at the size every band uses.
- **Primary:** cobalt fill with a dark ink label and 16 px of inline padding.
- **Outline:** strong-rule border on the surface tint, ink label. It is the second action of a band.
- **Hover / Focus:** the primary fills with the lighter cobalt. Focus is a 2 px cobalt-text outline 3 px outside the control, on every control in the system.
- **Press:** scale 0.97 over 120 ms.

### Chips

- **Style:** strong-rule border on the surface tint, ink label in Geist Mono, 20 px tall.
- **State:** static. Chips render in pairs, so wrapping never leaves one alone on the last line.

### Cards / Containers

- **Corner Style:** square.
- **Background:** none. A project card is a cell holding a cover, a meta line, a title, a description, chips and a link label.
- **Shadow Strategy:** none.
- **Border:** the frame's rule, plus the cover's own 1 px rule.
- **Internal Padding:** the cell's 16 px, 32 px from 1024 px.

### Inputs / Fields

- **Style:** 44 px tall, strong-rule border on the surface tint, ink text.
- **Focus:** the border turns cobalt-text and the 2 px outline appears.
- **Error / Disabled:** the border takes the destructive red at full strength, and the message sits under the field, linked by `aria-describedby`.

### Navigation

- **Style:** Geist at 14 px, muted at rest and ink on hover. The active link is marked with `aria-current="location"` and a 2 px cobalt bar that travels between links.
- **Mobile:** a native disclosure with 44 px rows, so the menu opens without JavaScript.

### Project Frame (signature)

The featured project is one full-width frame with a cobalt rule on top, the 16:10 cover on the left and the text on the right. The whole card is a single link, and focus draws the ring on the card rather than on the title. Hover zooms the cover 1.03 and nudges the arrow 4 px.

### Status Strip (signature)

A mono line above the header: the local time in a fixed-width `<time>`, the availability and a short "now" sentence, with an 8 px cobalt dot.

## Do's and Don'ts

### Do:

- **Do** separate with hairlines at one weight: the strong rule for structure, the quiet rule for the ticks.
- **Do** keep 44 px controls on a phone and at least 24 px on a standalone text link.
- **Do** give every control the same 2 px focus outline.
- **Do** let the accent mark one thing per view.
- **Do** keep the mono face for data only.

### Don't:

- **Don't** add a shadow, a gradient or a rounded corner.
- **Don't** set a label in capitals or track it out, and don't number section labels.
- **Don't** introduce a second accent; the destructive red is only ever an error state.
- **Don't** hide server-rendered content behind motion, and don't exceed 600 ms.
- **Don't** add another icon library; Lucide at stroke 2, drawn square, is the system.
