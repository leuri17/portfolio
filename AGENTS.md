## Project

Personal portfolio of Leuri Alonso, live at [leurialonso.dev](https://leurialonso.dev).

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (`base-maia` style, Base UI primitives, Hugeicons) · Framer Motion · pnpm.
- **Hosting:** Vercel. `master` deploys to production. Every other pushed branch gets a preview deployment.
- **Static export:** `next.config.ts` sets `output: 'export'` and `images.unoptimized`. The site ships as plain HTML/CSS/JS.

## Repository Map

There is no `codemap.md` yet. The layout is small enough to describe here:

| Path                 | What lives there                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`           | `layout.tsx` (root layout, metadata, fonts, Analytics), `page.tsx` (composes sections), `globals.css` (Tailwind + theme tokens). |
| `src/sections/`      | One folder per page section (`heroSection/`, `aboutSection/`, `projectSection/`, `techStackSection/`, `callToActionSection/`).   |
| `src/components/ui/` | shadcn/ui primitives (lowercase files) plus a few hand-written shared pieces (`LinkButton`, `PingDot`, `Section`).               |
| `src/components/`    | Other shared components (`layout/` for Header/Navbar/Footer, `experience/`).                                                     |
| `src/data/`          | Content as typed arrays: `projects.ts`, `experience.ts`, `techStack.ts`.                                                         |
| `src/types/`         | Types for the data files.                                                                                                        |
| `src/lib/utils.ts`   | `cn()` helper.                                                                                                                   |
| `public/`            | Images (project screenshots, preview).                                                                                           |
| `docs/`              | Planning docs. `docs/revamp-plan.md` is the plan for the current redesign.                                                       |

Conventions: components are PascalCase files with named exports, section folders are camelCase, imports use the `@/` alias, and content changes go in `src/data/` rather than hardcoded in JSX.

## Revamp plan

The portfolio is being redesigned. Before starting any revamp task, read `docs/revamp-plan.md`:

- Work through it in the order it sets. Do not pull later items forward without asking.
- One plan item per branch and PR (see Workflow preferences).
- Do not edit the plan itself unless asked. If something in it turns out to be wrong or blocked, stop and say so.

## Workflow

### Cycle

Plan, confirm, execute, report. Every non-trivial task follows this cycle. The user approves each step before code is touched.

- **Plan** — propose an approach, list the concrete changes.
- **Confirm** — wait for user approval of the plan.
- **Execute** — make the agreed change in the smallest reasonable unit.
- **Report** — show the diff, run the verification commands, summarize.

### Trivial vs non-trivial

Trivial (proceed without asking):

- Variable renames inside a function.
- Formatting, comment improvements, fixing a typo.
- Adding an import.
- Local state mirrors of an existing prop.
- Renaming a file to match a convention already in the codebase.

Non-trivial (ask first):

- Renaming an exported component, type or data field.
- Adding or removing a dependency.
- Deleting code, sections or assets — even "obvious" deletions deserve confirmation.
- Any change to personal content: bio, job titles, dates, employers, project descriptions, contact details, availability or freelance offer.
- Changing site metadata, structured data, `robots`/`sitemap`, redirects or anything else that affects SEO.
- Changing `next.config.ts`, `vercel.json`, CI workflows or Husky hooks.
- Choosing between two equivalent-looking patterns when the codebase has no established convention.
- Refactoring code that was not part of the request.

### What "go" means

- "Go" / "let's go" / "proceed" → do the next concrete step in the agreed plan, then report.
- "Implement" / "commit" / "go ahead" (with a specific step) → execute that step.
- None of the above → default to proposing, not implementing.

### Final audit

After completing a multi-step plan, before declaring work done:

1. Re-read every changed file.
2. Check for: dead imports, commented-out code, leftover debug logs, unowned TODO comments, unused types, unused images in `public/`, typecheck/lint warnings.
3. Check the result in the browser (`pnpm dev`, or the Vercel preview URL): desktop and mobile widths, dark theme, keyboard navigation, and `prefers-reduced-motion` if animations changed.
4. Report findings and ask whether to fix or defer.
5. Do not consider work "done" until the user signs off on the audit.

## Workflow preferences

- **Ask, don't infer.** When a decision has a real fork, use the `question` tool with the recommendation as option 1. Don't ask bare yes/no — explain what is recommended and why.
- **One thing at a time.** Do not bundle unrelated fixes, refactors, or "while I'm here" changes into a single commit or PR.
- **Branch-per-item, PR-per-item.** One branch and one PR per plan item or issue. Don't cluster items into one PR even when they touch the same file — the user reviews them individually.
- **Stay on the current branch by default** for related work. The branch name already encodes the scope; commit boundaries separate phases.
- **Branch from `develop`, never work on `master`.** If the current branch is `develop` or `master`, create a new branch first. Use git-flow naming: `feat/<scope>`, `fix/<scope>`, `refactor/<scope>`, `chore/<scope>`, `docs/<scope>`.
- **PRs target `develop`.** Releases go out as a `develop` → `master` PR, which the user opens and merges. Merging to `master` deploys to production.
- **Follow the PR template.** Use `.github/pull_request_template.md`: fill in Description, tick the Type of change and Checklist boxes honestly, and add the Vercel preview URL for anything visual. Link the issue with `Closes #N` or `Refs #N` when there is one.
- **Wait for user review before merging.** Create the PR, the user merges it. Never auto-merge.
- **Update docs inline.** When a change affects how the project is built, run or deployed, update `README.md` in the same PR.
- **No direct pushes to `master`.** Housekeeping (gitignore, AGENTS.md, docs) may go straight to `develop`. Everything else goes through a branch + PR.
- **Session state lives at `.slim/deepwork/<slug>.md`.** Make sure `.slim/` is gitignored before writing there. Never push it.
- **Comments only when they earn it.** Default to no inline narration of what the code does — the code says that. Keep TS-Doc on exported components and helpers only where it documents non-obvious behavior. If something genuinely needs explaining, lift it into TS-Doc, not a comment above the line.
- **Add shadcn/ui components through the CLI only.** Never hand-write or copy-paste `components/ui` primitives — generate with `pnpm dlx shadcn@latest add <component>` (it reads `components.json`) and customize only the generated file's className/props seams.

## Content and SEO rules

- **Never invent facts about Leuri.** No made-up roles, dates, clients, metrics, testimonials, prices or links. If content is missing, leave a clearly marked placeholder and ask.
- **Employer projects need sign-off.** Do not add, describe or screenshot work done for an employer or client without the user confirming it can be shown.
- Site copy is in English. Keep the tone first person, plain and specific.
- Keep each piece of content in one place (`src/data/` or metadata) and derive the rest from it, so the page, metadata and structured data never disagree.
- Every image needs meaningful `alt` text, or `alt=""` if decorative.

## Static export constraints

Because the site is built with `output: 'export'`:

- No API routes, Server Actions, middleware/proxy, ISR or request-time APIs (`cookies()`, `headers()`).
- Dynamic routes need `generateStaticParams`.
- `next/image` is unoptimized: size and compress images before adding them to `public/`.
- Forms must post to a third-party endpoint or use `mailto:`. Ask before adding a form service.

If a task seems to need a server feature, stop and ask rather than removing `output: 'export'`.

## UI and motion

- Use Tailwind utilities and the theme tokens in `globals.css`. Don't hardcode colors that already exist as tokens.
- Animations use Framer Motion. Respect `prefers-reduced-motion` (`useReducedMotion` or `MotionConfig reducedMotion="user"`), animate `transform`/`opacity` only, and keep the page readable with JavaScript disabled.
- Icons come from Hugeicons (`@hugeicons/react` + `@hugeicons/core-free-icons`). Don't add another icon library.

## Commits

- One commit per logical step. Each commit is independently buildable (typecheck + lint + format + build all pass).
- Conventional Commits format: `<type>(<scope>): <subject>`. Commitlint enforces this through the Husky `commit-msg` hook.
  - Types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `perf`, `style`, `build`, `ci`.
  - Scope: the affected area (e.g. `(hero)`, `(about)`, `(projects)`, `(experience)`, `(tech-stack)`, `(cta)`, `(layout)`, `(ui)`, `(data)`, `(seo)`, `(analytics)`, `(deps)`, `(docs)`).
  - Subject: imperative mood, present tense, lowercase first letter, no trailing period, 72 chars or fewer.
- Body (optional) explains why, not what. Reference the relevant item of `docs/revamp-plan.md` if the commit is part of it.

## Pre-commit verification

Before every commit, run in order:

```
pnpm typecheck
pnpm lint
pnpm build
pnpm format
```

All four must pass. The Husky `pre-commit` hook runs lint, typecheck and format, but not the build. CI runs the build, and the static export only fails there. Format last so it never trips lint/typecheck on stale output. Do not commit if any check fails, and do not bypass hooks with `--no-verify`.

## Things to avoid

- Do not refactor code that was not part of the request.
- Do not invent APIs, libraries, or imports that do not exist.
- Do not add a dependency without asking.
- Do not commit debug prints, commented-out code, or dead code.
- Do not bundle unrelated fixes into a single commit or PR.
- Do not skip the pre-commit verification (typecheck, lint, build, format).
- Do not auto-merge PRs or push to `master`.
- Do not push session notes or local state to the remote.
- Do not edit generated output by hand (`.next/`, `out/`, `next-env.d.ts`).
- Do not commit secrets or `.env*` files. Public values only, and ask before adding environment variables in Vercel.
- Do not write inline comments that restate what the code does.
- Do not add fallbacks for impossible error cases.
- Do not call `setState` (or equivalent) during render. Use effects for derived state.
