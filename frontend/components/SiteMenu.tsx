"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import WivviLogo from "./WivviLogo";

interface Props { open: boolean; onClose: () => void; }

interface MenuLink { label: string; note?: string; href: string; }
interface MenuGroup { label: string; links: MenuLink[]; }

/** The grouped menu from the original wivvi site: Home, Explore, Participate, About. */
const GROUPS: MenuGroup[] = [
  { label: "Explore", links: [
    { label: "Discoveries", note: "Study findings", href: "/discoveries" },
    { label: "Evidence", note: "Published sources", href: "/evidence" },
    { label: "Concepts", note: "Research topics", href: "/concepts" },
    { label: "Connected ideas", note: "Associations", href: "/associations" },
    { label: "Projects", note: "In-depth investigations", href: "/projects" },
    { label: "Discovery map", note: "Explore connections", href: "/discover" },
  ] },
  { label: "Participate", links: [
    { label: "New Investigation", note: "Ask WIVVI", href: "/discover" },
    { label: "Approved", note: "Public results", href: "/investigations" },
    { label: "Weekly question", note: "This week's puzzle", href: "/weekly" },
  ] },
  { label: "About", links: [
    { label: "About WIVVI", note: "Why WIVVI exists", href: "/about" },
    { label: "Contact", note: "Get in touch", href: "/contact" },
  ] },
];

export default function SiteMenu({ open, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>("Explore");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return <div className="fixed inset-0 z-[60] flex flex-col items-center overflow-y-auto bg-paper/[.97] backdrop-blur" role="dialog" aria-modal="true" aria-label="Site menu">
    <div className="flex w-full items-center justify-between px-4 py-4 md:px-6">
      <Link href="/" onClick={onClose} className="flex items-center gap-2"><WivviLogo className="h-8 w-8" /><span className="font-display text-[17px] font-semibold tracking-[.2em] text-ink">WIVVI</span></Link>
      <button className="icon-button" onClick={onClose} aria-label="Close menu" autoFocus><X className="h-4 w-4" /></button>
    </div>
    <nav className="flex w-full max-w-sm flex-1 flex-col items-center gap-5 px-6 pb-16 pt-6">
      <Link href="/" onClick={onClose} className="font-display text-3xl text-accent transition-colors hover:text-ink">Home</Link>
      {GROUPS.map((group) => {
        const isOpen = expanded === group.label;
        return <div key={group.label} className="flex w-full flex-col items-center">
          <button onClick={() => setExpanded(isOpen ? null : group.label)} aria-expanded={isOpen} className="flex items-center gap-3 font-display text-3xl text-accent transition-colors hover:text-ink">
            {group.label}<ChevronDown className={`h-5 w-5 text-ink transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
          {isOpen && <div className="mt-3 flex flex-col items-center gap-3">
            {group.links.map((link) => <Link key={link.label} href={link.href} onClick={onClose} className="animate-spring-in text-center text-lg text-ink transition-colors hover:text-accent">
              {link.label}{link.note && <span className="text-muted"> — {link.note}</span>}
            </Link>)}
          </div>}
        </div>;
      })}
      <p className="mt-8 text-[11px] uppercase tracking-[.3em] text-muted">Discover <span className="text-accent">•</span> Understand <span className="text-accent">•</span> <span className="text-[#F5B84A]">Elevate</span></p>
    </nav>
  </div>;
}
