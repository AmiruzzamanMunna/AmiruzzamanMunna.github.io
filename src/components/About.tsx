import { GraduationCap, Globe, MapPin, Target, type LucideIcon } from "lucide-react";
import { about, site } from "@/content/site";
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
      <div className={`grid gap-12 ${site.photo ? "lg:grid-cols-[0.85fr_1.5fr] lg:gap-16" : ""}`}>
        {site.photo ? (
          <div className="mx-auto w-full max-w-sm self-start lg:sticky lg:top-24 lg:mx-0 lg:max-w-none">
            <figure className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.photo.portrait}
                alt={site.photo.alt}
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-auto w-full bg-white object-cover"
              />
              <figcaption className="flex items-center justify-between gap-3 border-t border-line px-5 py-4">
                <div className="min-w-0">
                  <p className="font-display font-bold text-ink">{site.name}</p>
                  <p className="text-sm text-muted">{site.role}</p>
                </div>
                <span className="relative flex h-2.5 w-2.5 shrink-0" title="Open to projects">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
              </figcaption>
            </figure>
          </div>
        ) : null}

        <div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-xl font-medium text-ink" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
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
      </div>
    </Section>
  );
}
