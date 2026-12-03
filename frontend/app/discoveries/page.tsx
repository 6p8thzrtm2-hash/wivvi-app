import type { Metadata } from "next";
import Link from "next/link";
import { Paragraphs, Tags } from "../../components/LibraryBits";
import { TextPage } from "../../components/PageShell";
import { byId, citation, findings, pickConcepts } from "../../lib/library";

export const metadata: Metadata = { title: "Discoveries — WIVVI" };

export default function Discoveries() {
  return <TextPage title="Discoveries" intro="Individual findings from published studies. Each one keeps three things apart: what the study found, what its authors think it means, and what WIVVI makes of it.">
    <div className="grid gap-6">
      {findings.map((f) => {
        const paper = byId.paper(f.paperId);
        return <section key={f.id} id={f.slug} className="card scroll-mt-24 p-6">
          <Tags items={f.types} tone="amber" />
          <h2 style={{ marginTop: ".75rem" }}>{f.title}</h2>
          <h3>What the study found</h3><Paragraphs items={f.statement} />
          <h3>The authors&apos; interpretation</h3><div className="text-muted"><Paragraphs items={f.authorsView} /></div>
          <h3>WIVVI&apos;s interpretation</h3><div className="text-muted"><Paragraphs items={f.wivvi} /></div>
          <p className="text-sm" style={{ marginBottom: 0 }}>
            {paper && <>Source: <Link href={`/evidence/${paper.slug}`}>{citation(paper)}</Link>. </>}
            {pickConcepts(f.conceptIds).map((c, i) => <span key={c.id}>{i === 0 ? "Concepts: " : ", "}<Link href={`/concepts/${c.slug}`}>{c.title}</Link></span>)}
          </p>
        </section>;
      })}
    </div>
    <p className="mt-8">These findings all come from one study so far. See how they fit with other evidence in <Link href="/associations">Connected ideas</Link>.</p>
  </TextPage>;
}
