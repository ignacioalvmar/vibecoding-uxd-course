Vibecoding for UX Designers is an open course by Prof. Dr. Ignacio Alvarez at the Human-Centered Intelligent Systems Lab (HCIS), Technische Hochschule Ingolstadt, published at vibecoding.hcis.ai. This system is its look: a designer's lab notebook, not an AI product. Think of a well-made university press book crossed with a good developer tool. Crafted, clear, curious, tactile, honest, open. Never futuristic, glowing, magical, corporate or startup.

## Content fundamentals

- **Voice.** Hands-on, evidence-based, quietly confident. Playful in the interactives, serious in the content. Address the learner as "you"; the author speaks as "I" in video and as plain statements in text.
- **Headings are claims.** Write "Tokens are not words", not "Tokenization". Sentence case everywhere, including buttons and tabs.
- **Punctuation.** No em dashes and no middle dots or interpuncts in interface copy. Separate labels with a slash (`UNIT 03 / STEP 4`), metadata with commas (`18 min, 6 chapters`). No exclamation marks. No emoji.
- **Author.** Every unit shows "Prof. Dr. Ignacio Alvarez" as author: on the unit header, the deck footer, the cite box and the certificate.
- **Who is speaking.** Authored text is plain prose. Anything a model wrote goes in `ModelOutput`, with the prompt above it and a note saying whether it was edited. Never present model text as the author's.
- **Real examples.** Use the course's own material: the neuron, "unbelievable" as three tokens, supervised vs unsupervised vs reinforcement learning, the agent trace. No filler stats, no stock "AI" imagery.

## Visual foundations

### Colour

- Ground is `paper`; steps, cards and panels sit on `paper-raised`; code and inputs sink into `paper-sunk`. Body text is `ink`, metadata `ink-muted`.
- `marker` is the THI yellow used as a highlighter: author emphasis (`Mark`) and the index tab that shows where you are (active pathway tab, deck slide, unit number, certificate). It never fills a button and never means status. Text on it is `on-marker`.
- `touch` means "you can touch this": links, the primary button, slider thumbs and fills, toggles, the interactive tag. Hover and selection use `touch-soft`. Text on a `touch` fill is `on-touch`.
- `machine` and `machine-ground` mark model output only.
- `seal` is the single accent for paid elements (certificate, tools pass, donation). It appears only in `PaidOffer`, the seal button and the certificate seal.
- Status colours are a closed set with fixed meanings: `ok` (correct, passed), `error` (incorrect), `review` (in review), `revoked` (revoked), each with a `*-soft` ground. They never decorate. Each always comes with an icon and a word; `ok` leans blue so correct and incorrect never rely on a red and green told apart by hue.
- Light and dark themes ship together. Dark is a graphite night page, not neon on black: same roles, lifted values. Every text pair here holds 4.5:1 in both themes; `rule-strong` and `focus` hold 3:1 on every surface.
- Avoid: purple or blue-violet gradients, sparkles, glassmorphism, glow, beige paper with orange accents.

### Type

- Three families, all from Google Fonts: **Schibsted Grotesk** (`sans`) for headings and interface, **Literata** (`serif`) for reading, **Spline Sans Mono** (`mono`) for code, prompts, model output and labels. Load them as `components/bundle.css` does.
- Typography does most of the work. Set step prose in `prose` (18/30) to a max of `measure` (40rem). Headings `h1`, `h2`, `h3`; unit openers in `display`.
- Labels are `label`: mono, uppercase, tracked, `ink-muted`. They are the notebook's margin notes: `UNIT 03 / STEP 4`, `INTERACTIVE`, `MODEL OUTPUT`, `PROMPT`.
- Inline code is `.vc-code-inline`; inline prompt fragments are `.vc-prompt-inline` (mono in curly quotes with a `touch` underline).

### Space, edges, depth

- Spacing runs on a 4px base: `space-1` to `space-9`. Step padding `space-7`, deck padding `space-8`, block padding `space-4`.
- Borders, not shadows. Every rule is a `hairline` in `rule` (decorative) or `rule-strong` (an edge that must be seen). The only shadow is `shadow-lift`, on things you grab.
- Corners are nearly square: `radius-0` for paper (steps, frames, certificate), `radius-sm` for controls and blocks, `radius-pill` only for thumbs, toggles and badges.
- The page grid shows through as hairline column rules, taken from the THI slide grid.

### Motion and accessibility

- Target WCAG 2.2 AA. Visible focus everywhere: a 2px solid `focus` ring with 2px offset. Full keyboard use, including tabs (arrow keys), sliders and check options.
- Motion is short (120ms) and only for state changes. Under `prefers-reduced-motion` all transitions and animations stop; interactives step instead of animate.
- Videos have captions and a transcript on the Watch tab.

## The six questions

1. **A step, and the same step as a slide.** One `h2` claim, about 90 words, one figure. Scroll view stacks prose then figure on `paper-raised`, steps divided by a hairline. Deck view keeps the same content at 1280 x 720, scaled to fit: `deck-title`, `prose-deck`, prose left and figure right, a `marker` tab on top and an author footer. If it does not fit a slide, split the step. See `Step`.
2. **Watch, Explore, Master.** `PathwayTabs`: three equal tabs under a unit title that never changes. Only the active tab lifts onto paper with a `marker` index tab. Each has its own icon and a plain meta line. Same idea, three ways in.
3. **"You can touch this."** `InteractiveFrame`: graph-paper body (the only grid in the system), a `rule-strong` edge with a `touch` corner mark, an INTERACTIVE tag with a hand, Reset, a control bar of `Slider`, `Toggle` and `Button`, and a caption telling you what to try. All 30+ interactives use it.
4. **Code, prompts, outputs in running text.** Code sinks (`paper-sunk`); prompts sit on paper like the learner's own writing, with fill-in slots on `marker`; model output is a dashed printout. See `CodeBlock` and `ModelOutput`.
5. **AI-generated content.** Always in `ModelOutput`: mono on `machine-ground` with a dot pattern, dashed `machine` border, MODEL OUTPUT label with model and run date, an honest note. Authored text never looks like this, and model text never gets `Mark`.
6. **The certificate next to the site.** It is the website printed: same paper, hairline grid, `marker` tab, type and author line, plus the `seal`. Mono ID and verify URL at the foot. See `Certificate`.

## Iconography

- A small original line set in `Icon`: 24px grid, 1.75 stroke, round caps, `currentColor`. Each icon has one job (pathways, interactive, model output, statuses, paid offers). No emoji, no robots, brains or sparkles for AI.
- No logo has been supplied yet. Set the course name in `sans` at weight 650 and leave the THI and HCIS marks to their official files once they are added under `assets/Logos`.

## Building with it

- Components live in `components/bundle.js` as `window.VCUX` and need React 18 on the page. Styles are in `components/bundle.css`, which expects the tokens from `tokens.css`.
- Paid offers go after free content, at most one per page, never between a step and its interactive.
