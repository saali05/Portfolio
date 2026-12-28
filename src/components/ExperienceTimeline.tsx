import { Link } from 'react-router-dom';
import { Award, ArrowUpRight, Briefcase, CheckCircle2, Info } from 'lucide-react';
import { CertificateInfo, ExperienceItem } from '../data/experience';
import { Reveal } from './Reveal';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  onPreviewCertificate?: (cert: CertificateInfo) => void;
}

export function ExperienceTimeline({
  items,
  onPreviewCertificate,
}: ExperienceTimelineProps) {
  return (
    <div className="relative space-y-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[var(--accent-cyan)] before:via-[var(--border-strong)] before:to-[var(--accent-magenta)] sm:before:left-6">
      {items.map((item, idx) => (
        <Reveal key={item.id} delay={idx * 0.08}>
          <article className="relative pl-14 sm:pl-16">
            {/* Timeline node */}
            <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg-surface)] text-[var(--accent-cyan-text)] shadow-sm sm:h-12 sm:w-12">
              <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>

            <div className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--accent-cyan-soft)] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan-text)]">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-magenta-text)]">
                    {item.organization}
                  </p>
                </div>

                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.summary}
              </p>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    Key Work & Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan-text)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      Skills Developed
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      {item.skillsDeveloped.map((skill) => (
                        <li key={skill} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-magenta)]" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      Technologies
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {item.honestyNote && (
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-xs text-[var(--ink-secondary)]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan-text)]" />
                  <span>{item.honestyNote}</span>
                </div>
              )}

              {(item.certificate || item.relatedProjectSlug) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                  {item.certificate && onPreviewCertificate && (
                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(item.certificate!)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                  )}
                  {item.relatedProjectSlug && item.relatedProjectLabel && (
                    <Link
                      to={`/projects/${item.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)]"
                    >
                      <span>{item.relatedProjectLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
