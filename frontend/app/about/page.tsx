import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";

export const metadata: Metadata = { title: "About — WIVVI" };

export default function About() {
  return <TextPage title="About WIVVI" intro={<>WIVVI <span className="text-faint">/ˈwɪvi/</span>. Question everything. Follow the evidence. Share discoveries.</>}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/wivvi-logo-full.webp" alt="WIVVI logo: a glowing trail winding up through a circle of orbits. Discover, understand, elevate." className="mx-auto mb-4 w-64 rounded-3xl md:w-80" />
    <h2>Why WIVVI exists</h2>
    <p>Good questions can lead across the boundaries between subjects. A question about earthquakes can end up in animal behaviour. A question about wine can end up in the chemistry of saliva.</p>
    <p>WIVVI is being developed to help scientists, citizen scientists and curious minds turn questions into investigations, explore possible connections and compare evidence.</p>
    <p>AI can suggest directions to explore. Scientific judgment, careful testing and openness to contradictory evidence are what make those suggestions useful.</p>

    <h2>What&apos;s a wivvi?</h2>
    <p>A wivvi is the place where two trails meet.</p>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/two-trails-wine.webp" alt="Illustration titled How two trails meet. One glowing trail starts at smoke over a vineyard, the other at saliva in the mouth, and they meet at a cairn with a glass of wine. Caption: Why can a smoky flavor linger after a sip?" className="mx-auto my-6 w-full max-w-md rounded-3xl" loading="lazy" />
    <p>Take a simple question: <strong>why can a smoky flavour linger after a sip of wine?</strong> One trail starts with smoke in the air, drifting over a vineyard during a wildfire. The other starts with saliva in the mouth. They meet in the glass.</p>
    <p>Followed carefully, the question becomes something that can be tested. Is the lingering smoke from free smoke compounds that stay in the mouth? Or from sugar-bound compounds in the wine that enzymes in saliva slowly break apart? Measuring the compounds in saliva over time, with and without those enzymes blocked, could tell the two apart.</p>
    <p>That is what WIVVI tries to do with any question: find where the trails meet, then ask what evidence would show whether the connection is real.</p>

    <h2>How it works</h2>
    <ul>
      <li><strong>Find your question.</strong> What have you noticed? What would you like to understand?</li>
      <li><strong>Choose your trail.</strong> WIVVI searches published sources and maps the concepts and connections it finds.</li>
      <li><strong>Stay curious.</strong> Look for evidence that supports your idea, and evidence that challenges it.</li>
    </ul>

    <h2>How to read what WIVVI shows you</h2>
    <p>WIVVI marks each connection as either supported by a source or a hypothesis. A connection is a starting point for an investigation. It is not a finding. A link that appears in published work can still turn out to be coincidence, or to run the other way round.</p>
    <p>Where the evidence is thin, mixed or missing, WIVVI should say so. If you find a place where it doesn&apos;t, please <Link href="/contact">let us know</Link>.</p>

    <p className="mt-10"><Link href="/discover">Begin your investigation →</Link></p>
  </TextPage>;
}
