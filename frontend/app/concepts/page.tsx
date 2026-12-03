import type { Metadata } from "next";
import { LinkCard, Tags } from "../../components/LibraryBits";
import { TextPage } from "../../components/PageShell";
import { concepts, topics } from "../../lib/library";

export const metadata: Metadata = { title: "Concepts — WIVVI" };

export default function Concepts() {
  return <TextPage title="Concepts" intro="The building blocks of WIVVI's investigations. Each concept has a careful definition, including what it does not imply.">
    <h2 style={{ marginTop: 0 }}>Research topics</h2>
    <div className="grid gap-4">
      {topics.map((t) => <section key={t.id} className="card p-5">
        <p className="text-xs uppercase tracking-[.2em] text-[#F5B84A]">Evidence: {t.evidenceStatus}</p>
        <h3 style={{ marginTop: ".25rem" }}>{t.title}</h3>
        <p className="text-muted">{t.summary}</p>
        <p className="text-sm text-faint" style={{ marginBottom: 0 }}>Key source: {t.sourceUrl ? <a href={t.sourceUrl} target="_blank" rel="noreferrer">{t.source}</a> : t.source}</p>
      </section>)}
    </div>
    <h2>Concepts</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      {concepts.map((c) => <LinkCard key={c.id} href={`/concepts/${c.slug}`} title={c.title}><Tags items={c.types} tone="muted" /></LinkCard>)}
    </div>
  </TextPage>;
}
