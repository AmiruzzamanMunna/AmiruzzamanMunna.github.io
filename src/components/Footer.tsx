import { Mail } from "lucide-react";
import { contact, site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./illustrations/BrandIcons";
import { Monogram } from "./illustrations/Monogram";

export function Footer() {
  const links = [
    { label: "LinkedIn", href: contact.linkedin, icon: <LinkedInIcon className="h-[18px] w-[18px]" /> },
    { label: "GitHub", href: contact.github, icon: <GitHubIcon className="h-[18px] w-[18px]" /> },
    { label: "Email", href: `mailto:${contact.email}`, icon: <Mail className="h-[18px] w-[18px]" aria-hidden="true" /> },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <Monogram className="h-8 w-8 shrink-0" />
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.name} · {site.role}
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-label={l.label}
                title={l.label}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
              >
                {l.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
