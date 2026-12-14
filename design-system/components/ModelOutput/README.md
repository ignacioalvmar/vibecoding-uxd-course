# ModelOutput

How the course marks text that a model produced. Authored text is plain prose on paper; model text is always inside this block, so a learner never has to guess who is speaking.

- Mono `code` on `machine-ground` with a fine dot pattern (a printout, not a page), a dashed `machine` border (provisional, not verified), and the label MODEL OUTPUT with the model name and run date.
- Always pair it with the prompt that produced it, directly above.
- A note in `caption` says whether the sample was edited and what to look for. Never fix a model's mistakes silently.
- No sparkles, no gradients, no glow. The marking is honest and plain.

## Consumer provides
`model`, optional `date`, `note`, and the text as children (keep line breaks).
