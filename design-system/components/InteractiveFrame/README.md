# InteractiveFrame

The shared frame for every interactive (neuron, tokenizer, attention, noise to image, prompt builder, agent trace). It says "you can touch this" before anything moves.

## The family
- **Graph paper**: the body is `paper-raised` with a `rule` grid at `space-6`. Reading surfaces never have a grid; only things you can manipulate do.
- **Header**: `label` INTERACTIVE with the hand icon in `touch`, the title in `ui` bold, Reset on the right. Every interactive can be reset.
- **Edge**: 1px `rule-strong` all round, a `touch` corner mark bottom right.
- **Controls** live in a bar under the body: Slider, Toggle, Button. One visual language, `touch` for everything that moves.
- **Caption** in `caption` below the frame: one sentence telling the learner what to try.
- **Feedback states** inside an interactive use the status tokens and StatusBadge, never ad hoc colours.

## Rules
- Readouts in mono. Values change instantly; no easing on data.
- Respect reduced motion: animations become discrete steps.
- Everything works with the keyboard and has a text equivalent of what changed (an `aria-live` readout).

## Consumer provides
`title`, `onReset` (or `false`), `controls`, `caption`, and the visual as children.
