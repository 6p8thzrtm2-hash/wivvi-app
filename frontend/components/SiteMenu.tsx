"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import WivviLogo from "./WivviLogo";

const CONTACT_EMAIL = "flask_secure.9i@icloud.com";

interface Props { open: boolean; onClose: () => void; }

/** Full-screen menu in the style of the original wivvi site. */
export default function SiteMenu({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function go(action: () => void) { onClose(); window.setTimeout(action, 60); }
  const items: { label: string; action: () => void }[] = [
    { label: "Home", action: () => undefined },
    { label: "Discoveries", action: () => window.dispatchEvent(new Event("wivvi:open-discoveries")) },
    { label: "Begin Discovering", action: () => document.getElementById("ripple-search")?.focus() },
  ];

  return <div className="fixed inset-0 z-[60] flex flex-col items-center bg-paper/[.97] backdrop-blur" role="dialog" aria-modal="true" aria-label="Site menu">
    <div className="flex w-full items-center justify-between px-4 py-4 md:px-6">
      <span className="flex items-center gap-2"><WivviLogo className="h-8 w-8" /><span className="text-[17px] font-semibold tracking-[.2em] text-ink">WIVVI</span></span>
      <button className="icon-button" onClick={onClose} aria-label="Close menu" autoFocus><X className="h-4 w-4" /></button>
    </div>
    <nav className="flex flex-1 flex-col items-center justify-center gap-7 pb-16">
      {items.map((item, index) => <button key={item.label} onClick={() => go(item.action)} className="animate-spring-in font-serif text-3xl text-ink transition-colors hover:text-accent" style={{ animationDelay: `${index * 50}ms` }}>{item.label}</button>)}
      <a href={`mailto:${CONTACT_EMAIL}`} onClick={onClose} className="animate-spring-in font-serif text-3xl text-ink transition-colors hover:text-accent" style={{ animationDelay: `${items.length * 50}ms` }}>Contact</a>
      <p className="mt-6 text-[11px] uppercase tracking-[.3em] text-muted">Discover <span className="text-accent">•</span> Understand <span className="text-accent">•</span> <span className="text-[#F5B84A]">Elevate</span></p>
    </nav>
  </div>;
}
