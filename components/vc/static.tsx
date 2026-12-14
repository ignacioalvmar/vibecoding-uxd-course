// Server-safe components (no state). Class names and props match design-system/components/index.d.ts.
import type { ButtonHTMLAttributes, ReactNode, CSSProperties } from "react";
import { Icon, type IconName } from "./Icon";

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");
const pad2 = (n: number) => String(n).padStart(2, "0");

export const AUTHOR = "Prof. Dr. Ignacio Alvarez";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet" | "seal";
  size?: "md" | "sm";
  icon?: IconName;
  iconAfter?: IconName;
};
export function Button({ variant = "secondary", size, icon, iconAfter, className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" {...rest} className={cx("vc-btn", `vc-btn-${variant}`, size === "sm" && "vc-btn-sm", className)}>
      {icon && <Icon name={icon} />}
      {children}
      {iconAfter && <Icon name={iconAfter} />}
    </button>
  );
}

export function Mark({ children }: { children?: ReactNode }) {
  return <mark className="vc-mark">{children}</mark>;
}

export function InlineCode({ children }: { children?: ReactNode }) {
  return <code className="vc-code-inline">{children}</code>;
}

export function InlinePrompt({ children }: { children?: ReactNode }) {
  return <span className="vc-prompt-inline">{children}</span>;
}

export function Slot({ children }: { children?: ReactNode }) {
  return <span className="vc-slot">{children}</span>;
}

export type StepProps = {
  mode?: "scroll" | "deck";
  eyebrow: string;
  title: string;
  index?: number;
  total?: number;
  figure?: ReactNode;
  caption?: string;
  author?: string;
  id?: string;
  children?: ReactNode;
  style?: CSSProperties;
  className?: string;
};
export function Step({ mode = "scroll", eyebrow, title, index, total, figure, caption, author = AUTHOR, id, children, style, className }: StepProps) {
  const deck = mode === "deck";
  return (
    <section className={cx("vc-step", deck && "vc-step-deck", className)} aria-labelledby={id ? `${id}-t` : undefined} style={style} id={id}>
      <div className="vc-step-head">
        <span className="vc-label">{eyebrow}</span>
        {index != null && total != null && <span className="vc-label">{pad2(index)} / {pad2(total)}</span>}
      </div>
      <h2 className="vc-step-title" id={id ? `${id}-t` : undefined}>{title}</h2>
      <div className="vc-step-body">
        <div className="vc-prose">{children}</div>
        {figure && (
          <figure className="vc-step-figure">
            {figure}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        )}
      </div>
      {deck && (
        <div className="vc-step-foot">
          <span className="vc-meta">{author}</span>
          <span className="vc-label">vibecoding.hcis.ai</span>
        </div>
      )}
    </section>
  );
}

export function ModelOutput({ model, date, note, children }: { model: string; date?: string; note?: string; children?: ReactNode }) {
  return (
    <figure className="vc-mo" style={{ margin: 0 }} aria-label={`Model output from ${model}`}>
      <div className="vc-mo-head">
        <span className="vc-mo-tag vc-label" style={{ color: "var(--machine)" }}><Icon name="terminal" />Model output</span>
        <span className="vc-mo-model">{[model, date].filter(Boolean).join(", ")}</span>
      </div>
      <div className="vc-mo-body">{children}</div>
      {note && <figcaption className="vc-mo-note">{note}</figcaption>}
    </figure>
  );
}

const STATUS = {
  correct: { icon: "check", word: "Correct" },
  incorrect: { icon: "cross", word: "Not quite" },
  passed: { icon: "check", word: "Passed" },
  review: { icon: "clock", word: "In review" },
  revoked: { icon: "revoked", word: "Revoked" },
} as const;
export type Status = keyof typeof STATUS;
export function StatusBadge({ status, children }: { status: Status; children?: ReactNode }) {
  const s = STATUS[status];
  return (
    <span className={`vc-badge vc-badge-${status}`}>
      <Icon name={s.icon} strokeWidth={2.25} />
      <span>{children ?? s.word}</span>
    </span>
  );
}

export type UnitCardProps = { number: number; module: string; title: string; summary: string; watch: string; explore: string; master: string; progress?: number; href: string };
export function UnitCard({ number, module, title, summary, watch, explore, master, progress, href }: UnitCardProps) {
  return (
    <a className="vc-unit" href={href}>
      <span className="vc-unit-num">{pad2(number)}</span>
      <span>
        <span className="vc-label" style={{ display: "block", marginBottom: 4 }}>{module}</span>
        <h3>{title}</h3>
        <p>{summary}</p>
        <span className="vc-unit-ways vc-meta">
          <span><Icon name="play" />{watch}</span>
          <span><Icon name="scroll" />{explore}</span>
          <span><Icon name="master" />{master}</span>
        </span>
        {progress != null && (
          <span className="vc-progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress" style={{ display: "block" }}>
            <i style={{ width: `${progress * 100}%` }} />
          </span>
        )}
      </span>
    </a>
  );
}

const OFFER: Record<"certificate" | "pass" | "donate", IconName> = { certificate: "seal", pass: "key", donate: "heart" };
export function PaidOffer({ kind, title, price, action = "Learn more", href, children }: { kind: "certificate" | "pass" | "donate"; title: string; price?: string; action?: string; href?: string; children?: ReactNode }) {
  return (
    <aside className="vc-offer" aria-label={title}>
      <span className="vc-offer-icon"><Icon name={OFFER[kind]} /></span>
      <span><b>{title}</b><p>{children}</p></span>
      <span style={{ display: "grid", justifyItems: "end", gap: 4 }}>
        {price && <span className="vc-offer-price">{price}</span>}
        {href ? <a className="vc-btn vc-btn-seal vc-btn-sm" href={href}>{action}</a> : <Button variant="seal" size="sm">{action}</Button>}
      </span>
    </aside>
  );
}

export function Certificate({ name, date, id, scope = "all units, mastery checks and the capstone project" }: { name: string; date: string; id: string; scope?: string }) {
  return (
    <div className="vc-cert" role="img" aria-label={`Certificate for ${name}`}>
      <div className="vc-cert-grid" />
      <span className="vc-label">Certificate of completion / HCIS Lab, Technische Hochschule Ingolstadt</span>
      <p style={{ margin: "48px 0 0", font: "italic 16px/22px var(--font-serif)", color: "var(--ink-muted)" }}>This certifies that</p>
      <p className="vc-cert-name">{name}</p>
      <p className="vc-cert-course">completed <b style={{ fontWeight: 600 }}>Vibecoding for UX Designers</b>, {scope}.</p>
      <div className="vc-cert-foot">
        <div><div className="vc-cert-sign">{AUTHOR}</div><div className="vc-meta">Course author, HCIS Lab</div></div>
        <div><div className="vc-cert-id">Issued {date}</div><div className="vc-cert-id">ID {id}</div><div className="vc-cert-id">Verify at vibecoding.hcis.ai/verify</div></div>
        <div className="vc-seal"><span><Icon name="seal" size={22} /><br />Signed<br />Ed25519</span></div>
      </div>
    </div>
  );
}
