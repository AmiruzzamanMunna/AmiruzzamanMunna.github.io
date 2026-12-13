import { skills } from "@/content/site";
import { Section } from "./Section";

export function Skills() {
  const [featured, ...rest] = skills.groups;
  return (
    <Section id="skills" eyebrow="Skills" heading={skills.heading} className="bg-surface-2/50">
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-accent/30 bg-surface p-6 lg:row-span-2">
          <h3 className="font-display text-lg font-bold text-ink">{featured.title}</h3>
          <p className="mt-1 text-sm text-muted">Main focus</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {featured.items.map((s) => (
              <li key={s} className="rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent">
                {s}
              </li>
            ))}
          </ul>
        </div>
        {rest.map((g) => (
          <div key={g.title} className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-bold text-ink">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm font-medium text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
