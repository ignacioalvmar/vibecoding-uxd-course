import { UnitCard, PaidOffer } from "@/components/vc";
import { units } from "@/content/units";

export default function Home() {
  return (
    <>
      <span className="vc-label">Open course / HCIS Lab</span>
      <h1 className="display">Build with generative AI, as a designer.</h1>
      <p className="vc-prose">
        How models work, how to prompt them, how to use them across the UX process, and how to ship working software with AI coding tools and agents.
      </p>
      <div className="unit-list">
        {units.map((u) => <UnitCard key={u.number} {...u} href={`/units/${String(u.number).padStart(2, "0")}`} />)}
      </div>
      <PaidOffer kind="certificate" title="Signed certificate" price="49 EUR" action="Get the certificate">
        Complete the mastery checks and capstone, then receive a certificate anyone can verify.
      </PaidOffer>
    </>
  );
}
