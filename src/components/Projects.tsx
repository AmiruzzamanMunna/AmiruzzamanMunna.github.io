import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Section } from "./Section";
import { ProjectCover } from "./illustrations/ProjectCovers";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" heading={projects.heading} intro={projects.intro}>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.items.map((p) => (
          <li key={p.title} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/50">
            <div className="aspect-[5/3] overflow-hidden border-b border-line">
              <ProjectCover kind={p.cover} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-semibold text-accent">{p.type}</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">{p.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{p.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-md bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  View project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
