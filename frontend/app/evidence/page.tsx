import type { Metadata } from "next";
import EvidenceSearch from "../../components/EvidenceSearch";
import { TextPage } from "../../components/PageShell";
import { papers } from "../../lib/library";

export const metadata: Metadata = { title: "Evidence Library — WIVVI" };

export default function Evidence() {
  const cards = papers.map((p) => ({ slug: p.slug, title: p.title, authors: p.authors, year: p.date.slice(0, 4), source: p.source.split(",")[0], sourceType: p.sourceType, keywords: p.keywords }));
  return <TextPage title="Evidence Library" intro="The published papers behind WIVVI's concepts and connections. Each one has a plain-language summary, its key findings, its limitations and how the study was done.">
    <EvidenceSearch papers={cards} />
  </TextPage>;
}
