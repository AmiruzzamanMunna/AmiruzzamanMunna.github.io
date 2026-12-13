import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/content/site";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Career" heading={experience.heading} className="bg-surface-2/50">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <ol className="relative space-y-6 border-l border-line pl-8">
          {experience.items.map((job) => (
            <li key={job.company} className="relative">
              <span
                className={`absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  job.current ? "border-accent bg-accent" : "border-line bg-bg"
                }`}
                aria-hidden="true"
              />
              <div className="rounded-2xl border border-line bg-surface p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-bold text-ink">{job.role}</h3>
                  {job.current ? (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">Current</span>
                  ) : null}
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-muted">
                  <Briefcase className="h-4 w-4" aria-hidden="true" /> {job.company}
                </p>
                <p className="mt-3 leading-relaxed text-muted">{job.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div>
          <h3 id="education" className="font-display text-2xl font-bold text-ink">
            {education.heading}
          </h3>
          <ul className="mt-6 space-y-4">
            {education.items.map((e) => (
              <li key={e.degree} className="flex gap-4 rounded-2xl border border-line bg-surface p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-ink">{e.degree}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
