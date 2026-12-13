# Vibecoding for UX Designers: technical development plan

Version 0.1, 13 December 2026
Course author: Prof. Dr. Ignacio Alvarez, Human-Centered Intelligent Systems Lab (HCIS)

Companion files:

- `Vibecoding course website build plan` (product decisions: pathways, certificate, pricing, phases)
- `content/inventory.csv` (159 items of course material with a first status assessment)

This plan turns the build plan into work that Claude Code can carry out. It names tools, not versions. Check current documentation before adding any dependency.

---

## 0. How to use this plan with Claude Code

1. Create a new public repository, for example `vibecoding-course`.
2. Save this file as `docs/TECHNICAL_PLAN.md` and the inventory as `content/inventory.csv`.
3. Ask Claude Code to read this file and to write `AGENTS.md` from section 21, then `PRD.md` from sections 1 to 3.
4. Add `DESIGN.md` yourself. It carries the THI design system and the look of the course.
5. Work one phase at a time (section 20), one task at a time. Each task has an acceptance check.
6. Tag a checkpoint when a task passes: `phase-0.task-3`, and `phase-0` when the phase gate passes.
7. Items marked **DECISION** are open. Claude Code uses the stated default and records the choice in `docs/DECISIONS.md`.

The repository history is meant to be read later as the course's own worked example for Module 4. Keep commits small and their messages plain.

---

## 1. What is being built

A course site at `vibecoding.hcis.ai` with about 25 units in five modules, a timed sprint and a capstone.

- Every unit has one page with three tabs: **Watch** (an episode on YouTube), **Explore** (an interactive page of steps, readable as a scroll or as a deck), **Master** (mastery check and assignment, needs a free account).
- Three doors lead to the same units: Syllabus, Library, Enroll.
- Watching and exploring are open, with no account and no tracking.
- Paid parts come last: certificate with reviewed capstone, tools pass for live AI tools, donations, teaching for institutions.

## 2. Fixed decisions and open decisions

| Topic | Status | Value or default |
| --- | --- | --- |
| Hosting | Fixed | Vercel, subdomain `vibecoding.hcis.ai`. `hcis.ai` stays at Namecheap |
| Accounts and data | Fixed | Supabase in an EU region |
| Video | Fixed | YouTube, embedded only after a click |
| Forum | Default | GitHub Discussions on this repository |
| Explore format | **DECISION** | One source, two views (scroll and deck). Fall back to scroll only |
| Unit split | **DECISION** | 27 units as listed in `content/inventory.csv` |
| Styling | **DECISION** | Tailwind CSS, with all tokens defined as CSS variables from `DESIGN.md` |
| Package manager | **DECISION** | pnpm |
| Content license | **DECISION** | Non-commercial share-alike for content. Code license open |
| Payment provider | **DECISION** | A merchant of record. Not chosen. Payments stay off until Phase 5 |
| Model provider | **DECISION** | Behind a gateway. One small, low-cost model as default |
| Language | Fixed for v1 | English only. Keep interface strings in one module |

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

Rules that shape everything:

- Open content is static. A unit page must render with JavaScript disabled, apart from its interactives.
- Nothing personal is stored for visitors without an account.
- Mastery answers never reach the browser and never enter the public repository.
- Every model call goes through one gateway route.
- Third-party content (video, forum) loads only after a click.

## 4. Repository layout

```
content/
  inventory.csv                         manifest of all material and its status
  modules.yaml                          module titles, order, outcomes
  m1/u1-from-ai-to-genai/
    unit.mdx                            the steps of the unit
    unit.yaml                           metadata: video, chapters, outcomes, cite data
    checks.yaml                         check-yourself questions (public)
    captions.en.vtt                     captions, also the transcript source
    poster.jpg                          video poster, self-hosted
    assets/                             images and data for this unit
  m1/assignments.yaml                   assignments and rubrics of the module
  gallery/<project-slug>.md             one file per project
prompts/                                system prompts of the AI tools, versioned
src/
  app/                                  routes (section 7)
  components/                           shared components (section 8)
  components/interactives/              one folder per interactive
  lib/                                  content loading, auth, gateway, grading
supabase/
  migrations/                           schema and row-level security
  tests/                                policy tests
scripts/                                content validation, inventory tools, imports
docs/
  TECHNICAL_PLAN.md  DECISIONS.md
PRD.md  AGENTS.md  DESIGN.md  CITATION.cff  LICENSE  README.md
```

Private material stays out of this repository: the mastery question bank, student submissions, consent documents, review notes.

## 5. Content model

A **module package** is the complete set of files for the units of one module. A **unit package** is one unit folder plus its video on YouTube and its mastery questions in the database.

### 5.1 `unit.yaml`

```yaml
id: m1-u1
module: m1
order: 1
slug: from-ai-to-genai
title: From AI to GenAI
summary: One sentence on what the learner can do after this unit.
outcomes:
  - Tell AI, machine learning, deep learning and generative AI apart
minutes: { watch: 10, explore: 20, master: 30 }
video:
  youtube_id: ""            # empty until the episode is published
  source: new-recording     # new-recording | class-recording | podcast
  chapters:
    - { start: 0,   step: what-is-ai,     title: What counts as AI }
    - { start: 95,  step: learning-types, title: Three ways machines learn }
cite:
  authors: ["Alvarez, Ignacio"]
  version: "1.0"
status: draft               # draft | review | live
```

A chapter's `step` must match a step id in `unit.mdx`. The validator enforces this.

### 5.2 `unit.mdx`

A unit is a list of steps. One step holds one idea and fits one screen in deck view.

```mdx
<Step id="what-is-ai" title="AI is the widest of four nested fields">
  About 60 to 120 words of prose.
  <NestedFields />
  <Check ref="q1" />
</Step>
```

- Only these components appear in content: `Step`, `Check`, `Figure`, `Callout`, `Source`, and named interactives.
- No course text is hard-coded in components. Text lives in `content/`.
- The same steps render as a scrolling page and as a deck.

### 5.3 `checks.yaml` (public, ungraded)

```yaml
- id: q1
  type: single            # single | multi | order | classify | spot | fix
  prompt: Which field contains the other three?
  options: [Deep learning, AI, Machine learning, Generative AI]
  answer: [1]
  explain: AI is the widest field. The others are nested inside it.
```

### 5.4 Mastery questions (private)

- Same shape as checks, plus `unit_id`, `difficulty` and `active`.
- Authored outside the public repository, as CSV or JSON.
- Imported with `pnpm mastery:import <file>` using a server key.
- About 25 questions per unit. A check draws 8 to 10. Pass mark 80%.
- Free-text questions are not allowed in mastery checks.

### 5.5 `assignments.yaml`

```yaml
- id: m1-elevator-pitch
  title: AI Elevator Pitch
  required: true
  brief: assignments/m1-elevator-pitch.mdx
  fields: [links, files, reflection]
  reflection_words: [300, 400]
  rubric:
    - Pitches exist for a child, a peer and an older adult
    - Each pitch was tested on a real person
    - The reflection names what changed after testing
```

### 5.6 `inventory.csv`

One row per piece of material. Columns: `id, kind, module, module_name, unit, unit_title, pathway, asset, title, basis, status, phase, phase_name`.

- `status` is one of: `To create`, `Adapt`, `In progress`, `Ready`, `Live`.
- `pnpm inventory:check` fails when a unit folder has no inventory rows, or a row points to no folder.
- When a task finishes a piece of material, the same commit updates its row.
- The course material dashboard starts from this file. It does not sync with the repository. Refresh it from this file when the two drift apart.

### 5.7 Gallery entry

```yaml
---
title: Project title
author: Name as the student wants it shown
cohort: WS25/26
kind: final-project        # final-project | hackathon
video_youtube_id: ""
repo_url: ""
live_url: ""
consent_id: ""             # must match a consent record, or the build fails
---
Two or three sentences on the problem and the tool.
```

## 6. Module package pipeline

The author produces the material. Claude Code turns it into unit packages. Video comes from one of two paths.

| Step | Path A: new recording | Path B: existing class or podcast recording |
| --- | --- | --- |
| 1 Outline | Split the deck into steps, one idea each | Same, and note the time range of each idea in the recording |
| 2 Page | Write `unit.mdx` from slides and speaker notes | Same, with the transcript as a second source |
| 3 Episode | Narration script from the steps, then record or assemble | Cut the recording to the unit. Remove all student voices and faces |
| 4 Captions | Generate `captions.en.vtt` | Same |
| 5 Publish | Upload to YouTube with chapters and the description template | Same |
| 6 Link | Put `youtube_id` and chapters in `unit.yaml` | Same |
| 7 Questions | Write `checks.yaml` and the mastery bank | Same |
| 8 Status | Update the rows in `inventory.csv` | Same |

A unit package is done when all of these hold:

- `pnpm content:validate` passes for the unit.
- The page reads correctly in scroll view and in deck view, on a phone and on a laptop.
- The episode has captions, and its chapters open the matching steps.
- At least one check question exists, and the mastery bank holds about 25 questions.
- The inventory rows of the unit say `Live`.

Class recordings with students in them are never published as they are.

## 7. Pages and routes

| Route | Purpose | Access | Phase |
| --- | --- | --- | --- |
| `/` | Home: what the course is, evidence, three doors | Open | 0 |
| `/syllabus` | Whole course on one page, generated from content | Open | 0 |
| `/library` | Search and filter units, videos, templates, tools | Open | 1 |
| `/[module]/[unit]` | Unit page with Watch, Explore, Master tabs | Open. Master needs an account | 0 to 2 |
| `/tools` | What each tool does and who can use it | Open | 2 |
| `/gallery`, `/gallery/[slug]` | Student projects by cohort | Open | 1 |
| `/community` | Entry to the forum, code of conduct, how to contribute | Open | 1 |
| `/cite` | How to cite, license, release history | Open | 1 |
| `/about`, `/contact` | Author, lab, contact routes | Open | 0 |
| `/sign-in` | Email link or GitHub | Open | 2 |
| `/my` | Progress, mastery checks, assignments, pass, certificate | Account | 2 |
| `/my/assignments/[id]` | Assignment form | Account | 2 |
| `/sprint` | Sprint guide, repository connection, milestones, timer | Account | 3 |
| `/capstone` | Brief, rubric, submission | Account | 4 |
| `/review`, `/review/[id]` | Review queue and scoring | Reviewer | 4 |
| `/certificate` | Requirements, process, price, sample | Open | 5 |
| `/verify/[id]` | Public check of one certificate, not indexed | Open | 5 |
| `/teach` | Offer for institutions and companies, inquiry form | Open | 5 |
| `/legal/*` | Impressum, privacy, terms, accessibility | Open | 0 |

Unit addresses are stable. Each step has an anchor, for example `/m1/from-ai-to-genai#what-is-ai`.

## 8. Components

| Component | Behavior |
| --- | --- |
| `UnitShell` | Title, author line "Prof. Dr. Ignacio Alvarez", tabs, cite box, forum thread |
| `StepList` | Scroll view. Progress rail, anchors, keyboard focus order |
| `DeckView` | Same steps, one per screen. Arrow keys, swipe, step counter, link per step. Chosen by `?view=deck` or a remembered preference |
| `VideoEmbed` | Self-hosted poster. On click, loads `youtube-nocookie.com/embed/<id>`. Accepts a start time |
| `Chapters` | Chapter list. A click starts the video there and offers a link to the step |
| `Transcript` | Rendered from the caption file. Searchable text |
| `Check` | One ungraded question with instant feedback. No network call |
| `MasteryCheck` | Starts an attempt, shows drawn questions, submits, shows score. All grading on the server |
| `AssignmentForm` | Links, files, reflection with word count, self-check against the rubric |
| `CiteBox` | Citation for the paper and for the materials, in APA and BibTeX, with copy buttons |
| `ForumThread` | Loads the unit's GitHub Discussions thread after a click |
| `PathwayStatus` | Shows watched, explored, mastered for a signed-in learner |
| Interactives | Self-contained, keyboard usable, no network calls, state in memory |

Interactives follow one contract: a default export, props for initial values, a text alternative that states what the interactive shows, and a reduced-motion mode.

## 9. Data model (Supabase Postgres)

Every table has row-level security switched on. The default is no access.

| Table | Main columns | Who reads | Who writes |
| --- | --- | --- | --- |
| `profiles` | user_id, display_name, certificate_name, github_login, role | Owner, reviewers | Owner (not role) |
| `progress` | user_id, unit_id, pathway, state, updated_at | Owner | Owner |
| `question_bank` | id, unit_id, type, prompt, options, answer, explain, difficulty, active | Server only | Server only |
| `mastery_attempts` | id, user_id, unit_id, question_ids, answers, score, passed, started_at, submitted_at | Owner (no answers key) | Server only |
| `submissions` | id, user_id, assignment_id, links, files, reflection, self_check, status, ai_feedback | Owner, reviewers | Owner. Server for ai_feedback |
| `repos` | id, user_id, provider, full_name, purpose | Owner, reviewers | Owner |
| `milestones` | id, repo_id, tag, commit_sha, seen_at | Owner, reviewers | Server only |
| `capstones` | id, user_id, title, repo_url, live_url, video_url, concept_file, report, declarations, status, attempt | Owner, reviewers | Owner until submitted. Then server |
| `reviews` | id, capstone_id, reviewer_id, scores, total, notes, ai_notes, decision | Reviewers. Owner sees scores and notes after a decision | Reviewers |
| `entitlements` | id, user_id, kind, starts_at, ends_at, source, provider_ref | Owner | Server only |
| `usage_events` | id, user_id, tool, model, input_tokens, output_tokens, cost_usd, created_at | Owner | Server only |
| `certificates` | id, user_id, holder_name, course_version, capstone_id, capstone_title, issued_at, revoked_at, revoke_reason, pdf_path | Owner. Public fields through the verify route | Server only |
| `gallery_consents` | id, person_name, project_slug, scope, given_at, document_path | Admin | Admin |
| `survey_responses` | id, linking_code, wave, answers, consent, created_at | Admin | Insert by anyone with consent. No link to user_id |

Notes:

- `role` is `learner`, `reviewer` or `admin`. Only an admin changes a role.
- `entitlements.kind` is `tools_pass` or `certificate_fee`. `source` is `purchase`, `pilot` or `certificate_bundle`.
- `capstones.status` moves through `draft`, `submitted`, `precheck_failed`, `in_review`, `passed`, `revise`, `failed`.
- Certificate IDs have the form `VCUX-2027-0001`, counted per year.
- Uploaded files go to a private storage bucket. Paths start with the user id. Reviewers read through signed links.
- Policy tests run against two test learners and one reviewer and must show that no learner reads another learner's rows.

## 10. Server routes

| Route | Does | Caller |
| --- | --- | --- |
| `POST /api/progress` | Sets watched, explored or mastered state | Learner |
| `POST /api/mastery/start` | Draws questions for a unit, stores the attempt, returns questions without answers | Learner |
| `POST /api/mastery/submit` | Grades, stores score, sets progress on a pass | Learner |
| `POST /api/submissions`, `PATCH /api/submissions/[id]` | Creates and updates an assignment submission | Learner |
| `POST /api/uploads/sign` | Returns a signed upload link for one file | Learner |
| `POST /api/ai/[tool]` | Model gateway (section 12) | Learner with pass or own key |
| `POST /api/repos` | Connects a GitHub repository to a purpose | Learner |
| `POST /api/webhooks/github` | Records tags as milestones. Verifies the signature | GitHub |
| `POST /api/capstone/submit` | Runs the pre-check and queues the review | Learner |
| `POST /api/review/[id]` | Stores scores and the decision. On a pass, issues the certificate | Reviewer |
| `POST /api/webhooks/payments` | Verifies the signature, writes entitlements, idempotent per event | Provider |
| `POST /api/contact` | Sends the contact or teaching inquiry by email. Stores nothing | Anyone, rate limited |

Limits: at most 5 mastery attempts per unit per day, and a rate limit on every route that writes.

## 11. Auth and roles

- Sign-in by email link or GitHub, through Supabase Auth.
- A profile row is created at first sign-in. The learner sets the name that will appear on the certificate.
- Server routes read the session from cookies. The service key is used only on the server and only where a table is server-write.
- The reviewer role opens `/review`. It is granted by an admin in the database.

## 12. Model gateway

One route serves all AI tools: prompt workbench, TACO feedback, assignment feedback, and the tutor.

1. Check the caller: a valid `tools_pass` entitlement, or an own key sent with the request.
2. Check the cap: tokens used in the current term against `TOOLS_CAP_INPUT_TOKENS` and `TOOLS_CAP_OUTPUT_TOKENS`.
3. Build the request from the tool's prompt file in `prompts/` and the learner's input.
4. Call the provider through one small interface, so the provider and model can change in configuration.
5. Record a `usage_events` row from the token counts the provider returns.
6. Return the result, or a clear message when the cap is reached.

Defaults: 4,000,000 input tokens and 400,000 output tokens per 4-month term, about twice the expected use. A per-minute rate limit applies on top.

Own key: the key travels with the single request, is never logged, never stored, and is kept only in the browser session. **DECISION**: allow own keys (default yes) and for which providers.

UXie runs today as its own app at `uxie.hcis.ai` with a course code. **DECISION**: gate it with a short-lived signed token from the course site (default), after reading the UXie code.

## 13. Payments and entitlements

- Payments are behind `PAYMENTS_ENABLED`, which stays `false` until the Phase 5 gate. Claude Code never switches it on.
- Three products: certificate fee (one-time), tools pass (one-time, 4 months), donation (free amount).
- Checkout happens on the provider's pages. The site receives a signed webhook and writes an `entitlements` row.
- The certificate fee also writes one `tools_pass` term with source `certificate_bundle`.
- Before Phase 5, an admin grants `pilot` entitlements by hand.
- The site stores no card data and no billing address.

## 14. Certificates

- Issued by the review route when a capstone passes and the certificate fee is paid.
- The PDF is rendered on the server from one template. Prefer a PDF library that runs in a serverless function over a headless browser.
- The text of the certificate comes from the build plan, section "Certificate wording". Keep it in `content/certificate.yaml`.
- `/verify/[id]` shows holder name, issue date, course version, capstone title and link, and the status valid or revoked. The page carries a no-index tag.
- An "Add to LinkedIn" link pre-fills name, organization name, issue year and month, certificate address and ID.
- Revocation sets `revoked_at` and a reason. The verify page then says revoked.

## 15. Forum, contact, email

- Forum: GitHub Discussions on this repository. Each unit page maps to one thread by its path. The thread loads after a click.
- Contact: one form with a type field (course, account, teaching). Teaching inquiries ask for organization, audience and size, modules, format, dates and language.
- Email: sign-in links from Supabase Auth, plus receipts and certificate notices through one transactional service.
- Updates: releases with a changelog, the forum's announcements category, and an email list with double opt-in (Phase 5 or later).

## 16. Privacy, security, accessibility

These are engineering requirements. The legal texts themselves need a legal check and are not written by Claude Code beyond placeholders.

- No cookies and no storage for visitors without an account, apart from a remembered view preference.
- Video and forum load only after a click, and the click is explained in one line.
- Analytics, if any, must be cookie-free. None in Phase 0.
- Secrets live in environment variables. Nothing secret is committed. Add a secret scan to CI.
- All webhooks verify signatures. All write routes validate input with a schema.
- Accessibility target is WCAG 2.2 AA: captions and transcripts, full keyboard use, visible focus, reduced motion, contrast checked in light and dark themes.
- A data export and a delete-my-account function exist before Master opens to the public.

## 17. Design system

- `DESIGN.md` is the single source for color, type, spacing, radius and component rules. It derives from the THI design system and has its own fonts and character.
- Tokens are CSS variables. Components use tokens, never raw values.
- Interface copy uses American English. No em dashes and no middle dots as separators.
- Light and dark themes from the start.
- Every unit page names Prof. Dr. Ignacio Alvarez as author.

## 18. Environments, configuration and deployment

| Variable | Used for | Where |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical address | All |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser client | All |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only writes | Server |
| `AI_PROVIDER`, `AI_MODEL_DEFAULT`, `AI_API_KEY` | Model gateway | Server |
| `TOOLS_CAP_INPUT_TOKENS`, `TOOLS_CAP_OUTPUT_TOKENS` | Usage cap per term | Server |
| `GITHUB_WEBHOOK_SECRET` | Milestone webhook | Server |
| `PAYMENTS_ENABLED`, `PAYMENTS_WEBHOOK_SECRET` | Payments | Server |
| `MASTER_ENABLED`, `TOOLS_ENABLED` | Feature flags | All |
| `EMAIL_API_KEY`, `CONTACT_TO` | Email | Server |

Deployment:

1. Connect the repository to a Vercel project. `main` is production. Every pull request gets a preview.
2. Add `vibecoding.hcis.ai` as a domain in the Vercel project. Create the DNS record Vercel shows in Namecheap under Advanced DNS. Do not change the records of `hcis.ai` itself.
3. Create the Supabase project in an EU region. Run migrations from `supabase/migrations`.
4. Plans: Vercel's free plan is for personal or non-commercial use, so move to the paid plan before the site asks for money. Supabase's free plan pauses a project after a week without activity, so move to the paid plan before Master opens to the public.

## 19. Testing and quality gates

| Check | Tool | Runs |
| --- | --- | --- |
| Types and lint | TypeScript, ESLint | Every commit |
| Content schema, chapter and step match, inventory match | `pnpm content:validate`, `pnpm inventory:check` | Every commit |
| Unit tests | Grading, cap logic, entitlement dates, certificate IDs | Every commit |
| Policy tests | Row-level security with two learners and a reviewer | Every migration |
| End-to-end | Unit page in both views, video click-to-load, mastery pass, assignment hand-in, capstone flow | Every pull request |
| Accessibility | Automated checks on every page type, plus a manual keyboard pass per phase | Every pull request |
| Links | All links in content | Nightly |
| Answer leak test | No response of any open or learner route contains an `answer` field of the bank | Every pull request |

## 20. Phases, tasks and acceptance checks

### Phase 0: Foundation

- [ ] 0.1 Repository, tooling, CI, `AGENTS.md`, `PRD.md`, `docs/DECISIONS.md`
- [ ] 0.2 Content schemas and validators. Generate the 27 unit folders as stubs from `inventory.csv`
- [ ] 0.3 Design tokens from `DESIGN.md`, base layout, light and dark themes
- [ ] 0.4 `UnitShell` with the three tabs. Master shows a "coming later" state
- [ ] 0.5 `StepList` and `DeckView` on the same steps
- [ ] 0.6 `VideoEmbed`, `Chapters`, `Transcript`, `CiteBox`
- [ ] 0.7 Port part 1 of the Module 1 prototype into unit 1.1, including its interactives
- [ ] 0.8 Home, Syllabus generated from content, About, Contact, legal placeholders
- [ ] 0.9 Deploy, connect the subdomain

**Gate:** unit 1.1 is live at `vibecoding.hcis.ai` in both views, passes the accessibility checks, and the hours spent on it are written down. That number sets the dates for every later phase.

### Phase 1: Open course for Modules 1 and 2

- [ ] 1.1 Units 1.2 to 1.4 and 2.1 to 2.4 as pages with check questions
- [ ] 1.2 The 10 interactives from the prototype as components, plus a solo AI Zoo card sort
- [ ] 1.3 Module 2 interactives: TACO builder, shot comparison, technique chooser, with saved model outputs
- [ ] 1.4 Episodes linked: YouTube IDs, chapters, captions, transcripts
- [ ] 1.5 Library with search over titles, step headings and transcripts
- [ ] 1.6 Gallery with projects of earlier cohorts. The build fails for an entry without a consent record
- [ ] 1.7 Cite page, `CITATION.cff`, release 1.0, DOI in the cite box
- [ ] 1.8 Forum threads, community page, code of conduct
- [ ] 1.9 Page metadata, sitemap, social preview images

**Gate:** release 1.0 is tagged, public and citable.

### Phase 2: Master for Modules 1 and 2

- [ ] 2.1 Supabase project, schema, policies, policy tests
- [ ] 2.2 Sign-in, profile, `/my`
- [ ] 2.3 Progress for the three pathways
- [ ] 2.4 Mastery checks: import script, start and submit routes, attempt limits, answer leak test
- [ ] 2.5 Assignments for Modules 1 and 2 with uploads
- [ ] 2.6 Model gateway with cap, usage log and pilot entitlements
- [ ] 2.7 Tools: prompt workbench, TACO practice with the 50 scenarios, AI feedback on assignments
- [ ] 2.8 Opt-in surveys with their own consent text
- [ ] 2.9 Data export and account deletion

**Gate:** five pilot learners finish both modules, and no policy or leak test fails.

### Phase 3: Modules 3 and 4, and the sprint

- [ ] 3.1 The 12 units of Modules 3 and 4 with check questions and mastery banks
- [ ] 3.2 Interactives: UX process map, the 9 prompt templates as builders, context window visualizer, mode flow, tool chooser
- [ ] 3.3 One page section and one video per tool, replaceable on its own
- [ ] 3.4 GitHub repository connection and the milestone webhook. Read the Hackathon Portal code first and reuse it where it fits
- [ ] 3.5 Sprint page: milestones, timer that starts with the first tag, result summary
- [ ] 3.6 Assignments for Modules 3 and 4, with the Module 4 build verified through tags

**Gate:** a pilot learner's tagged build shows up as milestones within a minute.

### Phase 4: Module 5 and the capstone

- [ ] 4.1 The 5 units of Module 5 with check questions and mastery banks
- [ ] 4.2 Interactives: agent loop, the research-agent trace as a find-the-failures exercise, verification pattern cards
- [ ] 4.3 Skill lab pages with the Bronze, Silver and Gold tiers and the paper-refs MCP server
- [ ] 4.4 Capstone brief, rubric, submission form, automated pre-check
- [ ] 4.5 Review queue, scoring against the rubric, AI notes that prepare the review and decide nothing
- [ ] 4.6 Gallery entries for new projects

**Gate:** two or three trial capstones are reviewed end to end and the minutes per review are written down. The tax, side-activity and naming questions are settled outside the code.

### Phase 5: Certificate, payments and teaching offer

- [ ] 5.1 Payment provider behind the flag: products, checkout links, webhook, entitlements
- [ ] 5.2 Certificate issue, PDF, verify page, LinkedIn link, revocation
- [ ] 5.3 Certificate page and tools page with prices
- [ ] 5.4 Donations
- [ ] 5.5 Teach page and inquiry form
- [ ] 5.6 Final legal texts in place, supplied by the author
- [ ] 5.7 Paid hosting plans, monitoring, backups

**Gate:** a test purchase unlocks the pass, a test certificate verifies, and a revoked one shows as revoked. The author switches payments on.

## 21. Working agreement for Claude Code (seed for `AGENTS.md`)

- Read `docs/TECHNICAL_PLAN.md`, `DESIGN.md` and the current phase before starting.
- Plan first, then build. One feature per branch. Tests arrive with the feature.
- Keep course text in `content/`. Do not invent course content. When material is missing, leave a visible `TODO(author)` and say so.
- Never commit secrets, student data, mastery answers or consent documents.
- Every schema change is a migration with policies and a policy test.
- The service key is used only in server code.
- Do not switch on `PAYMENTS_ENABLED`. Do not write legal text beyond placeholders.
- Do not publish a gallery entry without a matching consent record.
- Ask before adding a dependency that is not named in this plan, and check its current documentation first.
- Interface copy: American English, plain words, no em dashes, no middle dots as separators.
- Update `content/inventory.csv` in the same commit that finishes a piece of material.
- Tag checkpoints as `phase-N.task-M`. Write commit messages a student could learn from.

## 22. Risks

| Risk | Handling |
| --- | --- |
| Tool facts in Module 4 age within months | One section and one video per tool. A tool fact check is a task in every release |
| Mastery answers leak | Bank only in the database, grading on the server, leak test in CI |
| Token costs run away | One gateway, a cap per term, a rate limit, a monthly cost report |
| One reviewer becomes the bottleneck | Pre-check and AI notes cut review time. The reviewer role allows a second reviewer later |
| Money is taken before the legal questions are settled | Payments behind a flag that only the author switches on |
| Third-party embeds raise privacy questions | Video and forum load only after a click |
| The free database plan pauses | Paid plan before Master opens to the public |
| Two views double the content work | Steps are written once. If deck view costs too much, the flag turns it off |

## 23. Sources checked on 13 December 2026

- Vercel terms, Hobby plan limited to personal or non-commercial use: https://vercel.com/terms
- Vercel Pro plan, $20 monthly platform fee with $20 usage credit: https://vercel.com/docs/plans/pro-plan
- Supabase pricing, free projects pause after 1 week of inactivity, Pro from $25 a month: https://supabase.com/pricing
- YouTube Help, privacy-enhanced mode and start time for embeds: https://support.google.com/youtube/answer/171780?hl=en
- LinkedIn Add to Profile link and its fields: https://addtoprofile.linkedin.com/
- Rey et al. (2019), A meta-analysis of the segmenting effect: https://doi.org/10.1007/s10648-018-9456-4
