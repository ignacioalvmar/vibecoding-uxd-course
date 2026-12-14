# Slider

The main control of the interactives. A label above left, a mono readout above right, a track filled in `touch` up to a round thumb that casts `shadow-lift` (the only shadow in the system, because it is the only thing you grab).

- Always show the current value with its unit. Format to the precision that matters (temperature 0.7, not 0.7000).
- Native range input: arrow keys, Page Up and Down, Home and End all work.
- Consumer provides `label`, `value`, `onChange`, `min`, `max`, `step`, optional `unit` and `format`.
