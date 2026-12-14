# AGENTS.md

Working agreement for coding agents (Claude Code, Cursor and others) on the **Vibecoding for UX Designers** course site at `vibecoding.hcis.ai`.
Course author: Prof. Dr. Ignacio Alvarez, Human-Centered Intelligent Systems Lab (HCIS), THI.

Stack: Next.js (App Router, TypeScript), deployed on Vercel.

This file is the single set of rules for every agent. `CLAUDE.md` imports it and `.cursor/rules/` points to it. It is derived from section 21 of the technical plan. When this file and the plan disagree, the plan wins, except where `docs/DECISIONS.md` records a change. Say so and propose a fix.

## Read before you start

1. `docs/TECHNICAL_PLAN.md`: architecture, content model, routes, data model, phases and acceptance checks.
2. `PRD.md`: what is being built and the decisions already made.
3. `docs/DECISIONS.md`: choices made since the plan was written. These override the plan.
4. `design-system/README.md`: the course look (it takes the place of the `DESIGN.md` the plan mentions). Read it before building or changing any UI.
5. The current phase in section 20 of the plan, and the task you are working on.

## How to work

- Plan first, then build. State the plan before writing code.
- One feature per branch. One task at a time, in the order of section 20.
- Tests arrive with the feature, in the same branch.
- A task is done only when its acceptance check passes.
- Items marked **DECISION** in the plan are open. Use the stated default and record the choice in `docs/DECISIONS.md`.
- Tag checkpoints as `phase-N.task-M` when a task passes, and `phase-N` when the phase gate passes.
- Keep commits small. Write commit messages a student could learn from: what changed and why, in plain words. The repository history is the worked example for Module 4.

## Design system

- `design-system/` is the course design system, exported from its Claude Design System artifact. Treat it as read-only vendor input. Never edit files in it by hand. Update it with `npm run ds:update -- <export.zip>`.
- Before using or changing a component, read `design-system/components/<Name>/README.md`.
- Styles: `design-system/tokens.css` (CSS variables) and `design-system/components/bundle.css` (`vc-*` classes) are loaded globally in `app/layout.tsx`.
- Use tokens only: `var(--paper)`, `var(--touch)`, `var(--space-4)`, `var(--radius-sm)`, `var(--font-serif)`. Never hard-code a color, font or spacing value.
- React components live in `components/vc/`. They mirror `design-system/components/index.d.ts` (same names, props and `vc-*` classes). `design-system/components/bundle.js` is only a reference. Do not import it.
- New interactives go in `components/interactives/` and always use `InteractiveFrame` with `Slider`, `Toggle` and `Button` as controls.
- Model-generated text is always inside `ModelOutput`, with the prompt above it in `CodeBlock kind="prompt"`.
- Paid elements (certificate, tools pass, donation) only use `PaidOffer` or `Button variant="seal"`.
- If the design system lacks something you need, do not invent tokens or styles. Leave a `TODO(author)` and say so.

## Content

- Keep course text in `content/`. No course text is hard-coded in components.
- Do not invent course content. When material is missing, leave a visible `TODO(author)` in place and say so in your report.
- Update the inventory (`content/inventory.csv`) in the same commit that finishes a piece of material.
- Do not publish a gallery entry without a matching consent record.
- Course material is licensed under CC BY-NC-SA 4.0 (see `LICENSE`). Mark any third-party material that is not covered by that license, with its source and license.

## Writing style

- Interface copy: American English, plain words, sentence case. Headings are claims.
- No em dashes and no middle dots in interface copy. Use slashes or commas.
- Every unit shows "Prof. Dr. Ignacio Alvarez" as author.

## Accessibility

- WCAG 2.2 AA: full keyboard access, visible focus, captions and transcripts, `prefers-reduced-motion`.
- Light and dark themes must both work.

## Data, secrets and safety

- Never commit secrets, student data, mastery answers or consent documents.
- Mastery answers never reach the browser and never enter this repository.
- Every schema change is a migration with row-level security policies and a policy test.
- The Supabase service key is used only in server code.
- Every model call goes through the one gateway route.
- Third-party content (video, forum) loads only after a click.
- Do not switch on `PAYMENTS_ENABLED`. Only the author does that.
- Do not write legal text beyond placeholders. Legal texts are supplied by the author.

## Dependencies

- Package manager: npm (see `docs/DECISIONS.md`).
- Ask before adding a dependency that is not named in the plan.
- Check the current documentation of any dependency before adding or upgrading it. The plan names tools, not versions.

## Commands

- `npm run dev`: local site at http://localhost:3000
- `npm run build`: production build
- `npm run typecheck`: TypeScript check
- `npm run ds:update -- <export.zip>`: update `design-system/` from a new export

CI runs `npm ci`, `npm run typecheck` and `npm run build` on every pull request and on `main`.
