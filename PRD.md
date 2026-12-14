# Product requirements: Vibecoding for UX Designers course site

Version 0.1, 13 December 2026
Course author: Prof. Dr. Ignacio Alvarez, Human-Centered Intelligent Systems Lab (HCIS)
Source: sections 1 to 3 of `docs/TECHNICAL_PLAN.md`

## 1. What is being built

A course site at `vibecoding.hcis.ai` for the course **Vibecoding for UX Designers**: about 25 units in five modules, a timed sprint and a capstone.

### 1.1 Unit page

Every unit has one page with three tabs:

| Tab | What the learner gets | Access |
| --- | --- | --- |
| **Watch** | An episode on YouTube | Open, no account |
| **Explore** | An interactive page of steps, readable as a scroll or as a deck | Open, no account |
| **Master** | Mastery check and assignment | Free account |

### 1.2 Ways in

Three doors lead to the same units:

- **Syllabus**: the whole course in order.
- **Library**: search and filter units, videos, templates and tools.
- **Enroll**: sign up and follow the course with progress, checks and assignments.

### 1.3 Access and money

- Watching and exploring are open, with no account and no tracking.
- Paid parts come last:
  - certificate with a reviewed capstone
  - tools pass for live AI tools
  - donations
  - teaching for institutions

### 1.4 Requirements

| ID | Requirement |
| --- | --- |
| R1 | Every unit has one page with Watch, Explore and Master tabs. |
| R2 | Explore content is written once and can be read as a scroll or as a deck. |
| R3 | Syllabus, Library and Enroll lead to the same unit pages. |
| R4 | Watch and Explore work without an account and without tracking. |
| R5 | Master requires a free account. |
| R6 | Paid features (certificate, tools pass, donations, teaching offer) come after the open course and stay switched off until then. |

## 2. Decisions

### 2.1 Fixed

| Topic | Value |
| --- | --- |
| Hosting | Vercel, subdomain `vibecoding.hcis.ai`. `hcis.ai` stays at Namecheap |
| Accounts and data | Supabase in an EU region |
| Video | YouTube, embedded only after a click |
| Content license | Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0), see `LICENSE` |
| Language (v1) | English only. Interface strings kept in one module |

### 2.2 Defaults and open decisions

Items marked **DECISION** are open. Build with the default and record the choice in `docs/DECISIONS.md`.

| Topic | Status | Value or default |
| --- | --- | --- |
| Forum | Default | GitHub Discussions on this repository |
| Explore format | **DECISION** | One source, two views (scroll and deck). Fall back to scroll only |
| Unit split | **DECISION** | 27 units as listed in the course inventory |
| Styling | Fixed | The course design system in `design-system/`: tokens as CSS variables and `vc-*` component classes. No Tailwind |
| Package manager | Fixed | npm |
| Code license | **DECISION** | An open license for the source code. Not chosen |
| Payment provider | **DECISION** | A merchant of record. Not chosen. Payments stay off until Phase 5 |
| Model provider | **DECISION** | Behind a gateway. One small, low-cost model as default |

## 3. Architecture

```
Browser
  |-- static unit pages (MDX compiled at build time)        open, no account
  |-- YouTube player (youtube-nocookie.com, after a click)  open
  |-- forum thread (GitHub Discussions, after a click)      open
  |-- account features                                      signed in
        |
Next.js on Vercel
  |-- pages and layouts (App Router, TypeScript)
  |-- server routes: mastery, progress, submissions, model gateway, webhooks, certificates
        |
Supabase (EU): Auth, Postgres with row-level security, Storage
Model provider: called only from the gateway route
Merchant of record: checkout pages and a signed webhook (Phase 5)
Email service: sign-in links, receipts, certificate notices
```

### 3.1 Rules that shape everything

| ID | Rule |
| --- | --- |
| A1 | Open content is static. A unit page must render with JavaScript disabled, apart from its interactives. |
| A2 | Nothing personal is stored for visitors without an account. |
| A3 | Mastery answers never reach the browser and never enter the public repository. |
| A4 | Every model call goes through one gateway route. |
| A5 | Third-party content (video, forum) loads only after a click. |

## 4. Where the rest lives

Content model, routes, components, data model, phases and acceptance checks are in `docs/TECHNICAL_PLAN.md` (sections 4 to 20). The working agreement for coding agents is in `AGENTS.md`. The look of the course is in `design-system/README.md`, exported from the course design system. Changes to the plan are recorded in `docs/DECISIONS.md`.
