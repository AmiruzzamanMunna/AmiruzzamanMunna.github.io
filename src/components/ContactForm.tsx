"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { contact, contactSection } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "").trim();

    // Option A: Formspree is configured -> send directly.
    if (contact.formspreeId) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    // Option B (default): open the visitor's email app with everything pre-filled.
    const subject = `Project enquiry: ${need} (from ${name})`;
    const body = `Hi Amiruzzaman,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nHelp needed with: ${need}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center" role="status">
        <CircleCheck className="h-12 w-12 text-accent" aria-hidden="true" />
        <p className="mt-4 font-display text-xl font-bold text-ink">
          {contact.formspreeId ? "Message sent. Thank you!" : "Your email app should now be open."}
        </p>
        <p className="mt-2 max-w-sm text-muted">
          {contact.formspreeId ? (
            "I'll get back to you within one business day."
          ) : (
            <>
              Just press send there. If nothing opened, email me at{" "}
              <a className="font-semibold text-accent hover:underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </>
          )}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-accent hover:underline">
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-6 sm:p-8" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-ink">
        What do you need help with?
        <select name="need" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {contactSection.needs.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-5 block text-sm font-semibold text-ink">
        Message
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Tell me a little about your business and the problem." />
      </label>

      {status === "error" ? (
        <p className="mt-4 text-sm font-medium text-warm" role="alert">
          Something went wrong. Please email me directly at {contact.email}.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-ink transition hover:bg-accent-strong disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "sending" ? "Sending…" : contactSection.button}
      </button>
    </form>
  );
}
