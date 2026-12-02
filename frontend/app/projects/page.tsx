import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";

export const metadata: Metadata = { title: "Projects — WIVVI" };

const OTHER_PROJECTS = [
  { title: "Discovery Engine", tag: "Connecting minds", status: "Active", text: "The search and discovery map at the heart of WIVVI. Ask a question, and it maps the concepts and connections it finds in published sources.", href: "/discover", link: "Open the discovery map" },
  { title: "Community Observatory", tag: "Inspiring curiosity", status: "Planned", text: "A place to share observations and questions from everyday life, so they can become investigations.", href: null, link: null },
  { title: "Open Research Library", tag: "Sharing insights", status: "Planned", text: "A library of the papers behind WIVVI's concepts and connections, each with a plain summary, its key findings and its limitations.", href: null, link: null },
];

export default function Projects() {
  return <TextPage title="Projects" intro="In-depth investigations, and the parts of WIVVI that are still being built.">
    <section id="eri" className="card scroll-mt-24 p-6 md:p-8">
      <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">Active · Art meets science</p>
      <h2 style={{ marginTop: ".5rem" }}>The Earth Resonance Initiative</h2>
      <p className="text-lg">An interdisciplinary research project exploring measurable relationships among Earth-system signals, environmental phenomena, and biological activity, with particular interest in potential earthquake precursors and early-warning applications.</p>
      <p>The Earth Resonance Initiative (ERI) investigates whether measurable relationships exist among geophysical, electromagnetic, atmospheric, hydrological and biological signals associated with Earth-system activity.</p>
      <p>Its initial focus is earthquake-related phenomena, including whether combinations of signals such as seismic activity, ULF/ELF electromagnetic variation, groundwater changes and animal behaviour contain reproducible information that could contribute to earthquake early warning.</p>
      <p>ERI uses an interdisciplinary, evidence-led approach in which proposed relationships are tested against published research, alternative explanations, negative findings and appropriate controls.</p>
      <p>More exploratory hypotheses, including possible relationships involving resonance, mineralogy and electromagnetic coupling, are treated as hypotheses to be tested rather than established mechanisms.</p>
      <h3>Questions ERI is looking at</h3>
      <ul>
        <li>Do changes in groundwater level, temperature or chemistry reliably precede nearby earthquakes, after allowing for rainfall, the seasons and groundwater pumping?</li>
        <li>Do combined changes in animal behaviour, groundwater chemistry and ULF electromagnetic activity improve short-term forecasting compared with seismic data alone?</li>
        <li>Do synchronized changes in migratory bird calls and local magnetic-field measurements precede earthquakes more reliably than either signal alone?</li>
      </ul>
      <p className="text-sm text-muted">The findings so far come mostly from a small number of studies, and none of them shows that earthquakes can be predicted. ERI&apos;s aim is to find out which patterns hold up when they are tested properly.</p>
    </section>

    <div className="mt-8 grid gap-5">
      {OTHER_PROJECTS.map((project) => <section key={project.title} className="card p-6">
        <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">{project.status} · {project.tag}</p>
        <h2 style={{ marginTop: ".5rem" }}>{project.title}</h2>
        <p>{project.text}</p>
        {project.href && <p style={{ marginBottom: 0 }}><Link href={project.href}>{project.link} →</Link></p>}
      </section>)}
    </div>
  </TextPage>;
}
