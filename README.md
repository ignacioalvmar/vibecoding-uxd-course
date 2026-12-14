# Vibecoding for UX Designers: website

The course site for vibecoding.hcis.ai, built with Next.js and deployed on Vercel. Its look comes from the course design system in `design-system/`.

## Start

```bash
npm install
npm run dev      # http://localhost:3000
```

Sample pages: `/` (syllabus), `/units/03` (a unit with Watch, Explore with scroll and deck view, Master), `/verify/<id>` (certificate check).

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New, Project, and import the repository. Vercel detects Next.js; keep the default settings.
3. Add the domain `vibecoding.hcis.ai` under Project Settings, Domains, and set the DNS record Vercel shows you.

Every push to `main` deploys to production; every pull request gets its own preview URL.

## Layout

| Path | What |
| --- | --- |
| `design-system/` | The design system export: README (brand book), `tokens.json`, `tokens.css`, `components/bundle.css`, component guidelines. Do not edit by hand. |
| `components/vc/` | The design system components as React (TSX). Same names, props and classes as `design-system/components/index.d.ts`. |
| `components/interactives/` | Course interactives (Neuron, Tokenizer). Each uses `InteractiveFrame`. |
| `app/` | Pages. `layout.tsx` loads the tokens and styles and sets the theme. |
| `content/units.ts` | Sample syllabus data. |
| `AGENTS.md` | Rules for AI coding agents. `CLAUDE.md` and `.cursor/rules/` point to it. |

## Updating the design system

When the design system changes in Claude:

1. Download its files from the artifact page.
2. Run `npm run ds:update -- ~/Downloads/<export>.zip` (a zip or an unpacked folder both work).
3. Check the diff, run `npm run dev`, and commit. If a component's props changed, update its file in `components/vc/` to match `design-system/components/index.d.ts`.

Tokens and styles update automatically, because the site reads them straight from `design-system/`.
