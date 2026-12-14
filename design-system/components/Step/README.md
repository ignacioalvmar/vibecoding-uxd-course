# Step

One idea, one heading, at most one figure. A step is written once and shown two ways: as a section of the long Explore scroll, and as a 16:9 deck slide. The content does not change between modes; only the scale and the layout do.

## Rules that make both modes work
- One `h2` heading per step, sentence case, a claim not a topic ("Tokens are not words", not "Tokenization").
- At most about 90 words of prose and one figure (image, interactive or code block). If it does not fit a 16:9 slide at `prose-deck`, split the step.
- Scroll view: heading `h2`, prose in `prose` up to `measure`, figure below the prose, steps separated by a `rule` hairline and `space-7`.
- Deck view: heading `deck-title`, prose `prose-deck`, prose left (5 parts) and figure right (6 parts), padding `space-8`, `marker` tab on the top edge, footer with author and URL.
- The eyebrow is always `UNIT nn / STEP n` in `label`; the counter `04 / 14` sits right.

## Consumer provides
`eyebrow`, `title`, children (prose paragraphs), optional `figure` and `caption`, `index` and `total`, `mode`. In deck mode render it 1280px wide and scale the whole slide to the viewport; never reflow it.
