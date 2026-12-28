import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  Github,
  Info,
  Layers,
  Lock,
  Server,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { ProjectVisual } from '../components/ProjectVisual';
import { ActionButton } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : undefined;
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-36 pb-20 text-center">
        <PageMeta title={`Project Not Found — ${PROFILE.name}`} />
        <h1 className="font-display text-4xl font-bold">Project not found</h1>
        <p className="mt-3 text-sm text-[var(--ink-secondary)]">
          The project URL you visited does not match any of the 6 featured repositories.
        </p>
        <div className="mt-8">
          <ActionButton to="/projects" variant="primary" showArrow>
            Back to Projects
          </ActionButton>
        </div>
      </div>
    );
  }

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <PageMeta
        title={`${project.title} — ${PROFILE.name}`}
        description={project.summary}
      />

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-12 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Projects</span>
        </Link>

        {/* Header */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--accent-cyan-text)]">
              PROJECT {project.index}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
            <span className="rounded-full bg-[var(--accent-magenta-soft)] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-magenta-text)]">
              {project.tier}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)]">
              {project.category}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
              {project.contextBadge}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ActionButton href={project.repoUrl} external variant="primary" size="lg">
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                View Repository on GitHub
              </span>
            </ActionButton>
            {project.relatedSlug && project.relatedLabel && (
              <ActionButton
                to={`/projects/${project.relatedSlug}`}
                variant="secondary"
                size="lg"
                showArrow
              >
                {project.relatedLabel}
              </ActionButton>
            )}
          </div>
        </Reveal>

        {/* Key Snapshot Strip */}
        <Reveal delay={0.06} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.highlights.map((h) => (
            <div key={h.label} className="surface-card rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                {h.label}
              </p>
              <p className="mt-2 font-display text-lg font-bold text-[var(--ink-primary)]">
                {h.value}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Visual Showcase */}
        <Reveal delay={0.1} className="mt-10">
          {project.screenshots.length > 0 ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setLightbox(project.screenshots[0])}
                className="group block w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#0b1020] text-left cursor-zoom-in"
              >
                <img
                  src={project.screenshots[0].src}
                  alt={project.screenshots[0].alt}
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </button>
              <p className="text-center text-xs text-[var(--ink-muted)]">
                {project.screenshots[0].caption} (Click screenshot to expand)
              </p>

              {project.screenshots.length > 1 && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.screenshots.slice(1).map((shot) => (
                    <figure key={shot.src} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setLightbox(shot)}
                        className="group block w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1020] cursor-zoom-in"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </button>
                      <figcaption className="text-xs text-[var(--ink-muted)]">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mx-auto max-w-4xl">
              <ProjectVisual project={project} className="rounded-3xl p-6 sm:p-8" />
            </div>
          )}
        </Reveal>

        {/* Architecture Flow Diagram */}
        <Reveal className="mt-14">
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-[var(--accent-cyan-text)]" />
              <h2 className="font-display text-2xl font-bold">Backend Architecture & Flow</h2>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.architectureOverview}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {project.architectureFlow.map((node, i) => (
                <div
                  key={node.label}
                  className={`relative flex flex-col justify-center rounded-2xl border p-4 ${
                    node.tone === 'cyan'
                      ? 'border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan-soft)]'
                      : node.tone === 'magenta'
                        ? 'border-[var(--accent-magenta)]/35 bg-[var(--accent-magenta-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                    0{i + 1}
                  </span>
                  <p className="mt-1 font-display text-sm font-bold leading-snug">
                    {node.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                    {node.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Problem & Key Features */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold">Problem It Solves</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.problem}
              </p>

              <div className="mt-8">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                  Technology Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold">Key Features</h2>
              <ul className="mt-4 space-y-3">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-cyan-text)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Technical Breakdown: DB, APIs, Auth */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="surface-card h-full rounded-3xl p-6">
              <Database className="h-5 w-5 text-[var(--accent-cyan-text)]" />
              <h3 className="mt-4 font-display text-lg font-bold">Database Implementation</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.databaseDetails}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="surface-card h-full rounded-3xl p-6">
              <Server className="h-5 w-5 text-[var(--accent-magenta-text)]" />
              <h3 className="mt-4 font-display text-lg font-bold">API & Interface</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.apiDetails}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="surface-card h-full rounded-3xl p-6">
              <Lock className="h-5 w-5 text-[var(--accent-cyan-text)]" />
              <h3 className="mt-4 font-display text-lg font-bold">Auth & Security</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.authDetails}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Honest Contributions & Status */}
        <Reveal className="mt-8">
          <div className="flex items-start gap-3 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-magenta-text)]" />
            <div>
              <h3 className="font-display text-base font-bold">
                Contributions & Project Status
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.contributionNote}
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                Status: {project.statusNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Prev / Next Navigation */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 border-t border-[var(--border-subtle)] pt-8">
          <Link
            to={`/projects/${prev.slug}`}
            className="group surface-card surface-card-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--accent-cyan-text)]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Previous
              </p>
              <p className="font-display text-base font-bold">{prev.title}</p>
            </div>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="group surface-card surface-card-hover flex items-center justify-end gap-4 rounded-2xl p-5 text-right"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Next Project
              </p>
              <p className="font-display text-base font-bold">{next.title}</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-magenta-text)]" />
          </Link>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[82vh] max-w-full rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="mt-4 max-w-2xl text-center text-xs text-white/75">
              {lightbox.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
