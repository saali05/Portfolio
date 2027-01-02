import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EXPERIENCES, CertificateInfo } from '../data/experience';
import { EDUCATION, CERTIFICATIONS } from '../data/education';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { CertificateModal } from '../components/CertificateModal';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function ResumePage() {
  const [activeCert, setActiveCert] = useState<CertificateInfo | null>(null);

  return (
    <>
      <PageMeta
        title={`Resume — ${PROFILE.name} | ${PROFILE.primaryTitle}`}
        description={`Interactive Resume and downloadable PDF of ${PROFILE.displayName} — ${PROFILE.primaryTitle}. ${PROFILE.availabilityNote}.`}
      />

      <div className="mx-auto max-w-5xl px-6 pt-32 pb-12 lg:px-8">
        {/* Top Action Bar */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Curriculum Vitae
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Resume
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--accent-cyan)]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open PDF</span>
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0891b2] via-[#4f46e5] to-[#db1f7c] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(219,31,124,0.5)] transition-all hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Structured Resume Sheet */}
        <Reveal delay={0.08} className="mt-10">
          <div className="surface-card overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12 space-y-10">
            {/* Header */}
            <header className="border-b border-[var(--border-subtle)] pb-8">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {PROFILE.name}
              </h2>
              <p className="mt-2 text-sm font-semibold accent-gradient-text sm:text-base">
                {PROFILE.primaryTitle}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                {PROFILE.availabilityNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--ink-secondary)]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-cyan-text)]" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-cyan-text)]" />
                  {PROFILE.whatsappDisplay}
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-magenta-text)]" />
                  WhatsApp
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-cyan-text)]" />
                  in/{PROFILE.linkedinHandle}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent-magenta-text)]" />
                  github.com/{PROFILE.githubHandle}
                </a>
              </div>
            </header>

            {/* Summary */}
            <section>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Professional Summary
              </h3>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <p>{PROFILE.summaryCombined}</p>
                {PROFILE.aboutStory.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Technical Skills
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="text-sm">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {cat.title}:{' '}
                    </span>
                    <span className="text-[var(--ink-secondary)]">
                      {cat.skills
                        .map((s) =>
                          s.tier === 'Currently Exploring'
                            ? `${s.name} (exploring)`
                            : s.name
                        )
                        .join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Experience
              </h3>
              <div className="mt-5 space-y-6">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold">
                        {exp.role} —{' '}
                        <span className="text-[var(--accent-magenta-text)]">
                          {exp.organization}
                        </span>
                      </h4>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--ink-secondary)]">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Selected Projects (Solo Builds · GitHub Repositories)
              </h3>
              <div className="mt-5 space-y-5">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="font-display text-base font-bold hover:text-[var(--accent-cyan-text)] transition-colors"
                      >
                        {proj.title}{' '}
                        <span className="font-mono text-xs font-normal text-[var(--ink-muted)]">
                          — {proj.contextBadge}
                        </span>
                      </Link>
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[var(--accent-cyan-text)] hover:underline"
                      >
                        GitHub →
                      </a>
                    </div>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      {proj.tagline}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      {proj.techStack.slice(0, 7).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                Education
              </h3>
              <div className="mt-4 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <h4 className="font-display text-base font-bold">
                        {edu.degree} — {edu.specialization}
                      </h4>
                      <p className="text-sm text-[var(--ink-secondary)]">
                        {edu.institution} ·{' '}
                        {edu.status === 'Completed'
                          ? 'Highest completed qualification'
                          : 'MCA Candidate'}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Certificates */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                  Certifications & Completion Letters
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-left transition-colors hover:border-[var(--accent-cyan)] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--ink-primary)]">
                        {cert.issuer}
                      </p>
                      <p className="truncate text-[11px] text-[var(--ink-muted)]">
                        {cert.title}
                      </p>
                    </div>
                    <Eye className="h-4 w-4 shrink-0 text-[var(--accent-cyan-text)]" />
                  </button>
                ))}
              </div>
            </section>
          </div>
        </Reveal>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </>
  );
}
