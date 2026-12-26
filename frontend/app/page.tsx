"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import PageShell from "../components/PageShell";
import WeeklySignup from "../components/WeeklySignup";

const CARDS = [
  { kicker: "Learn", title: "Understand what's known", button: "Explore knowledge", href: "/concepts" },
  { kicker: "Ask", title: "Investigate your question", button: "Start investigating", href: "/discover" },
  { kicker: "Discover", title: "Explore possible connections", button: "Explore discoveries", href: "/discoveries" },
  { kicker: "Projects", title: "Follow in-depth investigations", button: "View projects", href: "/projects" },
  { kicker: "Participate", title: "See what others have asked", button: "Approved investigations", href: "/investigations" },
  { kicker: "Evidence", title: "Explore the research behind the ideas", button: "Browse the library", href: "/evidence" },
];

const BOOT_STEPS = [
  { title: "Find your question", text: "What have you noticed? What would you like to understand?" },
  { title: "Choose your trail", text: "Choose research areas, evidence sources, and how deeply to explore." },
  { title: "Stay curious", text: "Look for evidence that supports your idea, and evidence that challenges it." },
];

const JOURNEY = [
  { title: "Boot up", text: "Turn your curiosity into a clear question." },
  { title: "Trailhead", text: "Choose where to begin." },
  { title: "Follow the trail", text: "Gather evidence and compare explanations." },
  { title: "Cairn", text: "Mark a possible connection worth investigating." },
  { title: "Assess", text: "Weigh supporting evidence, contradictions, and uncertainty." },
  { title: "Navigate", text: "At a fork, choose what to investigate next." },
  { title: "Return", text: "Revisit your question as new evidence emerges." },
];

/** The boots-and-valley photo from the old site: square on phones, wide on larger screens. */
function HeroBackdrop() {
  return <picture className="pointer-events-none absolute inset-0">
    <source media="(min-width: 768px)" srcSet="/images/hero-boots-wide.webp" />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/hero-boots-square.webp" alt="" className="h-full w-full object-cover object-[70%_center]" fetchPriority="high" />
  </picture>;
}

export default function Welcome() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  // Start waking the sleeping search server while the visitor reads, so it is
  // ready by the time they reach the Discover page. The answer is not needed.
  useEffect(() => { fetch("/api/health", { cache: "no-store" }).catch(() => {}); }, []);

  function start(event: React.FormEvent) {
    event.preventDefault();
    const text = question.trim();
    router.push(text ? `/discover?q=${encodeURIComponent(text)}` : "/discover");
  }

  return <PageShell>
    <section className="relative overflow-hidden">
      <HeroBackdrop />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/30 via-transparent to-paper" />
      <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-10 md:pb-40 md:pt-16">
        <div className="max-w-xl rounded-3xl bg-paper/70 p-6 backdrop-blur-sm md:p-9">
          <p className="text-[11px] uppercase tracking-[.3em] text-muted">Discover <span className="text-accent">•</span> Understand <span className="text-accent">•</span> <span className="text-[#F5B84A]">Elevate</span></p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">Where would you like to <span className="text-accent">explore?</span></h1>
          <p className="mt-5 text-lg font-semibold text-ink md:text-xl">You don&apos;t need the perfect question. Tell WIVVI what you&apos;re curious about and we&apos;ll help you turn it into an investigation.</p>
          <form onSubmit={start} className="mt-8">
            <label htmlFor="curious" className="font-display text-2xl text-accent">What made you wonder today?</label>
            <div className="mt-3 flex gap-3">
              <input id="curious" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={500} autoComplete="off"
                placeholder="For example: Why can a smoky flavour linger after a sip of wine?"
                className="h-14 min-w-0 flex-1 rounded-full border-2 border-accent bg-paper px-5 text-base text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-accent/40" />
              <button type="submit" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-paper transition hover:brightness-110" aria-label="Start investigating"><ArrowRight className="h-6 w-6" /></button>
            </div>
          </form>
        </div>
        <div className="mt-8"><a href="#boots" className="outline-pill bg-paper/80">Put your boots on</a></div>
      </div>
    </section>

    <section className="mx-auto max-w-5xl px-5 py-16">
      <h2 className="text-center font-display text-3xl text-accent">How WIVVI works</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => <div key={card.kicker} className="card flex flex-col items-center p-6 text-center">
          <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">{card.kicker}</p>
          <p className="mt-3 font-display text-xl text-ink">{card.title}</p>
          {card.href
            ? <Link href={card.href} className="mt-6 inline-flex items-center gap-1 text-sm text-accent hover:underline">{card.button}<ChevronRight className="h-4 w-4" /></Link>
            : <span className="mt-6 text-sm text-faint">{card.button}</span>}
        </div>)}
      </div>
    </section>

    <section id="boots" className="scroll-mt-20 border-y border-line bg-surface/50">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h2 className="font-display text-3xl text-accent">Put your boots on</h2>
        <p className="mt-4 text-lg text-muted">Start with something you&apos;re curious about. We&apos;ll help you shape a clear question, choose where to look, and follow the evidence.</p>
        <ol className="mt-10 grid gap-5 text-left md:grid-cols-3">
          {BOOT_STEPS.map((step, index) => <li key={step.title} className="card p-5">
            <p className="font-display text-3xl text-accent">{index + 1}</p>
            <p className="mt-2 font-semibold">{step.title}</p>
            <p className="mt-1 text-sm text-muted">{step.text}</p>
          </li>)}
        </ol>
        <Link href="/discover" className="outline-pill mt-10">Begin your investigation</Link>
      </div>
    </section>

    <section className="mx-auto max-w-3xl px-5 py-16">
      <h2 className="text-center font-display text-3xl text-accent">The WIVVI Journey</h2>
      <ol className="relative mt-10 space-y-6 border-l-2 border-accent/40 pl-8">
        {JOURNEY.map((step, index) => <li key={step.title} className="relative">
          <span className="absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent bg-paper text-sm text-accent">{index + 1}</span>
          <p className="font-display text-xl text-ink">{step.title}</p>
          <p className="text-muted">{step.text}</p>
        </li>)}
      </ol>
    </section>

    <section className="mx-auto max-w-3xl px-5 pb-16">
      <div className="card overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-boots-wide.webp" alt="" className="h-44 w-full object-cover md:h-56" loading="lazy" />
        <div className="p-7 md:p-10">
        <p className="text-xs uppercase tracking-[.3em] text-[#F5B84A]">Featured project</p>
        <h2 className="mt-3 font-display text-3xl text-accent">The Earth Resonance Initiative</h2>
        <p className="mt-4 text-lg">Exploring possible relationships among geophysical signals, animal behaviour and environmental changes. ERI asks which patterns stand up to testing, and which can be ruled out.</p>
        <Link href="/projects#eri" className="outline-pill mt-7">Explore ERI</Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-3xl px-5 pb-16"><WeeklySignup /></section>

    <section className="border-t border-line bg-surface/50">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/researchers-globe.webp" alt="Three researchers looking at a large glowing globe of the Earth" className="mx-auto mb-8 w-64 md:w-80" loading="lazy" />
        <h2 className="font-display text-3xl text-accent">Why WIVVI exists</h2>
        <p className="mt-5 text-lg">Good questions can lead across the boundaries between subjects. WIVVI is being developed to help scientists, citizen scientists and curious minds turn questions into investigations, explore possible connections and compare evidence.</p>
        <p className="mt-4 text-lg text-muted">AI can suggest directions to explore. Scientific judgment, careful testing and openness to contradictory evidence are what make those suggestions useful.</p>
        <Link href="/about" className="outline-pill mt-8">Explore further</Link>
      </div>
    </section>
  </PageShell>;
}
