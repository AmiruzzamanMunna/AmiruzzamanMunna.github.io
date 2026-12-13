import { Mail, MapPin, Phone } from "lucide-react";
import { contact, contactSection } from "@/content/site";
import { Section } from "./Section";
import { ContactForm } from "./ContactForm";
import { GitHubIcon, LinkedInIcon } from "./illustrations/BrandIcons";

export function Contact() {
  const rows = [
    { icon: <Mail className="h-5 w-5" />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.phone
      ? {
          icon: <Phone className="h-5 w-5" />,
          label: "Phone / WhatsApp",
          value: contact.phone,
          href: `https://wa.me/${contact.phone.replace(/[^\d]/g, "")}`,
        }
      : null,
    { icon: <LinkedInIcon className="h-5 w-5" />, label: "LinkedIn", value: "Connect on LinkedIn", href: contact.linkedin },
    { icon: <GitHubIcon className="h-5 w-5" />, label: "GitHub", value: "github.com/AmiruzzamanMunna", href: contact.github },
    { icon: <MapPin className="h-5 w-5" />, label: "Location", value: contact.location, href: null },
  ].filter((r) => r !== null);

  return (
    <Section id="contact" eyebrow="Contact" heading={contactSection.heading} intro={contactSection.text}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-3">
          {rows.map((r) => {
            const external = r.href?.startsWith("http");
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent" aria-hidden="true">
                  {r.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{r.label}</span>
                  <span className="block break-words font-semibold text-ink">{r.value}</span>
                </span>
              </>
            );
            return (
              <li key={r.label}>
                {r.href ? (
                  <a
                    href={r.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-accent/50"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <ContactForm />
      </div>
    </Section>
  );
}
