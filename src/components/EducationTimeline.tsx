import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { EDUCATION_HISTORY_NOTE, EducationItem } from '../data/education';
import { Reveal } from './Reveal';

interface EducationTimelineProps {
  items: EducationItem[];
  showHistoryNote?: boolean;
}

export function EducationTimeline({
  items,
  showHistoryNote = true,
}: EducationTimelineProps) {
  return (
    <div className="space-y-6">
      <div className="relative space-y-6">
        {items.map((edu, idx) => (
          <Reveal key={edu.id} delay={idx * 0.08}>
            <article className="relative pl-14 sm:pl-16">
              <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--accent-magenta)] bg-[var(--bg-surface)] text-[var(--accent-magenta-text)] shadow-sm sm:h-12 sm:w-12">
                <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>

              <div className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--accent-magenta-soft)] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-magenta-text)]">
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
        ))}
      </div>

      {showHistoryNote && (
        <Reveal delay={0.12}>
          <div className="pl-14 sm:pl-16">
            <p className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm text-[var(--ink-secondary)]">
              {EDUCATION_HISTORY_NOTE}
            </p>
          </div>
        </Reveal>
      )}
    </div>
  );
}
