import type { Metadata } from "next";
import { Certificate, CodeBlock, StatusBadge } from "@/components/vc";

export const metadata: Metadata = { title: "Verify a certificate" };

// Sample only: look the certificate up in your database and check its Ed25519 signature here.
export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cert = { name: "Mariana Restrepo", date: "14 December 2026", id, status: "passed" as const };
  return (
    <div className="vc-stack" style={{ gap: "var(--space-5)" }}>
      <span className="vc-label">Verify / {id}</span>
      <h1 className="h1">Certificate check</h1>
      <div className="vc-row"><StatusBadge status={cert.status}>Valid certificate</StatusBadge></div>
      <div style={{ overflowX: "auto" }}><Certificate name={cert.name} date={cert.date} id={cert.id} /></div>
      <div style={{ maxWidth: 640 }}>
        <CodeBlock lang="Signature">{`algorithm: Ed25519\ncertificate: ${id}\nsigned by: HCIS Lab, THI`}</CodeBlock>
      </div>
    </div>
  );
}
