"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type State = "idle" | "sending" | "sent" | "error";

const field = "w-full rounded-2xl border-2 border-accent/60 bg-paper px-4 py-3 text-ink placeholder:text-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

/** Contact form handled by Netlify Forms (registered in public/__forms.html). */
export default function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const data = new FormData(event.currentTarget);
    const body = new URLSearchParams();
    data.forEach((value, key) => body.append(key, String(value)));
    try {
      const response = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      if (!response.ok) throw new Error(String(response.status));
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") return <div className="card flex items-start gap-4 p-6" role="status">
    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
    <div><p className="font-display text-xl text-accent">Thank you, your message has been sent.</p><p className="mt-1 text-muted">We&apos;ll reply to the email address you gave.</p></div>
  </div>;

  return <form name="contact" onSubmit={submit} className="card space-y-5 p-6 md:p-8">
    <input type="hidden" name="form-name" value="contact" />
    <p className="hidden"><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
    <div>
      <label htmlFor="contact-name" className="mb-2 block text-accent">Name</label>
      <input id="contact-name" name="name" required maxLength={120} autoComplete="name" className={field} />
    </div>
    <div>
      <label htmlFor="contact-email" className="mb-2 block text-accent">Email</label>
      <input id="contact-email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
    </div>
    <div>
      <label htmlFor="contact-message" className="mb-2 block text-accent">Message</label>
      <textarea id="contact-message" name="message" required rows={6} maxLength={5000} className={field} />
    </div>
    <p className="text-sm text-muted">We use your name and email only to reply to you. You can ask us to delete your message at any time.</p>
    {state === "error" && <p className="text-sm text-[#FF7A8C]" role="alert">Sorry, your message couldn&apos;t be sent. Please try again in a moment.</p>}
    <button type="submit" disabled={state === "sending"} className="outline-pill w-full disabled:opacity-50">{state === "sending" ? "Sending…" : "Send message"}</button>
  </form>;
}
