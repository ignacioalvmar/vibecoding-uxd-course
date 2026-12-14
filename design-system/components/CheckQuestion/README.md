# CheckQuestion

A short check inside Explore with instant feedback. One question, three or four options, feedback that teaches rather than grades.

- Options are lettered A, B, C in mono and set in `prose-sm`.
- On choice the option takes its status ground (`ok-soft` or `error-soft`) and a StatusBadge with icon and word appears with one or two sentences of feedback. Status is never colour alone.
- Wrong answers are allowed to be retried. No score, no timer.
- Longer mastery checks in Master reuse the same option and feedback styles.

## Consumer provides
`question`, `options` with `id`, `text`, `feedback`, and `correct` on the right one.
