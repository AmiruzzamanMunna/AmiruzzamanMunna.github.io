import { Monogram } from "@/components/illustrations/Monogram";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Monogram className="h-14 w-14" />
      <p className="mt-8 font-display text-6xl font-extrabold text-accent">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-ink">This page doesn&apos;t exist</h1>
      <p className="mt-2 max-w-sm text-muted">The link may be old or mistyped. Everything lives on the home page.</p>
      <a href="/" className="mt-8 rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:bg-accent-strong">
        Back to home
      </a>
    </main>
  );
}
