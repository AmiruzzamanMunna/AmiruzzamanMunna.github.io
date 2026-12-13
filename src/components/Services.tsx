import { ArrowRight, Cable, Puzzle, ReceiptText, Server, SlidersHorizontal, Workflow, type LucideIcon } from "lucide-react";
import { services } from "@/content/site";
import { Section } from "./Section";

const icons: Record<(typeof services.items)[number]["icon"], LucideIcon> = {
  crm: SlidersHorizontal,
  automation: Workflow,
  finance: ReceiptText,
  api: Cable,
  widget: Puzzle,
  backend: Server,
};

export function Services() {
  return (
    <Section id="services" eyebrow="Services" heading={services.heading} intro={services.intro} className="bg-surface-2/50">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <li
              key={s.title}
              className="group relative rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_18px_40px_-28px_rgba(15,23,42,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-accent-ink">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-bold text-line" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-accent/30 bg-accent-soft p-6 sm:flex-row sm:items-center sm:p-8">
        <p className="max-w-xl text-lg font-medium text-ink">{services.cta.text}</p>
        <a
          href={services.cta.href}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:bg-accent-strong"
        >
          {services.cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
