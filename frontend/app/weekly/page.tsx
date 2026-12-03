import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";
import WeeklySignup from "../../components/WeeklySignup";
import { weekly } from "../../lib/library";

export const metadata: Metadata = { title: "The Weekly WIVVI Question — WIVVI" };

export default function Weekly() {
  return <TextPage title="The Weekly WIVVI Question" intro="One surprising AI-generated research question each week, designed to explore possible connections across scientific fields. Pick one and follow the evidence.">
    <WeeklySignup />
    <h2>Past questions</h2>
    <div className="grid gap-4">
      {weekly.map((w) => <section key={w.question} className="card p-5">
        <p className="text-xs uppercase tracking-[.2em] text-[#F5B84A]">{new Date(w.date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
        <p className="mt-2 font-display text-xl text-accent">{w.question}</p>
        <p className="mt-2 text-muted">{w.why}</p>
        <p style={{ marginBottom: 0 }}><Link href={`/discover?q=${encodeURIComponent(w.question)}`}>Investigate this question →</Link></p>
      </section>)}
    </div>
  </TextPage>;
}
