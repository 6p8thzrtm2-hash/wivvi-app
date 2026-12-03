import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";
import { eri, pickAssociations, pickFindings, pickInvestigations } from "../../lib/library";

export const metadata: Metadata = { title: "Projects — WIVVI" };

const OTHER_PROJECTS = [
  { title: "Discovery Engine", tag: "Connecting minds", status: "Active", text: "The search and discovery map at the heart of WIVVI. Ask a question, and it maps the concepts and connections it finds in published sources.", href: "/discover", link: "Open the discovery map" },
  { title: "Community Observatory", tag: "Inspiring curiosity", status: "Planned", text: "A place to share observations and questions from everyday life, so they can become investigations.", href: null, link: null },
  { title: "Open Research Library", tag: "Sharing insights", status: "Active", text: "A library of the papers behind WIVVI's concepts and connections, each with a plain summary, its key findings and its limitations.", href: "/evidence", link: "Browse the Evidence Library" },
];

export default function Projects() {
  return <TextPage title="Projects" intro="In-depth investigations, and the parts of WIVVI that are still being built.">
    <section id="eri" className="card scroll-mt-24 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/hero-boots-wide.webp" alt="Hiking boots on a rocky ledge above a valley, with a glowing trail winding towards the sunset" className="h-48 w-full object-cover md:h-64" />
      <div className="p-6 md:p-8">
      <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">Active · Art meets science</p>
      <h2 style={{ marginTop: ".5rem" }}>The Earth Resonance Initiative</h2>
      <p className="text-lg">An interdisciplinary research project exploring measurable relationships among Earth-system signals, environmental phenomena, and biological activity, with particular interest in potential earthquake precursors and early-warning applications.</p>
      <p>The Earth Resonance Initiative (ERI) investigates whether measurable relationships exist among geophysical, electromagnetic, atmospheric, hydrological and biological signals associated with Earth-system activity.</p>
      <p>Its initial focus is earthquake-related phenomena, including whether combinations of signals such as seismic activity, ULF/ELF electromagnetic variation, groundwater changes and animal behaviour contain reproducible information that could contribute to earthquake early warning.</p>
      <p>ERI uses an interdisciplinary, evidence-led approach in which proposed relationships are tested against published research, alternative explanations, negative findings and appropriate controls.</p>
      <p>More exploratory hypotheses, including possible relationships involving resonance, mineralogy and electromagnetic coupling, are treated as hypotheses to be tested rather than established mechanisms.</p>
      <h3>Investigations</h3>
      <ul>{pickInvestigations(eri.investigationIds).map((i) => <li key={i.id}><Link href={`/investigations/${i.slug}`}>{i.title}</Link></li>)}</ul>
      <h3>Findings and evidence</h3>
      <ul>{pickFindings(eri.findingIds).map((f) => <li key={f.id}><Link href={`/discoveries#${f.slug}`}>{f.title}</Link></li>)}</ul>
      <h3>Connected ideas</h3>
      <ul>{pickAssociations(eri.associationIds).map((a) => <li key={a.id}><Link href={`/associations/${a.slug}`}>{a.title}</Link> <span className="text-faint">(evidence strength {a.evidenceStrength}/100)</span></li>)}</ul>
      <p className="text-sm text-muted">The findings so far come mostly from a small number of studies, and none of them shows that earthquakes can be predicted. ERI&apos;s aim is to find out which patterns hold up when they are tested properly.</p>
      </div>
    </section>

    <h2>Other investigations</h2>
    <div className="grid gap-5 sm:grid-cols-2">
      {[{ img: "/images/whale-hydrophone.webp", alt: "A humpback whale singing near an underwater microphone", title: "Whale song and ocean temperature", href: "/investigations/whale-songs-as-early-indicators-of-ocean-change", q: "Can whale-song patterns and ocean temperature data reveal changes in marine ecosystems before population declines become visible?" },
        { img: "/images/forest-sensors.webp", alt: "Sensors on a tree trunk and in the forest floor, with roots and fungal threads below", title: "Fungal signals and drought", href: "/investigations/fungal-electrical-signals-and-sap-flow-as-early-drought-indicators", q: "Can fungal electrical activity and tree sap flow reveal drought stress before visible symptoms appear?" }].map((item) => <section key={item.title} className="card overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.img} alt={item.alt} className="h-40 w-full object-cover" loading="lazy" />
        <div className="p-5"><h3 style={{ marginTop: 0 }}>{item.title}</h3><p className="text-muted">{item.q}</p><p style={{ marginBottom: 0 }}><Link href={item.href}>Read the investigation →</Link></p></div>
      </section>)}
    </div>

    <h2>Parts of WIVVI</h2>
    <div className="grid gap-5">
      {OTHER_PROJECTS.map((project) => <section key={project.title} className="card p-6">
        <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">{project.status} · {project.tag}</p>
        <h2 style={{ marginTop: ".5rem" }}>{project.title}</h2>
        <p>{project.text}</p>
        {project.href && <p style={{ marginBottom: 0 }}><Link href={project.href}>{project.link} →</Link></p>}
      </section>)}
    </div>
  </TextPage>;
}
