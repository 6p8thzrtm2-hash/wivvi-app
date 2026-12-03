import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink, Paragraphs, Tags } from "../../../components/LibraryBits";
import { TextPage } from "../../../components/PageShell";
import { associations, citation, concepts, pickFindings, pickPapers, pickTopics } from "../../../lib/library";

export const dynamicParams = false;
export function generateStaticParams() { return concepts.map((c) => ({ slug: c.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const concept = concepts.find((c) => c.slug === slug);
  return { title: concept ? `${concept.title} — WIVVI` : "Concept — WIVVI" };
}

export default async function ConceptPage({ params }: Props) {
  const { slug } = await params;
  const concept = concepts.find((c) => c.slug === slug);
  if (!concept) notFound();
  const papers = pickPapers(concept.paperIds);
  const links = associations.filter((a) => a.conceptA === concept.id || a.conceptB === concept.id);
  const found = pickFindings(concept.findingIds);
  const topicList = pickTopics(concept.topicIds);
  return <TextPage title={concept.title}>
    <BackLink href="/concepts" label="Back to Concepts" />
    <Tags items={concept.types} tone="amber" />
    <h2>Definition</h2><Paragraphs items={concept.definition} />
    {concept.aliases.length > 0 && <><h3>Also known as</h3><Tags items={concept.aliases} tone="muted" /></>}
    {links.length > 0 && <><h2>Connected ideas</h2><ul>{links.map((a) => <li key={a.id}><Link href={`/associations/${a.slug}`}>{a.title}</Link> <span className="text-faint">(evidence strength {a.evidenceStrength}/100)</span></li>)}</ul></>}
    {found.length > 0 && <><h2>Findings</h2><ul>{found.map((f) => <li key={f.id}><Link href={`/discoveries#${f.slug}`}>{f.title}</Link></li>)}</ul></>}
    {topicList.length > 0 && <><h2>Research topics</h2><ul>{topicList.map((t) => <li key={t.id}>{t.title}</li>)}</ul></>}
    {papers.length > 0 && <><h2>Supporting papers</h2><ul>{papers.map((p) => <li key={p.id}><Link href={`/evidence/${p.slug}`}>{p.title}</Link> <span className="text-faint">— {citation(p)}</span></li>)}</ul></>}
  </TextPage>;
}
