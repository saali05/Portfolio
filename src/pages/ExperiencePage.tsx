import { useState } from 'react';
import { Award, Eye, Download } from 'lucide-react';
import { CertificateInfo, EXPERIENCES } from '../data/experience';
import { PROFILE } from '../data/profile';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { CertificateModal } from '../components/CertificateModal';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function ExperiencePage() {
  const [activeCert, setActiveCert] = useState<CertificateInfo | null>(null);

  return (
    <>
      <PageMeta
        title={`Experience — ${PROFILE.name}`}
        description="Internship experience across Python backend development, Django, FastAPI, AI/RAG applications, and AWS DevOps fundamentals."
      />

      <div className="mx-auto max-w-6xl px-6 pt-32 pb-8 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
            Experience Timeline
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Internships & <span className="accent-gradient-text">Practical Training</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Mentor-guided internships covering Python backend engineering, applied AI project
            development, and foundational AWS cloud concepts — represented accurately without
            inflated metrics or production claims.
          </p>
        </Reveal>

        <div className="mt-14">
          <ExperienceTimeline
            items={EXPERIENCES}
            onPreviewCertificate={(cert) => setActiveCert(cert)}
          />
        </div>

        {/* Certificate Quick Strip */}
        <Reveal className="mt-16">
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[var(--accent-magenta-text)]" />
              <h2 className="font-display text-xl font-bold">Internship Certificates</h2>
            </div>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Preview or download the official completion certificates directly.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {EXPERIENCES.filter((e) => e.certificate).map((e) => {
                const cert = e.certificate!;
                return (
                  <div
                    key={cert.id}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4"
                  >
                    <div>
                      <p className="font-display text-sm font-bold">{cert.issuer}</p>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">{cert.title}</p>
                      {cert.reference && (
                        <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                          Ref: {cert.reference}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-3 py-1.5 text-[11px] font-semibold text-[var(--bg-canvas)] hover:opacity-90 cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.pdfUrl}
                        download={cert.fileName}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-[11px] font-semibold hover:border-[var(--accent-cyan)]"
                      >
                        <Download className="h-3 w-3" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </>
  );
}
