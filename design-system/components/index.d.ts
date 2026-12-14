import type * as React from 'react';

export type IconName = 'play' | 'scroll' | 'deck' | 'check' | 'cross' | 'clock' | 'revoked' | 'master' | 'seal' | 'copy' | 'reset' | 'arrow' | 'hand' | 'terminal' | 'quote' | 'heart' | 'key';
export interface IconProps { name: IconName; size?: number; title?: string; strokeWidth?: number; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'quiet' | 'seal'; size?: 'md' | 'sm'; icon?: IconName; iconAfter?: IconName }
export declare function Button(props: ButtonProps): React.ReactElement;

export type Pathway = 'watch' | 'explore' | 'master';
export interface PathwayTabsProps { active?: Pathway; defaultActive?: Pathway; onChange?: (p: Pathway) => void; meta?: Partial<Record<Pathway, string>>; label?: string }
export declare function PathwayTabs(props: PathwayTabsProps): React.ReactElement;

export interface StepProps { mode?: 'scroll' | 'deck'; eyebrow: string; title: string; index?: number; total?: number; figure?: React.ReactNode; caption?: string; author?: string; id?: string; children?: React.ReactNode; style?: React.CSSProperties; className?: string }
export declare function Step(props: StepProps): React.ReactElement;

export interface MarkProps { children?: React.ReactNode }
export declare function Mark(props: MarkProps): React.ReactElement;

export interface CodeBlockProps { kind?: 'code' | 'prompt'; lang?: string; label?: string; text?: string; children?: React.ReactNode }
export declare function CodeBlock(props: CodeBlockProps): React.ReactElement;

export interface ModelOutputProps { model: string; date?: string; note?: string; children?: React.ReactNode }
export declare function ModelOutput(props: ModelOutputProps): React.ReactElement;

export interface InteractiveFrameProps { title: string; onReset?: (() => void) | false; controls?: React.ReactNode; caption?: string; bodyStyle?: React.CSSProperties; children?: React.ReactNode }
export declare function InteractiveFrame(props: InteractiveFrameProps): React.ReactElement;

export interface SliderProps { label: string; value: number; onChange?: (v: number) => void; min?: number; max?: number; step?: number; unit?: string; format?: (v: number) => string }
export declare function Slider(props: SliderProps): React.ReactElement;

export interface ToggleProps { label: string; checked: boolean; onChange?: (v: boolean) => void }
export declare function Toggle(props: ToggleProps): React.ReactElement;

export interface StatusBadgeProps { status: 'correct' | 'incorrect' | 'passed' | 'review' | 'revoked'; children?: React.ReactNode }
export declare function StatusBadge(props: StatusBadgeProps): React.ReactElement;

export interface CheckOption { id: string; text: string; correct?: boolean; feedback: string }
export interface CheckQuestionProps { question: string; options: CheckOption[]; eyebrow?: string }
export declare function CheckQuestion(props: CheckQuestionProps): React.ReactElement;

export interface UnitCardProps { number: number; module: string; title: string; summary: string; watch: string; explore: string; master: string; progress?: number; href?: string }
export declare function UnitCard(props: UnitCardProps): React.ReactElement;

export interface PaidOfferProps { kind: 'certificate' | 'pass' | 'donate'; title: string; price?: string; action?: string; children?: React.ReactNode }
export declare function PaidOffer(props: PaidOfferProps): React.ReactElement;

export interface CiteBoxProps { formats: Record<string, string> }
export declare function CiteBox(props: CiteBoxProps): React.ReactElement;

export interface CertificateProps { name: string; date: string; id: string; scope?: string }
export declare function Certificate(props: CertificateProps): React.ReactElement;

declare global { interface Window { VCUX: { Icon: typeof Icon; Button: typeof Button; PathwayTabs: typeof PathwayTabs; Step: typeof Step; Mark: typeof Mark; CodeBlock: typeof CodeBlock; ModelOutput: typeof ModelOutput; InteractiveFrame: typeof InteractiveFrame; Slider: typeof Slider; Toggle: typeof Toggle; StatusBadge: typeof StatusBadge; CheckQuestion: typeof CheckQuestion; UnitCard: typeof UnitCard; PaidOffer: typeof PaidOffer; CiteBox: typeof CiteBox; Certificate: typeof Certificate } } }
