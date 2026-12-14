import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AUTHOR, CheckQuestion, CiteBox, CodeBlock, ExploreView, InlineCode, Mark, ModelOutput, PathwayTabs, StatusBadge } from "@/components/vc";
import { Neuron } from "@/components/interactives/Neuron";
import { Tokenizer } from "@/components/interactives/Tokenizer";
import { units } from "@/content/units";

export function generateStaticParams() {
  return units.map((u) => ({ unit: String(u.number).padStart(2, "0") }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const u = units.find((x) => String(x.number).padStart(2, "0") === unit);
  return { title: u ? `Unit ${unit}: ${u.title}` : "Unit" };
}

export default async function UnitPage({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const u = units.find((x) => String(x.number).padStart(2, "0") === unit);
  if (!u) notFound();
  const eyebrow = (n: number) => `Unit ${unit} / Step ${n}`;

  return (
    <>
      <span className="vc-label">{u.module}</span>
      <h1 className="h1" style={{ marginTop: 8 }}>{u.title}</h1>
      <p className="vc-meta" style={{ marginBottom: 24 }}>by {AUTHOR}</p>

      <PathwayTabs
        meta={{ watch: `${u.watch}, 6 chapters`, explore: u.explore, master: u.master }}
        panels={{
          watch: (
            <div style={{ padding: "var(--space-5) 0" }}>
              <div style={{ aspectRatio: "16 / 9", background: "var(--paper-sunk)", border: "1px solid var(--rule)", display: "grid", placeItems: "center" }}>
                <span className="vc-label">YouTube episode with captions goes here</span>
              </div>
              <p className="vc-prose" style={{ marginTop: 16 }}>Chapters and transcript go below the video.</p>
            </div>
          ),
          explore: (
            <ExploreView
              steps={[
                { key: "s1", eyebrow: eyebrow(1), index: 1, total: 3, title: "Tokens are not words", figure: <Tokenizer />, children: (<>
                    <p>A model never sees letters. It sees <Mark>tokens</Mark>, chunks that a tokenizer cut from the text before training began.</p>
                    <p>Common words stay whole. Rare words break into pieces, which is why <InlineCode>unbelievable</InlineCode> costs three tokens.</p>
                  </>) },
                { key: "s2", eyebrow: eyebrow(2), index: 2, total: 3, title: "Every token passes through neurons", figure: <Neuron />, children: (
                    <p>Each token becomes numbers, and those numbers flow through layers of <Mark>neurons</Mark>: a weighted sum, then a function.</p>) },
                { key: "s3", eyebrow: eyebrow(3), index: 3, total: 3, title: "Fluent is not the same as true",
                    figure: (<div className="vc-stack">
                      <CodeBlock kind="prompt">Name three risks of autonomous agents in one line each.</CodeBlock>
                      <ModelOutput model="gpt-4o" date="run 2026-10-12" note="Sample output, not edited. Point 3 is a hallucination.">
                        {"1. They can take irreversible actions.\n2. Errors compound across steps.\n3. They are banned under the EU AI Act."}
                      </ModelOutput>
                    </div>),
                    children: <p>A model predicts the next likely token. Likely and correct are different things, so every output needs a check.</p> },
              ]}
            />
          ),
          master: (
            <div className="vc-stack" style={{ padding: "var(--space-5) 0" }}>
              <CheckQuestion
                question={'Why does "unbelievable" cost three tokens?'}
                options={[
                  { id: "a", text: "Because it has three syllables.", feedback: "Syllables are a human idea. The tokenizer splits by how often pieces appear in the training text." },
                  { id: "b", text: "Because rare words are split into frequent pieces.", correct: true, feedback: "Right. Frequent chunks get their own token; a rarer word is built from them." },
                  { id: "c", text: "Because the model reads letter by letter.", feedback: "Models never see single letters by default. That is why they struggle to count them." },
                ]}
              />
              <div className="vc-row"><span className="vc-meta">Assignment 03:</span><StatusBadge status="review" /></div>
            </div>
          ),
        }}
      />

      <div style={{ marginTop: "var(--space-8)" }}>
        <CiteBox formats={{
          apa: `Alvarez, I. (2026). Vibecoding for UX Designers, Unit ${unit}: ${u.title}. HCIS Lab, Technische Hochschule Ingolstadt. https://vibecoding.hcis.ai/units/${unit}`,
          bibtex: `@misc{alvarez2026vibecoding${unit},\n  author = {Alvarez, Ignacio},\n  title = {Vibecoding for UX Designers, Unit ${unit}},\n  year = {2026},\n  url = {https://vibecoding.hcis.ai/units/${unit}}\n}`,
        }} />
      </div>
    </>
  );
}
