import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AiNote, BackLink, Paragraphs, Score, Tags } from "../../../components/LibraryBits";
import { TextPage } from "../../../components/PageShell";
import { associations, byId, citation, pickFindings, pickPapers } from "../../../lib/library";

export const dynamicParams = false;
export function generateStaticParams() { return associations.map((a) => ({ slug: a.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = associations.find((x) => x.slug === slug);
  return { title: a ? `${a.title} — WIVVI` : "Connected idea — WIVVI" };
}

export default async function AssociationPage({ params }: Props) {
  const { slug } = await params;
  const a = associations.find((x) => x.slug === slug);
  if (!a) notFound();
  const conceptA = byId.concept(a.conceptA);
  const conceptB = byId.concept(a.conceptB);
  const papers = pickPapers(a.paperIds);
  const found = pickFindings(a.findingIds);
  return <TextPage title={a.title}>
    <BackLink href="/associations" label="Back to Connected ideas" />
    <div className="flex flex-wrap items-center gap-2 text-lg">
      {conceptA && <Link href={`/concepts/${conceptA.slug}`}>{conceptA.title}</Link>}
      <span className="text-faint">→</span>
      {conceptB && <Link href={`/concepts/${conceptB.slug}`}>{conceptB.title}</Link>}
    </div>
    <div className="mt-4"><Tags items={[...a.relationshipTypes, ...(a.reviewStatus ? [a.reviewStatus] : [])]} tone="amber" /></div>
    <h2>Summary</h2><Paragraphs items={a.summary} />
    <h2>Scores</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      <Score label="Evidence strength" value={a.evidenceStrength} note="How strong the published evidence is." />
      <Score label="Interpretation confidence" value={a.confidence} note="How sure WIVVI is of its reading of that evidence." />
      <Score label="Novelty" value={a.novelty} />
      <Score label="Interdisciplinary potential" value={a.interdisciplinary} />
      <Score label="Cross-domain overlap" value={a.crossDomain} />
    </div>
    <div className="mt-4"><AiNote /></div>
    {a.reviewNotes.length > 0 && <><h2>Review notes</h2><Paragraphs items={a.reviewNotes} /></>}
    {found.length > 0 && <><h2>Findings</h2><ul>{found.map((f) => <li key={f.id}><Link href={`/discoveries#${f.slug}`}>{f.title}</Link></li>)}</ul></>}
    <h2>Evidence papers</h2>
    <ul>{papers.map((p) => <li key={p.id}><Link href={`/evidence/${p.slug}`}>{p.title}</Link> <span className="text-faint">— {citation(p)}{p.sourceType.length ? `, ${p.sourceType[0]}` : ""}</span></li>)}</ul>
  </TextPage>;
}
