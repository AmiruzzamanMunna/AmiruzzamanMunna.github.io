import { ClipboardList, Hammer, LifeBuoy, MessagesSquare } from "lucide-react";
import { process } from "@/content/site";
import { Section } from "./Section";

const icons = [MessagesSquare, ClipboardList, Hammer, LifeBuoy];

export function Process() {
  return (
    <Section id="process" eyebrow="Process" heading={process.heading}>
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        {/* connecting line on wide screens */}
        <span className="absolute left-6 right-6 top-6 hidden h-px bg-line md:block" aria-hidden="true" />
        {process.steps.map((step, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={step.title} className="relative flex gap-4 md:flex-col md:gap-0">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="md:mt-5">
                <p className="text-sm font-semibold text-accent">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
