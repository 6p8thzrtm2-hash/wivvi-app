// Small building blocks shared by the Explore pages (evidence, concepts, associations…).
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Paragraphs from the library. Lines starting "• " become a list; "[n]" becomes a link to source n. */
export function Paragraphs({ items, cite = false }: { items: string[]; cite?: boolean }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: number) => { if (list.length) { out.push(<ul key={`l${key}`}>{list.map((li, i) => <li key={i}>{withCites(li.slice(2), cite)}</li>)}</ul>); list = []; } };
  items.forEach((item, i) => {
    if (item.startsWith("• ")) { list.push(item); return; }
    flush(i);
    out.push(<p key={i}>{withCites(item, cite)}</p>);
  });
  flush(items.length);
  return <>{out}</>;
}

function withCites(text: string, cite: boolean): React.ReactNode {
  if (!cite) return text;
  return text.split(/(\[\d+\])/g).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    return m ? <a key={i} href={`#source-${m[1]}`} className="text-sm no-underline">[{m[1]}]</a> : part;
  });
}

/** A labelled 0–100 score with a bar. */
export function Score({ label, value, note }: { label: string; value: number | null; note?: string }) {
  if (value === null || value === undefined) return null;
  const v = Math.max(0, Math.min(100, value));
  return <div className="card p-4">
    <div className="flex items-baseline justify-between gap-3"><span className="text-sm text-muted">{label}</span><span className="font-display text-2xl text-accent">{v}<span className="text-sm text-faint">/100</span></span></div>
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="presentation"><div className="h-full rounded-full bg-accent" style={{ width: `${v}%` }} /></div>
    {note && <p className="mt-2 text-xs text-faint">{note}</p>}
  </div>;
}

export function Tags({ items, tone = "accent" }: { items: string[]; tone?: "accent" | "amber" | "muted" }) {
  if (!items.length) return null;
  const color = tone === "amber" ? "border-[#F5B84A]/50 text-[#F5B84A]" : tone === "muted" ? "border-line text-muted" : "border-accent/50 text-accent";
  return <ul className="flex flex-wrap gap-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
    {items.map((t) => <li key={t} className={`rounded-full border px-3 py-0.5 text-xs ${color}`} style={{ margin: 0 }}>{t}</li>)}
  </ul>;
}

/** A card linking to a detail page. */
export function LinkCard({ href, title, kicker, children }: { href: string; title: string; kicker?: string; children?: React.ReactNode }) {
  return <Link href={href} className="card group block p-5 transition-colors hover:bg-white/[.04]" style={{ textDecoration: "none" }}>
    {kicker && <p className="text-xs uppercase tracking-[.2em] text-[#F5B84A]">{kicker}</p>}
    <p className="mt-1 font-display text-xl text-accent">{title}</p>
    {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    <span className="mt-3 inline-flex items-center gap-1 text-sm text-ink group-hover:text-accent">Read more<ChevronRight className="h-4 w-4" /></span>
  </Link>;
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return <p className="mb-6 text-sm" style={{ margin: "0 0 1.5rem" }}><Link href={href} className="text-muted no-underline hover:text-accent">← {label}</Link></p>;
}

/** Shown at the top of pages that carry AI-generated scores or text. */
export function AiNote() {
  return <p className="rounded-2xl border border-[#F5B84A]/40 bg-[#F5B84A]/5 p-4 text-sm text-muted">Scores and summaries marked as WIVVI&apos;s are AI-assisted judgements, approved for display by a person but not peer reviewed. A connection here is a starting point for investigation, not an established finding.</p>;
}
