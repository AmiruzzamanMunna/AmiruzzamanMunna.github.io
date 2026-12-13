type SectionProps = {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
};

/** Shared wrapper: consistent spacing, eyebrow label and heading for every section. */
export function Section({ id, eyebrow, heading, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {heading}
          </h2>
          {intro ? <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p> : null}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
