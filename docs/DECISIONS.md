# Decisions

Choices made after `docs/TECHNICAL_PLAN.md` was written. Where an entry here differs from the plan, this file wins. Newest first.

## 2026-12-14: Site scaffold and design system

**Styling.** The plan's default was Tailwind CSS with tokens from `DESIGN.md`. Instead, the site uses the course design system in `design-system/`, exported from its Claude Design System artifact: `tokens.css` (CSS variables) and `components/bundle.css` (`vc-*` classes). No Tailwind.

**Design source.** `design-system/README.md` takes the place of `DESIGN.md`. The folder is read-only vendor input and is updated with `npm run ds:update`.

**Package manager.** npm instead of pnpm. The scaffold ships a `package-lock.json` and CI runs `npm ci`. Script names from the plan keep their names under npm, for example `npm run content:validate`.

**Folder layout.** `app/`, `components/` and `scripts/` sit at the repository root, not under `src/` as in plan section 4. React versions of the design system components live in `components/vc/`, interactives in `components/interactives/`.

**Agent instructions.** `AGENTS.md` holds all rules for coding agents. `CLAUDE.md` imports it, and `.cursor/rules/design-system.mdc` points to it.

**Still open.** The scaffold's sample routes (`/units/[unit]`) differ from the plan's unit address `/[module]/[unit]` (plan section 7). The plan's address stands until a decision here says otherwise.

## 2026-12-13: Content license

Course material is licensed under CC BY-NC-SA 4.0 (see `LICENSE`). The license for the site's source code is still open.
