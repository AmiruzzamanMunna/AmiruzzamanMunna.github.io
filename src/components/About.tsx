import { GraduationCap, Globe, MapPin, Target, type LucideIcon } from "lucide-react";
import { about } from "@/content/site";
import { Section } from "./Section";

const icons: Record<(typeof about.facts)[number]["icon"], LucideIcon> = {
  pin: MapPin,
  globe: Globe,
  target: Target,
  cap: GraduationCap,
};

export function About() {
  return (
    <Section id="about" eyebrow="About" heading={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-xl font-medium text-ink" : undefined}>
              {p}
            </p>
          ))}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {about.facts.map((f) => {
            const Icon = icons[f.icon];
            return (
              <li key={f.label} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted">{f.label}</p>
                  <p className="mt-0.5 font-semibold text-ink">{f.value}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
