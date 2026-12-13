"use client";

import { useState } from "react";
import { Check, CircleCheck, Copy, Mail, Send } from "lucide-react";
import { contact, contactSection } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";
type Draft = { subject: string; body: string };

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

function buildDraft(data: FormData): Draft {
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const need = String(data.get("need") ?? "");
  const message = String(data.get("message") ?? "").trim();
  return {
    subject: `Project enquiry: ${need} (from ${name})`,
    body: `Hi Amiruzzaman,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nHelp needed with: ${need}`,
  };
}

// The key/ID from site.ts, or (optionally) from a build-time environment variable.
const web3formsKey = contact.web3formsKey ?? process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? null;
const formspreeId = contact.formspreeId ?? process.env.NEXT_PUBLIC_FORMSPREE_ID ?? null;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const d = buildDraft(data);
    setDraft(d);

    // Option A: a form service is configured -> the message is delivered straight to the inbox.
    if (web3formsKey || formspreeId) {
      setStatus("sending");
      try {
        let res: Response;
        if (web3formsKey) {
          res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: web3formsKey,
              subject: d.subject,
              from_name: "Portfolio website",
              name: data.get("name"),
              email: data.get("email"),
              replyto: data.get("email"),
              need: data.get("need"),
              message: data.get("message"),
              botcheck: Boolean(data.get("_gotcha")),
            }),
          });
          const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
          if (!res.ok || !json?.success) throw new Error(String(res.status));
        } else {
          data.set("_subject", d.subject);
          res = await fetch(`https://formspree.io/f/${formspreeId}`, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: data,
          });
          if (!res.ok) throw new Error(String(res.status));
        }
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error"); // offer the email / Gmail / copy options instead
      }
      return;
    }

    // Option B: no Formspree -> open the visitor's email app, and offer Gmail / copy as backups.
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
    setStatus("fallback");
  }

  async function copyMessage() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`To: ${contact.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard blocked: the email address is still shown on screen */
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center" role="status">
        <CircleCheck className="h-12 w-12 text-accent" aria-hidden="true" />
        <p className="mt-4 font-display text-xl font-bold text-ink">Message sent. Thank you!</p>
        <p className="mt-2 max-w-sm text-muted">I&apos;ll get back to you within one business day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-accent hover:underline">
          Write another message
        </button>
      </div>
    );
  }

  if ((status === "fallback" || status === "error") && draft) {
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 text-center" role="status">
        <Mail className="mx-auto h-12 w-12 text-accent" aria-hidden="true" />
        <p className="mt-4 font-display text-xl font-bold text-ink">
          {status === "error" ? "Let's send it another way" : "Almost done: send it from your email"}
        </p>
        <p className="mx-auto mt-2 max-w-md text-muted">
          {status === "error"
            ? "The connection didn't go through, but nothing is lost. Your message is ready to send in one click:"
            : "Your email app should have opened with the message ready. Just press send. If nothing opened, use one of these:"}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-accent-ink transition hover:bg-accent-strong"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Open in Gmail
          </a>
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 font-semibold text-ink transition hover:border-accent hover:text-accent"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy message"}
          </button>
        </div>
        <p className="mt-5 text-sm text-muted">
          Or email me directly at{" "}
          <a className="font-semibold text-accent hover:underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-muted hover:text-ink">
          ← Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      {/* Spam trap: hidden from people, bots fill it in and Formspree discards the message. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Name
          <input name="name" required autoComplete="name" maxLength={100} className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Email
          <input name="email" type="email" required autoComplete="email" maxLength={150} className={field} placeholder="you@company.com" />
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
        <textarea
          name="message"
          required
          rows={5}
          minLength={10}
          maxLength={5000}
          className={`${field} resize-y`}
          placeholder="Tell me a little about your business and the problem."
        />
      </label>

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
