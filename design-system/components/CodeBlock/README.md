# CodeBlock

Code and prompts appear constantly, so they share one block with two kinds.

- **Code** (`kind="code"`): `paper-sunk` well, `rule` hairline, the language as a `label`, mono `code`. It is material to read and copy.
- **Prompt** (`kind="prompt"`): `paper-raised` with a `rule-strong` edge, labelled PROMPT. A prompt is something the learner writes and sends, so it sits on the same paper as their own work. Variables to fill in are slots: `.vc-slot` on `marker`.
- Inline in prose: code is `.vc-code-inline`; a prompt fragment is `.vc-prompt-inline` (mono, curly quotes, a `touch` underline).
- Every block has Copy. No syntax colour beyond ink and muted; the course teaches reading code, not colour-coding.

## Consumer provides
`kind`, `lang` or `label`, children as text (slots as spans), optional `text` for the clipboard.
