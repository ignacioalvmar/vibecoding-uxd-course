# AGENTS.md

Working agreement for coding agents (Claude Code and others) on the **Vibecoding for UX Designers** course site.
Course author: Prof. Dr. Ignacio Alvarez, Human-Centered Intelligent Systems Lab (HCIS).

This file is derived from section 21 of the technical plan. When this file and the plan disagree, the plan wins. Say so and propose a fix to this file.

## Read before you start

1. `docs/TECHNICAL_PLAN.md`: architecture, content model, routes, data model, phases and acceptance checks.
2. `PRD.md`: what is being built and the decisions already made.
3. `DESIGN.md`: color, type, spacing, radius and component rules. It is written by the author. If it is missing, do not invent design tokens. Leave a `TODO(author)` and say so.
4. The current phase in section 20 of the plan, and the task you are working on.
5. `docs/DECISIONS.md`, for choices already recorded.

## How to work

- Plan first, then build. State the plan before writing code.
- One feature per branch. One task at a time, in the order of section 20.
- Tests arrive with the feature, in the same branch.
- A task is done only when its acceptance check passes.
- Items marked **DECISION** in the plan are open. Use the stated default and record the choice in `docs/DECISIONS.md`.
- Tag checkpoints as `phase-N.task-M` when a task passes, and `phase-N` when the phase gate passes.
- Keep commits small. Write commit messages a student could learn from: what changed and why, in plain words. The repository history is the worked example for Module 4.

## Content

- Keep course text in `content/`. No course text is hard-coded in components.
- Do not invent course content. When material is missing, leave a visible `TODO(author)` in place and say so in your report.
- Update the inventory (`content/inventory.csv`) in the same commit that finishes a piece of material.
- Do not publish a gallery entry without a matching consent record.
- Course material is licensed under CC BY-NC-SA 4.0 (see `LICENSE`). Mark any third-party material that is not covered by that license, with its source and license.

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

- Ask before adding a dependency that is not named in the plan.
- Check the current documentation of any dependency before adding or upgrading it. The plan names tools, not versions.
- Package manager: pnpm.

## Writing style

- Interface copy: American English, plain words.
- No em dashes. No middle dots as separators.
- Every unit page names Prof. Dr. Ignacio Alvarez as author.
