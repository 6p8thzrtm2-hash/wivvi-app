import type { Metadata } from "next";
import Link from "next/link";
import { LinkCard } from "../../components/LibraryBits";
import { TextPage } from "../../components/PageShell";
import { investigations } from "../../lib/library";

export const metadata: Metadata = { title: "Approved investigations — WIVVI" };

export default function Investigations() {
  return <TextPage title="Approved investigations" intro="These investigations have been approved for public sharing on WIVVI. Approval does not mean their ideas have been scientifically verified. Explore each investigation to read its assessment and any available evidence review.">
    <div className="grid gap-4">
      {investigations.map((i) => <LinkCard key={i.id} href={`/investigations/${i.slug}`} title={i.title} kicker={i.review ? "Evidence review completed" : i.depth}>{i.question}</LinkCard>)}
    </div>
    <p className="mt-8"><Link href="/discover">Start your own investigation →</Link></p>
  </TextPage>;
}
