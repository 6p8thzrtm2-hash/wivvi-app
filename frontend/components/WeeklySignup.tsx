"use client";

import { useState } from "react";

const BUTTONDOWN = "https://buttondown.com/api/emails/embed-subscribe/wivvi";
const field = "w-full rounded-full border-2 border-accent/60 bg-paper px-5 py-3 text-ink placeholder:text-faint focus:border-accent focus:outline-none";

/**
 * "Join the WIVVI Weekly" sign-up. Posts to Buttondown (newsletter username "wivvi"),
 * which emails a confirmation link before anyone is added to the list.
 */
export default function WeeklySignup() {
  const [agreed, setAgreed] = useState(false);
  return <section className="card p-6 md:p-8" aria-labelledby="weekly-signup-title">
    <h2 id="weekly-signup-title" className="font-display text-2xl text-accent" style={{ margin: 0 }}>Help advance scientific discovery with a Weekly WIVVI Question</h2>
    <p className="mt-3 text-muted">Receive one surprising AI-generated research question each week, designed to explore possible connections across scientific fields.</p>
    <form action={BUTTONDOWN} method="post" target="_blank" className="mt-5 space-y-4">
      <input type="hidden" name="embed" value="1" />
      <label htmlFor="weekly-email" className="block text-accent">Email</label>
      <input id="weekly-email" type="email" name="email" required autoComplete="email" placeholder="you@example.com" className={field} />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#4FE3D2]" />
        <span>Yes, send me the Weekly WIVVI Question. I can unsubscribe at any time.</span>
      </label>
      <button type="submit" disabled={!agreed} className="outline-pill w-full disabled:opacity-40">Join the WIVVI Weekly</button>
      <p className="text-xs text-faint">Sign-ups are handled by Buttondown. You&apos;ll get an email asking you to confirm. See our <a href="/privacy" className="underline">Privacy Policy</a>.</p>
    </form>
  </section>;
}
