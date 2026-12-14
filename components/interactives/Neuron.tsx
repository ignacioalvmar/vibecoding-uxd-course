"use client";
import { useState } from "react";
import { InteractiveFrame, Slider, Toggle } from "@/components/vc";

const START = { x: 0.6, w: 0.8, b: -0.2, relu: true };

export function Neuron() {
  const [s, setS] = useState(START);
  const z = s.x * s.w + s.b;
  const out = s.relu ? Math.max(0, z) : Math.tanh(z);
  const f2 = (v: number) => v.toFixed(2);
  return (
    <InteractiveFrame
      title="One neuron"
      onReset={() => setS(START)}
      caption="Move the weight and watch the output. A neuron is a weighted sum passed through a function."
      controls={<>
        <Slider label="Input x" value={s.x} min={0} max={1} onChange={(x) => setS({ ...s, x })} format={f2} />
        <Slider label="Weight w" value={s.w} min={-1} max={1} onChange={(w) => setS({ ...s, w })} format={f2} />
        <Slider label="Bias" value={s.b} min={-1} max={1} onChange={(b) => setS({ ...s, b })} format={f2} />
        <Toggle label={s.relu ? "ReLU" : "tanh"} checked={s.relu} onChange={(relu) => setS({ ...s, relu })} />
      </>}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontFamily: "var(--font-mono)", fontSize: 15, minHeight: 96, flexWrap: "wrap" }}>
        <span style={{ background: "var(--paper-raised)", border: "1px solid var(--rule-strong)", padding: "6px 10px" }}>x = {f2(s.x)}</span>
        <span style={{ color: "var(--ink-muted)" }}>× {f2(s.w)} + {f2(s.b)}</span>
        <span style={{ width: 64, height: 64, borderRadius: 999, border: "2px solid var(--ink)", display: "grid", placeItems: "center", background: "var(--paper-raised)", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22 }}>f</span>
        <span aria-live="polite" style={{ fontSize: 32, fontWeight: 500 }}>{out.toFixed(3)}</span>
      </div>
    </InteractiveFrame>
  );
}
