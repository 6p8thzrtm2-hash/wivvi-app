import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, Paragraphs, Tags } from "../../../components/LibraryBits";
import { TextPage } from "../../../components/PageShell";
import { papers, pickAssociations, pickConcepts } from "../../../lib/library";

export const dynamicParams = false;
export function generateStaticParams() { return papers.map((p) => ({ slug: p.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = papers.find((p) => p.slug === slug);
  return { title: paper ? `${paper.title} — WIVVI` : "Evidence — WIVVI" };
}

export default async function PaperPage({ params }: Props) {
  const { slug } = await params;
  const paper = papers.find((p) => p.slug === slug);
  if (!paper) notFound();
  const concepts = pickConcepts(paper.conceptIds);
  const links = pickAssociations(paper.associationIds);
  return <TextPage title={paper.title} intro={<>{paper.authors}<br /><span className="text-faint">{paper.source} · {paper.date.slice(0, 4)}</span></>}>
    <BackLink href="/evidence" label="Back to Evidence Library" />
    <Tags items={paper.sourceType} tone="amber" />
    <h2>Summary</h2><Paragraphs items={paper.summary} />
    <h2>Key findings</h2><Paragraphs items={paper.keyFindings} />
    <h2>Limitations</h2><Paragraphs items={paper.limitations} />
    <h2>Methods summary</h2><Paragraphs items={paper.methods} />
    <h2>Source</h2>
    <p>{paper.source}{paper.doi && <> · DOI <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noreferrer">{paper.doi}</a></>}</p>
    <p><a href={paper.url} target="_blank" rel="noreferrer" className="outline-pill no-underline">View source paper</a></p>
    {paper.keywords.length > 0 && <><h3>Keywords</h3><Tags items={paper.keywords} tone="muted" /></>}
    {concepts.length > 0 && <><h2>Concepts</h2><ul>{concepts.map((c) => <li key={c.id}><Link href={`/concepts/${c.slug}`}>{c.title}</Link></li>)}</ul></>}
    {links.length > 0 && <><h2>Connected ideas</h2><ul>{links.map((a) => <li key={a.id}><Link href={`/associations/${a.slug}`}>{a.title}</Link></li>)}</ul></>}
  </TextPage>;
}
