"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import SiteMenu from "./SiteMenu";
import WivviLogo from "./WivviLogo";

/** Header, menu and footer shared by the site's content pages. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="flex min-h-screen flex-col bg-paper text-ink">
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="WIVVI home"><WivviLogo className="h-8 w-8" /><span className="font-display text-[17px] font-semibold tracking-[.2em] text-accent">WIVVI</span></Link>
        <button className="icon-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
      </div>
    </header>
    <main className="flex-1">{children}</main>
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-6">
        <p className="text-muted">© 2026 by WIVVI.</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          <Link href="/about" className="underline-offset-4 hover:text-accent hover:underline">About</Link>
          <Link href="/contact" className="underline-offset-4 hover:text-accent hover:underline">Contact</Link>
          <Link href="/privacy" className="underline-offset-4 hover:text-accent hover:underline">Privacy Policy</Link>
          <Link href="/accessibility" className="underline-offset-4 hover:text-accent hover:underline">Accessibility Statement</Link>
        </nav>
      </div>
    </footer>
    <SiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
  </div>;
}

/** Narrow column for text pages, with a page title. */
export function TextPage({ title, intro, children }: { title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return <PageShell>
    <article className="mx-auto max-w-2xl px-5 py-12 md:py-16">
      <h1 className="font-display text-4xl text-accent md:text-5xl">{title}</h1>
      {intro && <div className="mt-4 text-lg text-muted">{intro}</div>}
      <div className="prose-wivvi mt-10">{children}</div>
    </article>
  </PageShell>;
}
