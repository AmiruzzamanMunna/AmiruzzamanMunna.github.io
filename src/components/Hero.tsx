import { ArrowRight } from "lucide-react";
import { hero, site } from "@/content/site";
import { AutomationFlow } from "./illustrations/AutomationFlow";
import { Monogram } from "./illustrations/Monogram";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-8 lg:pb-28">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {hero.greeting}
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.subheadline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-ink shadow-sm transition hover:bg-accent-strong"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-3.5 font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-muted" aria-label="Core tools">
            {hero.trust.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                {i > 0 ? <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" /> : null}
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal [animation-delay:150ms]">
          <div className="rounded-3xl border border-line bg-surface p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-6">
            <div className="flex items-center gap-4 border-b border-line pb-5">
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.photo.avatar}
                  alt={site.photo.alt}
                  width={72}
                  height={72}
                  fetchPriority="high"
                  className="h-[72px] w-[72px] shrink-0 rounded-full bg-white object-cover ring-2 ring-accent/40 ring-offset-2 ring-offset-surface"
                />
              ) : (
                <Monogram className="h-14 w-14 shrink-0" />
              )}
              <div className="min-w-0">
                <p className="font-display text-lg font-bold leading-snug text-ink">{site.name}</p>
                <p className="text-sm text-muted">{site.role}</p>
                <span className="mt-2 inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                  Open to projects
                </span>
              </div>
            </div>
            <AutomationFlow className="mt-4 h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
