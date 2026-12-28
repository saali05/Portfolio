import { CheckCircle2, Compass, Languages, Sparkles, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EDUCATION } from '../data/education';
import { EducationTimeline } from '../components/EducationTimeline';
import { SocialLinks } from '../components/SocialLinks';
import { ActionButton } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title={`About — ${PROFILE.name}`}
        description={`Learn about ${PROFILE.displayName}, Python Backend Developer focused on Django, FastAPI, REST APIs, database design, and grounded AI systems.`}
      />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-8 lg:px-8">
        {/* Intro Header */}
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
            About Me
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Engineering reliable backends with{' '}
            <span className="accent-gradient-text">clean structure</span> and practical AI.
          </h1>
        </Reveal>

        {/* Story + Secondary Workspace Photo */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
              <p className="text-base font-medium leading-relaxed text-[var(--ink-primary)] sm:text-lg">
                {PROFILE.summaryCombined}
              </p>
              <div className="h-px w-full bg-[var(--border-subtle)]" />
              {PROFILE.aboutStory.map((para) => (
                <p key={para} className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                  {para}
                </p>
              ))}
              <div className="pt-2">
                <SocialLinks variant="pill" />
              </div>
            </div>

            {/* Focus Areas */}
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Compass className="h-5 w-5 text-[var(--accent-cyan-text)]" />
                <h2 className="font-display text-xl font-bold">Technical Focus Areas</h2>
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {PROFILE.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-sm font-medium"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-magenta)]" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="surface-card overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#0b0e16]">
                <img
                  src={PROFILE.workspaceImage}
                  alt="Muhammad Salim M K working on backend development at a laptop"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    {PROFILE.primaryTitle}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-white/75">{PROFILE.availabilityNote}</p>
                </div>
              </div>
            </div>

            {/* Languages Card */}
            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                <h2 className="font-display text-base font-bold">Languages</h2>
              </div>
              <div className="mt-4 space-y-2.5">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between text-sm border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold text-[var(--ink-primary)]">{lang.name}</span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Strengths & Career Goals */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[var(--accent-magenta-text)]" />
                <h2 className="font-display text-2xl font-bold">Core Strengths</h2>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PROFILE.strengths.map((s) => (
                  <div
                    key={s.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4"
                  >
                    <h3 className="font-display text-base font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <Target className="h-5 w-5 text-[var(--accent-cyan-text)]" />
                  <h2 className="font-display text-2xl font-bold">Career Goals</h2>
                </div>
                <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                  Target roles:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PROFILE.targetRoles.map((r) => (
                    <span
                      key={r}
                      className="rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--accent-cyan-text)]"
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <ul className="mt-5 space-y-3">
                  {PROFILE.careerGoals.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-magenta-text)]" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <ActionButton to="/projects" variant="primary" size="sm" showArrow>
                  See Projects
                </ActionButton>
                <ActionButton to="/contact" variant="secondary" size="sm">
                  Get in Touch
                </ActionButton>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Education Timeline */}
        <section className="mt-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-magenta-text)]">
                  Academic Journey
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Education Timeline
                </h2>
              </div>
              <ActionButton to="/education" variant="secondary" size="sm" showArrow>
                View Degrees & Certificates
              </ActionButton>
            </div>
          </Reveal>
          <div className="mt-10">
            <EducationTimeline items={EDUCATION} />
          </div>
        </section>
      </div>
    </>
  );
}
