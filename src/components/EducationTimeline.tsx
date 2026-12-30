import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { EducationItem } from '../data/education';
import { Reveal } from './Reveal';

interface EducationTimelineProps {
  items: EducationItem[];
}

export function EducationTimeline({ items }: EducationTimelineProps) {
  return (
    <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[var(--accent-cyan)] before:to-[var(--accent-magenta)] sm:before:left-6">
      {items.map((edu, idx) => {
        const isCompleted = edu.status === 'Completed';
        return (
          <Reveal key={edu.id} delay={idx * 0.08}>
            <article className="relative pl-14 sm:pl-16">
              <span
                className={`absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[var(--bg-surface)] shadow-sm sm:h-12 sm:w-12 ${
                  isCompleted
                    ? 'border-[var(--accent-magenta)] text-[var(--accent-magenta-text)]'
                    : 'border-[var(--accent-cyan)] text-[var(--accent-cyan-text)]'
                }`}
              >
                <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>

              <div className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isCompleted
                            ? 'bg-[var(--accent-magenta-soft)] text-[var(--accent-magenta-text)]'
                            : 'bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]'
                        }`}
                      >
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {edu.shortDegree}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent-cyan-text)]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      Specialization: {edu.specialization}
                    </p>
                  </div>

                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
                    {edu.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2">
                  {edu.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan-text)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
