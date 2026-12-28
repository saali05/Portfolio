import { ActionButton } from '../components/Button';
import { PageMeta } from '../components/PageMeta';
import { PROFILE } from '../data/profile';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 pt-28 text-center">
      <PageMeta title={`404 — ${PROFILE.name}`} />
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-magenta-text)]">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 text-sm text-[var(--ink-secondary)]">
        The route you requested does not exist on this portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ActionButton to="/" variant="accent" showArrow>
          Go Home
        </ActionButton>
        <ActionButton to="/projects" variant="secondary">
          Browse Projects
        </ActionButton>
      </div>
    </div>
  );
}
