import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  return (
    <article
      className={`group surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-3xl p-4 sm:p-5 ${
        featuredLayout ? 'lg:grid lg:grid-cols-12 lg:gap-7 lg:items-center' : ''
      }`}
    >
      <div className={featuredLayout ? 'lg:col-span-6' : ''}>
        <Link to={`/projects/${project.slug}`} className="block focus:outline-none">
          <ProjectVisual project={project} />
        </Link>
      </div>

      <div
        className={`flex flex-1 flex-col pt-5 ${
          featuredLayout ? 'lg:col-span-6 lg:pt-0 lg:pr-2' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan-text)]">
              {project.index}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              {project.category}
            </span>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              project.tier === 'Flagship'
                ? 'bg-[var(--accent-magenta-soft)] text-[var(--accent-magenta-text)]'
                : 'bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]'
            }`}
          >
            {project.tier}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-3 block">
          <h3 className="font-display text-xl font-bold tracking-tight transition-colors group-hover:text-[var(--accent-cyan-text)] sm:text-2xl">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, featuredLayout ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > (featuredLayout ? 6 : 4) && (
            <span className="rounded-full px-2 py-1 font-mono text-[10px] text-[var(--ink-muted)]">
              +{project.techStack.length - (featuredLayout ? 6 : 4)} more
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <span className="ml-auto hidden font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
            {project.contextBadge}
          </span>
        </div>
      </div>
    </article>
  );
}
