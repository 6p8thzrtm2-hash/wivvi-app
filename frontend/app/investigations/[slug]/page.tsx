import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AiNote, BackLink, Paragraphs, Score, Tags } from "../../../components/LibraryBits";
import { TextPage } from "../../../components/PageShell";
import { investigations } from "../../../lib/library";

export const dynamicParams = false;
export function generateStaticParams() { return investigations.map((i) => ({ slug: i.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const inv = investigations.find((i) => i.slug === slug);
  return { title: inv ? `${inv.title} — WIVVI` : "Investigation — WIVVI" };
}

export default async function InvestigationPage({ params }: Props) {
  const { slug } = await params;
  const inv = investigations.find((i) => i.slug === slug);
  if (!inv) notFound();
  const top = inv.fingerprint[0]?.score || 1;
  return <TextPage title={inv.title} intro={inv.question}>
    <BackLink href="/investigations" label="Back to Approved investigations" />
    <AiNote />
    <h2>Assessment</h2><Paragraphs items={inv.assessment} />
    <h2>Proposed relationship</h2>
    <p className="text-sm text-faint">A hypothesis to test, not a finding.</p>
    <Paragraphs items={inv.relationship} />
    {inv.overlap.length > 0 && <><h3>Strongest cross-domain overlap</h3><Paragraphs items={inv.overlap} /></>}
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <Score label="Interpretation confidence" value={inv.confidence} note="WIVVI's own estimate. It can vary between runs." />
      <Score label="Novelty" value={inv.novelty} />
    </div>
    {inv.fingerprint.length > 0 && <>
      <h2>Research fingerprint</h2>
      <div className="space-y-2">{inv.fingerprint.map((d) => <div key={d.domain} className="flex items-center gap-3 text-sm">
        <span className="w-44 shrink-0">{d.domain}</span>
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-accent" style={{ width: `${Math.round((d.score / top) * 100)}%` }} /></span>
      </div>)}</div>
    </>}
    <h2>Details</h2>
    <p><strong>Investigation depth:</strong> {inv.depth}</p>
    <p><strong>Evidence sources:</strong> {inv.sources.join(", ")}</p>
    {inv.concepts.length > 0 && <><p><strong>Related concepts:</strong></p><Tags items={inv.concepts} tone="muted" /></>}
    {inv.fields.length > 0 && <><p className="mt-4"><strong>Fields involved:</strong></p><Tags items={inv.fields} tone="muted" /></>}

    <h2>Evidence review</h2>
    {inv.review ? <>
      <p className="text-sm text-faint">Completed {inv.review.completedAt}. AI-assisted literature review; check the sources before relying on it.</p>
      {inv.review.blocks.map((b, i) => "h" in b ? <h3 key={i}>{b.h}</h3> : <Paragraphs key={i} items={[b.p]} cite />)}
      <h3>Sources</h3>
      <ol>{inv.review.sources.map((s, i) => <li key={i} id={`source-${i + 1}`} className="scroll-mt-24"><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ol>
    </> : <p className="text-muted">No evidence review yet. <Link href={`/discover?q=${encodeURIComponent(inv.question)}`}>Search the evidence for this question →</Link></p>}
  </TextPage>;
}
