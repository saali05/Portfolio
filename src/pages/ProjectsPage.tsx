import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { PROJECT_CATEGORIES, ProjectCategory, PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageMeta
        title={`Projects — ${PROFILE.name}`}
        description="Six core backend, healthcare, AI/RAG, and NLP projects built with Python, Django, Django REST Framework, FastAPI, PostgreSQL, MongoDB, and spaCy."
      />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-8 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
            Project Gallery
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Selected <span className="accent-gradient-text">Engineering Work</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            My 6 primary portfolio repositories spanning Django REST APIs, FastAPI services,
            Hybrid RAG retrieval, healthcare workflows, inventory locking, and custom spaCy NER.
          </p>

          <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--ink-secondary)] max-w-2xl">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-magenta-text)]" />
            <span>
              Transparency note: all 6 projects are solo builds developed with AI-assisted
              tooling and are available as GitHub repositories (none are deployed live).
            </span>
          </div>
        </Reveal>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--ink-primary)]"
                  />
                )}
                {category}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs text-[var(--ink-muted)]">
            Showing {filtered.length} of {PROJECTS.length}
          </span>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 space-y-6">
          {activeCategory === 'All' ? (
            <>
              {/* Flagship full-width editorial cards */}
              {filtered.slice(0, 2).map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06}>
                  <ProjectCard project={project} featuredLayout />
                </Reveal>
              ))}
              {/* Remaining 4 in balanced 2x2 grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {filtered.slice(2).map((project, idx) => (
                  <Reveal key={project.id} delay={idx * 0.06}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
