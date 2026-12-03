import type { Metadata } from "next";
import { AiNote, LinkCard, Tags } from "../../components/LibraryBits";
import { TextPage } from "../../components/PageShell";
import { associations } from "../../lib/library";

export const metadata: Metadata = { title: "Connected ideas — WIVVI" };

export default function Associations() {
  return <TextPage title="Connected ideas" intro="Possible links between concepts, each rated by the strength of the published evidence behind it. A high rating means stronger evidence, not proof.">
    <AiNote />
    <div className="mt-6 grid gap-4">
      {associations.map((a) => <LinkCard key={a.id} href={`/associations/${a.slug}`} title={a.title} kicker={`Evidence strength ${a.evidenceStrength}/100`}>
        <Tags items={a.relationshipTypes} tone="muted" />
      </LinkCard>)}
    </div>
  </TextPage>;
}
