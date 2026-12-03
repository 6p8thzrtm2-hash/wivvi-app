"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface PaperCard { slug: string; title: string; authors: string; year: string; source: string; sourceType: string[]; keywords: string[]; }

/** Evidence Library list with a search box (papers, authors or keywords). */
export default function EvidenceSearch({ papers }: { papers: PaperCard[] }) {
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return papers;
    return papers.filter((p) => [p.title, p.authors, p.source, ...p.keywords].join(" ").toLowerCase().includes(q));
  }, [papers, query]);

  return <div>
    <label htmlFor="evidence-search" className="mb-2 block text-accent">Search</label>
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
      <input id="evidence-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search papers, authors or keywords…"
        className="h-12 w-full rounded-full border-2 border-accent/60 bg-paper pl-11 pr-4 text-ink placeholder:text-faint focus:border-accent focus:outline-none" />
    </div>
    <p className="mt-3 text-sm text-faint" aria-live="polite">{shown.length} of {papers.length} papers</p>
    <div className="mt-4 grid gap-4">
      {shown.map((p) => <Link key={p.slug} href={`/evidence/${p.slug}`} className="card block p-5 transition-colors hover:bg-white/[.04]" style={{ textDecoration: "none" }}>
        <p className="text-xs uppercase tracking-[.2em] text-[#F5B84A]">{p.sourceType.join(" · ")}</p>
        <p className="mt-1 font-display text-xl text-accent">{p.title}</p>
        <p className="mt-2 text-sm text-muted">{p.authors} — {p.source}, {p.year}</p>
      </Link>)}
    </div>
  </div>;
}
