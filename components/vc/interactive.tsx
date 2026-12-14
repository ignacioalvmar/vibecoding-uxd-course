"use client";
// Client components (state, events). Class names and props match design-system/components/index.d.ts.
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode, type CSSProperties } from "react";
import { Icon } from "./Icon";
import { Button, StatusBadge, Step, type StepProps } from "./static";

export type Pathway = "watch" | "explore" | "master";
const WAYS = [
  { id: "watch", name: "Watch", icon: "play" },
  { id: "explore", name: "Explore", icon: "scroll" },
  { id: "master", name: "Master", icon: "master" },
] as const;

export function PathwayTabs({ active, defaultActive = "explore", onChange, meta = {}, label = "Ways into this unit", panels }: {
  active?: Pathway; defaultActive?: Pathway; onChange?: (p: Pathway) => void; meta?: Partial<Record<Pathway, string>>; label?: string;
  panels?: Partial<Record<Pathway, ReactNode>>;
}) {
  const [own, setOwn] = useState<Pathway>(defaultActive);
  const current = active ?? own;
  const base = useId();
  const set = (p: Pathway) => { setOwn(p); onChange?.(p); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : e.key === "Home" ? 0 : e.key === "End" ? 2 : -1;
    if (n < 0) return;
    e.preventDefault();
    set(WAYS[n].id);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <>
      <div className="vc-tabs" role="tablist" aria-label={label}>
        {WAYS.map((w, i) => {
          const on = current === w.id;
          return (
            <button key={w.id} id={`${base}-${w.id}`} role="tab" aria-selected={on} aria-controls={panels ? `${base}-${w.id}-p` : undefined} tabIndex={on ? 0 : -1} className="vc-tab" onClick={() => set(w.id)} onKeyDown={(e) => onKey(e, i)}>
              <span className="vc-tab-icon"><Icon name={w.icon} /></span>
              <span className="vc-tab-name">{w.name}</span>
              <span className="vc-tab-meta">{meta[w.id] ?? ""}</span>
            </button>
          );
        })}
      </div>
      {panels && WAYS.map((w) => (
        <div key={w.id} role="tabpanel" id={`${base}-${w.id}-p`} aria-labelledby={`${base}-${w.id}`} hidden={current !== w.id}>
          {panels[w.id]}
        </div>
      ))}
    </>
  );
}

export function CodeBlock({ kind = "code", lang, label, text, children }: { kind?: "code" | "prompt"; lang?: string; label?: string; text?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const prompt = kind === "prompt";
  const copy = async () => {
    try { await navigator.clipboard.writeText(text ?? (typeof children === "string" ? children : "")); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className={["vc-code", prompt && "vc-code-prompt"].filter(Boolean).join(" ")}>
      <div className="vc-code-head">
        <span className="vc-label">{prompt ? `Prompt${label ? ` / ${label}` : ""}` : lang ?? "Code"}</span>
        <Button variant="quiet" size="sm" icon={copied ? "check" : "copy"} onClick={copy} aria-label="Copy">{copied ? "Copied" : "Copy"}</Button>
      </div>
      <pre><code>{children}</code></pre>
    </div>
  );
}

export function InteractiveFrame({ title, onReset, controls, caption, bodyStyle, children }: { title: string; onReset?: (() => void) | false; controls?: ReactNode; caption?: string; bodyStyle?: CSSProperties; children?: ReactNode }) {
  return (
    <figure style={{ margin: 0 }}>
      <div className="vc-ix" role="group" aria-label={`Interactive: ${title}`}>
        <div className="vc-ix-head">
          <span className="vc-ix-title">
            <span className="vc-ix-tag vc-label" style={{ color: "var(--touch)" }}><Icon name="hand" />Interactive</span>
            <b>{title}</b>
          </span>
          {onReset !== false && <Button variant="quiet" size="sm" icon="reset" onClick={onReset || undefined}>Reset</Button>}
        </div>
        <div className="vc-ix-body" style={bodyStyle}>{children}</div>
        {controls && <div className="vc-ix-controls">{controls}</div>}
      </div>
      {caption && <figcaption className="vc-ix-caption">{caption}</figcaption>}
    </figure>
  );
}

export function Slider({ label, value, onChange, min = 0, max = 1, step = 0.01, unit = "", format }: { label: string; value: number; onChange?: (v: number) => void; min?: number; max?: number; step?: number; unit?: string; format?: (v: number) => string }) {
  const id = useId();
  const shown = (format ? format(value) : String(value)) + unit;
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="vc-slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{shown}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={shown}
        style={{ ["--p" as string]: `${pct}%` } as CSSProperties}
        onChange={(e) => onChange?.(parseFloat(e.target.value))} />
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange?: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="vc-toggle" onClick={() => onChange?.(!checked)}>
      <span className="vc-toggle-track" />
      {label}
    </button>
  );
}

export type CheckOption = { id: string; text: string; correct?: boolean; feedback: string };
export function CheckQuestion({ question, options, eyebrow = "Quick check" }: { question: string; options: CheckOption[]; eyebrow?: string }) {
  const [pick, setPick] = useState<string | null>(null);
  const chosen = options.find((o) => o.id === pick);
  return (
    <div className="vc-check">
      <fieldset>
        <legend><span className="vc-label" style={{ display: "block", marginBottom: 8 }}>{eyebrow}</span>{question}</legend>
        {options.map((o, i) => (
          <button key={o.id} type="button" className="vc-opt" aria-pressed={pick === o.id}
            data-state={pick === o.id ? (o.correct ? "correct" : "incorrect") : undefined}
            onClick={() => setPick(o.id)}>
            <span className="vc-opt-key">{String.fromCharCode(65 + i)}</span>
            <span>{o.text}</span>
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">
        {chosen && (
          <div className="vc-feedback">
            <StatusBadge status={chosen.correct ? "correct" : "incorrect"} />
            <span>{chosen.feedback}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function CiteBox({ formats }: { formats: Record<string, string> }) {
  const keys = Object.keys(formats);
  const [f, setF] = useState(keys[0]);
  return (
    <div className="vc-cite">
      <div className="vc-cite-head">
        <span className="vc-label"><Icon name="quote" /> Cite this unit</span>
        <span className="vc-cite-fmt" role="group" aria-label="Citation format">
          {keys.map((k) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{k}</button>)}
          <Button variant="quiet" size="sm" icon="copy" onClick={() => navigator.clipboard?.writeText(formats[f])}>Copy</Button>
        </span>
      </div>
      <p className="vc-cite-text" style={f === "bibtex" ? { fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: "20px", whiteSpace: "pre-wrap" } : undefined}>{formats[f]}</p>
    </div>
  );
}

/** Light and dark. Stores the choice; the inline script in app/layout.tsx applies it before paint. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => { setTheme((document.documentElement.dataset.theme as "light" | "dark") || "light"); }, []);
  const next = theme === "dark" ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("vc-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <Button variant="quiet" size="sm" icon={theme === "dark" ? "sun" : "moon"} onClick={apply} aria-label={`Switch to ${next} theme`}>
      {theme === "dark" ? "Light" : "Dark"}
    </Button>
  );
}

/** Scroll or deck view for the Explore pathway. Deck renders each step at 1280 x 720 and scales it to fit. */
export function ExploreView({ steps }: { steps: (Omit<StepProps, "mode"> & { key: string })[] }) {
  const [mode, setMode] = useState<"scroll" | "deck">("scroll");
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    if (mode !== "deck") return;
    const fit = () => setScale(Math.min((window.innerWidth - 48) / 1280, (window.innerHeight - 160) / 720, 1));
    fit();
    window.addEventListener("resize", fit);
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") setI((v) => Math.min(v + 1, steps.length - 1));
      if (e.key === "ArrowLeft" || e.key === "PageUp") setI((v) => Math.max(v - 1, 0));
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("resize", fit); window.removeEventListener("keydown", key); };
  }, [mode, steps.length]);
  return (
    <div>
      <div className="vc-row" style={{ justifyContent: "flex-end", padding: "var(--space-3) 0" }}>
        <Toggle label="Deck view" checked={mode === "deck"} onChange={(v) => setMode(v ? "deck" : "scroll")} />
      </div>
      {mode === "scroll" ? (
        <div>{steps.map(({ key, ...s }) => <Step key={key} {...s} mode="scroll" />)}</div>
      ) : (
        <div>
          <div style={{ width: 1280 * scale, height: 720 * scale, overflow: "hidden", margin: "0 auto" }}>
            <div style={{ width: 1280, transform: `scale(${scale})`, transformOrigin: "0 0" }}>{(() => { const { key, ...s } = steps[i]; return <Step key={key} {...s} mode="deck" />; })()}</div>
          </div>
          <div className="vc-row" style={{ justifyContent: "center", marginTop: "var(--space-4)" }}>
            <Button size="sm" onClick={() => setI(Math.max(i - 1, 0))} disabled={i === 0}>Previous</Button>
            <span className="vc-label">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
            <Button size="sm" variant="primary" iconAfter="arrow" onClick={() => setI(Math.min(i + 1, steps.length - 1))} disabled={i === steps.length - 1}>Next step</Button>
          </div>
        </div>
      )}
    </div>
  );
}
