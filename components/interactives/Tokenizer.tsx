"use client";
import { useState } from "react";
import { InteractiveFrame } from "@/components/vc";

// Toy tokenizer for teaching: greedy longest match against a tiny vocabulary.
const VOCAB = ["un", "believ", "able", "token", "iz", "ation", "the", "model", "read", "s", "ing", "straw", "berry", "design", "er", " "];
function tokenize(text: string) {
  const out: string[] = [];
  let i = 0;
  while (i < text.length) {
    const hit = VOCAB.filter((v) => text.startsWith(v, i)).sort((a, b) => b.length - a.length)[0];
    const piece = hit ?? text[i];
    out.push(piece);
    i += piece.length;
  }
  return out.filter((t) => t !== " ");
}

export function Tokenizer() {
  const [text, setText] = useState("unbelievable");
  const tokens = tokenize(text.toLowerCase());
  return (
    <InteractiveFrame title="Tokenizer" onReset={() => setText("unbelievable")} caption="Type a word and watch where the model cuts it.">
      <label className="vc-label" htmlFor="tok-in" style={{ display: "block", marginBottom: 8 }}>Your text</label>
      <input id="tok-in" value={text} onChange={(e) => setText(e.target.value)}
        style={{ font: "400 15px/24px var(--font-mono)", padding: "6px 10px", border: "1px solid var(--rule-strong)", borderRadius: 2, background: "var(--paper-raised)", color: "var(--ink)", width: "min(100%, 320px)" }} />
      <div className="vc-row" style={{ marginTop: 16, fontFamily: "var(--font-mono)", fontSize: 15 }} aria-live="polite">
        {tokens.map((t, i) => (
          <span key={i} style={{ background: "var(--paper-raised)", border: "1px solid var(--rule-strong)", padding: "4px 10px", borderRadius: 2 }}>{t}</span>
        ))}
        <span className="vc-meta">{tokens.length} tokens</span>
      </div>
    </InteractiveFrame>
  );
}
